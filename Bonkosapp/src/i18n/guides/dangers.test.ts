import { expect, it } from "vitest";
import type { GuidePageId } from "../../data/guidePages";
import { GUIDE_TEXTS } from "../../test/app";
import { textsOf } from "../../test/commands";
import type { Language } from "../language";

type Danger =
  | readonly [en: string, fr: string]
  | readonly [en: string, fr: string, es: string, zh: string, hi: string, ar: string];

const DANGERS: Partial<Record<GuidePageId, readonly Danger[]>> = {
  "write-usb": [
    [
      "Writing erases the whole drive: copy its files elsewhere first.",
      "L'écriture efface toute la clé : copiez d'abord ses fichiers ailleurs.",
      "La escritura borra toda la unidad: copie antes sus archivos en otro lugar.",
      "写入会清空整个 U 盘：请先将其中的文件复制到别处。",
      "लिखने से पूरी ड्राइव मिट जाती है: पहले उसकी फ़ाइलें कहीं और कॉपी कर लें।",
      "الكتابة تمسح الوحدة كلها: انسخ ملفاتها إلى مكان آخر أولًا.",
    ],
    ["Allow only a file that comes from this site.", "N'autorisez qu'un fichier venu de ce site."],
    [
      "Unplug the other USB drives and external disks first.",
      "Débranchez d'abord les autres clés USB et les disques externes.",
      "Desconecte antes las demás unidades USB y los discos externos.",
      "请先拔出其他 U 盘和外接磁盘。",
      "पहले बाकी USB ड्राइव और बाहरी डिस्क कंप्यूटर से अलग कर दें।",
      "افصل أولًا وحدات USB الأخرى والأقراص الخارجية.",
    ],
    [
      "Select the line whose name and size are those of the drive.",
      "Sélectionnez la ligne dont le nom et la taille sont ceux de la clé.",
    ],
    ["The disk of the system is never offered.", "Le disque du système n'est jamais proposé."],
    [
      "Plug in only the one to erase: the list shows the same name and the same size for both.",
      "Ne branchez que celle à effacer : la liste montre le même nom et la même taille pour les deux.",
      "Conecte solo la que se va a borrar: la lista muestra el mismo nombre y el mismo tamaño para ambas.",
      "只插入要清空的那一个：列表中两者显示相同的名称和容量。",
      "केवल वही लगाएँ जिसे मिटाना है: सूची में दोनों का नाम और आकार एक जैसा दिखता है।",
      "صِل فقط الوحدة التي ستُمسح: تعرض القائمة الاسم نفسه والحجم نفسه للاثنتين.",
    ],
    [
      "Leave out the `mac-netinst` lines: they carry no processor name, but do not start on every PC.",
      "Écartez les lignes `mac-netinst` : elles ne portent pas de nom de processeur, mais ne démarrent pas sur tous les PC.",
    ],
    [
      "Check the image, then the disk to erase: its name and its size must be those of the drive.",
      "Vérifiez l'image, puis le disque à effacer : son nom et sa taille doivent être ceux de la clé.",
      "Compruebe la imagen y después el disco que se borrará: su nombre y su tamaño deben ser los de la unidad.",
      "先核对镜像，再核对将被清空的磁盘：其名称和容量必须与您的 U 盘一致。",
      "पहले इमेज जाँचें, फिर वह डिस्क जो मिटाई जाएगी: उसका नाम और आकार आपकी ड्राइव के ही होने चाहिए।",
      "تحقق من الصورة، ثم من القرص الذي سيُمسح: يجب أن يكون اسمه وحجمه هما اسم وحدتك وحجمها.",
    ],
    [
      "Last check: after the button, the files of this drive are lost.",
      "Dernière vérification : après le bouton, les fichiers de cette clé sont perdus.",
    ],
    [
      'The button "Write and erase this disk" counts three seconds, then becomes active.',
      "Le bouton « Écrire et effacer ce disque » compte trois secondes, puis devient actif.",
      'El botón "Write and erase this disk" cuenta tres segundos y después queda disponible.',
      '"Write and erase this disk" 按钮倒计时三秒，然后变为可用。',
      'बटन "Write and erase this disk" तीन सेकंड गिनता है, फिर सक्रिय हो जाता है।',
      'يعدّ الزر "Write and erase this disk" ثلاث ثوانٍ، ثم يصبح فعالًا.',
    ],
    [
      "Select another line of the list. Nothing is written before the button.",
      "Sélectionnez une autre ligne de la liste. Rien n'est écrit avant le bouton.",
    ],
    [
      "Leave the drive plugged in while the bar moves.",
      "Laissez la clé branchée tant que la barre avance.",
      "Deje la unidad conectada mientras la barra avanza.",
      "进度条推进期间，请保持 U 盘插入。",
      "जब तक पट्टी बढ़ रही हो, ड्राइव लगी रहने दें।",
      "اترك الوحدة موصولة ما دام الشريط يتقدم.",
    ],
    [
      "Bonk reads back everything it wrote, not the whole drive, and compares it with the image.",
      "Bonk relit tout ce qu'il a écrit, et non toute la clé, puis le compare à l'image.",
    ],
    [
      "The write is over, the check is not: do not unplug the drive.",
      "L'écriture est finie, la vérification ne l'est pas : ne débranchez pas la clé.",
      "La escritura ha terminado, la verificación no: no desconecte la unidad.",
      "写入已结束，但校验尚未结束：请勿拔出 U 盘。",
      "लिखना पूरा हो गया, जाँच नहीं: ड्राइव न निकालें।",
      "انتهت الكتابة ولم ينته التحقق: لا تفصل الوحدة.",
    ],
    [
      'When "WRITE FINISHED" appears, close the message and unplug the drive.',
      "Quand « ÉCRITURE TERMINÉE » s'affiche, fermez le message et débranchez la clé.",
      'Cuando aparezca "WRITE FINISHED", cierre el mensaje y desconecte la unidad.',
      '显示 "WRITE FINISHED" 后，关闭该消息并拔出 U 盘。',
      '"WRITE FINISHED" दिखने पर संदेश बंद करें और ड्राइव निकाल लें।',
      'عندما يظهر "WRITE FINISHED"، أغلق الرسالة وافصل الوحدة.',
    ],
    [
      "If Windows offers to format it, refuse: formatting would erase the installer.",
      "Si Windows propose de la formater, refusez : le formatage effacerait le programme d'installation.",
      "Si Windows propone formatearla, rechácelo: el formateo borraría el instalador.",
      "如果 Windows 提示将其格式化，请拒绝：格式化会清除安装程序。",
      "अगर Windows उसे फ़ॉर्मैट करने को कहे, तो मना करें: फ़ॉर्मैट करने से इंस्टॉलर मिट जाएगा।",
      "إذا عرض Windows تهيئتها فارفض: التهيئة ستمسح المثبّت.",
    ],
    [
      "suspend BitLocker before changing Secure Boot, and keep the recovery key at hand",
      "suspendez BitLocker avant de changer Secure Boot, et gardez la clé de récupération sous la main",
    ],
  ],
  "reuse-usb": [
    [
      "Unplug the other USB drives and external disks first.",
      "Débranchez d'abord les autres clés USB et les disques externes.",
      "Desconecte antes las demás unidades USB y los discos externos.",
      "请先拔出其他 U 盘和外接磁盘。",
      "पहले बाकी USB ड्राइव और बाहरी डिस्क कंप्यूटर से अलग कर दें।",
      "افصل أولًا وحدات USB الأخرى والأقراص الخارجية.",
    ],
    [
      "Refuse while the drive must still start a PC: formatting would erase the installer.",
      "Refusez tant que la clé doit encore démarrer un PC : le formatage effacerait le programme d'installation.",
      "Rechácelo mientras la unidad aún deba arrancar un PC: el formateo borraría el instalador.",
      "只要还需要用该 U 盘启动 PC，就请拒绝：格式化会清除安装程序。",
      "जब तक इस ड्राइव से PC शुरू करना बाकी हो, मना करें: फ़ॉर्मैट करने से इंस्टॉलर मिट जाएगा।",
      "ارفض ما دمت بحاجة إلى إقلاع حاسوب من هذه الوحدة: التهيئة ستمسح المثبّت.",
    ],
    [
      "Formatting erases the whole drive, the installer included. Finish the installation first, and copy elsewhere the files to keep.",
      "Le formatage efface toute la clé, programme d'installation compris. Finissez d'abord l'installation, et copiez ailleurs les fichiers à garder.",
      "El formateo borra toda la unidad, incluido el instalador. Termine primero la instalación y copie en otro lugar los archivos que quiera conservar.",
      "格式化会清空整个 U 盘，包括安装程序。请先完成安装，并将需要保留的文件复制到别处。",
      "फ़ॉर्मैट करने से पूरी ड्राइव मिट जाती है, इंस्टॉलर समेत। पहले इंस्टॉलेशन पूरा करें, और जो फ़ाइलें रखनी हों उन्हें कहीं और कॉपी करें।",
      "التهيئة تمسح الوحدة كلها، ومعها المثبّت. أكمل التثبيت أولًا، وانسخ إلى مكان آخر الملفات التي تريد الاحتفاظ بها.",
    ],
    [
      "This command says what would be done, and erases nothing:",
      "Cette commande dit ce qui serait fait, et n'efface rien :",
      "Este comando dice lo que se haría, y no borra nada:",
      "此命令仅说明实际执行时会做什么，不会清除任何内容：",
      "यह कमांड केवल बताता है कि क्या किया जाता, और कुछ नहीं मिटाता:",
      "يذكر هذا الأمر ما كان سيُنفَّذ، ولا يمسح شيئًا:",
    ],
    [
      "The answer does not give the model: check in the list of the first command that this identifier has the model and the size of the drive. Then erase it and format it.",
      "La réponse ne donne pas le modèle : vérifiez dans la liste de la première commande que cet identifiant a le modèle et la taille de la clé. Effacez-la ensuite et formatez-la.",
      "La respuesta no da el modelo: compruebe en la lista del primer comando que este identificador tiene el modelo y el tamaño de la unidad. Después bórrela y formatéela.",
      "其输出不显示型号：请在第一条命令的列表中确认，该标识符的型号和容量与该 U 盘一致。然后将其清空并格式化。",
      "उसके जवाब में मॉडल नहीं होता: पहले कमांड की सूची में जाँचें कि इस पहचानकर्ता का मॉडल और आकार उसी ड्राइव के हैं। फिर उसे मिटाकर फ़ॉर्मैट करें।",
      "لا يذكر ناتجه الطراز: تحقق في قائمة الأمر الأول من أن لهذا المعرّف طراز الوحدة وحجمها. ثم امسحها وهيّئها.",
    ],
    [
      "`--yes` is missing: Bonk erased nothing and never asks a question.",
      "`--yes` manque : Bonk n'a rien effacé et ne pose jamais de question.",
      "Falta `--yes`: Bonk no ha borrado nada y nunca hace preguntas.",
      "缺少 `--yes`：Bonk 没有清除任何内容，也从不提问。",
      "`--yes` नहीं दिया गया: Bonk ने कुछ नहीं मिटाया और वह कभी सवाल नहीं पूछता।",
      "ينقص الخيار `--yes`: لم يمسح Bonk شيئًا، وهو لا يطرح أي سؤال أبدًا.",
    ],
  ],
  "windows-usb-linux-mac": [
    [
      "The write erases it whole.",
      "L'écriture l'efface en entier.",
      "La escritura borra toda la unidad.",
      "写入会清空整个 U 盘。",
      "लिखने से पूरी ड्राइव मिट जाती है।",
      "الكتابة تمسح الوحدة كلها.",
    ],
    [
      "The hash differs from the one given: nothing was written.",
      "L'empreinte diffère de celle qui a été donnée : rien n'a été écrit.",
    ],
    [
      "`--yes` is missing: Bonk writes nothing and never asks a question.",
      "Il manque `--yes` : Bonk n'écrit rien et ne pose jamais de question.",
    ],
    [
      "suspend BitLocker before turning Secure Boot off, and keep the recovery key at hand",
      "suspendez BitLocker avant de désactiver Secure Boot, et gardez la clé de récupération à portée de main",
    ],
  ],
  "bootable-usb-android": [
    [
      "The write erases it whole: copy what it holds first.",
      "L'écriture l'efface en entier : copiez d'abord ce qu'elle contient.",
      "La escritura borra toda la unidad: copie primero lo que contiene.",
      "写入会清空整个 U 盘：请先备份其中的内容。",
      "लिखने से पूरी ड्राइव मिट जाती है: उसमें जो है, पहले उसकी कॉपी बना लें।",
      "الكتابة تمسح الوحدة كلها: انسخ أولًا ما عليها.",
    ],
    [
      "The button becomes active three seconds after the image is chosen.",
      "Le bouton devient actif trois secondes après le choix de l'image.",
    ],
    [
      "The name and the size must be those of the drive plugged into the phone.",
      "Le nom et la taille doivent être ceux de la clé branchée au téléphone.",
      "El nombre y el tamaño deben ser los de la unidad conectada al teléfono.",
      "名称和容量必须与连接到手机的 U 盘一致。",
      "नाम और आकार फ़ोन से जुड़ी ड्राइव के ही होने चाहिए।",
      "يجب أن يكون الاسم والحجم هما اسم الوحدة الموصولة بالهاتف وحجمها.",
    ],
    [
      "Leave the drive plugged in until the result.",
      "Laissez la clé branchée jusqu'au résultat.",
      "Deje la unidad conectada hasta el resultado.",
      "在显示结果之前，请勿拔出 U 盘。",
      "परिणाम आने तक ड्राइव लगी रहने दें।",
      "اترك الوحدة موصولة حتى ظهور النتيجة.",
    ],
    [
      "The drive can be unplugged.",
      "La clé peut être débranchée.",
      "Ya se puede desconectar la unidad.",
      "现在可以拔出 U 盘。",
      "अब ड्राइव निकाली जा सकती है।",
      "يمكن الآن فصل الوحدة.",
    ],
    ["The hash differs: nothing was written.", "L'empreinte diffère : rien n'a été écrit."],
    [
      "writes nothing when the list does not hold exactly one drive",
      "n'écrit rien si la liste ne contient pas exactement une clé",
    ],
  ],
  "multiboot-usb": [
    [
      "The preparation erases it whole; later additions erase nothing.",
      "La préparation l'efface en entier ; les ajouts suivants n'effacent rien.",
      "La preparación borra toda la unidad; las adiciones posteriores no borran nada.",
      "准备过程会清空整个 U 盘；之后的添加不会清除任何内容。",
      "तैयारी पूरी ड्राइव मिटा देती है; बाद में जोड़ने से कुछ नहीं मिटता।",
      "التجهيز يمسح الوحدة كلها؛ أما الإضافات اللاحقة فلا تمسح شيئًا.",
    ],
    [
      "Prepare the drive, which erases it:",
      "Préparez la clé, ce qui l'efface :",
      "Prepare la unidad, lo que la borra:",
      "准备 U 盘，这会清空它：",
      "ड्राइव तैयार करें, जिससे वह मिट जाती है:",
      "جهّز الوحدة، وهذا يمسحها:",
    ],
    [
      "`bonk vault init` prepares it, and erases it.",
      "`bonk vault init` la prépare, et l'efface.",
      "`bonk vault init` la prepara y la borra.",
      "`bonk vault init` 会准备并清空该 U 盘。",
      "`bonk vault init` ड्राइव को तैयार करता है, और उसे मिटा देता है।",
      "يجهّز `bonk vault init` وحدة USB، ويمسحها.",
    ],
    [
      "It first downloads each image and checks its hash, then erases the drive and adds the images.",
      "Il télécharge d'abord chaque image et contrôle son empreinte, puis efface la clé et ajoute les images.",
      "Primero descarga cada imagen y comprueba su hash; después borra la unidad y añade las imágenes.",
      "它先下载每个镜像并检查其哈希值，然后清空 U 盘并添加这些镜像。",
      "वह पहले हर इमेज डाउनलोड करके उसका हैश जाँचती है, फिर ड्राइव को मिटाती है और इमेज जोड़ती है।",
      "ينزّل أولًا كل صورة ويتحقق من قيمة SHA-256 الخاصة بها، ثم يمسح الوحدة ويضيف الصور.",
    ],
  ],
  "verify-iso": [
    [
      "The write starts only if the hash is the right one.",
      "L'écriture ne commence que si l'empreinte est la bonne.",
    ],
    ["The hash differs, and nothing was written.", "L'empreinte diffère, et rien n'a été écrit."],
    [
      "`--dry-run` in place of `--yes` checks the file and writes nothing.",
      "`--dry-run` à la place de `--yes` contrôle le fichier sans rien écrire.",
    ],
  ],
  automate: [
    [
      "Bonk itself never asks a question: without `--yes`, it writes nothing and ends with code 2.",
      "Bonk lui-même ne pose jamais de question : sans `--yes`, il n'écrit rien et finit avec le code 2.",
    ],
    [
      "It writes nothing to the drive, but it downloads the image:",
      "Il n'écrit rien sur la clé, mais il télécharge l'image :",
    ],
    ["refuses any write to a disk:", "refuse toute écriture sur un disque :"],
    [
      "Copy into `drives.txt` the identifier of each drive to erase, one per line:",
      "Recopiez dans `drives.txt` l'identifiant de chaque clé à effacer, un par ligne :",
      "Copie en `drives.txt` el identificador de cada unidad que se borrará, uno por línea:",
      "将每个要清空的 U 盘的标识符抄入 `drives.txt`，每行一个：",
      "मिटाई जाने वाली हर ड्राइव का पहचानकर्ता `drives.txt` में लिखें, हर पंक्ति में एक:",
      "انسخ في `drives.txt` معرّف كل وحدة ستُمسح، معرّفًا واحدًا في كل سطر:",
    ],
    [
      "Never fill this file with the whole list: a personal drive plugged in that day would be erased too.",
      "Ne remplissez jamais ce fichier avec toute la liste : une clé personnelle branchée ce jour-là serait effacée aussi.",
      "Nunca llene este archivo con la lista completa: una unidad personal conectada ese día también se borraría.",
      "切勿将整个列表填入此文件：当天插入的个人 U 盘也会被清空。",
      "इस फ़ाइल में कभी पूरी सूची न डालें: उस दिन लगी कोई निजी ड्राइव भी मिट जाएगी।",
      "لا تملأ هذا الملف أبدًا بالقائمة كلها: فأي وحدة شخصية موصولة في ذلك اليوم ستُمسح أيضًا.",
    ],
    [
      "The script writes every drive of the list, then ends with 0",
      "Le script écrit toutes les clés de la liste, puis finit avec 0",
    ],
    [
      "Two drives with the same serial number can have the same identifier. The script refuses an identifier that appears twice among the connected drives, at the start and again before each write: unplug the other drive.",
      "Deux clés qui portent le même numéro de série peuvent avoir le même identifiant. Le script refuse un identifiant présent deux fois parmi les clés branchées, au départ puis avant chaque écriture : débranchez l'autre clé.",
      "Dos unidades con el mismo número de serie pueden tener el mismo identificador. El script rechaza un identificador que aparece dos veces en la lista de unidades, al principio y de nuevo antes de cada escritura: desconecte la otra unidad.",
      "序列号相同的两个 U 盘可能具有相同的标识符。如果某个标识符在 U 盘列表中出现两次，脚本会拒绝它，开始时检查一次，每次写入之前再检查一次：请拔出另一个 U 盘。",
      "एक ही सीरियल नंबर वाली दो ड्राइव का पहचानकर्ता एक जैसा हो सकता है। जो पहचानकर्ता ड्राइव की सूची में दो बार आए उसे स्क्रिप्ट अस्वीकार करती है, शुरू में और हर बार लिखने से पहले फिर से: दूसरी ड्राइव कंप्यूटर से अलग कर दें।",
      "إذا كان لوحدتين الرقم التسلسلي نفسه، فقد يكون لهما المعرّف نفسه. يرفض السكربت أي معرّف يظهر مرتين في قائمة الوحدات، في البداية ثم قبل كل كتابة: افصل الوحدة الأخرى.",
    ],
    [
      "After Ctrl+C, the script stops the writes in progress, starts no other, waits for them to end, then exits with 130. A drive whose write was stopped is not usable: write it again.",
      "Après Ctrl+C, le script arrête les écritures en cours, n'en commence aucune autre, attend leur fin, puis finit avec 130. Une clé dont l'écriture a été arrêtée n'est pas utilisable : écrivez-la de nouveau.",
    ],
    [
      "whose last line is the result or the error, unless the write was stopped. `written.txt`, in the same folder, lists the drives written and read back.",
      "dont la dernière ligne est le résultat ou l'erreur, sauf si l'écriture a été arrêtée. `written.txt`, dans le même dossier, liste les clés écrites et relues.",
    ],
    [
      "Label a drive only once its line says that it was written and read back.",
      "N'étiquetez une clé qu'une fois que sa ligne la dit écrite et relue.",
    ],
  ],
};

const CODES = ["en", "fr", "es", "zh", "hi", "ar"] as const;

const textOf = (code: Language, guide: GuidePageId): string =>
  GUIDE_TEXTS[code][guide].parts.flatMap(({ blocks }) => blocks.flatMap(textsOf)).join("\n");

const cases = (Object.keys(DANGERS) as GuidePageId[]).flatMap((guide) =>
  (DANGERS[guide] ?? []).map((said) => ({ guide, en: said[0], said })),
);

it.each(cases)("$guide warns word for word: $en", ({ guide, said }) => {
  for (const [index, sentence] of said.entries()) {
    const code = CODES[index] ?? "en";
    expect(textOf(code, guide), code).toContain(sentence);
  }
});

it("holds in every language the sentences on what is erased and when to unplug", () => {
  const partial = cases.filter(({ en, said }) => /eras|plug/i.test(en) && said.length < 6);
  expect(partial.map(({ en }) => en)).toEqual([]);
});
