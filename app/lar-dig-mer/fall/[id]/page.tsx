import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import pages from "@/content/cases/pages.json";
import "../case.css";

type Props = { params: Promise<{ id: string }> };

function findCase(id: string) {
  return Object.hasOwn(pages, id) ? pages[id as keyof typeof pages] : undefined;
}

export function generateStaticParams() {
  return Object.keys(pages).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props) {
  const item = findCase((await params).id);
  return {
    title: item ? `${item.name} – CfD Sweden` : "Fall – CfD Sweden",
    // PoC: keep out of search engines until the board has approved and the texts are fact checked
    robots: { index: false, follow: false },
  };
}

export default async function CasePage({ params }: Props) {
  const item = findCase((await params).id);
  if (!item) notFound();

  return (
    <>
      <Header current="learn" />
      {/* Static markup from our own HTML pages, no user input */}
      <main className="uapq-case" dangerouslySetInnerHTML={{ __html: item.html }} />
      <SiteFooter />
    </>
  );
}
