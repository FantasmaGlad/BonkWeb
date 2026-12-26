import type { SystemPagesText } from "../../../types/systemPage";

export const systemPagesAr: SystemPagesText = {
  labels: {
    hashes: "قيمة SHA-256 لكل صورة",
    older: "إصدارات انتهى دعمها وإصدارات مؤرشفة",
    noHash: "لا يحتوي الكتالوج على قيمة SHA-256 لهذه الصورة.",
    choose: "أي صورة تختار",
    verify: "التحقق بملفات الناشر",
    limits: "الحدود",
  },
  systems: {
    ubuntu: {
      title: "Ubuntu ISO: قيمة SHA-256 والروابط الرسمية | Bonk",
      description:
        "قيمة SHA-256 لكل ملف Ubuntu ISO، سطح المكتب والخادم، وLTS والإصدارات الوسيطة، لمعالجات x86_64 وARM64 وRISC-V، مع رابط Canonical والأمر الذي يكتبه.",
      choose:
        "تشغّل صورة desktop نظام live ثم تثبّته. تثبّت صورة server نظامًا بلا واجهة رسومية. يتلقى إصدار LTS خمس سنوات من صيانة الأمان القياسية، والإصدار الوسيط تسعة أشهر. صور raspi مخصصة للوحات Raspberry Pi وتُكتب على بطاقة SD.",
      verify:
        "تضع Canonical الملف `SHA256SUMS` بجانب الصور، والملف `SHA256SUMS.gpg`، وهو توقيعه بمفتاح Ubuntu CD Image Automatic Signing Key. تعطي صفحة Canonical [Verify an Ubuntu image](https://documentation.ubuntu.com/security/software-integrity/image-verification/) عنوان المفتاح وترتيب الفحوص.",
      limits:
        "تطلب Canonical 6 GB من الذاكرة و25 GB من القرص لسطح المكتب، و1.5 GB و5 GB للخادم. محمّل الإقلاع الخاص بها موقّع لـ Secure Boot على x86_64 وARM64. يبقى الإصدار الذي انتهى دعمه القياسي في القائمة مع تاريخ انتهائه: لا يتلقى بعد ذلك تحديثات دون Ubuntu Pro.",
    },
    debian: {
      title: "Debian ISO: SHA-256 لصور netinst وlive وDVD | Bonk",
      description:
        "قيمة SHA-256 لصور Debian netinst وDVD وlive، الإصدار الحالي والإصدارات السابقة، حسب المعالج، مع رابط كل صورة على cdimage.debian.org.",
      choose:
        "تحتوي صورة netinst على النظام الأساسي، وتنزّل الباقي أثناء التثبيت. تحمل صورة DVD حزمًا أكثر، لحاسوب ذي شبكة بطيئة. تشغّل صورة live سطح مكتب من الوحدة (GNOME أو KDE أو Xfce أو Cinnamon أو MATE أو LXQt أو LXDE) ويمكنها تثبيته؛ وتنشر Debian صور live لـ x86_64 فقط.",
      verify:
        "يحتوي كل مجلد في cdimage.debian.org على `SHA256SUMS` و`SHA512SUMS`، وتوقيعاهما في `SHA256SUMS.sign` و`SHA512SUMS.sign`. مفاتيح التوقيع وبصماتها موجودة في [Verifying authenticity of Debian images](https://www.debian.org/CD/verify)، وفي حلقة مفاتيح Debian.",
      limits:
        "منذ Debian 13 لا يوجد مثبّت لحواسيب 32 بت: Debian 12 هو الأخير لـ i686، بدعم طويل الأمد حتى 2028-06-30. يحتاج التثبيت النصي إلى 512 MB من الذاكرة. مع تفعيل Secure Boot، ترفض بعض حواسيب PC الحديثة Debian حتى يُسمح بشهادة Microsoft 3rd Party UEFI في إعدادات البرنامج الثابت.",
    },
    arch: {
      title: "Arch Linux ISO: قيمة SHA-256 للصورة الحالية | Bonk",
      description:
        "قيمة SHA-256 لملف Arch Linux ISO الحالي لـ x86_64، مع رابطه الرسمي وتوقيع PGP الخاص به وأمر Bonk الدقيق لكتابته على وحدة USB.",
      choose:
        "تنشر Arch Linux صورة تثبيت واحدة، تُجدَّد كل شهر، لـ x86_64. تشغّل سطر أوامر يُثبَّت منه النظام يدويًا بحزم تُنزّل أثناء التثبيت. يُحدَّث النظام المثبَّت عبر pacman: لا تفيد الصورة الجديدة إلا لتثبيت جديد.",
      verify:
        "تعطي [صفحة التنزيل](https://archlinux.org/download/) قيمة SHA-256 وقيمة BLAKE2b، في `sha256sums.txt` و`b2sums.txt`، وتوقيع PGP في ملف `.sig` بجانب ملف ISO. يأتي مفتاح التوقيع من نطاق archlinux.org عبر WKD، بالأمر `sq` أو `gpg` الذي تعرضه الصفحة.",
      limits:
        "لا تدعم الصورة Secure Boot، ويجب إيقافه لتشغيلها، ويمكن ضبطه بعد التثبيت. يحتاج التثبيت إلى اتصال بالإنترنت. يعمل Arch Linux بدءًا من 512 MiB من الذاكرة، ويذكر دليل تثبيته أن نظام live يحتاج إلى أكثر من ذلك.",
    },
    fedora: {
      title: "Fedora ISO: قيمة SHA-256 لكل إصدار | Bonk",
      description:
        "قيمة SHA-256 لـ Fedora Workstation وKDE وServer وIoT وspins وlabs وAtomic Desktops، لـ x86_64 وARM64، مع روابط Fedora نفسها.",
      choose:
        "تحتوي Workstation على سطح مكتب GNOME، وKDE على سطح مكتب Plasma؛ وكلتاهما تبدأ بوضع live من الوحدة. تقدم spins أسطح مكتب أخرى، وتقدم labs مجموعة برامج لاستعمال محدد. في Silverblue وKinoite وبقية Atomic Desktops، يُحدَّث النظام بأكمله دفعة واحدة. تُثبَّت Server وصور netinst دون نظام live. صور الأقراص مخصصة للوحات ARM.",
      verify:
        "يحتوي كل مجلد صور على ملف `CHECKSUM` يحمل توقيع OpenPGP الخاص به. تعطي [صفحة أمان Fedora](https://fedoraproject.org/security/) المفاتيح، في `fedora.gpg`، والأمر `sq` أو `gpgv` الذي يتحقق من التوقيع قبل مقارنة القيمة.",
      limits:
        "يُصان إصدار Fedora نحو 13 شهرًا، ويصدر إصدار جديد كل ستة أشهر تقريبًا. توصي Fedora بـ 4 GB من الذاكرة و40 GB من القرص لمعظم النسخ. مع Secure Boot، ترفض النواة أي وحدة نواة (module) لم توقَّع بمفتاح موثوق، مثل برنامج تشغيل رسوميات بُني على الحاسوب نفسه.",
    },
    linuxmint: {
      title: "Linux Mint ISO: قيمة SHA-256 لـ Cinnamon وMATE وXfce | Bonk",
      description:
        "قيمة SHA-256 لملفات Linux Mint ISO: Cinnamon وMATE وXfce وHWE وDebian Edition، لكل إصدار مدعوم، مع الرابط والأمر.",
      choose:
        "Cinnamon هي النسخة الرئيسية، وMATE سطح مكتب كلاسيكي، وXfce الأخف بين الثلاث. تحمل صورة HWE أو Edge نواة أحدث، لحاسوب أحدث من أن تناسبه الصورة القياسية. وLMDE مبنية على Debian بدل Ubuntu. تبدأ كل صورة بوضع live ثم تُثبَّت.",
      verify:
        "تحتوي المرايا على `sha256sum.txt` وتوقيعه `sha256sum.txt.gpg`. بصمة مفتاح التوقيع هي 27DE B156 44C6 B3CF 3BD7 D291 300F 846B A25B AE09. يشرح [دليل تثبيت Linux Mint](https://linuxmint-installation-guide.readthedocs.io/en/latest/verify.html) الخطوات على Linux وmacOS وWindows.",
      limits:
        "الصور مخصصة لحواسيب 64 بت: منذ الإصدار 20 لا توجد صورة 32 بت. يطلب Linux Mint 2 GB من الذاكرة و20 GB من القرص. الإصدار 21 مدعوم حتى أبريل 2027، والإصدار 22 حتى أبريل 2029، والإصدار 27 حتى أبريل 2031. إذا منع Secure Boot النظام المثبَّت من الإقلاع، فالدليل يطلب إيقافه.",
    },
    kali: {
      title: "Kali Linux ISO وصور ARM: SHA-256 | Bonk",
      description:
        "قيمة SHA-256 لصور Kali Linux installer وnetinst وPurple وRaspberry Pi، لـ x86_64 وARM64، مع روابط cdimage.kali.org.",
      choose:
        "توصي Kali بصورة installer: تحمل الحزم وتُثبَّت دون شبكة. تنزّل صورة netinst كل الحزم أثناء التثبيت. لا تشغّل أي منهما نظام live. صور Raspberry Pi وPinebook جاهزة للإقلاع وتُكتب على بطاقة SD. صُممت Kali لاختبار الاختراق، لا كأول نظام Linux.",
      verify:
        "بجانب ملفات ISO، الملف `SHA256SUMS` موقّع في `SHA256SUMS.gpg` بالمفتاح 827C 8569 F251 8CC6 77FE CA1A ED65 462E C8D5 E4C5. تعرض الصفحة [Download Kali Linux images securely](https://www.kali.org/docs/introduction/download-images-securely/) كيف تستورد المفتاح وتتحقق من الملف.",
      limits:
        "يجب إيقاف Secure Boot لأن نواة Kali غير موقّعة. يحتاج سطح المكتب الافتراضي Xfce مع أدواته 2 GB من الذاكرة و20 GB من القرص؛ ويعمل نظام بلا سطح مكتب بدءًا من 128 MB من الذاكرة. تُنشر صور live عبر torrent، لذلك لا يدرجها الكتالوج.",
    },
    opensuse: {
      title: "openSUSE ISO: قيمة SHA-256 لـ Tumbleweed وLeap | Bonk",
      description:
        "قيمة SHA-256 لملفات openSUSE Tumbleweed وLeap وMicroOS ISO، مثبّتات دون اتصال ومثبّتات شبكية، حسب المعالج، مع روابط الناشر.",
      choose:
        "Tumbleweed إصدار متدحرج يُحدَّث باستمرار. لـ Leap إصدارات ثابتة، مدعومة 24 شهرًا بدءًا من Leap 16.0. تحتوي صورة offline أو DVD على معظم الحزم؛ وتنزّل صورة الشبكة الحزم المختارة وتحتاج إلى اتصال. MicroOS نظام صغير للحاويات، بنظام ملفات جذر للقراءة فقط وتحديثات ذرية.",
      verify:
        "لكل ملف Tumbleweed ISO ملف `.sha256` وتوقيعه `.sha256.asc`؛ وملفات Leap 16.0 هي `.sha512` و`.sha512.asc`. بالنسبة إلى Leap 16.0، حُسبت قيمة SHA-256 أعلاه من الملف، وقيمة SHA-512 لهذا الملف مطابقة للقيمة المنشورة. توفّر [صفحة التنزيل](https://get.opensuse.org/tumbleweed/) رابطي مجموع التحقق والتوقيع لكل صورة.",
      limits:
        "يطلب openSUSE 2 GB من الذاكرة و40 GB من مساحة القرص الحرة. تُستبدل لقطة Tumbleweed خلال أيام: لم تعد قيمة الملف القديم مدرجة هنا، ويختفي الملف نفسه من الخادم. ينصح الناشر بعدم التثبيت من صور live الخاصة به، وهي صور لا يدرجها الكتالوج.",
    },
    raspios: {
      title: "صور Raspberry Pi OS: قيمة SHA-256 لـ Lite وسطح المكتب | Bonk",
      description:
        "قيمة SHA-256 لصور Raspberry Pi OS بـ 64 بت، Lite وسطح المكتب، وسطح المكتب لحواسيب PC، مع رابط raspberrypi.com وأمر الكتابة.",
      choose:
        "تناسب صورة سطح المكتب جهاز Raspberry Pi موصولًا بشاشة. تحتوي Lite على سطر أوامر فقط، لخادم أو لوحة بلا شاشة. كلتاهما بـ 64 بت، لـ Raspberry Pi 3 و4 و5. صورة x86_64 هي سطح المكتب نفسه لحاسوب PC عادي؛ وتبدأ من وحدة USB.",
      verify:
        "في [downloads.raspberrypi.com](https://downloads.raspberrypi.com/raspios_lite_arm64/images/)، لكل صورة مجلدها، ويضم ملف `.sha256` وتوقيع `.sig`. القيمة هي للملف المضغوط `.img.xz`: قارنها قبل فك الضغط. يأخذ Bonk هذا الملف كما هو، ويفكّ ضغطه أثناء الكتابة.",
      limits:
        "يحتاج Raspberry Pi الأصلي وRaspberry Pi 2 وأول Zero إلى نسخة 32 بت، ولا يدرجها هذا الكتالوج. توصي Raspberry Pi ببطاقة 32 GB لسطح المكتب و8 GB لـ Lite، على أن تقل السعة عن 2 TB. يطلب التشغيل الأول اسم مستخدم وكلمة مرور. تُثبَّت الإصدارات الرئيسية الجديدة من جديد، ولا تُحدَّث في مكانها.",
    },
    freebsd: {
      title: "FreeBSD ISO: قيمة SHA-256 لـ disc1 وdvd1 | Bonk",
      description:
        "قيمة SHA-256 لصور FreeBSD disc1 وdvd1 لـ amd64 وARM64 وRISC-V، للإصدارات المدعومة والمؤرشفة، مع الرابط والأمر الدقيق.",
      choose:
        "تحتوي صورة disc1 على ما يلزم لتثبيت FreeBSD دون شبكة: النظام، وشيفرته المصدرية، وports. تضيف صورة dvd1 حزمًا جاهزة لمدير نوافذ وبعض التطبيقات. يعمل المثبّت في الوضع النصي. يُدعم فرعان للإصدار بالتوازي، ولكل منهما صوره.",
      verify:
        "يحتوي مجلد كل إصدار على الملفين `CHECKSUM.SHA256` و`CHECKSUM.SHA512`، واحد لكل معالج. وينشرها المشروع أيضًا موقّعة بـ PGP، في صفحة توقيعات كل إصدار، مثل [FreeBSD 15.1](https://www.freebsd.org/releases/15.1R/signatures/).",
      limits:
        "يُدعم الإصدار حتى ثلاثة أشهر بعد صدور الإصدار التالي في الفرع نفسه، ويُدعم الفرع من FreeBSD 15 فما بعد أربع سنوات. تحتاج وسيلة التثبيت إلى 256 MiB من الذاكرة على amd64. RISC-V منصة من المستوى 2. صور boot وmemstick الخاصة بالناشر غير موجودة في الكتالوج.",
    },
    windows: {
      title: "Windows ISO: SHA-256 وروابط Microsoft | Bonk",
      description:
        "قيمة SHA-256 لملفات ISO التقييمية من Windows 11 وLTSC وWindows Server، وصفحة Microsoft لملف ISO التجاري، والأمر الذي ينشئ وحدة USB.",
      choose:
        "يأتي ملف ISO التجاري من Windows 11 من صفحة Microsoft، ويحتاج إلى مفتاح منتج. الملفات الأخرى نسخ تقييمية: 90 يومًا لـ Windows 11 Enterprise وLTSC، و180 يومًا لـ Windows Server. توجّهها Microsoft إلى المختصين في تقنية المعلومات. توجد نسخة IoT LTSC التقييمية لـ ARM64 أيضًا.",
      verify:
        "تسرد Microsoft قيمة SHA-256 لملفات ISO التجارية حسب اللغة في [صفحة تنزيل Windows 11](https://www.microsoft.com/en-us/software-download/windows11)، تحت Verify your download. بالنسبة إلى النسخ التقييمية، حُسبت القيمة أعلاه من ملف Microsoft. يُكتب ملف ISO التجاري مع قيمته: `bonk disk write <DISK> windows.iso --sha256 <HEX> --yes`.",
      limits:
        "يطلب Windows 11 معالجًا 64 بت و4 GB من الذاكرة و64 GB من التخزين وTPM 2.0 وحاسوب PC يدعم Secure Boot. يستخرج Bonk محتوى ملف ISO إلى وحدة تبدأ في BIOS وUEFI، بسعة تصل إلى 2 TiB، أو في UEFI وحده مع `--table gpt`. بعد انتهاء المدة، تطفئ نسخة Windows 11 Enterprise التقييمية الحاسوب كل ساعة. انتهى دعم Windows 10 في 2025-10-14.",
    },
    zorin: {
      title: "Zorin OS ISO: قيمة SHA-256 لـ Core وLite وEducation | Bonk",
      description:
        "قيمة SHA-256 لملفات Zorin OS Core وLite وEducation ISO، للمقارنة مع القيم في صفحة المساعدة لدى الناشر، مع الرابط وأمر الكتابة.",
      choose:
        "Core هي النسخة المجانية للاستعمال اليومي. تضيف Education برامج للمدارس. تحتوي Lite على سطح مكتب Xfce لحاسوب قديم؛ وينوي الناشر إيقافها بعد Zorin OS 18. يبيع الناشر Pro ولا يدرجها الكتالوج. يمكن تجربة كل نسخة من الوحدة قبل التثبيت.",
      verify:
        "ينشر Zorin قيمة SHA-256 لملفات ISO الحالية في صفحة المساعدة [Check the integrity of your copy of Zorin OS](https://help.zorin.com/docs/getting-started/check-the-integrity-of-your-copy-of-zorin-os/). القيمة أعلاه محسوبة من ملف مرآة: قارنها بتلك الصفحة.",
      limits:
        "يحتاج Zorin OS إلى معالج Intel أو AMD بـ 64 بت و2 GB من الذاكرة، مع 15 GB من القرص لـ Core و35 GB لـ Education. لا توجد صورة لـ ARM، بما في ذلك Apple silicon. تحتاج Education إلى وحدة سعتها 16 GB. يبدأ Zorin OS مع تفعيل Secure Boot في معظم الحواسيب؛ وتطلب صفحة المساعدة لدى الناشر إيقافه في البقية. يُحدَّث Zorin OS 18 حتى يونيو 2029 على الأقل.",
    },
    manjaro: {
      title: "Manjaro ISO: SHA-256 لـ KDE وGNOME وXfce | Bonk",
      description:
        "قيمة SHA-256 لملفات Manjaro ISO مع KDE Plasma أو GNOME أو Xfce، وصور Manjaro ARM، مع رابطها والأمر الذي يكتبها.",
      choose:
        "تختلف صور x86_64 الرسمية الثلاث بسطح مكتبها: يمكن ضبط KDE Plasma بعمق، وGNOME حديث وبسيط، وXfce خفيف. تبدأ كل صورة بوضع live وتُثبَّت بمثبّت رسومي. صور ARM جاهزة للإقلاع، على Raspberry Pi 4 أو لوحة ARM64 عامة.",
      verify:
        "على خادم التنزيل، لكل ISO ملف `.sha256` وتوقيع `.sig` في العنوان نفسه: أضف الامتداد إلى الرابط أعلاه. تقود [صفحة تنزيل Manjaro](https://manjaro.org/products/download/x86) إلى الصور الحالية. تأتي صور ARM مع SHA-1 فقط؛ وقيمة SHA-256 أعلاه محسوبة من الملف.",
      limits:
        "تعود صور Manjaro ARM إلى 2023، ولم تُنشر بعدها صورة أحدث. Manjaro إصدار متدحرج: النظام المثبَّت يتبع تحديثاته، وصورة ISO الجديدة تخدم التثبيت الجديد. لا تبدأ صور x86_64 على حاسوب ARM. لا يدرج الكتالوج نسخ المجتمع مثل Cinnamon وi3 وSway.",
    },
    rockylinux: {
      title: "Rocky Linux ISO: قيمة SHA-256 لـ minimal وDVD وboot | Bonk",
      description:
        "قيمة SHA-256 لملفات Rocky Linux ISO: minimal وDVD وboot وlive، للإصدارات 8 و9 و10، لـ x86_64 وARM64، مع صور Raspberry Pi.",
      choose:
        "تثبّت صورة minimal خادمًا صغيرًا دون الحاجة إلى شبكة. تثبّت صورة DVD خادمًا أو سطح مكتب دون الحاجة إلى شبكة أيضًا، ويتجاوز حجمها 10 GB. تنزّل صورة boot ما تثبّته. تشغّل صور live سطح مكتب: Workstation هي GNOME، وKDE هي Plasma. تُكتب صور Raspberry Pi وSBC على بطاقة SD.",
      verify:
        "يحتوي كل مجلد ISO على ملف `CHECKSUM` وتوقيعه `CHECKSUM.asc`. لكل إصدار رئيسي مفتاح توقيع خاص به: البصمات في [GPG key info](https://rockylinux.org/resources/gpg-key-info).",
      limits:
        "على x86_64، يحتاج Rocky Linux 10 إلى معالج x86-64-v3، أي على الأقل Intel Haswell أو AMD Excavator. يطلب الناشر 2 GB من الذاكرة لتثبيت نصي، ويدعم كل إصدار عشر سنوات. لا تبدأ ملفات ISO من نوع minimal وDVD وboot لـ ARM64 إذا كُتبت وحدها على وحدة: توضع في [خزنة Bonk](/docs/#vault)، وهي تبدأ مع إيقاف Secure Boot.",
    },
    almalinux: {
      title: "AlmaLinux ISO: SHA-256 لـ x86_64 وv2 وARM64 | Bonk",
      description:
        "قيمة SHA-256 لملفات AlmaLinux 8 و9 و10 ISO، بما فيها بناء x86-64-v2 وصور Raspberry Pi، مع روابط repo.almalinux.org.",
      choose:
        "تُثبَّت صورة minimal دون اتصال، وتحتوي صورة DVD على جميع الحزم تقريبًا، وتنزّل صورة boot ما تثبّته. للإصدار 10، خذ صورة x86-64-v2 إذا كان المعالج أقدم من x86-64-v3. تشغّل صور live سطح مكتب GNOME أو KDE أو MATE أو Xfce. يحتاج Raspberry Pi 3 إلى صورة يحتوي اسم ملفها على mbr.",
      verify:
        "يحمل ملف `CHECKSUM` في كل مجلد ISO توقيعه الخاص، و`gpg --verify CHECKSUM` يتحقق منه. مفتاح كل إصدار موجود على repo.almalinux.org، و[دليل التثبيت](https://wiki.almalinux.org/documentation/installation-guide.html) يعطي الأوامر على Linux وmacOS وWindows.",
      limits:
        "ينتهي دعم الأمان في 2029-05-31 للإصدار 8، وفي 2032-05-31 للإصدار 9، وفي 2035-05-31 للإصدار 10. قد ترفض برامج ناشرين آخرين مبنية للإصدار 10 معالج x86-64-v2. يطلب AlmaLinux 1.5 GB من الذاكرة. تبدأ ملفات ISO من نوع minimal وDVD وboot لـ ARM64 من [خزنة Bonk](/docs/#vault)، لا من وحدة كُتبت عليها وحدها.",
    },
    alpine: {
      title: "Alpine Linux ISO: قيمة SHA-256 لـ standard وvirt | Bonk",
      description:
        "قيمة SHA-256 لملفات Alpine Linux ISO: standard وextended وvirt، لـ x86_64 وARM64 وRISC-V، مع الرابط ومفتاح GPG وأمر الكتابة.",
      choose:
        "تكفي صورة standard للبدء، وتنزّل الباقي. تحتوي صورة extended على الحزم الشائعة وعلى microcode المعالج، لموجّه أو خادم يعمل من الذاكرة. تحمل صورة virt نواة أصغر، مُعدّة للآلات الافتراضية. تشغّل الصور الثلاث سطر أوامر، حيث يثبّت `setup-alpine` النظام.",
      verify:
        "لكل ISO ملف `.sha256` وتوقيع `.asc`. تعطي [صفحة تنزيلات Alpine](https://alpinelinux.org/downloads/) بصمة المفتاح: 0482 D840 22F5 2DF1 C4E7 CD43 293A CD09 07D9 495A. ينصح Alpine بأخذ الملفين من موقعه، لا من مرآة.",
      limits:
        "يجب إيقاف Secure Boot للتثبيت؛ ويمكن ضبطه لاحقًا. يحتاج التثبيت من ملف ISO إلى 320 MB من الذاكرة، والنظام المثبَّت إلى 128 MB. يُدعم الفرع نحو سنتين، وتُدعم حزمه المجتمعية حتى الفرع التالي. Alpine مبني على musl وBusyBox.",
    },
    nixos: {
      title: "NixOS ISO: قيمة SHA-256 لـ graphical وminimal | Bonk",
      description:
        "قيمة SHA-256 لملفات NixOS ISO: graphical وminimal، لـ x86_64 وARM64، لكل إصدار مدعوم، مع رابط releases.nixos.org.",
      choose:
        "تشغّل صورة graphical سطح مكتب live فيه مثبّت رسومي، يعرض عدة أسطح مكتب. صورة minimal أصغر، وفيها سطر أوامر وأدوات إنقاذ: يُكتب التثبيت يدويًا في ملف إعدادات. تتوفر الصورتان لـ x86_64 وARM64.",
      verify:
        "توفّر [صفحة تنزيل NixOS](https://nixos.org/download/) رابط قيمة SHA-256 لكل صورة. الملف نفسه موجود على عنوان ملف ISO متبوعًا بـ `.sha256`. يشير الرابط أعلاه إلى بناء محدد، والقيمة هي قيمة ذلك البناء: يتحول رابط أحدث إصدار في الموقع إلى بناء أحدث عند كل تحديث للقناة.",
      limits:
        "يطلب دليل NixOS إيقاف Secure Boot للإقلاع في UEFI. ليس لصور ARM64 إقلاع USB خاص بها: يكتبها Bonk في [الوضع المختلط](/docs/#hybrid)، وتبدأ الوحدة في UEFI وحده. لملف نزّلته منفصلًا: `bonk disk write <DISK> nixos.iso --mode hybrid --yes`.",
    },
    tails: {
      title: "صورة Tails USB: قيمة SHA-256 والرابط الرسمي | Bonk",
      description:
        "قيمة SHA-256 لصورة Tails USB الحالية، ورابط tails.net وتوقيع OpenPGP الخاص بها والعتاد المطلوب، والأمر الذي يكتب الوحدة.",
      choose:
        "يحتوي الكتالوج على صورة USB، وهي الملف الذي تعدّه Tails لوحدات USB. ملف ISO الخاص بالناشر مخصص لقرص DVD أو لآلة افتراضية. خذ النسخة الحالية: Tails نظام live يبدأ من الوحدة ولا يثبّت شيئًا على الحاسوب.",
      verify:
        "تتحقق [صفحة تنزيل Tails](https://tails.net/install/download/) من الملف داخل المتصفح، وتعطي توقيع OpenPGP، ملف `.sig`، بمفتاح توقيع Tails. في الصفحة رابط إلى تحليل لهذه الطرق. تثبت القيمة أن الملف هو المذكور في القائمة، لا من أعده: التوقيع هو الذي يثبت ذلك.",
      limits:
        "يطلب Tails وحدة USB بسعة 8 GB و3 GB من الذاكرة، ومعالج x86-64. لا يعمل على Apple silicon أو الهواتف أو الأجهزة اللوحية أو Raspberry Pi، ولا تعمل بعض بطاقات Nvidia أو AMD Radeon. يبدأ مع تفعيل Secure Boot. تمحو كتابة الصورة فوق وحدة Tails موجودة مساحة التخزين الدائمة فيها (Persistent Storage).",
    },
    bazzite: {
      title: "Bazzite ISO: SHA-256 لـ PC وNVIDIA والأجهزة المحمولة | Bonk",
      description:
        "قيمة SHA-256 لملفات Bazzite ISO: KDE أو GNOME، وNVIDIA، ووضع ألعاب Steam للأجهزة المحمولة وغرفة المعيشة، مع روابط الناشر.",
      choose:
        "صور KDE وGNOME مخصصة لحاسوب مكتبي أو محمول ببطاقة رسوميات AMD أو Intel. صورة nvidia، التي يسميها الناشر nvidia-open، لبطاقات GTX 16 وRTX وما بعدها. الصور التي فيها وضع ألعاب Steam تبدأ مباشرة في Steam، لجهاز ألعاب محمول أو حاسوب بجانب التلفاز، وتحتاج إلى حساب Steam.",
      verify:
        "لكل ISO ملف مجموع تحقق في عنوانه متبوعًا بـ `-CHECKSUM`، مع قيمة SHA-256 الخاصة به. تُستبدل الصورة بالاسم نفسه: قد تكون القيمة المختلفة عائدة إلى بناء آخر. يوضح [دليل التثبيت](https://docs.bazzite.gg/General/Installation_Guide/Installing_Bazzite_for_Desktop_or_Laptop_Hardware/) كيف تُحسب قيمة الملف.",
      limits:
        "يبدأ Bazzite في UEFI وحده، ويطلب 8 GB من الذاكرة و64 GB على SSD وبطاقة رسوميات تدعم Vulkan 1.3. مع تفعيل Secure Boot، يجب تسجيل مفتاح Universal Blue عند أول تشغيل، بكلمة المرور `universalblue`. لا يدرج الكتالوج صور بطاقات GTX 900 و10. تحتاج أكبر صورة إلى وحدة سعتها 16 GB.",
    },
    mxlinux: {
      title: "MX Linux ISO: SHA-256 لـ Xfce وKDE وFluxbox | Bonk",
      description:
        "قيمة SHA-256 لملفات MX Linux ISO: Xfce وXfce AHS وKDE وFluxbox، مع الرابط ومفتاح التوقيع لكل نسخة وأمر الكتابة.",
      choose:
        "Xfce هي النسخة القياسية. تحمل صورة ahs سطح المكتب نفسه مع برامج ثابتة وبرامج تشغيل رسوميات أحدث، لعتاد حديث مثل معالج Intel من الجيل 10 أو رسوميات AMD Ryzen. وKDE Plasma مبنية على ahs أيضًا. Fluxbox مدير نوافذ بلا سطح مكتب كامل. تبدأ الأربع بوضع live وتحمل مثبّتًا.",
      verify:
        "لكل ISO ملف `.sha256` ونسخة موقعة منه `.sha256.asc` وتوقيع `.sig`. يتوقف المفتاح على النسخة: 9B68A1E8B9B6375C لـ Xfce، و70938C780679EE98 لـ KDE، و409C71B3BCFDED0A لـ Fluxbox. البصمات الكاملة في [Signed ISO files](https://mxlinux.org/wiki/system/signed-iso-files/).",
      limits:
        "الصور مخصصة لحواسيب PC بـ 64 بت. يفشل التحقق من التوقيع بمفتاح نسخة أخرى، مع أن الملف سليم. لا يدرج الكتالوج اللقطات الشهرية لـ MX Linux، وقيمتها غير معروفة هنا. تقدم SourceForge الملفات، ويقود رابطها إلى مرآة.",
    },
    centos: {
      title: "CentOS Stream ISO: SHA-256 للإصدارين 9 و10 | Bonk",
      description:
        "قيمة SHA-256 لملفات CentOS Stream 9 و10 ISO: DVD وboot وlive، لـ x86_64 وARM64، حسب تاريخ البناء، مع روابط mirror.stream.centos.org.",
      choose:
        "يُدرج الإصداران Stream 9 و10 بتاريخ بنائهما: معرّف كل صورة واسم ملفها يحددان الإصدار الرئيسي. تحتوي صورة DVD على الحزم، وتنزّلها صورة boot. تشغّل صور live، التي تصنعها مجموعة Alternative Images، سطح مكتب GNOME أو KDE أو Xfce أو MATE أو Cinnamon دون تثبيت.",
      verify:
        "يحتوي مجلد ISO على ملف `SHA256SUM`، وواحد لكل صورة. يضيف مجلد صور live التوقيع `SHA256SUM.asc`، بمفتاح مجموعة AltImages. تعطي [صفحة مفاتيح CentOS](https://www.centos.org/keys/) مفاتيح المشروع ومجموعاته.",
      limits:
        "تنتهي CentOS Stream 9 في 2027-05-31، وCentOS Stream 10 في 2030-05-31. تصدر CentOS Stream قبل Red Hat Enterprise Linux بقليل؛ انتهى دعم CentOS Linux 7 و8 ولا يُدرجان. يُستبدل البناء بالبناء التالي: قد تعود القيمة التي لم تعد مدرجة إلى تاريخ سابق. تحتاج صورة DVD إلى وحدة سعتها 16 GB، أو 32 GB في بعض الحالات.",
    },
  },
};
