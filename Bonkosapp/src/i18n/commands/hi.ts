export const commandTextsHi: Record<string, string> = {
  "Allows non-system internal disks (stronger warning)":
    "उन आंतरिक डिस्क की अनुमति देता है जो सिस्टम की नहीं हैं (अधिक कड़ी चेतावनी)",
  "Also offers non-system internal disks (stronger warning)":
    "वे आंतरिक डिस्क भी देता है जो सिस्टम की नहीं हैं (अधिक कड़ी चेतावनी)",
  "Also shows disks that are excluded or hidden, with the reason":
    "बाहर रखी गई या छिपी डिस्क भी कारण के साथ दिखाता है",
  "Also writes the log to this file (appends)": "लॉग को इस फ़ाइल में भी लिखता है (अंत में जोड़ता है)",
  "Burn speed as a multiple of the 1x speed of the disc, 4 for 4x; by default the drive chooses":
    "बर्न की गति, डिस्क की 1x गति के गुणज में, 4x के लिए 4; डिफ़ॉल्ट रूप से ड्राइव चुनती है",
  "Burns N discs: after each one is read back, the tray opens and the burn waits for the next blank disc [default: 1]":
    "N डिस्क बर्न करता है: हर डिस्क दोबारा पढ़े जाने के बाद ट्रे खुलती है और बर्न अगली खाली डिस्क की प्रतीक्षा करता है [डिफ़ॉल्ट: 1]",
  "Burns a catalog image even when it is not a disc image: its bytes are burned as a file, and the disc may not start; refused with a file":
    "कैटलॉग की इमेज तब भी बर्न करता है जब वह डिस्क इमेज न हो: उसके बाइट एक फ़ाइल के रूप में बर्न होते हैं, और डिस्क शायद शुरू न हो; फ़ाइल के साथ अस्वीकार होता है",
  "Burns an image to a blank CD, DVD or BD, then reads it back":
    "खाली CD, DVD या BD पर इमेज बर्न करता है, फिर उसे दोबारा पढ़ता है",
  "Burns with the laser off: the drive runs the whole burn and writes nothing; takes a blank CD-R, CD-RW or DVD-R, without --erase and for a single copy":
    "लेज़र बंद रखकर बर्न करता है: ड्राइव पूरी प्रक्रिया चलाती है और कुछ नहीं लिखती; खाली CD-R, CD-RW या DVD-R चाहिए, --erase के बिना और केवल एक प्रति के लिए",
  "Catalog address (`BONK_CATALOG_URL`); its signature is checked wherever it comes from; refused with a file":
    "कैटलॉग का पता (`BONK_CATALOG_URL`); वह कहीं से भी आए, उसका हस्ताक्षर जाँचा जाता है; फ़ाइल के साथ अस्वीकार होता है",
  "Catalog address; its signature is checked wherever it comes from":
    "कैटलॉग का पता; वह कहीं से भी आए, उसका हस्ताक्षर जाँचा जाता है",
  "Compares a disk, or the disc in an optical drive, with an image, without writing anything":
    "डिस्क की, या ऑप्टिकल ड्राइव में लगी डिस्क की, इमेज से तुलना करता है, बिना कुछ लिखे",
  "Confirms like --yes, and allows an internal disk admitted by --show-internal, without asking. Never a system disk: the safety filter always wins":
    "--yes की तरह पुष्टि करता है, और --show-internal से स्वीकृत आंतरिक डिस्क की बिना पूछे अनुमति देता है। सिस्टम डिस्क की कभी नहीं: सुरक्षा फ़िल्टर हमेशा ऊपर रहता है",
  "Confirms the burn: without --yes, Bonk does nothing (it never asks)":
    "बर्न की पुष्टि करता है: --yes के बिना Bonk कुछ नहीं करता (वह कभी सवाल नहीं पूछता)",
  "Confirms the repair": "मरम्मत की पुष्टि करता है",
  "Confirms the write: without --yes or --force, Bonk does nothing (it never asks)":
    "लिखने की पुष्टि करता है: --yes या --force के बिना Bonk कुछ नहीं करता (वह कभी सवाल नहीं पूछता)",
  "Describes the burn without writing to the disc": "डिस्क पर लिखे बिना बर्न का विवरण देता है",
  "Describes what would be done, without writing to the drive; a URL is still downloaded to the cache, as the analysis needs the image":
    "बताता है कि क्या होगा, ड्राइव पर लिखे बिना; पता फिर भी कैश में डाउनलोड होता है, क्योंकि विश्लेषण के लिए इमेज चाहिए",
  "Detailed log (-v), then very detailed (-vv), on standard error":
    "विस्तृत लॉग (-v), फिर बहुत विस्तृत (-vv), मानक त्रुटि आउटपुट पर",
  "Does not read the disc back after burning": "बर्न के बाद डिस्क को दोबारा नहीं पढ़ता",
  "Does not read the drive back after a raw write; a Windows drive is always read back file by file":
    "रॉ लिखने के बाद ड्राइव को दोबारा नहीं पढ़ता; Windows ड्राइव हमेशा फ़ाइल-दर-फ़ाइल दोबारा पढ़ी जाती है",
  "Does not repair the backup GPT after writing": "लिखने के बाद बैकअप GPT की मरम्मत नहीं करता",
  "Download directory": "डाउनलोड फ़ोल्डर",
  "Downloads folder; by default the user's cache folder":
    "डाउनलोड फ़ोल्डर; डिफ़ॉल्ट रूप से उपयोगकर्ता का कैश फ़ोल्डर",
  "Downloads folder; by default the user's cache folder; refused with a file":
    "डाउनलोड फ़ोल्डर; डिफ़ॉल्ट रूप से उपयोगकर्ता का कैश फ़ोल्डर; फ़ाइल के साथ अस्वीकार होता है",
  "Erases a rewritable disc that holds data, then burns it":
    "डेटा वाली पुनर्लेखन योग्य डिस्क को मिटाता है, फिर बर्न करता है",
  "Evaluates the disk in test mode: virtual disks allowed":
    "परीक्षण मोड में डिस्क का मूल्यांकन करता है: वर्चुअल डिस्क की अनुमति है",
  "Evaluates the disk, also offering non-system internal disks":
    "डिस्क का मूल्यांकन करता है, और वे आंतरिक डिस्क भी देता है जो सिस्टम की नहीं हैं",
  "File to take as the image in a zip or 7z archive that holds several":
    "कई फ़ाइलों वाले zip या 7z आर्काइव में इमेज मानी जाने वाली फ़ाइल",
  "Folder of the catalog copy; by default the user's cache folder; refused with a file":
    "कैटलॉग की प्रति का फ़ोल्डर; डिफ़ॉल्ट रूप से उपयोगकर्ता का कैश फ़ोल्डर; फ़ाइल के साथ अस्वीकार होता है",
  "Image file to burn; --image takes one from the catalog instead":
    "बर्न की जाने वाली इमेज फ़ाइल; --image इसके बजाय कैटलॉग से इमेज लेता है",
  "Image of the signed catalog (`bonk catalog list`): downloaded into the cache, checked, then burned; an image larger than the disc is refused before the download":
    "हस्ताक्षरित कैटलॉग की इमेज (`bonk catalog list`): कैश में डाउनलोड होती है, जाँची जाती है, फिर बर्न होती है; डिस्क से बड़ी इमेज डाउनलोड से पहले अस्वीकार होती है",
  "Image of the signed catalog (`bonk catalog list`): the disc in an optical drive is compared with its signed size and SHA-256, and nothing is downloaded":
    "हस्ताक्षरित कैटलॉग की इमेज (`bonk catalog list`): ऑप्टिकल ड्राइव की डिस्क की तुलना उसके हस्ताक्षरित आकार और SHA-256 से होती है, और कुछ डाउनलोड नहीं होता",
  "Image to write: a file (.img, .iso, .gz, .xz, .zst, .bz2, .zip, .7z, .vhd, .vhdx, .qcow2, .vmdk; the format is detected from its content) or an https:// URL to download (http:// only on this computer: localhost, 127.0.0.1, [::1]), with its checksum":
    "लिखी जाने वाली इमेज: एक फ़ाइल (.img, .iso, .gz, .xz, .zst, .bz2, .zip, .7z, .vhd, .vhdx, .qcow2, .vmdk; फ़ॉर्मैट सामग्री से पहचाना जाता है) या डाउनलोड के लिए https:// पता (http:// केवल इसी कंप्यूटर पर: localhost, 127.0.0.1, [::1]), उसके हैश के साथ",
  "JSON output, for scripts": "JSON आउटपुट, स्क्रिप्ट के लिए",
  "Keeps one architecture, as the catalog names it (x86_64, aarch64, i686, riscv64)":
    "एक आर्किटेक्चर रखता है, कैटलॉग में दिए नाम से (x86_64, aarch64, i686, riscv64)",
  "Keeps one base of the catalog (debian, arch)": "कैटलॉग का एक आधार रखता है (debian, arch)",
  "Keeps one desktop (gnome, kde, none)": "एक डेस्कटॉप रखता है (gnome, kde, none)",
  "Keeps one life cycle: lts, stable, end_of_life, archive":
    "एक जीवन चक्र रखता है: lts, stable, end_of_life, archive",
  "Keeps one medium (usb, sd, optical)": "एक माध्यम रखता है (usb, sd, optical)",
  "Keeps one system (ubuntu)": "केवल एक सिस्टम रखता है (ubuntu)",
  "Keeps one usage category of the catalog (office, server)":
    "कैटलॉग की एक उपयोग श्रेणी रखता है (office, server)",
  "Keeps only the result: no automatic progress line (`--progress json` still applies), and only errors in the log":
    "केवल परिणाम रखता है: अपने आप दिखने वाली प्रगति पंक्ति नहीं (`--progress json` फिर भी लागू रहता है), और लॉग में केवल त्रुटियाँ",
  "Keeps the images that start from this disk, or that burn to the disc of this optical drive and fit on it (identifiers: `bonk list`)":
    "वे इमेज रखता है जो इस डिस्क से शुरू होती हैं, या जो इस ऑप्टिकल ड्राइव की डिस्क पर बर्न होती हैं और उसमें समाती हैं (पहचानकर्ता: `bonk list`)",
  "Keeps the images whose system or image name holds every word, any case or accent (kubuntu)":
    "वे इमेज रखता है जिनके सिस्टम या इमेज के नाम में हर शब्द हो, अक्षर बड़े-छोटे हों या मात्रा-चिह्न वाले (kubuntu)",
  "Lists kept images, unfinished downloads included": "रखी हुई इमेज सूचीबद्ध करता है, अधूरे डाउनलोड समेत",
  "Lists the disks Bonk can write to, then, on Linux and in Termux, the optical drives with the disc each one holds (read only)":
    "वे डिस्क सूचीबद्ध करता है जिन पर Bonk लिख सकता है, फिर Linux और Termux पर ऑप्टिकल ड्राइव, हर एक में मौजूद डिस्क के साथ (केवल पढ़ना)",
  "Lists the images of the signed catalog": "हस्ताक्षरित कैटलॉग की इमेज सूचीबद्ध करता है",
  "Log format: text, or one JSON event per line [possible values: text, json]":
    "लॉग का फ़ॉर्मैट: टेक्स्ट, या हर पंक्ति में एक JSON इवेंट [संभावित मान: text, json]",
  "Logs each block access (offset, duration, checksum), `=metadata` by default; `=data` adds the first bytes, for an image file only":
    "हर ब्लॉक एक्सेस दर्ज करता है (स्थान, अवधि, चेकसम), डिफ़ॉल्ट `=metadata`; `=data` पहले बाइट भी जोड़ता है, केवल इमेज फ़ाइल के लिए",
  "Missing rights to unmount the disc: auto (asks the system) or never (the caller's rights only)":
    "डिस्क को अनमाउंट करने के अधिकार न होने पर: auto (सिस्टम से माँगता है) या never (केवल कमांड चलाने वाले के अधिकार)",
  "Missing rights: auto (asks the system) or never (the caller's rights only)":
    "अधिकार न होने पर: auto (सिस्टम से माँगता है) या never (केवल कमांड चलाने वाले के अधिकार)",
  "Name to keep a downloaded address under, when the address does not end with it (a share link)":
    "डाउनलोड किए गए पते को रखने का नाम, जब पता उस नाम पर समाप्त न हो (साझा करने का लिंक)",
  "Never opens the window: without a command, shows help and fails, for scripts":
    "विंडो कभी नहीं खोलता: कमांड न हो तो सहायता दिखाकर विफल होता है, स्क्रिप्ट के लिए",
  "No color in the help and usage errors": "सहायता और उपयोग की त्रुटियों में रंग नहीं",
  "Order: system, released, name, size": "क्रम: system, released, name, size",
  "Partition table of a Windows drive: mbr boots in BIOS and UEFI (up to 2 TiB), gpt in UEFI only [default: mbr] [possible values: gpt, mbr]":
    "Windows ड्राइव की पार्टीशन टेबल: mbr BIOS और UEFI में बूट होती है (2 TiB तक), gpt केवल UEFI में [डिफ़ॉल्ट: mbr] [संभावित मान: gpt, mbr]",
  "Progress: auto, json (one event per line) or none":
    "प्रगति: auto, json (हर पंक्ति में एक इवेंट) या none",
  "Published SHA-256 checksum of this file: checked before burning":
    "इस फ़ाइल का प्रकाशित SHA-256 हैश: बर्न से पहले जाँचा जाता है",
  "Published SHA-256 checksum of this file: checked before touching the drive":
    "इस फ़ाइल का प्रकाशित SHA-256 हैश: ड्राइव को छूने से पहले जाँचा जाता है",
  "Published checksum file (SHA256SUMS), path or https:// URL: the checksum is looked up by image name":
    "प्रकाशित हैश फ़ाइल (SHA256SUMS), पथ या https:// पता: हैश इमेज के नाम से खोजा जाता है",
  "Reference image; required for a disk, replaced by --image for a disc of the catalog":
    "संदर्भ इमेज; डिस्क ड्राइव के लिए ज़रूरी, कैटलॉग की ऑप्टिकल डिस्क के लिए इसकी जगह --image",
  "Removes kept images, or only the one with the given hash; a URL will be downloaded again at the next write":
    "रखी हुई इमेज हटाता है, या केवल दिए गए हैश वाली; पता अगली बार लिखते समय फिर डाउनलोड होगा",
  "Repairs the GPT of a disk or image": "डिस्क या इमेज की GPT की मरम्मत करता है",
  "Replays a captured listing (`bonk diagnose --capture`) instead of reading this system: reading, `--dry-run` and `--simulate` only, never writes to a disk":
    "इस सिस्टम को पढ़ने के बजाय पहले से दर्ज सूची (`bonk diagnose --capture`) दोहराता है: केवल पढ़ना, `--dry-run` और `--simulate`, डिस्क पर कभी नहीं लिखता",
  "Result as JSON": "परिणाम JSON में",
  "SHA-256 of the one image to remove; without it, all are removed":
    "हटाई जाने वाली एक इमेज का SHA-256; इसके बिना सभी हट जाती हैं",
  "Says what would be removed, without removing anything": "बताता है कि क्या हटेगा, बिना कुछ हटाए",
  "Says whether anything needs repair, without writing anything":
    "बताता है कि मरम्मत की ज़रूरत है या नहीं, बिना कुछ लिखे",
  "Sends all network traffic through this proxy instead of the `proxy` setting (`BONK_PROXY`, `bonk config set proxy`): socks5h://, http:// or https://, user:password@ allowed; socks5h:// for Tor. Never falls back to a direct connection":
    "सारा नेटवर्क ट्रैफ़िक `proxy` सेटिंग (`BONK_PROXY`, `bonk config set proxy`) के बजाय इस प्रॉक्सी से भेजता है: socks5h://, http:// या https://, user:password@ मान्य है; Tor के लिए socks5h://। कभी सीधा कनेक्शन नहीं अपनाता",
  "Shows each step and the end in the system's notifications (Linux, Windows)":
    "हर चरण और समाप्ति को सिस्टम की सूचनाओं में दिखाता है (Linux, Windows)",
  "Shows the details of a disk (read only)": "डिस्क का विवरण दिखाता है (केवल पढ़ना)",
  "Size of the target image created by --simulate (decimal or 0x...); by default the source image's size when raw":
    "--simulate से बनी लक्ष्य इमेज का आकार (दशमलव या 0x...); स्रोत इमेज रॉ हो तो डिफ़ॉल्ट रूप से उसी का आकार",
  "Stable disk identifier (see `bonk list --all`), its path (`/dev/sdb`), an image file or its https:// address":
    "डिस्क का स्थिर पहचानकर्ता (देखें `bonk list --all`), उसका पथ (`/dev/sdb`), इमेज फ़ाइल या उसका https:// पता",
  "Stable disk identifier (see `bonk list`); with --simulate, path of the target image file":
    "डिस्क का स्थिर पहचानकर्ता (देखें `bonk list`); --simulate के साथ, लक्ष्य इमेज फ़ाइल का पथ",
  "Stable identifier of the disk or of the optical drive (see `bonk list`); with --simulate, path of the target image file":
    "डिस्क या ऑप्टिकल ड्राइव का स्थिर पहचानकर्ता (देखें `bonk list`); --simulate के साथ, लक्ष्य इमेज फ़ाइल का पथ",
  "Stable identifier of the optical drive (see `bonk list`)":
    "ऑप्टिकल ड्राइव का स्थिर पहचानकर्ता (देखें `bonk list`)",
  "Test mode: allows virtual disks": "परीक्षण मोड: वर्चुअल डिस्क की अनुमति देता है",
  "Test mode: allows virtual disks (loop, zram, virtual machine)":
    "परीक्षण मोड: वर्चुअल डिस्क की अनुमति देता है (loop, zram, वर्चुअल मशीन)",
  "The target is an image file (created if missing, with --size), not a disk: replays the operation without hardware":
    "लक्ष्य एक इमेज फ़ाइल है (न हो तो --size के साथ बनाई जाती है), डिस्क नहीं: हार्डवेयर के बिना पूरी कार्रवाई दोहराता है",
  "Writes a catalog image even where it does not start from a drive: its bytes are written as they are, and the drive may not start; refused with a file":
    "कैटलॉग की इमेज तब भी लिखता है जब वह ड्राइव से शुरू न होती हो: उसके बाइट जैसे हैं वैसे लिखे जाते हैं, और ड्राइव शायद शुरू न हो; फ़ाइल के साथ अस्वीकार होता है",
  "Writes an image of the signed catalog (bonk catalog list): link and hash come from it":
    "हस्ताक्षरित कैटलॉग की इमेज लिखता है (bonk catalog list): लिंक और हैश वहीं से आते हैं",
  "Writes an image to a disk, then verifies it (`--simulate`: to an image file)":
    "डिस्क पर इमेज लिखता है, फिर उसे जाँचता है (`--simulate`: इमेज फ़ाइल में)",
  "auto: analyzes the image, extracts a Windows ISO and refuses what would not boot; raw: writes the bytes as they are; extract: requires a Windows ISO; hybrid: makes a DVD-only ISO start from the drive":
    "auto: इमेज का विश्लेषण करता है, Windows ISO को निकालता है और जो बूट नहीं होगा उसे अस्वीकार करता है; raw: बाइट जैसे हैं वैसे लिखता है; extract: Windows ISO ही माँगता है; hybrid: केवल DVD के लिए बनी ISO को ड्राइव से शुरू होने लायक बनाता है",
};
