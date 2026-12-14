import type { PqcLocale } from "@/lib/pqc-stats";

const advisory =
  "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/";
const purpose = {
  en: {
    title: "Why we measure this",
    aim: "Talva Research tracks where websites and online services already use post-quantum protection. We test connections to see what’s in use today and give each region a baseline for future measurements.",
    source: "On 2 December 2026, the US National Security Agency",
    context:
      "urged operators of US National Security Systems to speed up their transition to post-quantum cryptography. The NSA warned that attackers are collecting encrypted data now to try to read it later.",
    scope:
      "The index measures one part of that transition. It cannot establish whether an organization meets NSA requirements.",
  },
  sv: {
    title: "Varför vi mäter detta",
    aim: "Vi mäter hur vanligt postkvantskydd är på webben för att kunna följa utvecklingen i varje region över tid. Skyddet ska göra det svårare att med framtida kvantdatorer läsa information som skickas i dag.",
    source: "Den 2 december 2026 uppmanade amerikanska NSA",
    context:
      "de ansvariga för USA:s nationella säkerhetssystem att påskynda övergången till postkvantkryptografi. NSA varnade för att angripare redan samlar in krypterade uppgifter för att försöka läsa dem senare.",
    scope:
      "Indexet mäter en del av den övergången. Det visar inte om en organisation uppfyller NSA:s krav.",
  },
  de: {
    title: "Warum wir das messen",
    aim: "Talva Research untersucht, welche Websites und Onlinedienste bereits Post-Quanten-Schutz nutzen. Wir testen die Verbindungen und schaffen so für jede Region eine Grundlage für spätere Vergleiche.",
    source: "Am 2. Dezember 2026 forderte die US-Sicherheitsbehörde NSA",
    context:
      "die Betreiber nationaler Sicherheitssysteme der USA auf, schneller auf Post-Quanten-Kryptografie umzustellen. Die NSA warnte, dass Angreifer schon heute verschlüsselte Daten sammeln, um sie später zu entschlüsseln.",
    scope:
      "Der Index misst einen Teil dieser Umstellung. Ob eine Organisation die Anforderungen der NSA erfüllt, lässt sich daraus nicht ableiten.",
  },
};

export function ResearchPurpose({ locale = "en" }: { locale?: PqcLocale }) {
  const ui = purpose[locale];
  return (
    <section
      id="purpose"
      aria-labelledby="purpose-heading"
      className="my-9 max-w-[70ch] space-y-3 leading-relaxed text-muted-foreground"
    >
      <h2
        id="purpose-heading"
        className="text-2xl font-semibold text-foreground"
      >
        {ui.title}
      </h2>
      <p>{ui.aim}</p>
      <p>
        <a
          className="text-primary underline underline-offset-4"
          href={advisory}
          hrefLang="en"
        >
          {ui.source}
        </a>{" "}
        {ui.context}
      </p>
      <p>{ui.scope}</p>
    </section>
  );
}
