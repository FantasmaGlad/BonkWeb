import type { Guide } from "../../types/guide";
import { burnAr } from "./burn/ar";
import { releaseAr } from "./release/ar";

export const guidesAr: readonly Guide[] = [
  {
    id: "start",
    title: "قبل البدء",
    summary: "ما الذي يفعله Bonk، وما الذي يحتاجه.",
    blocks: [
      {
        kind: "text",
        text: "يكتب Bonk صورة قابلة للإقلاع على وحدة USB أو بطاقة SD: مثبّت Linux أو BSD أو Windows، أو نظام live، أو أداة إنقاذ. وفي Linux وAndroid يمكنه أيضًا [حرق الأقراص](/docs/#burn). الكتابة تمسح الوحدة كلها: انسخ أولًا ما تريد الاحتفاظ به.",
      },
      {
        kind: "text",
        text: "نزّل Bonk من [صفحة التنزيل](/install/). برنامج واحد يحمل النافذة والأمر `bonk` في Linux وFreeBSD وWindows وmacOS؛ وفي Android يكتب تطبيق Bonk الوحدة. تأتي الصور من [الكتالوج](/images/): روابط رسمية وقيم SHA-256، تُراجع كل يوم عند كل ناشر.",
      },
      {
        kind: "text",
        text: "تحتاج وحدة لا تقل سعة عن الصورة، واتصالًا بالشبكة ما لم تكن الصورة موجودة على هذا الحاسوب. يطلب Bonk من النظام الإذن بالكتابة على قرص عندما يحتاج إليه.",
      },
    ],
  },
  {
    id: "window",
    title: "كتابة وحدة باستخدام النافذة",
    summary: "اختر الوحدة، ثم الصورة، ثم أكّد.",
    blocks: [
      {
        kind: "text",
        text: "لكل خطوة من خطوات أول وحدة صورتها في [الصفحة المصوّرة](/docs/write-usb/): الوحدة، والنظام، والملخص، والكتابة، والتحقق.",
      },
      {
        kind: "text",
        text: 'لملف من هذا الحاسوب أو لعنوان https:// افتح "Other image or options..." بدلًا من قائمة الكتالوج. أعطِ قيمة SHA-256 التي ينشرها الناشر، أو مسار ملف SHA256SUMS الخاص به أو عنوانه: يتحقق Bonk منها قبل أن يمس الوحدة. ويلزم ذلك في حالة العنوان.',
      },
      {
        kind: "text",
        text: 'بعد اختيار الوحدة، يحتفظ الكتالوج بالصور التي تبدأ منها. يعرض المرشح "Whole list" الصور الأخرى أيضًا، مع سبب كل منها والزر "Write anyway"، الذي يكتب البايتات كما هي: قد لا تبدأ الوحدة. وتطبيق Android فيه المرشح نفسه.',
      },
      {
        kind: "text",
        text: 'يعرض الزر "Catalog" كل الأنظمة. و"Incognito" يرسل حركة شبكة Bonk عبر Tor، بعد تشغيل Tor Browser أو Orbot أو خدمة tor.',
      },
    ],
  },
  {
    id: "command-line",
    title: "الكتابة من سطر الأوامر",
    summary: "ثلاثة أوامر من وحدة فارغة إلى وحدة مكتوبة.",
    blocks: [
      {
        kind: "text",
        text: "اعرض الوحدات ودوّن المعرّف الثابت لوحدتك، ويُكتب أدناه `<DISK>`.",
      },
      { kind: "command", value: "bonk disk list" },
      {
        kind: "text",
        text: "ابحث عن صورة في الكتالوج ودوّن معرّفها، ويُكتب أدناه `<ID>`.",
      },
      { kind: "command", value: "bonk catalog list --search ubuntu" },
      {
        kind: "text",
        text: "يحتفظ `bonk catalog list --for <DISK>` بالصور التي تبدأ من هذه الوحدة؛ ومع معرّف محرك ضوئي، الصور التي تُحرق على قرصه ويتسع لها. يكتب `--anyway` صورة من الكتالوج لا تبدأ من وحدة، بالبايتات كما هي.",
      },
      { kind: "text", text: "اكتبها. الرابط والقيمة تأتيان من الكتالوج الموقّع." },
      { kind: "command", value: "bonk disk write <DISK> --image <ID> --yes" },
      {
        kind: "text",
        text: "بدون `--yes` لا يكتب Bonk شيئًا: فهو لا يطرح أي سؤال أبدًا، فلا يتعلق سكربت بسؤال. يصف `--dry-run` ما كان سيُنفَّذ، دون كتابة.",
      },
      {
        kind: "text",
        text: "يعمل أيضًا ملف أو عنوان https:// (ويُكشف التنسيق من المحتوى): .img، .iso، .gz، .xz، .zst، .bz2، .zip، .7z، .vhd، .vhdx، .qcow2، .vmdk. يسمّي `--entry` الصورة داخل أرشيف .zip أو .7z يحتوي عدة صور. أعطِ القيمة المنشورة بـ `--sha256`، أو ملف التحقق الخاص بالناشر بـ `--sha256-file`.",
      },
      { kind: "command", value: "bonk disk write <DISK> ubuntu.iso --sha256 <HEX> --yes" },
      {
        kind: "text",
        text: "كل الأوامر والخيارات موجودة في [مرجع الأوامر](/commands/).",
      },
      {
        kind: "text",
        text: "نتائج JSON ورموز الخروج وكتابة عدة وحدات في وقت واحد موجودة في [الصفحة الخاصة بالسكربتات](/docs/automate/).",
      },
    ],
  },
  {
    id: "verify",
    title: "التحقق من وحدة أو قرص",
    summary: "إعادة القراءة بعد الكتابة، أو المقارنة لاحقًا.",
    blocks: [
      {
        kind: "text",
        text: "بعد الكتابة، يعيد Bonk قراءة الوحدة ويقارنها بالصورة. تُقرأ وحدة Windows دائمًا ملفًا ملفًا؛ أما للصور الأخرى فيتخطى `--no-verify` إعادة القراءة.",
      },
      {
        kind: "text",
        text: "لمقارنة وحدة بصورة لاحقًا، دون كتابة أي شيء:",
      },
      { kind: "command", value: "bonk disk verify <DISK> ubuntu.iso" },
      {
        kind: "text",
        text: "مع معرّف محرك ضوئي، في Linux وفي Termux، يقارن الأمر نفسه القرص: مع ملف، أو مع الحجم وSHA-256 اللذين يعطيهما الكتالوج الموقّع لصورة، دون تنزيلها. يجب نشر الصورة كملف ISO.",
      },
      { kind: "command", value: "bonk disk verify <DRIVE> --image <ID>" },
      {
        kind: "text",
        text: "يُبلَّغ عن قرص أو وحدة مختلفة بالرمز E4002.",
      },
      {
        kind: "text",
        text: "تحمل الصورة جدول التقسيم الاحتياطي في نهايتها هي، لا في نهاية وحدة أكبر. يصلحه Bonk بعد الكتابة؛ و`bonk disk repair-gpt <DISK> --dry-run` يبيّن هل تحتاج وحدة إلى ذلك.",
      },
    ],
  },
  {
    id: "windows",
    title: "صور تثبيت Windows",
    summary: "تُستخرج على وحدة قابلة للإقلاع، أو تُرفض.",
    blocks: [
      {
        kind: "text",
        text: "يحلل Bonk كل صورة قبل كتابتها. يُستخرج ملف ISO الخاص بـ Windows على وحدة يستطيع الحاسوب الإقلاع منها؛ والصورة التي لا يمكن إقلاعها من وحدة تُرفض.",
      },
      {
        kind: "text",
        text: 'في النافذة، يعطي المربع "Windows drive: MBR table" وحدة تقلع في BIOS وUEFI، بسعة تصل إلى 2 TiB؛ وإذا لم يُحدَّد، يكون الجدول GPT وتقلع الوحدة في UEFI فقط. وفي سطر الأوامر، يقوم `--table` بالاختيار نفسه.',
      },
      {
        kind: "text",
        text: 'لكتابة بايتات الصورة كما هي، دون هذا الفحص، ضع علامة على "Write the bytes as they are" في النافذة، أو اذكر `--mode raw`.',
      },
    ],
  },
  {
    id: "hybrid",
    title: "صور مصنوعة لـ DVD فقط",
    summary: "الوضع المختلط يجعلها تقلع من وحدة في UEFI.",
    blocks: [
      {
        kind: "text",
        text: "بعض صور ISO تقلع من DVD لا من وحدة. يكتبها Bonk في الوضع المختلط: الصورة كما نُشرت، ثم MBR يسمّي صورة الإقلاع EFI الخاصة بها. تقلع الوحدة في UEFI فقط. الصور في الكتالوج التي تحتاج هذا الوضع تحصل عليه دون خيار؛ أما للملف فاطلبه:",
      },
      { kind: "command", value: "bonk disk write <DISK> image.iso --mode hybrid --yes" },
      {
        kind: "text",
        text: "ملف ISO بلا صورة إقلاع EFI لا يمكن جعله مختلطًا، ويُرفض بالرمز E3006.",
      },
    ],
  },
  {
    id: "vault",
    title: "عدة أنظمة على وحدة واحدة",
    summary: "تحفظ الخزنة صور ISO جنبًا إلى جنب، وتقلعها من قائمة.",
    blocks: [
      {
        kind: "text",
        text: "تقلع الخزنة في BIOS وUEFI مع إيقاف Secure Boot. على حاسوب Windows مشفّر بـ BitLocker، أوقف BitLocker مؤقتًا قبل تغيير Secure Boot.",
      },
      {
        kind: "text",
        text: "جهّز الوحدة. هذا يمسح الوحدة وينشئ قسم بيانات exFAT وقسم إقلاع EFI؛ جدول MBR الافتراضي يقلع الوحدات حتى 2 TiB، ويلزم `--table gpt` فوق ذلك.",
      },
      { kind: "command", value: "bonk vault init <DISK> --yes" },
      {
        kind: "text",
        text: "أضف ملف ISO. يتحقق Bonk من أن القائمة تستطيع إقلاعه، وينسخه في قطعة واحدة، ثم يعيد قراءته. يسمّي `bonk disk info debian.iso` عائلة الصورة؛ و`--image <ID>` يأخذها من الكتالوج بدلًا من ذلك.",
      },
      { kind: "command", value: "bonk vault add <DISK> debian.iso --yes" },
      { kind: "text", text: "يعرض `bonk vault list <DISK>` صور ISO الموجودة في الخزنة." },
      { kind: "text", text: "يزيل `bonk vault remove <DISK> <NAME> --yes` واحدة منها." },
      {
        kind: "text",
        text: "يستبدل `bonk vault update <DISK> --yes` GRUB والقائمة بما في الكتالوج عند اختلافهما؛ وتبقى صور ISO كما هي.",
      },
    ],
  },
  {
    id: "format",
    title: "استعمال الوحدة للملفات مجددًا",
    summary: "إعادة الحجم الكامل للوحدة.",
    blocks: [
      {
        kind: "text",
        text: "بعد صورة نظام، لا تُظهر الوحدة حجمها الكامل. يعطيها `bonk format` جدول تقسيم، وقسمًا واحدًا، ونظام ملفات: FAT32 حتى 32 GiB، وexFAT فوق ذلك.",
      },
      { kind: "command", value: "bonk format <DISK> --label DATA --yes" },
      {
        kind: "text",
        text: "تشرح [الصفحة الخاصة بالملفات](/docs/reuse-usb/) لماذا تبدو الوحدة فارغة بعد الكتابة، وتعطي الأمر الذي يعرض الخطة أولًا.",
      },
    ],
  },
  burnAr,
  {
    id: "backup",
    title: "نسخ وحدة أو قرص إلى ملف",
    summary: "صورة خام، تُعاد قراءتها بعد النسخ.",
    blocks: [
      {
        kind: "text",
        text: "ينسخ `bonk backup` وحدة كاملة إلى ملف صورة خام بحجم الوحدة نفسه، ثم يعيد قراءة الملف. لا يكتب على الوحدة شيئًا، ولا يستبدل ملفًا موجودًا أبدًا. ألغِ تحميل الوحدة (umount) أولًا: الملف الذي يتغير أثناء النسخ يجعل الصورة غير متسقة.",
      },
      { kind: "command", value: "bonk backup <DISK> drive.img" },
      {
        kind: "text",
        text: "مع معرّف محرك ضوئي، في Linux وفي Termux، ينسخ القرص:",
      },
      { kind: "command", value: "bonk backup <DRIVE> disc.iso" },
      {
        kind: "text",
        text: "يعطي `bonk hash disc.iso` قيم SHA-256 وSHA-512 وSHA-1 وMD5 لملف، لمقارنتها بما يذكره ناشره. تُحسب قيمة الصورة المضغوطة كما هي مخزّنة.",
      },
    ],
  },
  {
    id: "safety",
    title: "ما يرفضه Bonk",
    summary: "القواعد التي لا يتجاوزها أي خيار، والقواعد التي تحتاج إلى خيار.",
    blocks: [
      {
        kind: "text",
        text: "لا يكتب Bonk أبدًا على القرص الذي يعمل منه النظام: مرشح الأمان يغلب دائمًا، حتى مع `--force`. يحتاج أي قرص داخلي آخر إلى `--show-internal`، وعندها يكون التحذير أشد.",
      },
      {
        kind: "text",
        text: "لا يُكتب شيء دون تأكيد: تنتظر النافذة ثلاث ثوانٍ، ويحتاج سطر الأوامر إلى `--yes`.",
      },
      {
        kind: "text",
        text: "تُرفض الصورة التي تختلف قيمتها عن القيمة المنشورة قبل أن تُمس الوحدة، وكذلك الكتالوج الذي لا يحمل توقيعًا صالحًا، أيًّا كان مصدره.",
      },
      {
        kind: "text",
        text: "الوكيل أو Tor الذي لا يجيب يوقف الاتصال: لا يتجاوزه Bonk أبدًا.",
      },
    ],
  },
  {
    id: "network",
    title: "الوكيل وTor",
    summary: "إرسال كل الحركة عبر وكيل أو عبر Tor.",
    blocks: [
      {
        kind: "text",
        text: "يستطيع Bonk إرسال كل حركته عبر وكيل: `socks5h://` أو `http://` أو `https://`، مع اسم مستخدم وكلمة مرور عند الحاجة. يحل الوكيل الأسماء، فيعمل وكيل لا يصل إلا إلى IPv6 أيضًا. إذا لم يجب الوكيل، يتوقف Bonk مع خطأ، ولا يخرج شيء مباشرة.",
      },
      {
        kind: "text",
        text: 'في النافذة أو في تطبيق Android، افتح "Settings"، ثم "Proxy relay": اكتب العنوان واسم المستخدم وكلمة المرور، ثم "Test"، ثم "Save". يتصل "Pause" مباشرة ويحتفظ بالعنوان حتى "Resume"؛ و"Remove" ينسى العنوان. وبينما يستخدم "Incognito" الشبكة عبر Tor، ينتظر الوكيل.',
      },
      {
        kind: "text",
        text: "في سطر الأوامر، احفظه مرة واحدة. يقرأ Bonk العنوان من الإدخال القياسي، لا من الطرفية أبدًا، فتبقى كلمة المرور خارج سجل الصدفة: اكتبها في ملف لا تقرؤه إلا أنت.",
      },
      { kind: "command", value: "bonk config set proxy < proxy.txt" },
      {
        kind: "text",
        text: "ينطبق `--proxy` على أمر واحد، ويطبَّق المتغير `BONK_PROXY` على جلسة؛ وكلاهما يسبق الإعداد المحفوظ، بما فيه الإيقاف المؤقت. للاتصال مباشرة دون نسيان الوكيل:",
      },
      { kind: "command", value: "bonk config set network.proxy_paused true" },
      {
        kind: "text",
        text: "يعرض `bonk network check` المسار المستخدم ويصل إلى الكتالوج عبره؛ و`bonk config reset proxy` يزيل الوكيل.",
      },
      {
        kind: "text",
        text: 'Tor: يستخدم "Incognito" Tor عند تشغيله: Tor Browser أو خدمة tor في النافذة، وOrbot في تطبيق Android. في سطر الأوامر، أعطِ Tor كوكيل، مثل `socks5h://127.0.0.1:9050`.',
      },
    ],
  },
  {
    id: "systems",
    title: "ملاحظات حسب النظام",
    summary: "الأذونات والإعداد التي تتوقف على الحاسوب.",
    blocks: [
      {
        kind: "text",
        text: "Linux وWindows: كتابة الوحدة تطلب إذنًا من النظام؛ وتثبيت سطر الأوامر وحده لا يحتاج صلاحيات المسؤول. على Linux، لا يدخل الحاسوب في وضع السكون أثناء الكتابة أو الحرق أو الإضافة إلى خزنة.",
      },
      {
        kind: "text",
        text: "macOS: اسمح لـ Bonk بالوصول إلى الأقراص القابلة للإزالة عندما يطلب النظام ذلك. ملف .dmg يحتوي تطبيق النافذة؛ سطر الأوامر يأتي من Homebrew أو من سكربت التثبيت.",
      },
      {
        kind: "text",
        text: "FreeBSD: يُثبَّت Bonk بصلاحية root عبر pkg، من مستودع Bonk الموقّع. كتابة الوحدة تتم من سطر الأوامر، بصلاحية root: شغّل `bonk disk write` عبر doas أو sudo.",
      },
      {
        kind: "text",
        text: "Android: يكتب تطبيق Bonk الوحدة أو يحرق القرص. وفي Termux يعمل سطر الأوامر دون root، مع تطبيق Termux:API من المصدر نفسه الذي يأتي منه Termux.",
      },
      {
        kind: "text",
        text: "Chromebook: في بيئة تطوير Linux، فعّل الوحدة لـ Linux أولًا (إعدادات ChromeOS، بيئة تطوير Linux، إدارة أجهزة USB). تذهب الوحدة إلى بيئة واحدة في كل مرة: أما لتطبيق Android فشاركها مع Google Play Store بدلًا من ذلك.",
      },
    ],
  },
  releaseAr,
  {
    id: "problems",
    title: "عند حدوث خلل",
    summary: "رموز الأخطاء، والوحدات الغائبة، والتقارير.",
    blocks: [
      {
        kind: "text",
        text: "لكل خطأ رمز: يشرح `bonk explain E1003` واحدًا منها، ويعرض `bonk explain` كلها.",
      },
      {
        kind: "text",
        text: "وحدة غائبة من القائمة: يعرض `bonk disk list --all` الأقراص المستبعدة أيضًا، مع السبب.",
      },
      {
        kind: "text",
        text: "يبيّن `bonk capabilities` ما يسمح به هذا الحاسوب، ولماذا لا يسمح بالباقي.",
      },
      {
        kind: "text",
        text: "يكتب `bonk diagnose --output report.json` تقرير دعم؛ وأرقام التسلسل واسم المستخدم مخفيان افتراضيًا. أرفقه بمشكلة على [GitHub](https://github.com/FantasmaGlad/Bonk/issues).",
      },
      {
        kind: "text",
        text: "يُبلَّغ عن الثغرة الأمنية بسرّية، لا في مشكلة عامة أبدًا: انظر [security.bonk-os.app](https://security.bonk-os.app).",
      },
    ],
  },
];
