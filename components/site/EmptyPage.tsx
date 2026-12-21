import { DotGrid } from "@/components/ui/DotGrid";

/**
 * Shell for routes whose content has not been built yet. Keeps the page
 * height so the nav and footer sit where they will on the finished page.
 */
export function EmptyPage({ title }: { title: string }) {
  return (
    <DotGrid as="main" className="min-h-[70vh] pt-[120px] lg:pt-[170px]">
      <h1 className="sr-only">{title}</h1>
    </DotGrid>
  );
}
