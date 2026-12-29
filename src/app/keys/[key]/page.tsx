import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { keyAddress, keyAddressName, scaleAddress } from "@/addresses";
import { ChordBoxes } from "@/components/chord-boxes";
import { KeyName } from "@/components/key-name";
import { LinkRows } from "@/components/link-rows";
import { MentionName } from "@/components/mention-name";
import { PageTitle } from "@/components/page-title";
import { Section } from "@/components/section";
import { SpokenText } from "@/components/spoken-text";
import { Subsection } from "@/components/subsection";
import { WithSideColumn } from "@/components/with-side-column";
import { keyInWords, noteInWords, scaleInWords } from "@/spoken-words";
import {
  keyAlias,
  keyChords,
  keyNotes,
  keyScales,
  listKeys,
  relatedKeys,
  type Key,
  type Mention,
  type RelatedKey,
  type Scale,
} from "@/theory";

// Every page is prebuilt. next.config.ts redirects other names for these keys, such as G# major,
// and any other address is not found.
export const dynamicParams = false;

export function generateStaticParams() {
  return listKeys().map((key) => ({ key: keyAddressName(key) }));
}

async function findKey(params: PageProps<"/keys/[key]">["params"]) {
  const { key: addressName } = await params;
  return listKeys().find((key) => keyAddressName(key) === addressName) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/keys/[key]">): Promise<Metadata> {
  const key = await findKey(params);
  const title = `${key.name} key`;
  const description = `${keyInWords(key)} key. Notes: ${keyNotes(key).join(", ")}`;
  return { title, description, openGraph: { title, description } };
}

/** Such as "Also called Gb major". */
function titleDetail(key: Key) {
  const alias = keyAlias(key);
  if (!alias) return undefined;

  return (
    <>
      Also called{" "}
      <Link href={keyAddress(alias)}>
        <KeyName of={alias} />
      </Link>
    </>
  );
}

const relationships: Record<RelatedKey["relationship"], string> = {
  relative: "Relative, same notes",
  parallel: "Parallel, same root",
  "fifth up": "A fifth up, one note different",
  "fifth down": "A fifth down, one note different",
};

function scaleRow(scale: Mention<Scale>) {
  return {
    href: scaleAddress(scale.usual ?? scale.item),
    text: <MentionName mention={scale} spoken={scaleInWords} />,
  };
}

export default async function KeyPage({ params }: PageProps<"/keys/[key]">) {
  const key = await findKey(params);
  const notes = keyNotes(key);
  const { triads, sevenths, fromHarmonicMinor } = keyChords(key);
  const { onSameRoot, modes } = keyScales(key);

  return (
    <>
      <PageTitle
        detail={titleDetail(key)}
        notes={
          <SpokenText
            shown={notes.join(" ")}
            spoken={`Notes: ${notes.map(noteInWords).join(", ")}`}
          />
        }
      >
        <KeyName of={key} />
      </PageTitle>
      <WithSideColumn
        side={
          <>
            <Section heading="Scales">
              <LinkRows rows={onSameRoot.map(scaleRow)} />
              {modes.length > 0 && (
                <Subsection
                  heading={
                    <>
                      Modes, same notes as <KeyName of={key} />
                    </>
                  }
                >
                  <LinkRows rows={modes.map(scaleRow)} />
                </Subsection>
              )}
            </Section>
            <Section heading="Related keys">
              <LinkRows
                rows={relatedKeys(key).map(({ relationship, key: related }) => ({
                  href: keyAddress(related.usual ?? related.item),
                  text: <MentionName mention={related} spoken={keyInWords} />,
                  detail: relationships[relationship],
                }))}
              />
            </Section>
          </>
        }
      >
        <Section heading="Chords in the key">
          <Subsection heading="Triads">
            <ChordBoxes chords={triads} />
          </Subsection>
          <Subsection heading="Sevenths">
            <ChordBoxes chords={sevenths} />
          </Subsection>
          {fromHarmonicMinor.length > 0 && (
            <Subsection heading="From harmonic minor">
              <ChordBoxes chords={fromHarmonicMinor} />
            </Subsection>
          )}
        </Section>
      </WithSideColumn>
    </>
  );
}
