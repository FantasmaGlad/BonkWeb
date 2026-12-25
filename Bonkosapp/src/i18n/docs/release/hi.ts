import { RELEASES } from "../../../data/links";
import { RELEASE_CHECK } from "../../../data/releaseCheck";
import type { Guide } from "../../../types/guide";

export const releaseHi: Guide = {
  id: "release",
  title: "Bonk का डाउनलोड सत्यापित करें",
  summary: "हर रिलीज़ के हस्ताक्षरित हैश और उसकी उत्पत्ति।",
  blocks: [
    {
      kind: "text",
      text: `पैकेज मैनेजर और इंस्टॉल स्क्रिप्ट वह जाँचते हैं जो वे डाउनलोड करते हैं। हाथ से डाउनलोड की गई फ़ाइल के लिए, उसी [रिलीज़](${RELEASES}) से \`SHA256SUMS\`, \`SHA256SUMS.asc\` और \`bonk-release-key.asc\` लें। Linux पर, फ़ाइलों वाले फ़ोल्डर में:`,
    },
    { kind: "command", value: RELEASE_CHECK.signature },
    {
      kind: "text",
      text: `हस्ताक्षर सही है जब \`gpg\` फ़िंगरप्रिंट \`${RELEASE_CHECK.fingerprint}\` दिखाता है। अंतिम कमांड फिर डाउनलोड की गई हर फ़ाइल के लिए OK बताता है। Windows पर \`Get-FileHash\`, और macOS पर \`shasum -a 256\` वह हैश देते हैं जिसे \`SHA256SUMS\` की उसकी पंक्ति से मिलाना है।`,
    },
    {
      kind: "text",
      text: "उत्पत्ति में वह स्रोत commit और workflow दिखता है जिसने फ़ाइल बनाई। GitHub कमांड लाइन, साइन इन होने पर, उसे जाँचती है:",
    },
    { kind: "command", value: RELEASE_CHECK.provenance },
  ],
};
