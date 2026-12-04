import { readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

try {
  const sourceBytes = readFileSync(new URL("./sentence.txt", import.meta.url));
  const source = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(sourceBytes);
  const sentence = source.slice(0, -1);

  if (
    !source.endsWith("\n") ||
    sentence.trim().length === 0 ||
    [...sentence].length > 200 ||
    /[\p{Cc}\p{Cf}\u2028\u2029]/u.test(sentence)
  ) {
    throw new Error(
      "sentence.txt must contain one nonempty line of at most 200 Unicode code points, no embedded controls or line separators, and exactly one final LF.",
    );
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0) {
      throw new Error(
        "MAKEFUN_OUTPUT_DIR is set but empty; supply an existing output directory.",
      );
    }

    if (!statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    writeFileSync(join(outputDirectory, "entry.txt"), sourceBytes);
  }

  process.stdout.write(sourceBytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the sentence: ${detail}\n`);
  process.exitCode = 1;
}
