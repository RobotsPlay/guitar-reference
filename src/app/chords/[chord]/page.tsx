import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { chordAddressName } from "@/addresses";
import { NoteList } from "@/components/note-list";
import { PageTitle } from "@/components/page-title";
import { Section } from "@/components/section";
import { chordNotes, listChords } from "@/theory";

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
  return { title: `${chord.name} chord` };
}

export default async function ChordPage({ params }: PageProps<"/chords/[chord]">) {
  const chord = await findChord(params);

  return (
    <>
      <PageTitle>{chord.name}</PageTitle>
      <Section heading="Notes">
        <NoteList notes={chordNotes(chord)} />
      </Section>
    </>
  );
}
