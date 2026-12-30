import { AUTOMATE } from "../../../data/guideCommands";
import type { GuidePageText, GuidePart } from "../../../types/guide";
import { rows, text } from "../blocks";

const RESULTS: readonly GuidePart[] = [
  {
    id: "json",
    title: "Results in JSON",
    blocks: [
      text(
        "On Windows and macOS, the window installs without the `bonk` command: the install script of the [download page](/install/) adds it.",
      ),
      text(
        "`--json` writes the result of a command on standard output, as one object with a `schema_version`. The log and the errors go to standard error.",
      ),
      AUTOMATE.list,
      text(
        "`bonk schema` lists the outputs described by a JSON Schema, and gives the one that is named. This one is the result of a write:",
      ),
      AUTOMATE.schema,
    ],
  },
  {
    id: "codes",
    title: "Exit codes",
    blocks: [
      rows(
        ["0", "The work is done. For a write, the drive was also read back."],
        ["1", "The operation failed: disk not found, access refused, write error."],
        ["2", "Invalid argument or setting, or `--yes` is missing."],
        ["3", "The safety filter refused the disk."],
        ["4", "The drive read back differs from the image."],
        ["5", "The operation was cancelled."],
        ["6", "The image was refused or not downloaded: hash, format, size, network."],
      ),
      text(
        "Each error message ends with a stable code. `bonk explain` gives its causes, its remedy and its exit code:",
      ),
      AUTOMATE.explain,
      text(
        "Bonk itself never asks a question: without `--yes`, it writes nothing and ends with code 2. The system can ask for its permission to write, and the script then waits for the answer: `--elevate never` prevents that.",
      ),
    ],
  },
];

const SAFETY: readonly GuidePart[] = [
  {
    id: "hash",
    title: "Require a hash",
    blocks: [
      text(
        "With a hash, Bonk checks the file before touching the drive, and refuses it with E3005 when it differs. The result then says `sha256_checked`: true.",
      ),
      AUTOMATE.hash,
      AUTOMATE.sums,
      text(
        "`--image <ID>` takes the link and the hash from the signed catalog. An https:// address requires a hash; a local file does not, and a script gives one every time.",
      ),
    ],
  },
  {
    id: "rehearse",
    title: "Rehearse without a drive",
    blocks: [
      text(
        "`--dry-run` finds the disk, applies the safety filter, analyzes the image and gives the plan. It writes nothing to the drive, but it downloads the image:",
      ),
      AUTOMATE.dryRun,
      text(
        "`--simulate` writes to a file in place of a disk, with the same steps, the same result and the same exit codes:",
      ),
      AUTOMATE.simulate,
      text(
        "A report made on another computer replays its list of disks. `--fixture` accepts reads, `--dry-run` and `--simulate`, and refuses any write to a disk:",
      ),
      AUTOMATE.capture,
      AUTOMATE.replay,
    ],
  },
];

const FOLLOW: readonly GuidePart[] = [
  {
    id: "progress",
    title: "Follow a write",
    blocks: [
      text("`--progress json` writes one JSON event per line on standard output:"),
      AUTOMATE.progress,
      rows(
        [
          "`progress`",
          "`phase` is `download`, `source`, `authorize`, `write`, `flush` or `verify`. `bytes_done` grows up to `bytes_total`, which is `null` when the size is unknown.",
        ],
        ["`result`", "Last line of a write that succeeds: the same object as `--json`."],
        ["`error`", "Last line of a write that fails: the code and the message."],
      ),
    ],
  },
  {
    id: "serve",
    title: "Drive Bonk from a program",
    blocks: [
      text(
        "`bonk serve` reads one JSON request per line on standard input, and answers on standard output with the same `id`. It first sends a `ready` event with its version. This request lists the methods:",
      ),
      AUTOMATE.serve,
      text(
        "`disk.write` takes the options of the command as `params`, and sends the same progress events, each with its `request_id`. One write runs at a time: a second request is refused with E6001, and `cancel` stops the first. `watch.start` announces the drives that are plugged in or removed.",
      ),
      text(
        "Keep standard input open until the answer: closing it cancels the write in progress and ends the service.",
      ),
    ],
  },
  {
    id: "rights",
    title: "Permission to write",
    blocks: [
      text(
        "Each write asks the system for its permission, and a request without an answer keeps the script waiting. `--elevate never` fails with E4004 in place of asking. With `write-many.sh`, several requests can appear at once, one for each drive. On Linux and FreeBSD, a script started as root through sudo or doas is not asked.",
      ),
    ],
  },
];

const SERIES: GuidePart = {
  id: "script",
  title: "Write several drives",
  blocks: [
    text(
      "Plug in the drives and read the list. Copy into `drives.txt` the identifier of each drive to erase, one per line:",
    ),
    AUTOMATE.disks,
    text(
      "Never fill this file with the whole list: a personal drive plugged in that day would be erased too. The script has no option for all the drives.",
    ),
    text(
      "`write-many.sh` needs a POSIX shell, such as the `sh` of Linux. It takes the identifier of a catalog image, the file, and the number of drives to write at once, from 1 to 99. It refuses an identifier that is absent or listed twice, then downloads the image and checks it, all before the first write.",
    ),
    text(
      "Two drives with the same serial number can have the same identifier. The script refuses an identifier that appears twice in the list of drives, at the start and again before each write: unplug the other drive.",
    ),
    AUTOMATE.script,
    AUTOMATE.run,
    text(
      "Each drive has its own `bonk` and its own file in the `results-` folder of the day, whose last line is the result or the error, unless the write was stopped. `written.txt`, in the same folder, lists the drives written and read back. The script writes every drive of the list, then ends with 0 when every one was written and read back, or with 1 when at least one failed.",
    ),
    text(
      "After Ctrl+C, the script stops the writes in progress, starts no other, waits for them to end, then exits with 130. A drive whose write was stopped is not usable: write it again.",
    ),
    text(
      "Drives on one hub share its speed: more drives at once does not always finish sooner. Label a drive only once its line says that it was written and read back.",
    ),
  ],
};

export const automateEn: GuidePageText = {
  title: "Write USB drives from a script, one or many | Bonk",
  description:
    "JSON results, exit codes, required hashes, dry runs, simulated disks, progress events, the bonk serve protocol, and a script that writes several USB drives.",
  intro:
    "The `bonk` command asks no question, gives its results in JSON and ends with a stable code. This page holds what a script can rely on, then a script that writes a list of drives that was read first.",
  parts: [...RESULTS, ...SAFETY, ...FOLLOW, SERIES],
};
