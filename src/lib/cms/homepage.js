import { API_ENDPOINTS } from "@/lib/api/endpoints";

/**
 * Fetch the CMS-managed homepage content on the server.
 *
 * Cached for 60s (ISR) so the page is served statically and visitors never
 * see the built-in defaults swap to CMS content after hydration. Admin edits
 * show up within a minute.
 *
 * @returns {Promise<Record<string, any> | null>} content, or null to use defaults
 */
export async function fetchHomepageContent() {
  try {
    const response = await fetch(API_ENDPOINTS.HOMEPAGE.GET, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: {} }),
      next: { revalidate: 60 },
    });
    if (!response.ok) return null;
    const payload = await response.json();
    const content = payload?.result?.data ?? payload?.data ?? null;
    return content?.isDynamic ? content : null;
  } catch {
    return null;
  }
}
