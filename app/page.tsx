import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export default function HomePage() {
  return <EmptyPage title={site.pages.home} />;
}
