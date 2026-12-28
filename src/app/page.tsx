import { chordAddress } from "@/addresses";
import { LinkList } from "@/components/link-list";
import { PageTitle } from "@/components/page-title";
import { Section } from "@/components/section";
import { SpokenText } from "@/components/spoken-text";
import { chordInWords, noteInWords } from "@/spoken-words";
import { listChords } from "@/theory";

/** A placeholder that links to every page built so far. The lookup screen replaces it. */
export default function HomePage() {
  const chordsByRoot = Map.groupBy(listChords(), ({ root }) => root);

  return (
    <>
      <PageTitle>What do you want to play?</PageTitle>
      {[...chordsByRoot].map(([root, chords]) => (
        <Section
          key={root}
          heading={<SpokenText shown={`${root} chords`} spoken={`${noteInWords(root)} chords`} />}
        >
          <LinkList
            links={chords.map((chord) => ({
              href: chordAddress(chord),
              text: <SpokenText shown={chord.name} spoken={chordInWords(chord)} />,
            }))}
          />
        </Section>
      ))}
    </>
  );
}
