import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { chordAddress, chordAddressName } from "@/addresses";
import { ChordCharts } from "@/components/chord-charts";
import { ChordName } from "@/components/chord-name";
import { NoteList } from "@/components/note-list";
import { PageTitle } from "@/components/page-title";
import { Section } from "@/components/section";
import { chordInWords } from "@/spoken-words";
import { chordAlias, chordNotes, chordShapes, listChords, type Chord } from "@/theory";

// Every page is prebuilt. Any other address is not found.
export const dynamicParams = false;

export function generateStaticParams() {
  return listChords().map((chord) => ({ chord: chordAddressName(chord) }));
}

async function findChord(params: PageProps<"/chords/[chord]">["params"]) {
  const { chord: addressName } = await params;
  return listChords().find((chord) => chordAddressName(chord) === addressName) ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/chords/[chord]">): Promise<Metadata> {
  const chord = await findChord(params);
  const title = `${chord.name} chord`;
  const notes = chordNotes(chord).map(({ note }) => note);
  const description = `${chordInWords(chord)}. Notes: ${notes.join(", ")}`;
  return { title, description, openGraph: { title, description } };
}

/** Such as "Major 7th, also called Gbmaj7". A type that is a word is already named in full. */
function titleDetail(chord: Chord) {
  const fullName = chord.type.symbolIsWord ? "" : chord.type.name;
  const alias = chordAlias(chord);
  if (!alias) return fullName;

  return (
    <>
      {fullName ? `${fullName}, also called ` : "Also called "}
      <Link href={chordAddress(alias)}>
        <ChordName chord={alias} />
      </Link>
    </>
  );
}

export default async function ChordPage({ params }: PageProps<"/chords/[chord]">) {
  const chord = await findChord(params);
  const shapes = chordShapes(chord);

  return (
    <>
      <PageTitle detail={titleDetail(chord)}>
        <ChordName chord={chord} />
      </PageTitle>
      {shapes.length > 0 && <ChordCharts shapes={shapes} />}
      <Section heading="Notes">
        <NoteList notes={chordNotes(chord)} />
      </Section>
    </>
  );
}
