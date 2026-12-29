import { chordAddress, keyAddress, scaleAddress } from "@/addresses";
import { ChordName } from "@/components/chord-name";
import { KeyName } from "@/components/key-name";
import { LinkList } from "@/components/link-list";
import { PageTitle } from "@/components/page-title";
import { ScaleName } from "@/components/scale-name";
import { Section } from "@/components/section";
import { SpokenText } from "@/components/spoken-text";
import { noteInWords } from "@/spoken-words";
import { listChords, listKeys, listScales } from "@/theory";

/** A placeholder that links to every page built so far. The lookup screen replaces it. */
export default function HomePage() {
  const scalesByRoot = Map.groupBy(listScales(), ({ root }) => root);
  const groups = [...Map.groupBy(listChords(), ({ root }) => root)].flatMap(([root, chords]) => [
    {
      root,
      kind: "chords",
      links: chords.map((chord) => ({
        href: chordAddress(chord),
        text: <ChordName chord={chord} />,
      })),
    },
    {
      root,
      kind: "scales",
      links: (scalesByRoot.get(root) ?? []).map((scale) => ({
        href: scaleAddress(scale),
        text: <ScaleName scale={scale} />,
      })),
    },
  ]);

  return (
    <>
      <PageTitle>What do you want to play?</PageTitle>
      <Section heading="Keys">
        <LinkList
          links={listKeys().map((key) => ({
            href: keyAddress(key),
            text: <KeyName of={key} />,
          }))}
        />
      </Section>
      {groups
        .filter(({ links }) => links.length > 0)
        .map(({ root, kind, links }) => (
          <Section
            key={`${root} ${kind}`}
            heading={
              <SpokenText shown={`${root} ${kind}`} spoken={`${noteInWords(root)} ${kind}`} />
            }
          >
            <LinkList links={links} />
          </Section>
        ))}
    </>
  );
}
