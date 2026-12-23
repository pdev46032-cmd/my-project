import { SCHEMES } from './schemes';
import { DOCUMENTS } from './documents';

export const SEED_CONVERSATIONS = [
  {
    id: 'conv-gu-1',
    language: 'gu',
    title: 'ખેડૂત અને સોલાર સબસિડી માર્ગદર્શન',
    date: '2026-12-18 10:24',
    recommendedIds: ['pm-kisan', 'kisan-suryodaya', 'pm-surya-ghar'],
    messages: [
      {
        id: 'seed-gu-u1',
        role: 'user',
        inputType: 'voice',
        text: 'હું ગુજરાતનો ખેડૂત છું, મારા માટે કઈ યોજના છે?',
        time: '10:24',
      },
      {
        id: 'seed-gu-a1',
        role: 'ai',
        text: 'ગુજરાતના ખેડૂત તરીકે તમે PM-કિસાન સન્માન નિધિ (વાર્ષિક ₹6,000), કિસાન સૂર્યોદય યોજના (દિવસે 3-ફેઝ વીજળી) અને ઘરની છત માટે PM સૂર્ય ઘર સોલાર સબસિડી (₹78,000 સુધી) માટે યોગ્ય છો.',
        time: '10:24',
        schemeIds: ['pm-kisan', 'kisan-suryodaya', 'pm-surya-ghar'],
      },
    ],
  },
  {
    id: 'conv-hi-1',
    language: 'hi',
    title: '₹5 लाख स्वास्थ्य बीमा जानकारी',
    date: '2026-12-17 16:40',
    recommendedIds: ['pm-jay'],
    messages: [
      {
        id: 'seed-hi-u1',
        role: 'user',
        inputType: 'voice',
        text: '₹5 लाख का मुफ्त स्वास्थ्य बीमा कैसे मिलेगा?',
        time: '16:40',
      },
      {
        id: 'seed-hi-a1',
        role: 'ai',
        text: 'आयुष्मान भारत (PM-JAY) के तहत पात्र परिवारों को ₹5 लाख प्रति वर्ष का कैशलेस इलाज मिलता है। इसके लिए आधार कार्ड और राशन कार्ड के साथ beneficiary.nha.gov.in या नजदीकी CSC केंद्र पर ई-कार्ड बनवाएं।',
        time: '16:40',
        schemeIds: ['pm-jay'],
      },
    ],
  },
  {
    id: 'conv-en-1',
    language: 'en',
    title: 'Girl Child Education & Savings Plan',
    date: '2026-12-16 14:12',
    recommendedIds: ['vahli-dikri', 'sukanya-samriddhi'],
    messages: [
      {
        id: 'seed-en-u1',
        role: 'user',
        inputType: 'text',
        text: 'What schemes support my daughter’s education in Gujarat?',
        time: '14:12',
      },
      {
        id: 'seed-en-a1',
        role: 'ai',
        text: 'For families in Gujarat, two top options are Vahli Dikri Yojana (₹1,10,000 milestone assistance if income ≤ ₹2L) and Sukanya Samriddhi Yojana (8.2% tax-free savings at any post office or bank).',
        time: '14:12',
        schemeIds: ['vahli-dikri', 'sukanya-samriddhi'],
      },
    ],
  },
];

const EXTRA_KEYWORDS = {
  'pm-kisan': ['pm kisan', 'pmkisan', 'kheti', 'farming', 'agri', '6000', 'money', 'किसानी', 'खेत', 'पैसा', 'ખેતીવાડી', 'રૂપિયા'],
  'pm-jay': ['ayushman', 'pmjay', 'ma card', 'maa card', 'treatment', 'free treatment', 'cashless', 'bima', 'arogya', 'aarogya', 'आयुष्मान', 'इलाज', 'દવા', 'સારવાર', 'મેડિકલ'],
  'vahli-dikri': ['vahli', 'vhali', 'beti', 'girl child', 'gujarat girl', '1 lakh', '110000', 'lagna', 'marriage', 'दीकरी', 'शादी', 'દીકરી', 'લગ્ન', 'સહાય'],
  'pm-surya-ghar': ['surya ghar', 'rooftop', '300 unit', 'free electricity', 'vijli', 'light bill', '78000', 'સબસિડી', 'લાઈટ', 'बिजली बिल', 'छत'],
  'post-matric-scholarship': ['scholarship', 'study', 'university', 'diploma', 'fee', 'digital gujarat', 'school', 'padhai', 'chhatravritti', 'कॉलेज', 'पढ़ाई', 'फीस', 'કોલેજ', 'અભ્યાસ', 'ફી'],
  'pm-mudra': ['mudra', 'pmmy', 'startup', 'self employed', 'small business', 'dukan', 'shop', '50000', '10 lakh', '20 lakh', 'उद्यम', 'दुकान', 'ધંધો', 'દુકાન', 'ઉદ્યોગ'],
  'pm-awas': ['awas', 'pmay', 'aavas', 'makan', 'home loan', 'house grant', 'shelter', 'poor house', 'पक्का घर', 'आवास योजना', 'પાકું મકાન', 'ઘર સહાય'],
  'kisan-suryodaya': ['suryodaya', 'daytime power', '3 phase', 'three phase', 'irrigation', 'sinchai', 'tubewell', 'pump', 'सिंचाई', 'मोटर', 'પંપ', 'દિવસે વીજળી'],
  'sukanya-samriddhi': ['sukanya', 'ssy', 'post office', 'saving', 'deposit', 'tax free', 'daughter saving', 'पोस्ट ऑफिस', 'ब्याज', 'પોસ્ટ ઓફિસ', 'વ્યાજ'],
  'pm-ujjwala': ['ujjwala', 'pmuy', 'gas connection', 'free gas', 'stove', 'chulha', 'cylinder', 'lpg', 'चूल्हा', 'ઉજ્જ્વલા', 'સગડી'],
};

const GREETING_RE = /^(hi|hii|hello|hey|namaste|namaskar|good morning|good afternoon|good evening|kem cho|kaise ho|नमस्ते|नमस्कार|हेलो|हाय|નમસ્તે|નમસ્કાર|કેમ છો|હેલો)\b/i;
const THANKS_RE = /\b(thank|thanks|thank you|dhanyavad|dhanyawad|shukriya|aabhar|धन्यवाद|शुक्रिया|आभार|આભાર|થેંક્યુ)\b/i;
const DOC_INTENT_RE = /\b(document|documents|paper|papers|certificate|required|dastavej|kagaj|kagaz|दस्तावेज़|दस्तावेज|कागज|प्रमाण|દસ્તાવેજ|કાગળ|દાખલો)\b/i;
const APPLY_INTENT_RE = /\b(apply|how to|process|register|registration|portal|link|website|online|aavedan|arji|आवेदन|कैसे करें|पंजीकरण|પોર્ટલ|અરજી|કેવી રીતે)\b/i;
const ELIGIBILITY_INTENT_RE = /\b(eligible|eligibility|qualify|who can|criteria|patrata|પાત્રતા|પાત્ર|पात्रता|पात्र|कौन)\b/i;

/**
 * Multilingual intent matcher & conversational reply generator for the Live Voice Assistant.
 * Understands greetings, thanks, document queries, application steps, eligibility questions,
 * and keyword/topic matching in English, Hindi, Gujarati, Hinglish, and Gujlish.
 */
export function generateAssistantReply(query, lang = 'en') {
  const raw = (query || '').trim();
  const q = raw.toLowerCase();

  // Conversational greetings
  if (GREETING_RE.test(raw) && raw.split(/\s+/).length <= 4) {
    const greetings = {
      en: 'Namaste! I am Sarkari Yojana Saathi. Tell me what you need—farming support, ₹5 lakh health cover, scholarships, housing, rooftop solar subsidy, business loans, or girl child schemes—and I will guide you step by step.',
      hi: 'नमस्ते! मैं सरकारी योजना साथी हूं। मुझे बताएं कि आपको किस बारे में जानकारी चाहिए—किसान सहायता, ₹5 लाख स्वास्थ्य बीमा, छात्रवृत्ति, आवास, सोलर सब्सिडी, मुद्रा लोन या बालिका योजनाएं—मैं तुरंत मदद करूंगा।',
      gu: 'નમસ્તે! હું સરકારી યોજના સાથી છું. તમને શેના વિશે માહિતી જોઈએ છે—ખેડૂત સહાય, ₹5 લાખ આરોગ્ય વીમો, શિષ્યવૃત્તિ, આવાસ, સોલાર સબસિડી, મુદ્રા લોન કે દીકરી યોજના—મને જણાવો!',
    };
    return { text: greetings[lang] || greetings.en, schemeIds: [], docNames: [] };
  }

  // Gratitude
  if (THANKS_RE.test(raw)) {
    const replies = {
      en: 'You are most welcome! Feel free to ask about any other government scheme, required documents, or eligibility rules anytime.',
      hi: 'आपका बहुत-बहुत स्वागत है! किसी भी अन्य सरकारी योजना, आवश्यक दस्तावेज़ या पात्रता के बारे में कभी भी पूछें।',
      gu: 'તમારો ખૂબ ખૂબ આભાર! બીજી કોઈ પણ સરકારી યોજના, દસ્તાવેજો અથવા પાત્રતા વિશે ગમે ત્યારે પૂછો.',
    };
    return { text: replies[lang] || replies.en, schemeIds: [], docNames: [] };
  }

  const wantsDocs = DOC_INTENT_RE.test(q);
  const wantsApply = APPLY_INTENT_RE.test(q);
  const wantsEligibility = ELIGIBILITY_INTENT_RE.test(q);

  const scored = SCHEMES.map((scheme) => {
    let score = 0;
    const allKeywords = [...scheme.keywords, ...(EXTRA_KEYWORDS[scheme.id] || [])];
    for (const kw of allKeywords) {
      if (q.includes(kw.toLowerCase())) score += 3;
    }

    // Check scheme title tokens across languages
    const names = `${scheme.name.en} ${scheme.name.hi} ${scheme.name.gu}`.toLowerCase();
    const tokens = q.split(/[\s,?.!]+/).filter((w) => w.length >= 3);
    for (const tok of tokens) {
      if (names.includes(tok)) score += 4;
    }

    if (q.includes(scheme.category)) score += 3;
    if ((q.includes('gujarat') || q.includes('गुजरात') || q.includes('ગુજરાત')) && scheme.states.includes('Gujarat')) {
      score += 2;
    }
    return { scheme, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // If user asked generally about documents without naming a scheme
  if (scored.length === 0 && wantsDocs) {
    const commonDocs = DOCUMENTS.filter((d) => d.mandatory).map((d) => d.name[lang]).join(', ');
    const docMsg = {
      en: `For most government schemes, keep these essential documents ready: ${commonDocs}. You can track them inside the Document Checklist section or ask me about a specific scheme.`,
      hi: `अधिकतर सरकारी योजनाओं के लिए ये आवश्यक दस्तावेज़ तैयार रखें: ${commonDocs}। आप इन्हें दस्तावेज़ चेकलिस्ट सेक्शन में ट्रैक कर सकते हैं या किसी विशेष योजना का नाम पूछ सकते हैं।`,
      gu: `મોટાભાગની સરકારી યોજનાઓ માટે આ જરૂરી દસ્તાવેજો તૈયાર રાખો: ${commonDocs}. તમે દસ્તાવેજ ચેકલિસ્ટમાં તેને ટ્રેક કરી શકો છો અથવા કોઈ ચોક્કસ યોજના વિશે પૂછો.`,
    };
    return { text: docMsg[lang] || docMsg.en, schemeIds: [], docNames: DOCUMENTS.filter((d) => d.mandatory).map((d) => d.name[lang]) };
  }

  if (scored.length === 0) {
    const fallback = {
      en: 'I can help you with farming (PM-KISAN), healthcare (Ayushman Bharat ₹5L), scholarships, rooftop solar subsidy (PM Surya Ghar), housing (PM Awas), Mudra business loans, Ujjwala LPG, and girl child schemes like Vahli Dikri. Try asking by topic or scheme name!',
      hi: 'मैं किसान सहायता (PM-KISAN), स्वास्थ्य बीमा (आयुष्मान भारत ₹5 लाख), छात्रवृत्ति, सोलर सब्सिडी, आवास (PM आवास), मुद्रा लोन, उज्ज्वला गैस और वहली दीकरी जैसी योजनाओं में मदद कर सकता हूं। कृपया अपना विषय या योजना का नाम बताएं!',
      gu: 'હું ખેડૂત સહાય (PM-કિસાન), આરોગ્ય વીમો (આયુષ્માન ભારત ₹5 લાખ), શિષ્યવૃત્તિ, સોલાર સબસિડી, આવાસ, મુદ્રા લોન, ઉજ્જ્વલા ગેસ અને વ્હાલી દીકરી યોજનામાં મદદ કરી શકું છું. કૃપા કરીને તમારો વિષય અથવા યોજનાનું નામ જણાવો!',
    };
    return {
      text: fallback[lang] || fallback.en,
      schemeIds: ['pm-jay', 'pm-kisan', 'pm-surya-ghar'],
      docNames: [],
    };
  }

  const matched = scored.map((s) => s.scheme);
  const top = matched[0];

  // Specific document follow-up answer for the top matched scheme
  if (wantsDocs) {
    const docList = top.documents
      .map((id) => DOCUMENTS.find((d) => d.id === id)?.name[lang])
      .filter(Boolean);
    const joined = docList.join(', ');
    const replies = {
      en: `To apply for ${top.name.en} (${top.benefitShort}), you need: ${joined}. Tap the scheme card below or open the Document Checklist to mark each one ready.`,
      hi: `${top.name.hi} (${top.benefitShort}) के आवेदन के लिए ये दस्तावेज़ आवश्यक हैं: ${joined}। पूरा विवरण देखने के लिए नीचे योजना पर क्लिक करें।`,
      gu: `${top.name.gu} (${top.benefitShort}) માટે અરજી કરવા આ દસ્તાવેજો જરૂરી છે: ${joined}. વધુ વિગત માટે નીચેની યોજના પર ક્લિક કરો.`,
    };
    return { text: replies[lang] || replies.en, schemeIds: [top.id], docNames: docList };
  }

  // Specific application steps answer
  if (wantsApply) {
    const stepText = top.steps[lang].map((s, i) => `${i + 1}) ${s}`).join(' ');
    const replies = {
      en: `Here is how to apply for ${top.name.en}: ${stepText}. Official portal: ${top.portalUrl.replace('https://', '')}.`,
      hi: `${top.name.hi} में आवेदन करने की प्रक्रिया: ${stepText}। आधिकारिक पोर्टल: ${top.portalUrl.replace('https://', '')}।`,
      gu: `${top.name.gu} માટે અરજી કરવાની રીત: ${stepText}. સત્તાવાર પોર્ટલ: ${top.portalUrl.replace('https://', '')}.`,
    };
    return { text: replies[lang] || replies.en, schemeIds: [top.id], docNames: [] };
  }

  // Specific eligibility answer
  if (wantsEligibility) {
    const eligText = top.eligibility[lang].join('. ');
    const replies = {
      en: `Key eligibility for ${top.name.en} (${top.benefitShort}): ${eligText}. Tap the card below for full details and document requirements.`,
      hi: `${top.name.hi} (${top.benefitShort}) की मुख्य पात्रता शर्तें: ${eligText}। अधिक जानकारी के लिए नीचे क्लिक करें।`,
      gu: `${top.name.gu} (${top.benefitShort}) માટે મુખ્ય પાત્રતા શરતો: ${eligText}. સંપૂર્ણ વિગત માટે નીચે ક્લિક કરો.`,
    };
    return { text: replies[lang] || replies.en, schemeIds: matched.map((s) => s.id), docNames: [] };
  }

  // General matched recommendation response
  const summaryLines = matched
    .map((s) => `${s.name[lang]} (${s.benefitShort})`)
    .join(', ');

  const templates = {
    en: `Based on your query, I found ${matched.length} matching scheme${matched.length > 1 ? 's' : ''}: ${summaryLines}. ${top.summary[lang]} Tap any scheme chip below for full eligibility, documents, or application steps.`,
    hi: `आपके प्रश्न के आधार पर ${matched.length} उपयुक्त योजनाएं मिलीं: ${summaryLines}। ${top.summary[lang]} पात्रता, दस्तावेज़ और आवेदन प्रक्रिया जानने के लिए नीचे किसी भी योजना पर क्लिक करें।`,
    gu: `તમારા પ્રશ્નના આધારે ${matched.length} યોગ્ય યોજનાઓ મળી છે: ${summaryLines}. ${top.summary[lang]} પાત્રતા, દસ્તાવેજો અને અરજી પ્રક્રિયા જોવા નીચેની યોજના પર ક્લિક કરો.`,
  };

  return {
    text: templates[lang] || templates.en,
    schemeIds: matched.map((s) => s.id),
    docNames: [],
  };
}
