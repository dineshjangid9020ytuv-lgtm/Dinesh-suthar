export type Lang = "en" | "hi";
export const T = {
  en: { app:"Bhakti Naam Jap", home:"Home", jap:"Naam Jap", stats:"Statistics", settings:"Settings", welcome:"Radhe Radhe, welcome",
    mantra:"Mantra", today:"Today", lifetime:"Lifetime", malas:"Malas completed", curMala:"Current mala", target:"Daily target",
    remaining:"Remaining", percent:"Complete", start:"Start Naam Jap", tapHint:"Tap anywhere in this area to chant", fullscreen:"Fullscreen", back:"Back",
    timer:"Timer", countUp:"Count-up", countDown:"Countdown", pause:"Pause", resume:"Resume", reset:"Reset", minutes:"Minutes", done:"Time complete",
    week:"Last 7 days", month:"Last 30 days", sessions:"Sessions", activeTime:"Active time", recent:"Recent activity", noActivity:"No chanting yet",
    language:"Language", theme:"Theme", day:"Day", night:"Night", timezone:"Timezone", save:"Target saved automatically", export:"Export my data",
    del:"Delete all local data", confirmDel:"This permanently deletes all chanting history on this device. Continue?", guest:"Guest mode: data is stored on this device",
    games:"Games arrive in Phase 3", mantraNote:"Games and chanting are tracked separately." },
  hi: { app:"भक्ति नाम जप", home:"मुख्य पृष्ठ", jap:"नाम जप", stats:"आँकड़े", settings:"सेटिंग्स", welcome:"राधे राधे, स्वागत है",
    mantra:"मंत्र", today:"आज", lifetime:"कुल", malas:"पूर्ण मालाएँ", curMala:"वर्तमान माला", target:"दैनिक लक्ष्य",
    remaining:"शेष", percent:"पूर्ण", start:"नाम जप शुरू करें", tapHint:"जप के लिए इस क्षेत्र में कहीं भी टैप करें", fullscreen:"पूर्ण स्क्रीन", back:"वापस",
    timer:"टाइमर", countUp:"गिनती बढ़ाएँ", countDown:"उलटी गिनती", pause:"रोकें", resume:"फिर शुरू करें", reset:"रीसेट", minutes:"मिनट", done:"समय पूरा हुआ",
    week:"पिछले 7 दिन", month:"पिछले 30 दिन", sessions:"सत्र", activeTime:"सक्रिय समय", recent:"हाल की गतिविधि", noActivity:"अभी तक कोई जप नहीं",
    language:"भाषा", theme:"थीम", day:"दिन", night:"रात", timezone:"समय क्षेत्र", save:"लक्ष्य अपने-आप सहेजा गया", export:"मेरा डेटा निर्यात करें",
    del:"सारा स्थानीय डेटा हटाएँ", confirmDel:"इस डिवाइस का पूरा जप इतिहास स्थायी रूप से हट जाएगा। जारी रखें?", guest:"अतिथि मोड: डेटा इसी डिवाइस पर सहेजा जाता है",
    games:"खेल चरण 3 में आएँगे", mantraNote:"खेल और जप के आँकड़े अलग रखे जाते हैं।" },
} as const;
export type Key = keyof typeof T.en;
export const MANTRAS = [
  { id: "radha", en: "Radhe Radhe", hi: "राधे राधे" }, { id: "ram", en: "Shri Ram Jai Ram", hi: "श्री राम जय राम" },
  { id: "krishna", en: "Hare Krishna", hi: "हरे कृष्ण" }, { id: "om-namah", en: "Om Namah Shivaya", hi: "ॐ नमः शिवाय" },
  { id: "gayatri", en: "Om Bhur Bhuvah Svah", hi: "ॐ भूर्भुवः स्वः" }, { id: "hanuman", en: "Jai Hanuman", hi: "जय हनुमान" },
];
