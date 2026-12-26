export const commandTextsAr: Record<string, string> = {
  "Allows non-system internal disks (stronger warning)":
    "يسمح بالأقراص الداخلية التي ليست أقراص النظام (تحذير أشد)",
  "Also offers non-system internal disks (stronger warning)":
    "يعرض أيضًا الأقراص الداخلية التي ليست أقراص النظام (تحذير أشد)",
  "Also shows disks that are excluded or hidden, with the reason":
    "يعرض أيضًا الأقراص المستبعدة أو المخفية، مع السبب",
  "Also writes the log to this file (appends)": "يكتب السجل في هذا الملف أيضًا (إلحاقًا بآخره)",
  "Burn speed as a multiple of the 1x speed of the disc, 4 for 4x; by default the drive chooses":
    "سرعة الحرق بمضاعفات السرعة 1x للقرص، و4 تعني 4x؛ والافتراضي أن يختارها المحرك",
  "Burns N discs: after each one is read back, the tray opens and the burn waits for the next blank disc [default: 1]":
    "يحرق N من الأقراص: بعد إعادة قراءة كل قرص يُفتح الدرج وينتظر الحرق القرص الفارغ التالي [الافتراضي: 1]",
  "Burns a catalog image even when it is not a disc image: its bytes are burned as a file, and the disc may not start; refused with a file":
    "يحرق صورة من الكتالوج حتى إن لم تكن صورة قرص: تُحرق بايتاتها كملف، وقد لا يبدأ القرص؛ ويُرفض مع ملف",
  "Burns an image to a blank CD, DVD or BD, then reads it back":
    "يحرق صورة على CD أو DVD أو BD فارغ، ثم يعيد قراءته",
  "Burns with the laser off: the drive runs the whole burn and writes nothing; takes a blank CD-R, CD-RW or DVD-R, without --erase and for a single copy":
    "يحرق والليزر مطفأ: ينفّذ المحرك الحرق كله ولا يكتب شيئًا؛ ويلزم CD-R أو CD-RW أو DVD-R فارغ، بدون --erase ولنسخة واحدة",
  "Catalog address (`BONK_CATALOG_URL`); its signature is checked wherever it comes from; refused with a file":
    "عنوان الكتالوج (`BONK_CATALOG_URL`)؛ يُتحقق من توقيعه أيًّا كان مصدره؛ ويُرفض مع ملف",
  "Catalog address; its signature is checked wherever it comes from":
    "عنوان الكتالوج؛ يُتحقق من توقيعه أيًّا كان مصدره",
  "Compares a disk, or the disc in an optical drive, with an image, without writing anything":
    "يقارن قرصًا، أو القرص الموجود في محرك ضوئي، بصورة، دون كتابة أي شيء",
  "Confirms like --yes, and allows an internal disk admitted by --show-internal, without asking. Never a system disk: the safety filter always wins":
    "يؤكد مثل --yes، ويسمح بقرص داخلي يقبله --show-internal، دون سؤال. ولا يسمح بقرص النظام أبدًا: مرشح الأمان يغلب دائمًا",
  "Confirms the burn: without --yes, Bonk does nothing (it never asks)":
    "يؤكد الحرق: بدون --yes لا يفعل Bonk شيئًا (فهو لا يسأل أبدًا)",
  "Confirms the repair": "يؤكد الإصلاح",
  "Confirms the write: without --yes or --force, Bonk does nothing (it never asks)":
    "يؤكد الكتابة: بدون --yes أو --force لا يفعل Bonk شيئًا (فهو لا يسأل أبدًا)",
  "Describes the burn without writing to the disc": "يصف الحرق دون الكتابة على القرص",
  "Describes what would be done, without writing to the drive; a URL is still downloaded to the cache, as the analysis needs the image":
    "يصف ما كان سيُنفَّذ، دون الكتابة على الوحدة؛ ومع ذلك يُنزَّل العنوان إلى الذاكرة المخبأة، لأن التحليل يحتاج إلى الصورة",
  "Detailed log (-v), then very detailed (-vv), on standard error":
    "سجل مفصّل (-v)، ثم مفصّل جدًا (-vv)، على خرج الخطأ القياسي",
  "Does not read the disc back after burning": "لا يعيد قراءة القرص بعد الحرق",
  "Does not read the drive back after a raw write; a Windows drive is always read back file by file":
    "لا يعيد قراءة الوحدة بعد كتابة خام؛ أما وحدة Windows فتُعاد قراءتها دائمًا ملفًا ملفًا",
  "Does not repair the backup GPT after writing": "لا يصلح GPT الاحتياطي بعد الكتابة",
  "Download directory": "مجلد التنزيل",
  "Downloads folder; by default the user's cache folder":
    "مجلد التنزيلات؛ والافتراضي مجلد الذاكرة المخبأة للمستخدم",
  "Downloads folder; by default the user's cache folder; refused with a file":
    "مجلد التنزيلات؛ والافتراضي مجلد الذاكرة المخبأة للمستخدم؛ ويُرفض مع ملف",
  "Erases a rewritable disc that holds data, then burns it":
    "يمسح قرصًا قابلًا لإعادة الكتابة يحمل بيانات، ثم يحرقه",
  "Evaluates the disk in test mode: virtual disks allowed":
    "يقيّم القرص في وضع الاختبار: الأقراص الافتراضية مسموح بها",
  "Evaluates the disk, also offering non-system internal disks":
    "يقيّم القرص، ويعرض أيضًا الأقراص الداخلية التي ليست أقراص النظام",
  "File to take as the image in a zip or 7z archive that holds several":
    "الملف الذي يُتخذ صورةً في أرشيف zip أو 7z يحتوي عدة ملفات",
  "Folder of the catalog copy; by default the user's cache folder; refused with a file":
    "مجلد نسخة الكتالوج؛ والافتراضي مجلد الذاكرة المخبأة للمستخدم؛ ويُرفض مع ملف",
  "Image file to burn; --image takes one from the catalog instead":
    "ملف الصورة المراد حرقها؛ ويأخذ --image صورة من الكتالوج بدلًا منه",
  "Image of the signed catalog (`bonk catalog list`): downloaded into the cache, checked, then burned; an image larger than the disc is refused before the download":
    "صورة من الكتالوج الموقّع (`bonk catalog list`): تُنزَّل إلى الذاكرة المخبأة، ويُتحقق منها، ثم تُحرق؛ والصورة الأكبر من القرص تُرفض قبل التنزيل",
  "Image of the signed catalog (`bonk catalog list`): the disc in an optical drive is compared with its signed size and SHA-256, and nothing is downloaded":
    "صورة من الكتالوج الموقّع (`bonk catalog list`): يُقارن القرص الموجود في محرك ضوئي بحجمها وقيمة SHA-256 الموقّعين، ولا يُنزَّل شيء",
  "Image to write: a file (.img, .iso, .gz, .xz, .zst, .bz2, .zip, .7z, .vhd, .vhdx, .qcow2, .vmdk; the format is detected from its content) or an https:// URL to download (http:// only on this computer: localhost, 127.0.0.1, [::1]), with its checksum":
    "الصورة المراد كتابتها: ملف (.img، .iso، .gz، .xz، .zst، .bz2، .zip، .7z، .vhd، .vhdx، .qcow2، .vmdk؛ ويُكشف التنسيق من محتواه) أو عنوان https:// للتنزيل (http:// على هذا الحاسوب فقط: localhost، 127.0.0.1، [::1])، مع قيمة التحقق الخاصة به",
  "JSON output, for scripts": "خرج JSON، للسكربتات",
  "Keeps one architecture, as the catalog names it (x86_64, aarch64, i686, riscv64)":
    "يُبقي معمارية واحدة، كما يسمّيها الكتالوج (x86_64، aarch64، i686، riscv64)",
  "Keeps one base of the catalog (debian, arch)": "يُبقي أساسًا واحدًا من الكتالوج (debian، arch)",
  "Keeps one desktop (gnome, kde, none)": "يُبقي سطح مكتب واحدًا (gnome، kde، none)",
  "Keeps one life cycle: lts, stable, end_of_life, archive":
    "يُبقي دورة حياة واحدة: lts، stable، end_of_life، archive",
  "Keeps one medium (usb, sd, optical)": "يُبقي وسيطًا واحدًا (usb، sd، optical)",
  "Keeps one system (ubuntu)": "يُبقي نظامًا واحدًا (ubuntu)",
  "Keeps one usage category of the catalog (office, server)":
    "يُبقي فئة استعمال واحدة من الكتالوج (office، server)",
  "Keeps only the result: no automatic progress line (`--progress json` still applies), and only errors in the log":
    "يُبقي النتيجة فقط: بلا سطر تقدّم تلقائي (يبقى `--progress json` ساريًا)، ولا يظهر في السجل إلا الأخطاء",
  "Keeps the images that start from this disk, or that burn to the disc of this optical drive and fit on it (identifiers: `bonk list`)":
    "يُبقي الصور التي تبدأ من هذا القرص، أو التي تُحرق على قرص هذا المحرك الضوئي ويتسع لها (المعرّفات: `bonk list`)",
  "Keeps the images whose system or image name holds every word, any case or accent (kubuntu)":
    "يُبقي الصور التي يحتوي اسم نظامها أو اسمها كل الكلمات، بلا تمييز بين الأحرف الكبيرة والصغيرة ولا علامات التشكيل (kubuntu)",
  "Lists kept images, unfinished downloads included":
    "يعرض الصور المحفوظة، بما فيها التنزيلات غير المكتملة",
  "Lists the disks Bonk can write to, then, on Linux and in Termux, the optical drives with the disc each one holds (read only)":
    "يعرض الأقراص التي يمكن لـ Bonk الكتابة عليها، ثم في Linux وفي Termux المحركات الضوئية مع القرص الموجود في كل منها (للقراءة فقط)",
  "Lists the images of the signed catalog": "يعرض صور الكتالوج الموقّع",
  "Log format: text, or one JSON event per line [possible values: text, json]":
    "تنسيق السجل: نص، أو حدث JSON واحد في كل سطر [القيم الممكنة: text, json]",
  "Logs each block access (offset, duration, checksum), `=metadata` by default; `=data` adds the first bytes, for an image file only":
    "يسجّل كل وصول إلى الكتل (الموضع، المدة، المجموع)، والافتراضي `=metadata`؛ ويضيف `=data` البايتات الأولى، لملف صورة فقط",
  "Missing rights to unmount the disc: auto (asks the system) or never (the caller's rights only)":
    "الصلاحيات الناقصة لإلغاء تحميل القرص: auto (يطلبها من النظام) أو never (صلاحيات من يشغّل الأمر فقط)",
  "Missing rights: auto (asks the system) or never (the caller's rights only)":
    "الصلاحيات الناقصة: auto (يطلبها من النظام) أو never (صلاحيات من يشغّل الأمر فقط)",
  "Name to keep a downloaded address under, when the address does not end with it (a share link)":
    "الاسم الذي يُحفظ به العنوان المنزَّل، حين لا ينتهي العنوان به (رابط مشاركة)",
  "Never opens the window: without a command, shows help and fails, for scripts":
    "لا يفتح النافذة أبدًا: بدون أمر يعرض المساعدة وينتهي بالفشل، للسكربتات",
  "No color in the help and usage errors": "بلا ألوان في المساعدة وفي أخطاء الاستعمال",
  "Order: system, released, name, size": "الترتيب: system، released، name، size",
  "Partition table of a Windows drive: mbr boots in BIOS and UEFI (up to 2 TiB), gpt in UEFI only [default: mbr] [possible values: gpt, mbr]":
    "جدول التقسيم لوحدة Windows: يقلع mbr في BIOS وUEFI (حتى 2 TiB)، ويقلع gpt في UEFI فقط [الافتراضي: mbr] [القيم الممكنة: gpt, mbr]",
  "Progress: auto, json (one event per line) or none":
    "التقدّم: auto أو json (حدث واحد في كل سطر) أو none",
  "Published SHA-256 checksum of this file: checked before burning":
    "قيمة SHA-256 المنشورة لهذا الملف: يُتحقق منها قبل الحرق",
  "Published SHA-256 checksum of this file: checked before touching the drive":
    "قيمة SHA-256 المنشورة لهذا الملف: يُتحقق منها قبل أن تُمس الوحدة",
  "Published checksum file (SHA256SUMS), path or https:// URL: the checksum is looked up by image name":
    "ملف القيم المنشور (SHA256SUMS)، مسار أو عنوان https://: يُبحث عن القيمة باسم الصورة",
  "Reference image; required for a disk, replaced by --image for a disc of the catalog":
    "الصورة المرجعية؛ مطلوبة لوحدة تخزين، ويحل --image محلها لقرص ضوئي من الكتالوج",
  "Removes kept images, or only the one with the given hash; a URL will be downloaded again at the next write":
    "يزيل الصور المحفوظة، أو الصورة ذات القيمة المعطاة فقط؛ وسيُنزَّل العنوان من جديد عند الكتابة التالية",
  "Repairs the GPT of a disk or image": "يصلح GPT لقرص أو لصورة",
  "Replays a captured listing (`bonk diagnose --capture`) instead of reading this system: reading, `--dry-run` and `--simulate` only, never writes to a disk":
    "يعيد استعمال قائمة ملتقطة (`bonk diagnose --capture`) بدلًا من قراءة هذا النظام: للقراءة و`--dry-run` و`--simulate` فقط، ولا يكتب على قرص أبدًا",
  "Result as JSON": "النتيجة بتنسيق JSON",
  "SHA-256 of the one image to remove; without it, all are removed":
    "قيمة SHA-256 للصورة الوحيدة المراد إزالتها؛ وبدونها تُزال كل الصور",
  "Says what would be removed, without removing anything": "يبيّن ما كان سيُزال، دون إزالة أي شيء",
  "Says whether anything needs repair, without writing anything":
    "يبيّن هل يحتاج شيء إلى الإصلاح، دون كتابة أي شيء",
  "Sends all network traffic through this proxy instead of the `proxy` setting (`BONK_PROXY`, `bonk config set proxy`): socks5h://, http:// or https://, user:password@ allowed; socks5h:// for Tor. Never falls back to a direct connection":
    "يرسل كل حركة الشبكة عبر هذا الوكيل بدلًا من الإعداد `proxy` (`BONK_PROXY`، `bonk config set proxy`): socks5h:// أو http:// أو https://، ويُقبل user:password@؛ واستعمل socks5h:// مع Tor. لا يلجأ إلى اتصال مباشر أبدًا",
  "Shows each step and the end in the system's notifications (Linux, Windows)":
    "يعرض كل خطوة والنهاية في إشعارات النظام (Linux، Windows)",
  "Shows the details of a disk (read only)": "يعرض تفاصيل قرص (للقراءة فقط)",
  "Size of the target image created by --simulate (decimal or 0x...); by default the source image's size when raw":
    "حجم الصورة الهدف التي ينشئها --simulate (عشري أو 0x...)؛ والافتراضي حجم الصورة المصدر إذا كانت خامًا",
  "Stable disk identifier (see `bonk list --all`), its path (`/dev/sdb`), an image file or its https:// address":
    "المعرّف الثابت للقرص (انظر `bonk list --all`)، أو مساره (`/dev/sdb`)، أو ملف صورة أو عنوانه https://",
  "Stable disk identifier (see `bonk list`); with --simulate, path of the target image file":
    "المعرّف الثابت للقرص (انظر `bonk list`)؛ ومع --simulate، مسار ملف الصورة الهدف",
  "Stable identifier of the disk or of the optical drive (see `bonk list`); with --simulate, path of the target image file":
    "المعرّف الثابت للقرص أو للمحرك الضوئي (انظر `bonk list`)؛ ومع --simulate، مسار ملف الصورة الهدف",
  "Stable identifier of the optical drive (see `bonk list`)":
    "المعرّف الثابت للمحرك الضوئي (انظر `bonk list`)",
  "Test mode: allows virtual disks": "وضع الاختبار: يسمح بالأقراص الافتراضية",
  "Test mode: allows virtual disks (loop, zram, virtual machine)":
    "وضع الاختبار: يسمح بالأقراص الافتراضية (loop، zram، آلة افتراضية)",
  "The target is an image file (created if missing, with --size), not a disk: replays the operation without hardware":
    "الهدف ملف صورة (يُنشأ إن لم يوجد، مع --size) لا قرص: يعيد تنفيذ العملية دون عتاد",
  "Writes a catalog image even where it does not start from a drive: its bytes are written as they are, and the drive may not start; refused with a file":
    "يكتب صورة من الكتالوج حتى إن لم تكن تبدأ من وحدة: تُكتب بايتاتها كما هي، وقد لا تبدأ الوحدة؛ ويُرفض مع ملف",
  "Writes an image of the signed catalog (bonk catalog list): link and hash come from it":
    "يكتب صورة من الكتالوج الموقّع (bonk catalog list): الرابط والقيمة يأتيان منه",
  "Writes an image to a disk, then verifies it (`--simulate`: to an image file)":
    "يكتب صورة على قرص، ثم يتحقق منها (`--simulate`: على ملف صورة)",
  "auto: analyzes the image, extracts a Windows ISO and refuses what would not boot; raw: writes the bytes as they are; extract: requires a Windows ISO; hybrid: makes a DVD-only ISO start from the drive":
    "auto: يحلل الصورة، ويستخرج ملف ISO الخاص بـ Windows، ويرفض ما لا يقلع؛ raw: يكتب البايتات كما هي؛ extract: يشترط ملف ISO الخاص بـ Windows؛ hybrid: يجعل ملف ISO المخصص لـ DVD فقط يبدأ من الوحدة",
};
