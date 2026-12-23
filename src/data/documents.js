export const DOCUMENTS = [
  {
    id: 'aadhaar',
    mandatory: true,
    channel: 'UIDAI / DigiLocker',
    name: {
      en: 'Aadhaar Card',
      hi: 'आधार कार्ड',
      gu: 'આધાર કાર્ડ',
    },
    desc: {
      en: 'Primary identity & biometric verification linked to your mobile number.',
      hi: 'मोबाइल नंबर से लिंक प्राथमिक पहचान और बायोमेट्रिक सत्यापन।',
      gu: 'મોબાઇલ નંબર સાથે લિંક પ્રાથમિક ઓળખ અને બાયોમેટ્રિક ચકાસણી.',
    },
  },
  {
    id: 'bank-passbook',
    mandatory: true,
    channel: 'Bank Branch / e-Passbook',
    name: {
      en: 'Bank Account Passbook (DBT Enabled)',
      hi: 'बैंक पासबुक (DBT सक्रिय)',
      gu: 'બેંક પાસબુક (DBT સક્રિય)',
    },
    desc: {
      en: 'Aadhaar-seeded bank account for Direct Benefit Transfer of subsidies.',
      hi: 'सीधे खाते में सब्सिडी प्राप्त करने के लिए आधार-लिंक बैंक खाता।',
      gu: 'સબસિડી સીધી ખાતામાં મેળવવા આધાર-લિંક બેંક ખાતું.',
    },
  },
  {
    id: 'ration-card',
    mandatory: true,
    channel: 'Digital Gujarat / NFSA Portal',
    name: {
      en: 'Ration Card (BPL / APL / Priority)',
      hi: 'राशन कार्ड (BPL / APL / प्राथमिकता)',
      gu: 'રેશન કાર્ડ (BPL / APL / અગ્રતા)',
    },
    desc: {
      en: 'Proof of family unit and household food security category.',
      hi: 'परिवार की संख्या और खाद्य सुरक्षा श्रेणी का प्रमाण।',
      gu: 'કુટુંબના સભ્યો અને ખાદ્ય સુરક્ષા શ્રેણીનો પુરાવો.',
    },
  },
  {
    id: 'income-cert',
    mandatory: true,
    channel: 'Jan Seva Kendra / DigiLocker',
    name: {
      en: 'Income Certificate',
      hi: 'आय प्रमाण पत्र',
      gu: 'આવકનો દાખલો',
    },
    desc: {
      en: 'Latest annual household income certificate issued by Tehsildar/Mamlatdar.',
      hi: 'तहसीलदार/मामलातदार द्वारा जारी नवीनतम वार्षिक आय प्रमाण पत्र।',
      gu: 'મામલતદાર/તાલુકા કચેરી દ્વારા જારી વાર્ષિક આવકનો દાખલો.',
    },
  },
  {
    id: 'land-records',
    mandatory: false,
    channel: 'AnyRoR Gujarat / Bhulekh',
    name: {
      en: 'Land Ownership Record (7/12 & 8A)',
      hi: 'भूमि स्वामित्व अभिलेख (खसरा / 7/12)',
      gu: 'જમીનના દસ્તાવેજ (7/12 અને 8-અ)',
    },
    desc: {
      en: 'Required for agriculture schemes, irrigation, and crop subsidies.',
      hi: 'कृषि योजनाओं, सिंचाई और फसल सब्सिडी के लिए आवश्यक।',
      gu: 'ખેતીવાડી યોજનાઓ, સિંચાઈ અને પાક સહાય માટે જરૂરી.',
    },
  },
  {
    id: 'caste-cert',
    mandatory: false,
    channel: 'Jan Seva Kendra / e-Samaj Kalyan',
    name: {
      en: 'Caste / Category Certificate',
      hi: 'जाति / श्रेणी प्रमाण पत्र',
      gu: 'જાતિનો દાખલો (SC/ST/SEBC)',
    },
    desc: {
      en: 'Required for reserved-category scholarships and state assistance.',
      hi: 'आरक्षित वर्ग की छात्रवृत्ति और सरकारी सहायता के लिए आवश्यक।',
      gu: 'અનામત વર્ગની શિષ્યવૃત્તિ અને રાજ્ય સહાય માટે જરૂરી.',
    },
  },
  {
    id: 'domicile',
    mandatory: false,
    channel: 'Digital Gujarat Portal',
    name: {
      en: 'Domicile / Residence Certificate',
      hi: 'निवास प्रमाण पत्र',
      gu: 'રહેઠાણનો પુરાવો / ડોમિસાઇલ',
    },
    desc: {
      en: 'Confirms state residency for Gujarat-specific welfare programs.',
      hi: 'गुजरात राज्य की विशेष योजनाओं के लिए निवास की पुष्टि।',
      gu: 'ગુજરાત રાજ્યની વિશેષ યોજનાઓ માટે રહેઠાણની ખાતરી.',
    },
  },
  {
    id: 'education-marksheet',
    mandatory: false,
    channel: 'School / DigiLocker Academic',
    name: {
      en: 'Latest Marksheet & Bonafide Certificate',
      hi: 'नवीनतम मार्कशीट व बोनाफाइड प्रमाण पत्र',
      gu: 'છેલ્લી માર્કશીટ અને બોનાફાઇડ સર્ટિફિકેટ',
    },
    desc: {
      en: 'Proof of enrollment and academic score for scholarship applications.',
      hi: 'छात्रवृत्ति आवेदन के लिए प्रवेश और अंक प्रमाण।',
      gu: 'શિષ્યવૃત્તિ અરજી માટે પ્રવેશ અને ગુણનો પુરાવો.',
    },
  },
  {
    id: 'electricity-bill',
    mandatory: false,
    channel: 'DISCOM Portal (UGVCL/PGVCL/DGVCL)',
    name: {
      en: 'Latest Electricity Bill',
      hi: 'नवीनतम बिजली बिल',
      gu: 'છેલ્લું વીજળી બિલ',
    },
    desc: {
      en: 'Used to verify roof connection for PM Surya Ghar solar subsidy.',
      hi: 'पीएम सूर्य घर सोलर सब्सिडी हेतु कनेक्शन सत्यापन के लिए।',
      gu: 'PM સૂર્ય ઘર સોલાર સબસિડી માટે કનેક્શન ચકાસણી.',
    },
  },
  {
    id: 'birth-cert',
    mandatory: false,
    channel: 'e-Olakh / Municipal Corporation',
    name: {
      en: 'Child Birth Certificate',
      hi: 'बालिका का जन्म प्रमाण पत्र',
      gu: 'બાળકીનું જન્મ પ્રમાણપત્ર',
    },
    desc: {
      en: 'Essential for Sukanya Samriddhi & Vahli Dikri Yojana.',
      hi: 'सुकन्या समृद्धि और वहली दीकरी योजना के लिए अनिवार्य।',
      gu: 'સુકન્યા સમૃદ્ધિ અને વ્હાલી દીકરી યોજના માટે ફરજિયાત.',
    },
  },
  {
    id: 'business-plan',
    mandatory: false,
    channel: 'Udyam Registration Portal',
    name: {
      en: 'Udyam / Business Quotation & KYC',
      hi: 'उद्यम पंजीकरण / व्यवसाय कोटेशन',
      gu: 'ઉદ્યમ નોંધણી / વ્યવસાય અંદાજપત્ર',
    },
    desc: {
      en: 'Needed when applying for Mudra collateral-free micro-enterprise loans.',
      hi: 'मुद्रा लोन आवेदन के समय व्यवसाय योजना और कोटेशन आवश्यक।',
      gu: 'મુદ્રા લોન અરજી માટે વ્યવસાયની વિગત અને કોટેશન.',
    },
  },
  {
    id: 'passport-photo',
    mandatory: true,
    channel: 'Studio / Mobile Scan',
    name: {
      en: 'Recent Passport Size Photograph',
      hi: 'हाल ही का पासपोर्ट साइज फोटो',
      gu: 'તાજેતરનો પાસપોર્ટ સાઇઝ ફોટો',
    },
    desc: {
      en: 'Clear color photograph for online portals and physical forms.',
      hi: 'ऑनलाइन पोर्टल और आवेदन पत्र के लिए स्पष्ट रंगीन फोटो।',
      gu: 'ઓનલાઇન પોર્ટલ અને ફોર્મ માટે સ્પષ્ટ રંગીન ફોટો.',
    },
  },
];
