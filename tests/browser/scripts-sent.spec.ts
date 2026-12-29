import { expect, test } from "@playwright/test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/** The scripts in part of the finished build, as one text. */
function scriptsIn(folder: string): string {
  return readdirSync(folder, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".js"))
    .map((file) => readFileSync(join(folder, file), "utf8"))
    .join("\n");
}

test("the shape file is never in a script sent to the browser", () => {
  test.skip(
    test.info().project.name !== "phone",
    "It reads files, so the screen size is no matter.",
  );

  // Frets of three shapes: C and F major barres, and an added power chord.
  const shapes = [/\[8,10,10,9,8,8\]/, /\[1,3,3,2,1,1\]/, /\b3,5,5,\w+,\w+\]/];
  // The server's scripts do have them, so this would notice if the build wrote them another way.
  const [onServer, sent] = [scriptsIn(".next/server"), scriptsIn(".next/static")];
  for (const shape of shapes) {
    expect(shape.test(onServer), `${shape} on the server`).toBe(true);
    expect(shape.test(sent), `${shape} sent to the browser`).toBe(false);
  }
});
