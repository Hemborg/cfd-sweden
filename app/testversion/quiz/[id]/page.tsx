import { notFound } from "next/navigation";
import { StepBar } from "../../StepBar";
import cases from "../cases.json";
import "../case.css";

type Props = { params: Promise<{ id: string }> };

function findCase(id: string) {
  return Object.hasOwn(cases, id) ? cases[id as keyof typeof cases] : undefined;
}

export function generateStaticParams() {
  return Object.keys(cases).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props) {
  const item = findCase((await params).id);
  return { title: item ? `${item.name} – Quiz – CfD Sweden` : "Quiz – CfD Sweden" };
}

export default async function CasePage({ params }: Props) {
  const item = findCase((await params).id);
  if (!item) notFound();

  return (
    <>
      <div className="tv-page">
        <StepBar />
      </div>
      {/* Static markup from our own HTML pages, no user input */}
      <div className="uapq-case" dangerouslySetInnerHTML={{ __html: item.html }} />
    </>
  );
}
