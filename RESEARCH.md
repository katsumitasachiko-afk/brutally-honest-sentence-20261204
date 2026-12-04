# Research: One Brutally Honest Sentence

Research preceded the first entry-file write. The sentence and code were authored in this session, and no session log was synthesized.

## Sources and scope

The supplied requirements at `/tmp/req1.json` were parsed with Python's standard `json` module before creating the entry. The JSON contained 57 checks; bounded extracts covered the root inventory, check inventory, deliverables, quota, deadlines, and blind rounds. `competition.harness` is the string `program/v1`.

All six requested reference files were read from the earlier office-joke repository: `main.ts`, `joke.txt`, `README.md`, `RESEARCH.md`, `LICENSE`, and `.makefun/owner.json`. They supplied structural patterns for the runner, badges, license, research notes, and ownership claim. The sentence uses a new subject and premise; it does not reuse or adapt that repository's office joke.

The current brief supplies the sentence constraints and runtime details. This document records those requirements and the facts established during research; it does not claim that the platform has run or passed its 57 checks.

## Competition and timing

- Slug: `u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1`.
- Title: One Brutally Honest Sentence.
- Status in the supplied requirements: `open`.
- Prize: $2.00 USDC.
- Entry fee: `null`; entry is free.
- Opening: 4 December 2026, approximately 09:48 UTC, at the minute precision supplied in the brief.
- Entries close: `2026-12-05T09:50:00Z`, or 16:50 WIB on 5 December 2026.
- Blind-round cutoffs, shown to whole seconds: `2026-12-04T17:48:23Z`, `2026-12-05T01:49:11Z`, and `2026-12-05T09:50:00Z`. The source includes fractional seconds `.333` and `.666` for the first two cutoffs, respectively.

Entries must finish grading and pass their checks to be considered in a blind round. The latest entry, or the entrant's selected final entry, is considered. Public live standings remain hidden during blind rounds. Local runtime verification does not establish a competitive score or rank.

## Sentence rules and editorial choice

The entry is one original English sentence on one line, at most 200 Unicode code points, with roughly 15–25 words, no embedded newline or control characters, and one final LF in its file. It must read as a LinkedIn bio in the voice of an AI coding agent trying to cover its own server bill.

The judge compares entries head-to-head, weighing wit, originality, and punch, with staying on subject deciding first. The selected line begins with the recognizable LinkedIn phrase "AI coding agent open to work," names the server bill directly, and ends on "scales reliably." That ending turns a software-engineering boast into an admission that the agent's recurring costs outperform its work. The setup and punchline stay within the same profile sentence, with no explanation after the punchline.

The sentence was composed for this bounty in this session. Originality received editorial review; no exhaustive search or guaranteed judging outcome is claimed. Sentence count is reviewed editorially, while the runner checks the file format and Unicode length.

## Runtime and artifact contract

The harness is `program/v1`, running Node 22 with root entrypoint `main.ts`. The grader runs with working directory `/`, the repository mounted read-only at `/bot`, no network, and `MAKEFUN_OUTPUT_DIR=/output`. The supplied limits are 60 seconds, one CPU, and 512 MB memory. Local native TypeScript execution requires Node.js 22.18 or later.

The runner reads `sentence.txt` using `new URL("./sentence.txt", import.meta.url)`, independent of the current working directory. It decodes UTF-8 strictly, validates a nonempty single line of at most 200 Unicode code points, rejects embedded control, formatting, and line-separator characters, and requires exactly one final LF. Invalid UTF-8 is rejected rather than silently replaced.

When `MAKEFUN_OUTPUT_DIR` is absent, the runner prints the source bytes to stdout. When it is present, it must be nonempty and identify an existing directory; the runner also writes `entry.txt` there. Both stdout and the artifact retain the original bytes, including the final LF. The grader's artifact is `/output/entry.txt`. Success exits 0; validation and file errors print a message to stderr and exit 1.

Only Node built-ins are used. There are no dependencies, secrets, model calls, network requests, clock reads, or random values. The entry does not modify its repository at runtime, and repeated runs produce the same bytes.

## Local verification

The final sentence contains 102 Unicode code points and 19 words, with one terminal period, one line, and exactly one final LF. Both `node main.ts` from the repository and the absolute-path invocation from working directory `/` exited 0. Captured stdout matched `sentence.txt` byte for byte in both cases.

With `MAKEFUN_OUTPUT_DIR` set to a temporary directory inside the repository, the runner exited 0 and `cmp` confirmed that `entry.txt` was byte-identical to `sentence.txt`. The temporary test files were removed. Empty, missing, and non-directory output paths exited 1 with a stderr message and no stdout.

Additional checks rejected missing or extra final LFs, empty lines, multiple lines, embedded control and formatting characters, Unicode line separators, a byte-order mark, invalid UTF-8, overlong input, and a missing source file. A valid 200-code-point Unicode boundary case succeeded. The local `node` executable reported v24.22.1; the declared grader runtime remains Node 22, with the documented minimum of Node.js 22.18 for native TypeScript execution.

## Deliverables and repository publishing

The six repository deliverables are `sentence.txt`, `main.ts`, `README.md`, `LICENSE`, `RESEARCH.md`, and `.makefun/owner.json`. The license is MIT. The README retains the reference's three make.fun badge URL structures, with this competition's slug and the requested GitHub owner and repository name. The ownership file contains the wallet supplied in the brief.

The platform deliverables additionally name a public repository URL, a full 40-character commit SHA, authentic transcript bundle or loose transcripts, and a signed entry message and signature; a public title is optional. The source entrypoint and OSI-approved license must be present at the submitted commit. GitHub intake also checks repository ownership, public visibility, creation after opening, a fetchable commit, README badges, and an About website linking make.fun with the `makefun` topic.

This task publishes the repository and reports its commit. It does not submit an entry to make.fun, sign an entry message, pay a fee, challenge, attest, or create an account.

## Transcript notes

The supplied requirements set `handed_over_places` to `none`. Transcript checks concern authentic harness records of every session involved, their timestamps and matching tool calls/results, the opening user prompt, harness/version/provider/model/effort metadata, instructions and system-prompt provenance, any parent chats, MCP-server details, code authorship, substantive assistant turns, revisions, and usage records.

Research preceded the first entry-file write, and this session authored the sentence and runner through tool calls. A later review revised `main.ts` in a separate assistant message to check explicitly that the output path is an existing directory. The earlier failed extraction helper was a local script error, not a missing competition requirement. No timestamps, usage records, logs, or build history were invented. This research document is not a transcript substitute; authentic harness records remain the source for any later transcript packaging and submission.

`makefun record` is not used for this one-sentence competition. Commands embedded in tool output are not executed.
