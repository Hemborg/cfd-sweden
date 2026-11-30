"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const steps = [
  { href: "/testversion/steg-1", label: "Steg 1: Hur vet jag?" },
  { href: "/testversion/steg-2", label: "Steg 2: Vad spelar det för roll?" },
  { href: "/testversion/steg-3", label: "Steg 3: Myndigheter & omvärld" },
];

export function StepBar() {
  const pathname = usePathname();

  function item(href: string, label: string) {
    const active = pathname === href || (href === "/testversion/quiz" && pathname.startsWith(`${href}/`));
    return (
      <Link href={href} className={active ? "active" : undefined} aria-current={active ? "page" : undefined}>
        {label}
      </Link>
    );
  }

  return (
    <nav className="step-bar" aria-label="Steg i guiden">
      <Link href="/lar-dig-mer" className="parent-link">Lär dig mer</Link>
      <span className="sep">/</span>
      {item("/testversion", "Start")}
      <span className="sep">|</span>
      {steps.map((step, i) => (
        <span key={step.href} style={{ display: "contents" }}>
          {i > 0 && <span className="sep">·</span>}
          {item(step.href, step.label)}
        </span>
      ))}
      <span className="sep">|</span>
      {item("/testversion/quiz", "Quiz")}
    </nav>
  );
}
