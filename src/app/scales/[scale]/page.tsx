import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { keyAddress, scaleAddress, scaleAddressName } from "@/addresses";
import { Hint } from "@/components/hint";
import { MentionName } from "@/components/mention-name";
import { NoteList } from "@/components/note-list";
import { PageTitle } from "@/components/page-title";
import { ScaleName } from "@/components/scale-name";
import { Section } from "@/components/section";
import { keyInWords, scaleInWords } from "@/spoken-words";
import { listScales, scaleAlias, scaleKey, scaleNotes, type Scale } from "@/theory";

// Every page is prebuilt. Any other address is not found.
export const dynamicParams = false;

export function generateStaticParams() {
  return listScales().map((scale) => ({ scale: scaleAddressName(scale) }));
}

async function findScale(params: PageProps<"/scales/[scale]">["params"]) {
  const { scale: addressName } = await params;
  return listScales().find((scale) => scaleAddressName(scale) === addressName) ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/scales/[scale]">): Promise<Metadata> {
  const scale = await findScale(params);
  const title = `${scale.name} scale`;
  const notes = scaleNotes(scale).map(({ note }) => note);
  const description = `${scaleInWords(scale)} scale. Notes: ${notes.join(", ")}`;
  return { title, description, openGraph: { title, description } };
}

/** Such as "Also called Db Dorian". */
function titleDetail(scale: Scale) {
  const alias = scaleAlias(scale);
  if (!alias) return undefined;

  return (
    <>
      Also called{" "}
      <Link href={scaleAddress(alias)}>
        <ScaleName scale={alias} />
      </Link>
    </>
  );
}

export default async function ScalePage({ params }: PageProps<"/scales/[scale]">) {
  const scale = await findScale(params);
  const { howPlayed } = scale.type;
  const { key, sharesNotes } = scaleKey(scale);

  return (
    <>
      <PageTitle detail={titleDetail(scale)}>
        <ScaleName scale={scale} />
      </PageTitle>
      <Section heading="Notes">
        <NoteList notes={scaleNotes(scale)} />
        {howPlayed && (
          <Hint>
            <p>{howPlayed}</p>
          </Hint>
        )}
      </Section>
      <Section heading="Its key">
        <p>
          <Link href={keyAddress(key.usual ?? key.item)}>
            <b>
              <MentionName mention={key} spoken={keyInWords} />
            </b>
          </Link>
          {sharesNotes ? (
            <>
              , which has the same notes as <ScaleName scale={scale} />.
            </>
          ) : (
            ", the key on the same root."
          )}
        </p>
      </Section>
    </>
  );
}
