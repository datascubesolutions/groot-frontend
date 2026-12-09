import { SectionNav } from "@/components/layout/SectionNav";

/**
 * Long service pages get an "On this page" section menu.
 * @param {{ children: import("react").ReactNode }} props
 */
export default function Layout({ children }) {
  return (
    <>
      {children}
      <SectionNav />
    </>
  );
}
