import { chordAddress } from "@/addresses";
import { ChordName } from "@/components/chord-name";
import { LinkList } from "@/components/link-list";
import { PageTitle } from "@/components/page-title";
import { Section } from "@/components/section";
import { SpokenText } from "@/components/spoken-text";
import { noteInWords } from "@/spoken-words";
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
              text: <ChordName chord={chord} />,
            }))}
          />
        </Section>
      ))}
    </>
  );
}
