import { chordAddress } from "@/addresses";
import { LinkList } from "@/components/link-list";
import { PageTitle } from "@/components/page-title";
import { Section } from "@/components/section";
import { listChords } from "@/theory";

/** A placeholder that links to every page built so far. The lookup screen replaces it. */
export default function HomePage() {
  const chordLinks = listChords().map((chord) => ({
    href: chordAddress(chord),
    text: chord.name,
  }));

  return (
    <>
      <PageTitle>What do you want to play?</PageTitle>
      <Section heading="Chords">
        <LinkList links={chordLinks} />
      </Section>
    </>
  );
}
