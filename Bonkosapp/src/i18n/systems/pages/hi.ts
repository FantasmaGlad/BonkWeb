import type { SystemPagesText } from "../../../types/systemPage";

export const systemPagesHi: SystemPagesText = {
  labels: {
    hashes: "हर इमेज का SHA-256",
    older: "वे संस्करण जिनका समर्थन समाप्त हो चुका है, और संग्रहीत संस्करण",
    noHash: "कैटलॉग में इस इमेज का SHA-256 नहीं है।",
    choose: "कौन सी इमेज लें",
    verify: "प्रकाशक की फ़ाइलों से जाँचें",
    limits: "सीमाएँ",
  },
  systems: {
    ubuntu: {
      title: "Ubuntu ISO: SHA-256 और आधिकारिक लिंक | Bonk",
      description:
        "हर Ubuntu ISO का SHA-256, डेस्कटॉप और सर्वर, LTS और अंतरिम रिलीज़, x86_64, ARM64 और RISC-V के लिए, Canonical के लिंक और उसे लिखने के कमांड के साथ।",
      choose:
        "desktop इमेज एक live सिस्टम शुरू करती है, फिर उसे इंस्टॉल करती है। server इमेज बिना ग्राफ़िकल इंटरफ़ेस वाला सिस्टम इंस्टॉल करती है। LTS रिलीज़ को पाँच वर्ष का मानक सुरक्षा रखरखाव मिलता है; अंतरिम रिलीज़ को नौ महीने। raspi इमेज Raspberry Pi बोर्डों के लिए हैं और SD कार्ड पर लिखी जाती हैं।",
      verify:
        "Canonical `SHA256SUMS` को इमेज के साथ रखता है, और `SHA256SUMS.gpg` को भी, जो Ubuntu CD Image Automatic Signing Key से किया गया उसका हस्ताक्षर है। Canonical का पेज [Verify an Ubuntu image](https://documentation.ubuntu.com/security/software-integrity/image-verification/) कुंजी का पता और जाँच का क्रम देता है।",
      limits:
        "Canonical डेस्कटॉप के लिए 6 GB मेमोरी और 25 GB डिस्क, सर्वर के लिए 1.5 GB और 5 GB माँगता है। इसका बूट लोडर x86_64 और ARM64 पर Secure Boot के लिए हस्ताक्षरित है। जिस संस्करण का मानक समर्थन समाप्त हो चुका है, वह अपनी समाप्ति तिथि के साथ सूची में रहता है: Ubuntu Pro के बिना उसे अब अपडेट नहीं मिलते।",
    },
    debian: {
      title: "Debian ISO: netinst, live और DVD का SHA-256 | Bonk",
      description:
        "Debian netinst, DVD और live इमेज का SHA-256, मौजूदा और पिछली रिलीज़, प्रोसेसर के हिसाब से, हर एक के साथ cdimage.debian.org पर उसका लिंक।",
      choose:
        "netinst इमेज में बेस सिस्टम होता है, और बाकी वह इंस्टॉलेशन के दौरान डाउनलोड करती है। DVD इमेज में ज़्यादा पैकेज होते हैं, धीमे नेटवर्क वाले कंप्यूटर के लिए। एक live इमेज ड्राइव से एक डेस्कटॉप शुरू करती है (GNOME, KDE, Xfce, Cinnamon, MATE, LXQt या LXDE) और उसे इंस्टॉल कर सकती है; Debian live इमेज सिर्फ़ x86_64 के लिए प्रकाशित करता है।",
      verify:
        "cdimage.debian.org के हर फ़ोल्डर में `SHA256SUMS` और `SHA512SUMS` हैं, जिनके हस्ताक्षर `SHA256SUMS.sign` और `SHA512SUMS.sign` में हैं। साइनिंग कुंजियाँ और उनके फ़िंगरप्रिंट [Verifying authenticity of Debian images](https://www.debian.org/CD/verify) पर हैं, और Debian keyring में भी।",
      limits:
        "Debian 13 से 32-bit PC के लिए कोई इंस्टॉलर नहीं है: i686 के लिए आख़िरी रिलीज़ Debian 12 है, जिसका दीर्घकालिक समर्थन 2028-06-30 तक है। टेक्स्ट इंस्टॉल के लिए 512 MB मेमोरी चाहिए। Secure Boot चालू होने पर कुछ नए PC Debian को तब तक अस्वीकार करते हैं, जब तक फ़र्मवेयर सेटिंग्स में Microsoft 3rd Party UEFI सर्टिफ़िकेट की अनुमति न दी जाए।",
    },
    arch: {
      title: "Arch Linux ISO: मौजूदा इमेज का SHA-256 | Bonk",
      description:
        "x86_64 के लिए मौजूदा Arch Linux ISO का SHA-256, उसका आधिकारिक लिंक, उसका PGP हस्ताक्षर, और Bonk का सटीक कमांड जो उसे USB ड्राइव पर लिखता है।",
      choose:
        "Arch Linux x86_64 के लिए एक ही इंस्टॉलेशन इमेज प्रकाशित करता है, जो हर महीने नई होती है। यह एक कमांड लाइन शुरू करती है, जिससे इंस्टॉलेशन के दौरान डाउनलोड हुए पैकेज से सिस्टम हाथ से इंस्टॉल होता है। इंस्टॉल हो चुका सिस्टम pacman से खुद अपडेट होता है: नई इमेज सिर्फ़ नए इंस्टॉलेशन के लिए काम आती है।",
      verify:
        "[डाउनलोड पेज](https://archlinux.org/download/) SHA-256 और BLAKE2b हैश देता है, `sha256sums.txt` और `b2sums.txt` में, और ISO के बगल की `.sig` फ़ाइल में PGP हस्ताक्षर। साइनिंग कुंजी WKD के ज़रिए archlinux.org डोमेन से मिलती है, पेज पर दिखाए गए `sq` या `gpg` कमांड से।",
      limits:
        "इमेज Secure Boot का समर्थन नहीं करती: इमेज शुरू करने के लिए Secure Boot बंद करना होगा, और इंस्टॉलेशन के बाद उसे सेट किया जा सकता है। इंस्टॉलेशन के लिए इंटरनेट कनेक्शन चाहिए। Arch Linux कम से कम 512 MiB मेमोरी पर चलता है, और उसकी इंस्टॉलेशन गाइड बताती है कि live सिस्टम को उससे ज़्यादा चाहिए।",
    },
    fedora: {
      title: "Fedora ISO: हर संस्करण का SHA-256 | Bonk",
      description:
        "Fedora Workstation, KDE, Server, IoT, spins, labs और Atomic Desktops का SHA-256, x86_64 और ARM64 के लिए, Fedora के अपने लिंक के साथ।",
      choose:
        "Workstation में GNOME डेस्कटॉप है, KDE में Plasma डेस्कटॉप; दोनों ड्राइव से live शुरू होते हैं। Spins दूसरे डेस्कटॉप लाते हैं, labs एक खास उपयोग के लिए सॉफ़्टवेयर का सेट। Silverblue, Kinoite और बाकी Atomic Desktops एक साथ पूरे अपडेट होते हैं। Server और netinst इमेज live सिस्टम के बिना इंस्टॉल होती हैं। डिस्क इमेज ARM बोर्डों के लिए हैं।",
      verify:
        "हर इमेज फ़ोल्डर में एक `CHECKSUM` फ़ाइल है, जिसके साथ उसका अपना OpenPGP हस्ताक्षर है। [Fedora सुरक्षा पेज](https://fedoraproject.org/security/) कुंजियाँ देता है, `fedora.gpg` में, और `sq` या `gpgv` कमांड जो हैश की तुलना से पहले हस्ताक्षर जाँचता है।",
      limits:
        "Fedora की हर रिलीज़ का रखरखाव लगभग 13 महीने तक होता है, और लगभग हर छह महीने में एक नई रिलीज़ आती है। Fedora ज़्यादातर वेरिएंट के लिए 4 GB मेमोरी और 40 GB डिस्क की सिफ़ारिश करता है। Secure Boot के तहत कर्नल ऐसा मॉड्यूल अस्वीकार करता है जिस पर किसी भरोसेमंद कुंजी ने हस्ताक्षर न किए हों, जैसे उसी कंप्यूटर पर बनाया गया ग्राफ़िक्स ड्राइवर।",
    },
    linuxmint: {
      title: "Linux Mint ISO: Cinnamon, MATE, Xfce का SHA-256 | Bonk",
      description:
        "Linux Mint ISO फ़ाइलों का SHA-256: Cinnamon, MATE, Xfce, HWE और Debian Edition, हर समर्थित संस्करण के लिए, लिंक और कमांड के साथ।",
      choose:
        "Cinnamon मुख्य संस्करण है, MATE एक क्लासिक डेस्कटॉप है और Xfce तीनों में सबसे हल्का। HWE या Edge इमेज में नया कर्नल होता है, उस कंप्यूटर के लिए जो मानक इमेज के लिए बहुत नया है। LMDE, Ubuntu के बजाय Debian पर बना है। हर इमेज पहले live शुरू होती है, फिर इंस्टॉल होती है।",
      verify:
        "मिरर पर `sha256sum.txt` और उसका हस्ताक्षर `sha256sum.txt.gpg` होते हैं। साइनिंग कुंजी का फ़िंगरप्रिंट है 27DE B156 44C6 B3CF 3BD7 D291 300F 846B A25B AE09। [Linux Mint इंस्टॉलेशन गाइड](https://linuxmint-installation-guide.readthedocs.io/en/latest/verify.html) Linux, macOS और Windows पर चरण बताती है।",
      limits:
        "इमेज 64-bit PC के लिए हैं: संस्करण 20 से कोई 32-bit इमेज नहीं है। Linux Mint 2 GB मेमोरी और 20 GB डिस्क माँगता है। संस्करण 21 अप्रैल 2027 तक, 22 अप्रैल 2029 तक और 27 अप्रैल 2031 तक समर्थित है। अगर Secure Boot इंस्टॉल किए गए सिस्टम को रोकता है, तो गाइड Secure Boot बंद करने को कहती है।",
    },
    kali: {
      title: "Kali Linux ISO और ARM इमेज: SHA-256 | Bonk",
      description:
        "Kali Linux installer, netinst, Purple और Raspberry Pi इमेज का SHA-256, x86_64 और ARM64 के लिए, cdimage.kali.org के लिंक के साथ।",
      choose:
        "Kali installer इमेज की सिफ़ारिश करता है: उसमें पैकेज होते हैं और वह बिना नेटवर्क के इंस्टॉल होती है। netinst इमेज इंस्टॉलेशन के दौरान सभी पैकेज डाउनलोड करती है। दोनों में से कोई live सिस्टम शुरू नहीं करती। Raspberry Pi और Pinebook इमेज बूट के लिए तैयार हैं और SD कार्ड पर लिखी जाती हैं। Kali पेनेट्रेशन टेस्टिंग के लिए बना है, पहले Linux सिस्टम के तौर पर इस्तेमाल के लिए नहीं।",
      verify:
        "ISO फ़ाइलों के बगल में `SHA256SUMS` है, जिसका हस्ताक्षर `SHA256SUMS.gpg` में है और इस कुंजी से किया गया है: 827C 8569 F251 8CC6 77FE CA1A ED65 462E C8D5 E4C5। पेज [Download Kali Linux images securely](https://www.kali.org/docs/introduction/download-images-securely/) दिखाता है कि कुंजी कैसे इम्पोर्ट करें और फ़ाइल कैसे जाँचें।",
      limits:
        "Secure Boot बंद करना होगा: Kali का कर्नल हस्ताक्षरित नहीं है। डिफ़ॉल्ट Xfce डेस्कटॉप अपने टूल्स के साथ 2 GB मेमोरी और 20 GB डिस्क माँगता है; बिना डेस्कटॉप वाला सिस्टम 128 MB मेमोरी से भी शुरू हो जाता है। live इमेज torrent से प्रकाशित होती हैं, इसलिए कैटलॉग उन्हें सूचीबद्ध नहीं करता।",
    },
    opensuse: {
      title: "openSUSE ISO: Tumbleweed और Leap का SHA-256 | Bonk",
      description:
        "openSUSE Tumbleweed, Leap और MicroOS ISO फ़ाइलों का SHA-256, ऑफ़लाइन और नेटवर्क इंस्टॉलर, प्रोसेसर के हिसाब से, प्रकाशक के लिंक के साथ।",
      choose:
        "Tumbleweed एक रोलिंग रिलीज़ है, जो लगातार अपडेट होती है। Leap की रिलीज़ निश्चित होती हैं, और Leap 16.0 से हर रिलीज़ 24 महीने तक समर्थित है। offline या DVD इमेज में ज़्यादातर पैकेज होते हैं; नेटवर्क इमेज चुने हुए पैकेज डाउनलोड करती है, और उसके लिए कनेक्शन चाहिए। MicroOS कंटेनरों के लिए एक छोटा सिस्टम है, जिसका root फ़ाइल सिस्टम केवल पढ़ने योग्य है और अपडेट एटॉमिक हैं।",
      verify:
        "हर Tumbleweed ISO के साथ `.sha256` फ़ाइल है और उसका हस्ताक्षर `.sha256.asc`; Leap 16.0 की `.sha512` और `.sha512.asc`। Leap 16.0 के लिए, ऊपर दिए SHA-256 की गणना फ़ाइल से की गई है, जिसका SHA-512 प्रकाशित SHA-512 से मेल खाता है। [डाउनलोड पेज](https://get.opensuse.org/tumbleweed/) हर इमेज के checksum और हस्ताक्षर के लिंक देता है।",
      limits:
        "openSUSE 2 GB मेमोरी और 40 GB खाली डिस्क माँगता है। Tumbleweed का स्नैपशॉट कुछ दिनों में बदल दिया जाता है: किसी पुरानी फ़ाइल का हैश यहाँ सूचीबद्ध नहीं रहता, और फ़ाइल खुद सर्वर से हट जाती है। प्रकाशक अपनी live इमेज से इंस्टॉल न करने की सलाह देता है, और वे कैटलॉग में शामिल नहीं हैं।",
    },
    raspios: {
      title: "Raspberry Pi OS इमेज: SHA-256, Lite और डेस्कटॉप | Bonk",
      description:
        "64-bit Raspberry Pi OS इमेज, Lite और डेस्कटॉप, और PC के लिए डेस्कटॉप का SHA-256, raspberrypi.com के लिंक और लिखने के कमांड के साथ।",
      choose:
        "डेस्कटॉप इमेज स्क्रीन वाले Raspberry Pi के लिए है। Lite में सिर्फ़ कमांड लाइन है, सर्वर या बिना स्क्रीन वाले बोर्ड के लिए। दोनों 64-bit हैं, Raspberry Pi 3, 4 और 5 के लिए। x86_64 इमेज वही डेस्कटॉप है, एक साधारण PC के लिए; यह USB ड्राइव से शुरू होती है।",
      verify:
        "[downloads.raspberrypi.com](https://downloads.raspberrypi.com/raspios_lite_arm64/images/) पर हर इमेज का अपना फ़ोल्डर है, जिसमें `.sha256` फ़ाइल और `.sig` हस्ताक्षर है। हैश संपीड़ित फ़ाइल `.img.xz` का है: उसे अनपैक करने से पहले हैश का मिलान करें। Bonk यह फ़ाइल जैसी है वैसी लेता है और लिखते समय उसे अनपैक करता है।",
      limits:
        "मूल Raspberry Pi, Raspberry Pi 2 और पहले Zero को 32-bit संस्करण चाहिए, जो यह कैटलॉग सूचीबद्ध नहीं करता। Raspberry Pi डेस्कटॉप के लिए 32 GB कार्ड और Lite के लिए 8 GB कार्ड की सिफ़ारिश करता है, और कार्ड 2 TB से कम का होना चाहिए। पहली बार शुरू होने पर यूज़र नाम और पासवर्ड माँगा जाता है। नया प्रमुख संस्करण नए सिरे से इंस्टॉल होता है, उसी जगह अपडेट नहीं होता।",
    },
    freebsd: {
      title: "FreeBSD ISO: disc1 और dvd1 का SHA-256 | Bonk",
      description:
        "amd64, ARM64 और RISC-V के लिए FreeBSD disc1 और dvd1 इमेज का SHA-256, समर्थित और संग्रहीत रिलीज़, लिंक और सटीक कमांड के साथ।",
      choose:
        "disc1 इमेज में वह सब है जिससे बिना नेटवर्क के FreeBSD इंस्टॉल होता है: सिस्टम, उसका सोर्स और ports। dvd1 इमेज में विंडो मैनेजर और कुछ एप्लिकेशन के तैयार पैकेज जुड़ते हैं। इंस्टॉलर टेक्स्ट मोड में चलता है। दो रिलीज़ ब्रांच एक साथ समर्थित हैं, हर एक की अपनी इमेज के साथ।",
      verify:
        "हर रिलीज़ फ़ोल्डर में `CHECKSUM.SHA256` और `CHECKSUM.SHA512` फ़ाइलें हैं, हर प्रोसेसर के लिए एक। प्रोजेक्ट इन्हें हर रिलीज़ के हस्ताक्षर पेज पर PGP से हस्ताक्षरित भी प्रकाशित करता है, जैसे [FreeBSD 15.1](https://www.freebsd.org/releases/15.1R/signatures/)।",
      limits:
        "कोई रिलीज़ उसी ब्रांच की अगली रिलीज़ के तीन महीने बाद तक समर्थित रहती है, और FreeBSD 15 तथा उसके बाद की ब्रांच चार वर्ष तक। amd64 पर इंस्टॉलेशन मीडिया को 256 MiB मेमोरी चाहिए। RISC-V Tier 2 प्लेटफ़ॉर्म है। प्रकाशक की boot और memstick इमेज इस कैटलॉग में नहीं हैं।",
    },
    windows: {
      title: "Windows ISO: SHA-256 और Microsoft के लिंक | Bonk",
      description:
        "Windows 11, LTSC और Windows Server की मूल्यांकन ISO फ़ाइलों का SHA-256, रिटेल ISO के लिए Microsoft का पेज और USB ड्राइव बनाने का कमांड।",
      choose:
        "Windows 11 की रिटेल ISO Microsoft के पेज से आती है और एक प्रोडक्ट कुंजी माँगती है। बाकी फ़ाइलें मूल्यांकन संस्करण हैं: Windows 11 Enterprise और LTSC के लिए 90 दिन, Windows Server के लिए 180 दिन। Microsoft इन्हें IT पेशेवरों के लिए पेश करता है। IoT LTSC मूल्यांकन संस्करण ARM64 के लिए भी उपलब्ध है।",
      verify:
        "Microsoft अपनी रिटेल ISO फ़ाइलों का SHA-256 भाषा के हिसाब से [Windows 11 डाउनलोड पेज](https://www.microsoft.com/en-us/software-download/windows11) पर सूचीबद्ध करता है, Verify your download के अंतर्गत। मूल्यांकन संस्करणों के लिए, ऊपर दिए हैश की गणना Microsoft की फ़ाइल से की गई है। एक रिटेल ISO उसके हैश के साथ लिखी जाती है: `bonk disk write <DISK> windows.iso --sha256 <HEX> --yes`।",
      limits:
        "Windows 11 को 64-bit प्रोसेसर, 4 GB मेमोरी, 64 GB स्टोरेज, TPM 2.0 और Secure Boot का समर्थन करने वाला PC चाहिए। Bonk ISO को एक ऐसी ड्राइव पर निकालता है जो BIOS और UEFI में शुरू होती है, 2 TiB तक; या `--table gpt` के साथ सिर्फ़ UEFI में। मियाद खत्म होने के बाद, Windows 11 Enterprise का मूल्यांकन संस्करण हर घंटे PC बंद कर देता है। Windows 10 का समर्थन 2025-10-14 को समाप्त हुआ।",
    },
    zorin: {
      title: "Zorin OS ISO: Core, Lite, Education का SHA-256 | Bonk",
      description:
        "Zorin OS Core, Lite और Education ISO फ़ाइलों का SHA-256, प्रकाशक के सहायता पेज पर दिए मानों से मिलान के लिए, लिंक और लिखने के कमांड के साथ।",
      choose:
        "Core रोज़मर्रा के उपयोग के लिए मुफ़्त संस्करण है। Education स्कूलों के लिए सॉफ़्टवेयर जोड़ता है। Lite में Xfce डेस्कटॉप है, पुराने कंप्यूटर के लिए; प्रकाशक इसे Zorin OS 18 के बाद बंद करने का इरादा रखता है। Pro प्रकाशक बेचता है और कैटलॉग में नहीं है। हर संस्करण इंस्टॉल करने से पहले ड्राइव से आज़माया जा सकता है।",
      verify:
        "Zorin अपनी मौजूदा ISO फ़ाइलों का SHA-256 सहायता पेज [Check the integrity of your copy of Zorin OS](https://help.zorin.com/docs/getting-started/check-the-integrity-of-your-copy-of-zorin-os/) पर प्रकाशित करता है। ऊपर दिए हैश की गणना एक मिरर की फ़ाइल से की गई है: उसका मिलान उस पेज से करें।",
      limits:
        "Zorin OS को 64-bit Intel या AMD प्रोसेसर और 2 GB मेमोरी चाहिए, Core के लिए 15 GB और Education के लिए 35 GB डिस्क। ARM के लिए कोई इमेज नहीं है, Apple silicon सहित। Education को 16 GB ड्राइव चाहिए। Zorin OS ज़्यादातर कंप्यूटरों पर Secure Boot चालू रहते हुए शुरू होता है; बाकी पर प्रकाशक का सहायता पेज उसे बंद करने को कहता है। Zorin OS 18 को कम से कम जून 2029 तक अपडेट मिलते हैं।",
    },
    manjaro: {
      title: "Manjaro ISO: KDE, GNOME और Xfce का SHA-256 | Bonk",
      description:
        "KDE Plasma, GNOME या Xfce के साथ Manjaro ISO फ़ाइलों का SHA-256, और Manjaro ARM इमेज का, उनके लिंक और लिखने के कमांड के साथ।",
      choose:
        "तीन आधिकारिक x86_64 इमेज अपने डेस्कटॉप में अलग हैं: KDE Plasma को गहराई तक ढाला जा सकता है, GNOME आधुनिक और सादा है, Xfce हल्का है। हर एक live शुरू होती है और ग्राफ़िकल इंस्टॉलर से इंस्टॉल होती है। ARM इमेज बूट के लिए तैयार हैं, Raspberry Pi 4 या किसी सामान्य ARM64 बोर्ड पर।",
      verify:
        "डाउनलोड सर्वर पर हर ISO के उसी पते पर `.sha256` फ़ाइल और `.sig` हस्ताक्षर है: ऊपर के लिंक में एक्सटेंशन जोड़ें। [Manjaro डाउनलोड पेज](https://manjaro.org/products/download/x86) मौजूदा इमेज तक ले जाता है। ARM इमेज के साथ केवल SHA-1 आता है; ऊपर दिए उनके SHA-256 की गणना फ़ाइल से की गई है।",
      limits:
        "Manjaro ARM इमेज 2023 की हैं, और उसके बाद कोई नई प्रकाशित नहीं हुई। Manjaro एक रोलिंग रिलीज़ है: इंस्टॉल किया गया सिस्टम उसके अपडेट लेता है, और नई ISO नए इंस्टॉलेशन के लिए काम आती है। x86_64 इमेज ARM कंप्यूटर पर शुरू नहीं होतीं। Cinnamon, i3 और Sway जैसे कम्युनिटी संस्करण कैटलॉग में नहीं हैं।",
    },
    rockylinux: {
      title: "Rocky Linux ISO: minimal, DVD और boot का SHA-256 | Bonk",
      description:
        "Rocky Linux minimal, DVD, boot और live ISO फ़ाइलों का SHA-256, संस्करण 8, 9 और 10, x86_64 और ARM64 के लिए, Raspberry Pi इमेज के साथ।",
      choose:
        "minimal इमेज एक छोटा सर्वर इंस्टॉल करती है, और इसके लिए नेटवर्क की ज़रूरत नहीं होती। DVD सर्वर या डेस्कटॉप इंस्टॉल करती है, वह भी नेटवर्क के बिना, और उसका आकार 10 GB से ज़्यादा है। boot इमेज जो इंस्टॉल करती है, उसे डाउनलोड करती है। live इमेज डेस्कटॉप शुरू करती हैं: Workstation GNOME है, KDE Plasma है। Raspberry Pi और SBC इमेज SD कार्ड पर लिखी जाती हैं।",
      verify:
        "हर ISO फ़ोल्डर में `CHECKSUM` फ़ाइल और उसका हस्ताक्षर `CHECKSUM.asc` है। हर प्रमुख संस्करण की अपनी साइनिंग कुंजी है: फ़िंगरप्रिंट [GPG key info](https://rockylinux.org/resources/gpg-key-info) पर हैं।",
      limits:
        "x86_64 पर, Rocky Linux 10 को x86-64-v3 प्रोसेसर चाहिए, कम से कम Intel Haswell या AMD Excavator। प्रकाशक टेक्स्ट इंस्टॉल के लिए 2 GB मेमोरी माँगता है, और हर संस्करण को दस वर्ष तक समर्थन देता है। ARM64 की minimal, DVD और boot ISO फ़ाइलें ड्राइव पर अकेली लिखी जाएँ तो शुरू नहीं होतीं: उन्हें [Bonk वॉल्ट](/docs/#vault) में रखा जाता है, जो Secure Boot बंद होने पर शुरू होता है।",
    },
    almalinux: {
      title: "AlmaLinux ISO: x86_64, v2 और ARM64 का SHA-256 | Bonk",
      description:
        "AlmaLinux 8, 9 और 10 ISO फ़ाइलों का SHA-256, x86-64-v2 बिल्ड और Raspberry Pi इमेज सहित, repo.almalinux.org के लिंक के साथ।",
      choose:
        "minimal इमेज ऑफ़लाइन इंस्टॉल होती है, DVD में लगभग हर पैकेज है, और boot इमेज जो इंस्टॉल करती है, उसे डाउनलोड करती है। संस्करण 10 के लिए, जब प्रोसेसर x86-64-v3 से पुराना हो तो x86-64-v2 इमेज लें। live इमेज GNOME, KDE, MATE या Xfce शुरू करती हैं। Raspberry Pi 3 को ऐसी इमेज चाहिए जिसके फ़ाइल नाम में mbr हो।",
      verify:
        "हर ISO फ़ोल्डर की `CHECKSUM` फ़ाइल के साथ उसका अपना हस्ताक्षर है, और `gpg --verify CHECKSUM` उसे जाँचता है। हर संस्करण की कुंजी repo.almalinux.org पर है, और [इंस्टॉलेशन गाइड](https://wiki.almalinux.org/documentation/installation-guide.html) Linux, macOS और Windows पर कमांड देती है।",
      limits:
        "सुरक्षा समर्थन संस्करण 8 के लिए 2029-05-31 को, संस्करण 9 के लिए 2032-05-31 को और संस्करण 10 के लिए 2035-05-31 को समाप्त होता है। संस्करण 10 के लिए बने दूसरे प्रकाशकों के सॉफ़्टवेयर x86-64-v2 प्रोसेसर को मना कर सकते हैं। AlmaLinux 1.5 GB मेमोरी माँगता है। ARM64 की minimal, DVD और boot ISO फ़ाइलें [Bonk वॉल्ट](/docs/#vault) से शुरू होती हैं, ड्राइव पर अकेली लिखी जाने पर नहीं।",
    },
    alpine: {
      title: "Alpine Linux ISO: standard और virt का SHA-256 | Bonk",
      description:
        "Alpine Linux standard, extended और virt ISO फ़ाइलों का SHA-256, x86_64, ARM64 और RISC-V के लिए, लिंक, GPG कुंजी और लिखने के कमांड के साथ।",
      choose:
        "standard इमेज शुरुआत के लिए काफ़ी है, और बाकी डाउनलोड करती है। extended इमेज में आम पैकेज और प्रोसेसर का microcode है, उस राउटर या सर्वर के लिए जो मेमोरी से चलता है। virt इमेज में छोटा कर्नल है, वर्चुअल मशीनों के लिए बना। तीनों एक कमांड लाइन शुरू करती हैं, जहाँ `setup-alpine` सिस्टम इंस्टॉल करता है।",
      verify:
        "हर ISO के साथ `.sha256` फ़ाइल और `.asc` हस्ताक्षर है। [Alpine डाउनलोड पेज](https://alpinelinux.org/downloads/) कुंजी का फ़िंगरप्रिंट देता है: 0482 D840 22F5 2DF1 C4E7 CD43 293A CD09 07D9 495A। Alpine सलाह देता है कि दोनों फ़ाइलें मिरर के बजाय उसकी अपनी साइट से लें।",
      limits:
        "इंस्टॉलेशन के लिए Secure Boot बंद करना होगा; उसे बाद में सेट किया जा सकता है। ISO से इंस्टॉलेशन के लिए 320 MB मेमोरी चाहिए, और इंस्टॉल किए गए सिस्टम के लिए 128 MB। एक ब्रांच लगभग दो वर्ष तक समर्थित है, और उसके कम्युनिटी पैकेज अगली ब्रांच तक। Alpine musl और BusyBox पर बना है।",
    },
    nixos: {
      title: "NixOS ISO: graphical और minimal का SHA-256 | Bonk",
      description:
        "हर समर्थित रिलीज़ की NixOS graphical और minimal ISO फ़ाइलों का SHA-256, x86_64 और ARM64 के लिए, releases.nixos.org के लिंक के साथ।",
      choose:
        "graphical इमेज एक live डेस्कटॉप शुरू करती है, जिसका ग्राफ़िकल इंस्टॉलर कई डेस्कटॉप का विकल्प देता है। minimal इमेज छोटी है और उसमें कमांड लाइन और रेस्क्यू टूल हैं: इंस्टॉलेशन एक कॉन्फ़िगरेशन फ़ाइल में हाथ से लिखा जाता है। दोनों x86_64 और ARM64 के लिए मौजूद हैं।",
      verify:
        "[NixOS डाउनलोड पेज](https://nixos.org/download/) हर इमेज के SHA-256 का लिंक देता है। वही फ़ाइल ISO के पते पर `.sha256` जोड़ने से मिलती है। ऊपर का लिंक एक निश्चित बिल्ड का है, और हैश उसी बिल्ड का है: चैनल के हर अपडेट पर साइट का नवीनतम लिंक एक नए बिल्ड पर चला जाता है।",
      limits:
        "NixOS मैनुअल UEFI में शुरू करने के लिए Secure Boot बंद करने को कहता है। ARM64 इमेज का अपना USB बूट नहीं है: Bonk उन्हें [हाइब्रिड मोड](/docs/#hybrid) में लिखता है, और ड्राइव सिर्फ़ UEFI में शुरू होती है। अलग से डाउनलोड की गई फ़ाइल के लिए: `bonk disk write <DISK> nixos.iso --mode hybrid --yes`।",
    },
    tails: {
      title: "Tails USB इमेज: SHA-256 और आधिकारिक लिंक | Bonk",
      description:
        "Tails की मौजूदा USB इमेज का SHA-256, tails.net का लिंक, उसका OpenPGP हस्ताक्षर, ज़रूरी हार्डवेयर, और ड्राइव लिखने का कमांड।",
      choose:
        "कैटलॉग में USB इमेज है, यानी वह फ़ाइल जो Tails USB ड्राइव के लिए बनाता है। प्रकाशक की ISO फ़ाइल DVD या वर्चुअल मशीन के लिए है। मौजूदा संस्करण लें: Tails एक live सिस्टम है जो ड्राइव से शुरू होता है और कंप्यूटर पर कुछ इंस्टॉल नहीं करता।",
      verify:
        "[Tails डाउनलोड पेज](https://tails.net/install/download/) फ़ाइल को ब्राउज़र के अंदर जाँचता है, और OpenPGP हस्ताक्षर देता है, एक `.sig` फ़ाइल, Tails की साइनिंग कुंजी से। पेज इन तरीकों के विश्लेषण का लिंक भी देता है। हैश यह साबित करता है कि फ़ाइल वही है जो सूचीबद्ध है, यह नहीं कि उसे किसने बनाया: यह हस्ताक्षर साबित करता है।",
      limits:
        "Tails को 8 GB की USB ड्राइव, 3 GB मेमोरी और x86-64 प्रोसेसर चाहिए। यह Apple silicon, फ़ोन, टैबलेट या Raspberry Pi पर नहीं चलता, और कुछ Nvidia या AMD Radeon कार्ड काम नहीं करते। यह Secure Boot चालू रहते हुए शुरू होता है। मौजूदा Tails ड्राइव पर इमेज लिखने से उसका पर्सिस्टेंट स्टोरेज मिट जाता है।",
    },
    bazzite: {
      title: "Bazzite ISO: PC, NVIDIA और हैंडहेल्ड का SHA-256 | Bonk",
      description:
        "Bazzite ISO फ़ाइलों का SHA-256: KDE या GNOME, NVIDIA, और हैंडहेल्ड व लिविंग रूम के लिए Steam गेमिंग मोड, प्रकाशक के लिंक के साथ।",
      choose:
        "KDE और GNOME इमेज AMD या Intel ग्राफ़िक्स वाले डेस्कटॉप PC या लैपटॉप के लिए हैं। nvidia इमेज, जिसे प्रकाशक nvidia-open कहता है, GTX 16, RTX और उसके बाद के कार्डों के लिए है। Steam गेमिंग मोड वाली इमेज सीधे Steam में शुरू होती हैं, हैंडहेल्ड या TV के पास रखे PC के लिए, और उन्हें Steam खाता चाहिए।",
      verify:
        "हर ISO की एक checksum फ़ाइल है, जो उसके अपने पते के अंत में `-CHECKSUM` जोड़ने पर मिलती है और जिसमें उसका SHA-256 है। इमेज उसी नाम से बदल दी जाती है: अलग हैश किसी दूसरे बिल्ड का हो सकता है। [इंस्टॉलेशन गाइड](https://docs.bazzite.gg/General/Installation_Guide/Installing_Bazzite_for_Desktop_or_Laptop_Hardware/) दिखाती है कि फ़ाइल के हैश की गणना कैसे करें।",
      limits:
        "Bazzite सिर्फ़ UEFI में शुरू होता है, और 8 GB मेमोरी, SSD पर 64 GB और Vulkan 1.3 वाला ग्राफ़िक्स कार्ड माँगता है। Secure Boot चालू होने पर, पहली बार शुरू करते समय Universal Blue कुंजी दर्ज करनी होती है, पासवर्ड `universalblue` के साथ। GTX 900 और 10 कार्डों की इमेज कैटलॉग में नहीं हैं। सबसे बड़ी इमेज को 16 GB ड्राइव चाहिए।",
    },
    mxlinux: {
      title: "MX Linux ISO: Xfce, KDE, Fluxbox का SHA-256 | Bonk",
      description:
        "MX Linux Xfce, Xfce AHS, KDE और Fluxbox ISO फ़ाइलों का SHA-256, लिंक, हर संस्करण की साइनिंग कुंजी और लिखने के कमांड के साथ।",
      choose:
        "Xfce मानक संस्करण है। ahs इमेज में वही डेस्कटॉप है, नए फ़र्मवेयर और ग्राफ़िक्स ड्राइवरों के साथ, नए हार्डवेयर के लिए जैसे 10वीं पीढ़ी का Intel प्रोसेसर या AMD Ryzen ग्राफ़िक्स। KDE Plasma भी ahs पर बना है। Fluxbox एक विंडो मैनेजर है, पूरे डेस्कटॉप के बिना। चारों live शुरू होते हैं और उनके साथ एक इंस्टॉलर है।",
      verify:
        "हर ISO के साथ `.sha256` फ़ाइल है, उसकी हस्ताक्षरित प्रति `.sha256.asc`, और `.sig` हस्ताक्षर। कुंजी संस्करण पर निर्भर है: Xfce के लिए 9B68A1E8B9B6375C, KDE के लिए 70938C780679EE98, Fluxbox के लिए 409C71B3BCFDED0A। पूरे फ़िंगरप्रिंट [Signed ISO files](https://mxlinux.org/wiki/system/signed-iso-files/) पर हैं।",
      limits:
        "इमेज 64-bit PC के लिए हैं। किसी दूसरे संस्करण की कुंजी से हस्ताक्षर की जाँच विफल होती है, भले ही फ़ाइल सही हो। MX Linux के मासिक स्नैपशॉट कैटलॉग में नहीं हैं, और यहाँ उनका हैश अज्ञात है। फ़ाइलें SourceForge देता है, जिसका लिंक एक मिरर पर ले जाता है।",
    },
    centos: {
      title: "CentOS Stream ISO: संस्करण 9 और 10 का SHA-256 | Bonk",
      description:
        "CentOS Stream 9 और 10 ISO फ़ाइलों का SHA-256, DVD, boot और live, x86_64 और ARM64 के लिए, बिल्ड की तारीख के हिसाब से, mirror.stream.centos.org के लिंक के साथ।",
      choose:
        "Stream 9 और 10 अपने बिल्ड की तारीख के साथ सूचीबद्ध हैं: हर इमेज का पहचानकर्ता और उसका फ़ाइल नाम प्रमुख संस्करण बताते हैं। DVD में पैकेज होते हैं, boot इमेज उन्हें डाउनलोड करती है। live इमेज, जिन्हें Alternative Images समूह बनाता है, बिना इंस्टॉल किए GNOME, KDE, Xfce, MATE या Cinnamon शुरू करती हैं।",
      verify:
        "ISO फ़ोल्डर में एक `SHA256SUM` फ़ाइल है, और हर इमेज के लिए भी एक। live इमेज के फ़ोल्डर में इसके अलावा `SHA256SUM.asc` हस्ताक्षर है, जो AltImages समूह की कुंजी से किया गया है। [CentOS कुंजी पेज](https://www.centos.org/keys/) परियोजना और उसके समूहों की कुंजियाँ देता है।",
      limits:
        "CentOS Stream 9 2027-05-31 को और CentOS Stream 10 2030-05-31 को समाप्त होता है। CentOS Stream, Red Hat Enterprise Linux से ठीक पहले आता है; CentOS Linux 7 और 8 समाप्त हो चुके हैं और सूचीबद्ध नहीं हैं। एक बिल्ड अगले बिल्ड से बदल दिया जाता है: जो हैश अब सूचीबद्ध नहीं है, वह पहले की किसी तारीख का हो सकता है। DVD को 16 GB ड्राइव चाहिए, या कुछ के लिए 32 GB।",
    },
  },
};
