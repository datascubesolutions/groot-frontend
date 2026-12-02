// @ts-nocheck
import { BlogDetailContent } from "@/components/blog/BlogDetailContent";
import { siteConfig } from "@/config/site.config";
import { BLOG_POSTS } from "@/lib/blog-data";
import {
  fetchInternalBlogById,
  fetchInternalBlogList,
  mapInternalApiPostToPost,
  parseMarkdownContent,
} from "@/lib/blog-server";
import { generateArticleSchema, generateBreadcrumbSchema } from "@/lib/seo";
import { notFound } from "next/navigation";
import { cache } from "react";

// ─── Static generation ───────────────────────────────────────────────────────

// Pre-render every known post at build time and refresh them in the
// background (ISR); posts published later are rendered on first request and
// then cached, instead of every visit being server-rendered.
export const revalidate = 300;

export async function generateStaticParams() {
  const internal = await fetchInternalBlogList();
  const slugs = new Set([
    ...BLOG_POSTS.map((p) => p.slug),
    ...internal.map((p) => p.slug ?? p.id),
  ]);
  return [...slugs].filter(Boolean).map((slug) => ({ slug: String(slug) }));
}

// ─── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await resolvePost(slug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;
  const canonicalUrl = `${siteUrl}/blog/${slug}`;
  const defaultImage = `${siteUrl}/og-image.png`;

  if (post) {
    const publishedIso = getIsoDate(post);
    return {
      // No brand suffix: the root layout title template appends it.
      title: post.title,
      description:
        post.excerpt || "Read our latest article on Groot Analytics.",
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        type: "article",
        url: canonicalUrl,
        title: `${post.title} | Groot Analytics`,
        description:
          post.excerpt || "Read our latest article on Groot Analytics.",
        images: [post.image || defaultImage],
        publishedTime: publishedIso,
        modifiedTime: publishedIso,
        authors: [post.author?.name || "Groot Team"],
      },
      twitter: {
        card: "summary_large_image",
        title: `${post.title} | Groot Analytics`,
        description:
          post.excerpt || "Read our latest article on Groot Analytics.",
        images: [post.image || defaultImage],
      },
      keywords: post.tags?.length ? post.tags : [post.category].filter(Boolean),
    };
  }

  return { title: "Article not found", robots: { index: false } };
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = await resolvePost(slug);
  if (!post) notFound();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;

  const articleSchema = post
    ? generateArticleSchema({
        title: post.title,
        description:
          post.excerpt || "Read our latest article on Groot Analytics.",
        datePublished: getIsoDate(post),
        dateModified: getIsoDate(post),
        author: post.author?.name || "Groot Team",
        image: post.image || `${siteUrl}/og-image.png`,
        url: `${siteUrl}/blog/${slug}`,
        wordCount: getWordCount(post.content),
        keywords: post.tags?.length
          ? post.tags
          : [post.category].filter(Boolean),
      })
    : null;
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post?.title || "Article", path: `/blog/${slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      )}
      <BlogDetailContent post={post} />
    </>
  );
}

// ─── Data resolution ─────────────────────────────────────────────────────────

/**
 * Resolve a blog post by slug: static posts first, then the internal API.
 * Wrapped in React `cache()` so generateMetadata and the page share one
 * lookup per request (the API calls are POSTs, which fetch does not dedupe).
 */
const resolvePost = cache(async (slug) => {
  const staticPost = BLOG_POSTS.find((p) => p.slug === slug);
  if (staticPost) return staticPost;
  return resolveInternalPost(slug);
});

async function resolveInternalPost(slug) {
  try {
    // Find the post ID by matching slug in the list
    const list = await fetchInternalBlogList();
    const match = list.find((p) => p.slug === slug);
    if (!match) return null;

    // Fetch the full post content
    const raw = await fetchInternalBlogById(match.id);
    if (!raw) return null;

    const post = mapInternalApiPostToPost(raw);
    if (!post) return null;

    // Parse markdown content to HTML server-side
    post.content = await parseMarkdownContent(post.content);
    return post;
  } catch {
    return null;
  }
}

function getIsoDate(post) {
  if (post?.publishedAt) {
    const value = Number(post.publishedAt);
    if (!Number.isNaN(value) && value > 0) {
      return new Date(value).toISOString();
    }
  }

  if (post?.date && post.date !== "Recently") {
    const parsedDate = new Date(post.date);
    if (!Number.isNaN(parsedDate.getTime())) {
      return parsedDate.toISOString();
    }
  }

  return new Date().toISOString();
}

function getWordCount(content = "") {
  if (!content) return undefined;
  const plainText = content
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!plainText) return undefined;
  return plainText.split(" ").length;
}
