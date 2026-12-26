import type { SystemPagesText } from "../../../types/systemPage";

export const systemPagesAr: SystemPagesText = {
  labels: {
    hashes: "قيمة SHA-256 لكل صورة",
    older: "إصدارات انتهى دعمها، والأرشيف",
    noHash: "لا تملك الفهرسة قيمة SHA-256 لهذه الصورة.",
    choose: "أي صورة تختار",
    verify: "التحقق بملفات الناشر",
    limits: "الحدود",
  },
  systems: {
    ubuntu: {
      title: "Ubuntu ISO: قيمة SHA-256 والروابط الرسمية | Bonk",
      description:
        "قيمة SHA-256 لكل ملف Ubuntu ISO، سطح المكتب والخادم، وLTS والإصدارات الوسيطة، لأنظمة x86_64 وARM64 وRISC-V، مع رابط Canonical والأمر الذي يكتبه.",
      choose:
        "تبدأ صورة سطح المكتب نظامًا مباشرًا ثم تثبّته. تثبّت صورة الخادم نظامًا بلا واجهة رسومية. يتلقى إصدار LTS خمس سنوات من صيانة الأمان القياسية، والإصدار الوسيط تسعة أشهر. صور raspi مخصصة للوحات Raspberry Pi وتُكتب على بطاقة SD.",
      verify:
        "تضع Canonical الملف `SHA256SUMS` بجانب الصور، والملف `SHA256SUMS.gpg`، وهو توقيعه بمفتاح Ubuntu CD Image Automatic Signing Key. تعطي صفحة Canonical [Verify an Ubuntu image](https://documentation.ubuntu.com/security/software-integrity/image-verification/) عنوان المفتاح وترتيب الفحوص.",
      limits:
        "تطلب Canonical 6 GB من الذاكرة و25 GB من القرص لسطح المكتب، و1.5 GB و5 GB للخادم. محمّل الإقلاع فيها موقّع لـ Secure Boot على x86_64 وARM64. يبقى الإصدار الذي انتهى دعمه القياسي في القائمة مع تاريخ انتهائه: لا يتلقى تحديثات بعد ذلك دون Ubuntu Pro.",
    },
    debian: {
      title: "Debian ISO: SHA-256 لصور netinst وlive وDVD | Bonk",
      description:
        "قيمة SHA-256 لصور Debian netinst وDVD وlive، الإصدار الحالي والإصدارات السابقة، حسب المعالج، مع رابط كل صورة على cdimage.debian.org.",
      choose:
        "تحتوي صورة netinst على النظام الأساسي، وتنزّل الباقي أثناء التثبيت. تحمل صورة DVD حزمًا أكثر، لحاسوب ذي شبكة بطيئة. تبدأ صورة live سطح مكتب من الوحدة (GNOME أو KDE أو Xfce أو Cinnamon أو MATE أو LXQt أو LXDE) ويمكن تثبيته؛ وتنشر Debian صور live لـ x86_64 فقط.",
      verify:
        "يحتوي كل مجلد في cdimage.debian.org على `SHA256SUMS` و`SHA512SUMS`، وتوقيعاهما في `SHA256SUMS.sign` و`SHA512SUMS.sign`. مفاتيح التوقيع وبصماتها موجودة في [Verifying authenticity of Debian images](https://www.debian.org/CD/verify)، وفي حلقة مفاتيح Debian.",
      limits:
        "منذ Debian 13 لا يوجد مثبّت لحواسيب 32 بت: Debian 12 هو الأخير لـ i686، بدعم طويل الأمد حتى 2028-06-30. يحتاج التثبيت النصي إلى 512 MB من الذاكرة. مع تفعيل Secure Boot، ترفض بعض حواسيب PC الحديثة Debian حتى يُسمح بشهادة Microsoft 3rd Party UEFI في إعدادات البرنامج الثابت.",
    },
    arch: {
      title: "Arch Linux ISO: قيمة SHA-256 للصورة الحالية | Bonk",
      description:
        "قيمة SHA-256 لملف Arch Linux ISO الحالي لـ x86_64، مع رابطه الرسمي وتوقيعه PGP والأمر الدقيق من Bonk لكتابته على وحدة USB.",
      choose:
        "تنشر Arch Linux صورة تثبيت واحدة، تُجدَّد كل شهر، لـ x86_64. تبدأ سطر أوامر يُثبَّت منه النظام يدويًا بحزم تُنزّل أثناء التثبيت. يحدّث النظام المثبَّت نفسه بـ pacman: الصورة الجديدة مفيدة لتثبيت جديد فقط.",
      verify:
        "تعطي [صفحة التنزيل](https://archlinux.org/download/) قيمة SHA-256 وقيمة BLAKE2b، في `sha256sums.txt` و`b2sums.txt`، وتوقيع PGP في ملف `.sig` بجانب ISO. يأتي مفتاح التوقيع من نطاق archlinux.org عبر WKD، بالأمر `sq` أو `gpg` الذي تعرضه الصفحة.",
      limits:
        "لا تدعم الصورة Secure Boot، ويجب إيقافه لتشغيلها، ويمكن ضبطه بعد التثبيت. يحتاج التثبيت إلى اتصال بالإنترنت. يعمل Arch Linux بـ 512 MiB من الذاكرة، ويذكر دليل تثبيته أن النظام المباشر يحتاج أكثر.",
    },
    fedora: {
      title: "Fedora ISO: قيمة SHA-256 لكل إصدار | Bonk",
      description:
        "قيمة SHA-256 لـ Fedora Workstation وKDE وServer وIoT وspins وlabs وAtomic Desktops، لـ x86_64 وARM64، مع روابط Fedora نفسها.",
      choose:
        "تحتوي Workstation على سطح مكتب GNOME، وKDE على سطح Plasma؛ وكلاهما يبدأ مباشرة من القرص. تقدم spins أسطح مكتب أخرى، وتقدم labs مجموعة برامج لاستعمال واحد. تُحدَّث Silverblue وKinoite وبقية Atomic Desktops كلها معًا. تُثبَّت Server وصور netinst دون نظام مباشر. صور الأقراص مخصصة للوحات ARM.",
      verify:
        "يحتوي كل مجلد صور على ملف `CHECKSUM` يحمل توقيع OpenPGP الخاص به. تعطي [صفحة أمان Fedora](https://fedoraproject.org/security/) المفاتيح، في `fedora.gpg`، والأمر `sq` أو `gpgv` الذي يتحقق من التوقيع قبل مقارنة القيمة.",
      limits:
        "يُصان إصدار Fedora نحو 13 شهرًا، ويصدر إصدار جديد كل ستة أشهر تقريبًا. توصي Fedora بـ 4 GB من الذاكرة و40 GB من القرص لمعظم النسخ. مع Secure Boot، ترفض النواة وحدة لم يوقّعها مفتاح موثوق، مثل برنامج تشغيل للرسوميات مبني على الحاسوب نفسه.",
    },
    linuxmint: {
      title: "Linux Mint ISO: قيمة SHA-256 لـ Cinnamon وMATE وXfce | Bonk",
      description:
        "قيمة SHA-256 لملفات Linux Mint ISO: Cinnamon وMATE وXfce وHWE وDebian Edition، لكل إصدار مدعوم، مع الرابط والأمر.",
      choose:
        "Cinnamon هي النسخة الرئيسية، وMATE سطح مكتب كلاسيكي، وXfce الأخف بين الثلاث. تحمل صورة HWE أو Edge نواة أحدث، لحاسوب حديث جدًا على الصورة القياسية. وLMDE مبنية على Debian بدل Ubuntu. تبدأ كل صورة مباشرة ثم تُثبَّت.",
      verify:
        "تحتوي المرايا على `sha256sum.txt` وتوقيعه `sha256sum.txt.gpg`. بصمة مفتاح التوقيع هي 27DE B156 44C6 B3CF 3BD7 D291 300F 846B A25B AE09. يشرح [دليل تثبيت Linux Mint](https://linuxmint-installation-guide.readthedocs.io/en/latest/verify.html) الخطوات على Linux وmacOS وWindows.",
      limits:
        "الصور مخصصة لحواسيب 64 بت: من الإصدار 20 لا توجد صورة 32 بت. يطلب Linux Mint 2 GB من الذاكرة و20 GB من القرص. الإصدار 21 مدعوم حتى أبريل 2027، والإصدار 22 حتى أبريل 2029، والإصدار 27 حتى أبريل 2031. إذا منع Secure Boot النظام المثبَّت، يوقفه الدليل.",
    },
    kali: {
      title: "Kali Linux ISO وصور ARM: SHA-256 | Bonk",
      description:
        "قيمة SHA-256 لمثبّت Kali Linux وnetinst وPurple وصور Raspberry Pi، لـ x86_64 وARM64، مع روابط cdimage.kali.org.",
      choose:
        "توصي Kali بصورة المثبّت: تحمل الحزم وتُثبَّت دون شبكة. تنزّل صورة netinst كل الحزم أثناء التثبيت. لا تبدأ أي منهما نظامًا مباشرًا. صور Raspberry Pi وPinebook جاهزة للإقلاع وتُكتب على بطاقة SD. صُممت Kali لاختبار الاختراق، لا كأول نظام Linux.",
      verify:
        "بجانب ملفات ISO، يُوقَّع الملف `SHA256SUMS` في `SHA256SUMS.gpg` بالمفتاح. بصمة المفتاح: 827C 8569 F251 8CC6 77FE CA1A ED65 462E C8D5 E4C5. تعرض الصفحة [Download Kali Linux images securely](https://www.kali.org/docs/introduction/download-images-securely/) كيف تستورد المفتاح وتتحقق من الملف.",
      limits:
        "يجب إيقاف Secure Boot لأن نواة Kali غير موقّعة. يحتاج سطح المكتب الافتراضي Xfce مع أدواته 2 GB من الذاكرة و20 GB من القرص؛ ويبدأ نظام بلا سطح مكتب من 128 MB. تُنشر الصور المباشرة عبر torrent، لذلك لا تدرجها الفهرسة.",
    },
    opensuse: {
      title: "openSUSE ISO: قيمة SHA-256 لـ Tumbleweed وLeap | Bonk",
      description:
        "قيمة SHA-256 لملفات openSUSE Tumbleweed وLeap وMicroOS ISO، ومثبتات دون اتصال وعبر الشبكة، حسب المعالج، مع روابط الناشر.",
      choose:
        "Tumbleweed إصدار متدحرج يُحدَّث باستمرار. ترتكز Leap على إصدارات ثابتة، مدعومة 24 شهرًا منذ Leap 16.0. تحتوي صورة دون اتصال أو DVD على معظم الحزم؛ وتنزّل صورة الشبكة الحزم المختارة وتحتاج إلى اتصال. MicroOS نظام صغير للحاويات، بجذر للقراءة فقط وتحديثات ذرية.",
      verify:
        "لكل ملف Tumbleweed ISO ملف `.sha256` وتوقيعه `.sha256.asc`؛ وملفات Leap 16.0 هي `.sha512` و`.sha512.asc`. بالنسبة إلى Leap 16.0، تُحسب قيمة SHA-256 أعلاه من الملف، وتطابق قيمة SHA-512 المنشورة. تربط [صفحة التنزيل](https://get.opensuse.org/tumbleweed/) مجموع التحقق والتوقيع لكل صورة.",
      limits:
        "يطلب openSUSE 2 GB من الذاكرة و40 GB من القرص الحر. تُستبدل لقطة Tumbleweed خلال أيام: لم تعد قيمة الملف القديم مدرجة هنا، ويختفي الملف نفسه من الخادم. ينصح الناشر بعدم التثبيت من صوره المباشرة، وهي صور لا تدرجها الفهرسة.",
    },
    raspios: {
      title: "Raspberry Pi OS images: SHA-256 وLite وسطح المكتب | Bonk",
      description:
        "قيمة SHA-256 لصور Raspberry Pi OS بـ 64 بت، Lite وسطح المكتب، وسطح المكتب لحواسيب PC، مع رابط raspberrypi.com وأمر الكتابة.",
      choose:
        "صورة سطح المكتب تناسب Raspberry Pi مع شاشة. تحتوي Lite على سطر أوامر فقط، لخادم أو لوحة بلا شاشة. كلتاهما بـ 64 بت، لـ Raspberry Pi 3 و4 و5. صورة x86_64 هي سطح المكتب نفسه لحاسوب PC عادي؛ وتبدأ من وحدة USB.",
      verify:
        "في [downloads.raspberrypi.com](https://downloads.raspberrypi.com/raspios_lite_arm64/images/)، لكل صورة مجلدها، ويضم ملف `.sha256` وتوقيع `.sig`. القيمة هي للملف المضغوط `.img.xz`: قارنها قبل فك الضغط. يأخذ Bonk هذا الملف كما هو، ويفكّ ضغطه أثناء الكتابة.",
      limits:
        "يحتاج Raspberry Pi الأصلي وRaspberry Pi 2 وZero الأولى إلى النسخة 32 بت، وهذه الفهرسة لا تدرجها. توصي Raspberry Pi ببطاقة 32 GB لسطح المكتب و8 GB لـ Lite، وبأقل من 2 TB. يطلب التشغيل الأول اسم مستخدم وكلمة مرور. تُثبَّت الإصدارات الرئيسية الجديدة من جديد، ولا تُحدَّث في مكانها.",
    },
    freebsd: {
      title: "FreeBSD ISO: قيمة SHA-256 لـ disc1 وdvd1 | Bonk",
      description:
        "قيمة SHA-256 لصور FreeBSD disc1 وdvd1 لـ amd64 وARM64 وRISC-V، والإصدارات المدعومة والأرشيف، مع الرابط والأمر الدقيق.",
      choose:
        "تحتوي صورة disc1 على ما يلزم لتثبيت FreeBSD دون شبكة: النظام، ومصدره، وports. تضيف صورة dvd1 حزمًا جاهزة لمدير نوافذ وبعض التطبيقات. يعمل المثبّت في الوضع النصي. يُدعم فرعان للإصدار بالتوازي، ولكل منهما صوره.",
      verify:
        "يحتوي مجلد كل إصدار على الملفين `CHECKSUM.SHA256` و`CHECKSUM.SHA512`، واحد لكل معالج. وينشرها المشروع أيضًا موقّعة بـ PGP، في صفحة توقيعات كل إصدار، مثل [FreeBSD 15.1](https://www.freebsd.org/releases/15.1R/signatures/).",
      limits:
        "يُدعم الإصدار حتى ثلاثة أشهر بعد الإصدار التالي في الفرع نفسه، ويُدعم الفرع من FreeBSD 15 فما بعد أربع سنوات. تحتاج وسيلة التثبيت إلى 256 MiB من الذاكرة على amd64. RISC-V منصة من المستوى 2. صور boot وmemstick الخاصة بالناشر غير موجودة في الفهرسة.",
    },
    windows: {
      title: "Windows ISO: SHA-256 وروابط Microsoft | Bonk",
      description:
        "قيمة SHA-256 لملفات Windows 11 وLTSC وWindows Server التقييمية ISO، وصفحة Microsoft لملف ISO التجاري، والأمر الذي ينشئ وحدة USB.",
      choose:
        "يأتي ملف Windows 11 التجاري ISO من صفحة Microsoft، ويحتاج مفتاح منتج. الملفات الأخرى تقييمية: 90 يومًا لـ Windows 11 Enterprise وLTSC، و180 يومًا لـ Windows Server. تتوجه Microsoft بها إلى المختصين في تقنية المعلومات. يوجد تقييم IoT LTSC لـ ARM64 أيضًا.",
      verify:
        "تسرد Microsoft قيمة SHA-256 لملفات ISO التجارية حسب اللغة في [صفحة تنزيل Windows 11](https://www.microsoft.com/en-us/software-download/windows11)، تحت Verify your download. بالنسبة إلى التقييم، تُحسب القيمة أعلاه من ملف Microsoft. يُكتب ملف ISO التجاري مع قيمته: `bonk disk write <DISK> windows.iso --sha256 <HEX> --yes`.",
      limits:
        "يطلب Windows 11 معالجًا 64 بت و4 GB من الذاكرة و64 GB من التخزين وTPM 2.0 وحاسوب PC يدعم Secure Boot. يفكّ Bonk ملف ISO إلى وحدة تبدأ في BIOS وUEFI، حتى 2 TiB، أو في UEFI وحده مع `--table gpt`. بعد انتهاء المدة، يطفئ تقييم Windows 11 Enterprise الحاسوب كل ساعة. انتهى دعم Windows 10 في 2025-10-14.",
    },
    zorin: {
      title: "Zorin OS ISO: قيمة SHA-256 لـ Core وLite وEducation | Bonk",
      description:
        "قيمة SHA-256 لملفات Zorin OS Core وLite وEducation ISO، للمقارنة مع صفحة المساعدة لدى الناشر، مع الرابط وأمر الكتابة.",
      choose:
        "Core هي النسخة المجانية للاستعمال اليومي. تضيف Education برامج للمدارس. تحتوي Lite على سطح مكتب Xfce لحاسوب قديم؛ وينوي الناشر إيقافها بعد Zorin OS 18. يبيع الناشر Pro ولا تدرجها الفهرسة. يمكن تجربة كل نسخة من الوحدة قبل التثبيت.",
      verify:
        "ينشر Zorin قيمة SHA-256 لملفات ISO الحالية في صفحة المساعدة [Check the integrity of your copy of Zorin OS](https://help.zorin.com/docs/getting-started/check-the-integrity-of-your-copy-of-zorin-os/). القيمة أعلاه محسوبة من ملف مرآة: قارنها بتلك الصفحة.",
      limits:
        "يحتاج Zorin OS إلى معالج Intel أو AMD بـ 64 بت و2 GB من الذاكرة، مع 15 GB من القرص لـ Core و35 GB لـ Education. لا توجد صورة لـ ARM، بما فيها Apple silicon. تحتاج Education إلى وحدة سعتها 16 GB. يبدأ Zorin OS مع تفعيل Secure Boot في معظم الحواسيب؛ ويوقفه دليل الناشر في البقية. يُحدَّث Zorin OS 18 حتى يونيو 2029 على الأقل.",
    },
    manjaro: {
      title: "Manjaro ISO: SHA-256 لـ KDE وGNOME وXfce | Bonk",
      description:
        "قيمة SHA-256 لملفات Manjaro ISO مع KDE Plasma أو GNOME أو Xfce، وصور Manjaro ARM، مع رابطها والأمر الذي يكتبها.",
      choose:
        "تختلف صور x86_64 الرسمية الثلاث بسطح مكتبها: يُضبط KDE Plasma بعمق، وGNOME حديث وبسيط، وXfce خفيف. تبدأ كل صورة مباشرة وتُثبَّت ببرنامج تثبيت رسومي. صور ARM جاهزة للإقلاع، على Raspberry Pi 4 أو لوحة ARM64 عامة.",
      verify:
        "على خادم التنزيل، لكل ISO ملف `.sha256` وتوقيع `.sig` في العنوان نفسه: أضف الامتداد إلى الرابط أعلاه. تقود [صفحة تنزيل Manjaro](https://manjaro.org/products/download/x86) إلى الصور الحالية. تأتي صور ARM مع SHA-1 فقط؛ وقيمة SHA-256 أعلاه محسوبة من الملف.",
      limits:
        "تعود صور Manjaro ARM إلى 2023، ولم تُنشر بعدها صورة أحدث. Manjaro إصدار متدحرج: النظام المثبَّت يتبع تحديثاته، وصورة ISO الجديدة تخدم التثبيت الجديد. لا تعمل صور x86_64 على حاسوب ARM. لا تدرج الفهرسة إصدارات المجتمع مثل Cinnamon وi3 وSway.",
    },
    rockylinux: {
      title: "Rocky Linux ISO: الأدنى وDVD والإقلاع، SHA-256 | Bonk",
      description:
        "قيمة SHA-256 لملفات Rocky Linux ISO الأدنى وDVD والإقلاع والمباشرة، للإصدارات 8 و9 و10، لـ x86_64 وARM64، مع صور Raspberry Pi.",
      choose:
        "تثبّت الصورة الدنيا خادمًا صغيرًا دون شبكة. تثبّت DVD خادمًا أو سطح مكتب دون شبكة، وتتجاوز 10 GB. تنزّل صورة الإقلاع ما تثبّته. تشغّل الصور المباشرة سطح مكتب: Workstation هي GNOME، وKDE هي Plasma. تُكتب صور Raspberry Pi وSBC على بطاقة SD.",
      verify:
        "يحتوي كل مجلد ISO على ملف `CHECKSUM` وتوقيعه `CHECKSUM.asc`. لكل إصدار رئيسي مفتاح توقيع خاص به: البصمات في [GPG key info](https://rockylinux.org/resources/gpg-key-info).",
      limits:
        "على x86_64، يحتاج Rocky Linux 10 إلى معالج x86-64-v3، أي على الأقل Intel Haswell أو AMD Excavator. يطلب الناشر 2 GB من الذاكرة لتثبيت نصي، ويدعم كل إصدار عشر سنوات. لا تبدأ ملفات ISO الأدنى وDVD والإقلاع لـ ARM64 من وحدة كُتبت وحدها: تذهب إلى [خزنة Bonk](/docs/#vault)، وتبدأ مع إيقاف Secure Boot.",
    },
    almalinux: {
      title: "AlmaLinux ISO: SHA-256 لـ x86_64 وv2 وARM64 | Bonk",
      description:
        "قيمة SHA-256 لملفات AlmaLinux 8 و9 و10 ISO، مع إصدار x86-64-v2 وصور Raspberry Pi، ومع روابط repo.almalinux.org.",
      choose:
        "تُثبَّت الصورة الدنيا دون اتصال، وتحتوي DVD على جميع الحزم تقريبًا، وتنزّل صورة الإقلاع ما تثبّته. للإصدار 10، خذ صورة x86-64-v2 إذا كان المعالج أقدم من x86-64-v3. تبدأ الصور المباشرة GNOME أو KDE أو MATE أو Xfce. يحتاج Raspberry Pi 3 إلى صورة يحتوي اسم ملفها على mbr.",
      verify:
        "يحمل ملف `CHECKSUM` في كل مجلد ISO توقيعه الخاص، و`gpg --verify CHECKSUM` يتحقق منه. مفتاح كل إصدار موجود على repo.almalinux.org، و[دليل التثبيت](https://wiki.almalinux.org/documentation/installation-guide.html) يعطي الأوامر على Linux وmacOS وWindows.",
      limits:
        "ينتهي دعم الأمان في 2029-05-31 للإصدار 8، وفي 2032-05-31 للإصدار 9، وفي 2035-05-31 للإصدار 10. قد ترفض برامج ناشرين آخرين مبنية للإصدار 10 معالج x86-64-v2. يطلب AlmaLinux 1.5 GB من الذاكرة. تبدأ ملفات ISO الأدنى وDVD والإقلاع لـ ARM64 من [خزنة Bonk](/docs/#vault)، لا من وحدة كُتبت وحدها.",
    },
    alpine: {
      title: "Alpine Linux ISO: SHA-256 للنسخة القياسية وvirt | Bonk",
      description:
        "قيمة SHA-256 لملفات Alpine Linux ISO القياسية والموسّعة وvirt، لـ x86_64 وARM64 وRISC-V، مع الرابط ومفتاح GPG وأمر الكتابة.",
      choose:
        "تكفي الصورة القياسية للبدء، وتنزّل الباقي. تحتوي الصورة الموسّعة على الحزم الشائعة ومحدّث microcode للمعالج، لموجّه أو خادم يعمل من الذاكرة. تحمل صورة virt نواة أصغر، مُعدّة للآلات الافتراضية. تبدأ الصور الثلاث سطر أوامر، حيث يثبّت `setup-alpine` النظام.",
      verify:
        "لكل ISO ملف `.sha256` وتوقيع `.asc`. تعطي [صفحة تنزيلات Alpine](https://alpinelinux.org/downloads/) بصمة المفتاح: 0482 D840 22F5 2DF1 C4E7 CD43 293A CD09 07D9 495A. ينصح Alpine بأخذ الملفين من موقعه، لا من مرآة.",
      limits:
        "يجب إيقاف Secure Boot للتثبيت؛ ويمكن ضبطه لاحقًا. يحتاج التثبيت من ISO إلى 320 MB من الذاكرة، والنظام المثبَّت إلى 128 MB. يُدعم الفرع نحو سنتين، وتُدعم حزمه المجتمعية حتى الفرع التالي. يُبنى Alpine على musl وBusyBox.",
    },
    nixos: {
      title: "NixOS ISO: رسومية ودنيا مع SHA-256 | Bonk",
      description:
        "قيمة SHA-256 لملفات NixOS الرسومية والدنيا ISO، لـ x86_64 وARM64، لكل إصدار مدعوم، مع رابط releases.nixos.org.",
      choose:
        "تبدأ الصورة الرسومية سطح مكتب مباشرًا ببرنامج تثبيت رسومي، يعرض عدة أسطح مكتب. الصورة الدنيا أصغر، وفيها سطر أوامر وأدوات إنقاذ: يُكتب التثبيت يدويًا في ملف إعدادات. تتوفر الصورتان لـ x86_64 وARM64.",
      verify:
        "يربط [صفحة تنزيل NixOS](https://nixos.org/download/) قيمة SHA-256 لكل صورة. الملف نفسه موجود على عنوان ISO متبوعًا بـ `.sha256`. يسمي الرابط أعلاه بناءً محددًا، والقيمة هي قيمة ذلك البناء: يتحول الرابط الأحدث في الموقع إلى بناء أحدث عند كل تحديث للقناة.",
      limits:
        "يطلب دليل NixOS إيقاف Secure Boot للإقلاع في UEFI. لصور ARM64 إقلاع USB خاص بها: يكتبها Bonk في [الوضع المختلط](/docs/#hybrid)، وتبدأ الوحدة في UEFI وحده. لملف نزّلته منفصلًا: `bonk disk write <DISK> nixos.iso --mode hybrid --yes`.",
    },
    tails: {
      title: "Tails USB image: SHA-256 والرابط الرسمي | Bonk",
      description:
        "قيمة SHA-256 لصورة Tails USB الحالية، ورابط tails.net وتوقيعه OpenPGP والعتاد المطلوب، والأمر الذي يكتب الوحدة.",
      choose:
        "تحتوي الفهرسة على صورة USB، وهي الملف الذي تعدّه Tails لوحدات USB. ملف ISO الخاص بالناشر مخصص لقرص DVD أو لآلة افتراضية. خذ النسخة الحالية: Tails نظام مباشر يبدأ من الوحدة ولا يثبّت شيئًا على الحاسوب.",
      verify:
        "تتحقق [صفحة تنزيل Tails](https://tails.net/install/download/) من الملف داخل المتصفح، وتعطي توقيع OpenPGP، ملف `.sig`، بمفتاح توقيع Tails. تربط الصفحة تحليلًا لهذه الطرق. تثبت القيمة أن الملف هو المذكور في القائمة، لا من أعده: التوقيع هو الذي يثبت ذلك.",
      limits:
        "يطلب Tails وحدة USB بسعة 8 GB و3 GB من الذاكرة، ومعالج x86-64. لا يعمل على Apple silicon أو الهواتف أو الأجهزة اللوحية أو Raspberry Pi، ولا تعمل بعض بطاقات Nvidia أو AMD Radeon. يبدأ مع تفعيل Secure Boot. تمحو كتابة الصورة فوق وحدة Tails موجودة مساحتها الدائمة Persistent Storage.",
    },
    bazzite: {
      title: "Bazzite ISO: SHA-256 لـ PC وNVIDIA والأجهزة المحمولة | Bonk",
      description:
        "قيمة SHA-256 لملفات Bazzite ISO: KDE أو GNOME، وNVIDIA، ووضع ألعاب Steam للأجهزة المحمولة وغرفة المعيشة، مع روابط الناشر.",
      choose:
        "صورتا KDE وGNOME لحاسوب سطح مكتب أو لحاسوب محمول ببطاقة رسوميات AMD أو Intel. صورة nvidia، التي يسميها الناشر nvidia-open، لبطاقات GTX 16 وRTX وما بعدها. الصور التي فيها وضع ألعاب Steam تبدأ مباشرة في Steam، لجهاز محمول أو حاسوب موصول بالتلفاز، وتحتاج إلى حساب Steam.",
      verify:
        "لكل ISO ملف مجموع تحقق في عنوانه متبوعًا بـ `-CHECKSUM`، مع قيمة SHA-256 الخاصة به. تُستبدل الصورة بالاسم نفسه: قد تكون القيمة مختلفة لبناء آخر. يوضح [دليل التثبيت](https://docs.bazzite.gg/General/Installation_Guide/Installing_Bazzite_for_Desktop_or_Laptop_Hardware/) كيف تُحسب قيمة الملف.",
      limits:
        "يبدأ Bazzite في UEFI وحده، ويطلب 8 GB من الذاكرة و64 GB على SSD وبطاقة رسوميات تدعم Vulkan 1.3. مع تفعيل Secure Boot، يجب تسجيل مفتاح Universal Blue عند أول تشغيل، بكلمة المرور `universalblue`. لا تدرج الفهرسة صور بطاقات GTX 900 و10. تحتاج أكبرها إلى وحدة 16 GB.",
    },
    mxlinux: {
      title: "MX Linux ISO: SHA-256 لـ Xfce وKDE وFluxbox | Bonk",
      description:
        "قيمة SHA-256 لملفات MX Linux ISO: Xfce وXfce AHS وKDE وFluxbox، مع الرابط ومفتاح التوقيع لكل نسخة وأمر الكتابة.",
      choose:
        "Xfce هي النسخة القياسية. تحمل صورة ahs السطح نفسه مع برامج firmware وتشغيل رسومات أحدث، لعتاد حديث مثل معالج Intel من الجيل العاشر أو رسومات AMD Ryzen. وKDE Plasma مبنية على ahs أيضًا. Fluxbox مدير نوافذ بلا سطح مكتب كامل. تبدأ الأربع مباشرة ومعها برنامج تثبيت.",
      verify:
        "لكل ISO ملف `.sha256` ونسخة موقعة منه `.sha256.asc` وتوقيع `.sig`. يتوقف المفتاح على النسخة: 9B68A1E8B9B6375C لـ Xfce، و70938C780679EE98 لـ KDE، و409C71B3BCFDED0A لـ Fluxbox. البصمات الكاملة في [Signed ISO files](https://mxlinux.org/wiki/system/signed-iso-files/).",
      limits:
        "الصور مخصصة لحواسيب PC بـ 64 بت. يفشل التوقيع إذا تحقق منه مفتاح نسخة أخرى، مع أن الملف سليم. لا تدرج الفهرسة اللقطات الشهرية لـ MX Linux، وقيمتها غير معروفة هنا. تقدم SourceForge الملفات، ويقود رابطها إلى مرآة.",
    },
    centos: {
      title: "CentOS Stream ISO: SHA-256 للإصدارين 9 و10 | Bonk",
      description:
        "قيمة SHA-256 لملفات CentOS Stream 9 و10 ISO، DVD والإقلاع والمباشرة، لـ x86_64 وARM64، حسب تاريخ البناء، مع روابط mirror.stream.centos.org.",
      choose:
        "تُدرج الإصدارات Stream 9 و10 حسب تاريخ البناء: معرّف كل صورة واسم ملفها يحددان الإصدار الرئيسي. يحتوي DVD على الحزم، وتنزّلها صورة الإقلاع. تبدأ الصور المباشرة، التي تصنعها مجموعة Alternative Images، سطح GNOME أو KDE أو Xfce أو MATE أو Cinnamon دون تثبيت.",
      verify:
        "يحتوي مجلد ISO على ملف `SHA256SUM`، وواحد لكل صورة. يضيف مجلد الصور المباشرة التوقيع `SHA256SUM.asc`، بمفتاح مجموعة AltImages. تعطي [صفحة مفاتيح CentOS](https://www.centos.org/keys/) مفاتيح المشروع ومجموعاته.",
      limits:
        "تنتهي CentOS Stream 9 في 2027-05-31، وCentOS Stream 10 في 2030-05-31. تصدر CentOS Stream قبل Red Hat Enterprise Linux بقليل؛ انتهى دعم CentOS Linux 7 و8 ولا يُدرجان. يُستبدل البناء بالبناء التالي: قد تعود القيمة التي لم تعد مدرجة إلى تاريخ سابق. يحتاج DVD إلى وحدة 16 GB، أو 32 GB في بعض الحالات.",
    },
  },
};
