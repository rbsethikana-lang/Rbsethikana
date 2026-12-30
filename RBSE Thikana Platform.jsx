import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen, Search, ShoppingCart, User, ShieldCheck, Globe,
  ChevronRight, ChevronLeft, Eye, Download, CheckCircle2, Clock,
  XCircle, RefreshCw, Plus, Trash2, Edit3, BarChart3, Package,
  FileText, Layers, Award, Sparkles, Lock, LogOut, Menu, X,
  Instagram, Mail, Phone, Star, ArrowRight, Filter, ZoomIn,
  ZoomOut, CreditCard, QrCode, Copy, Check, AlertCircle,
  GraduationCap, TrendingUp, Users, Settings, HelpCircle,
  ChevronDown, ChevronUp, ExternalLink, Upload, DollarSign
} from 'lucide-react';

// ==========================================
// TRANSLATIONS (Hindi & English Bilingual UI)
// ==========================================
const TRANSLATIONS = {
  en: {
    brand: 'RBSE Thikana',
    tagline: 'Trusted Digital Study Partner for Rajasthan Board',
    announcement: '🎉 RBSE Board Exam 2026–27 Special: Up to 50% OFF on All Complete Notes Combos!',
    navHome: 'Home',
    navClass10: 'Class 10th',
    navClass12: 'Class 12th',
    navPYQ: '5-Yr Papers & PYQs',
    navCombos: 'Combos',
    navContact: 'Contact',
    navAdmin: 'Admin Panel',
    navCart: 'Cart',
    navLogin: 'Login',
    navAccount: 'My Account',
    heroBadge: 'Rajasthan Board (RBSE) Official Pattern',
    heroTitle: 'Score 95%+ in RBSE Class 10th & 12th Boards',
    heroSubtitle: 'Topper-curated PDF Notes, Last 5 Years Solved Papers, PYQs, Model Papers & Blueprint-based Study Material in separate Hindi & English Mediums.',
    heroBtnExplore: 'Explore Notes',
    heroBtnPYQ: 'Previous 5-Yr Papers',
    statStudents: '25,000+ Students',
    statNotes: '150+ PDFs & Papers',
    statRating: '4.9/5 Rating',
    statDelivery: 'Instant Access*',
    chooseClass: 'Select Your Class',
    chooseClassSub: 'Focused study material strictly following the latest RBSE syllabus & blueprint.',
    class10Title: 'Class 10th (Secondary)',
    class10Desc: 'Science, Maths, Social Science, Hindi, English & Sanskrit notes + 5-Yr PYQs.',
    class12Title: 'Class 12th (Sr. Secondary)',
    class12Desc: 'Science (PCM/PCB), Commerce & Arts stream-wise notes, PYQs & combos.',
    exploreNow: 'Explore Now',
    chooseMedium: 'Choose Your Medium',
    chooseMediumSub: 'Hindi and English study materials are completely separated. Never mixed.',
    hindiMedium: 'हिंदी माध्यम',
    hindiMediumDesc: 'शुद्ध एवं सरल हिंदी में RBSE के नवीनतम सिलेबस पर आधारित नोट्स व पेपर।',
    englishMedium: 'English Medium',
    englishMediumDesc: 'Crisp, exam-oriented English medium notes with diagrams & solved examples.',
    allMediums: 'All Mediums',
    featuredTitle: 'Featured Study Material',
    featuredSub: 'Most loved PDF notes and exam kits by RBSE toppers.',
    searchPlaceholder: 'Search notes, subjects, PYQs, model papers...',
    filterAll: 'All',
    filterClass: 'Class',
    filterMedium: 'Medium',
    filterStream: 'Stream',
    filterType: 'Product Type',
    previewBtn: 'Preview (5 Pages)',
    buyNowBtn: 'Buy Now',
    addToCartBtn: 'Add to Cart',
    pagesLabel: 'Pages',
    offLabel: 'OFF',
    pyqSectionTitle: 'RBSE Previous Year Papers & Exam Preparation',
    pyqSectionSub: 'Organized by class, subject, medium, and year (2022–2026). Includes verified blueprint-based model papers.',
    combosTitle: 'Best-Selling Combo Packages',
    combosSub: 'Save up to 50% with complete subject-wise notes + 5-year PYQs bundles.',
    whyTitle: 'Why Choose RBSE Thikana?',
    faqTitle: 'Frequently Asked Questions',
    contactTitle: 'Need Help? Connect With Us',
    contactSub: 'Reach out on Instagram or Gmail for any syllabus, payment, or PDF queries.',
    cartTitle: 'Your Study Cart',
    cartEmpty: 'Your cart is empty. Add notes or combos to get started!',
    checkoutTitle: 'Secure UPI Checkout',
    totalLabel: 'Total Payable',
    proceedCheckout: 'Proceed to UPI Payment',
    upiInstructions: 'Scan the QR code or copy the UPI ID below to pay the exact amount. After payment, enter your 12-digit UTR / Reference Number.',
    utrPlaceholder: 'Enter 12-digit UPI UTR / Transaction Ref No.',
    submitPayment: 'Submit Payment for Verification',
    pendingNote: 'Note: For security, PDFs are unlocked ONLY after server/admin verification of your UPI transaction. Never auto-unlocked by UTR alone.',
    orderPlaced: 'Order Submitted Successfully!',
    orderPendingMsg: 'Your order is Pending Verification. Once our team verifies your UPI transaction, your PDFs will automatically unlock in My Purchases.',
    noProducts: 'No study materials match your filters. Try resetting filters.',
    resetFilters: 'Reset Filters',
    footerRights: 'All rights reserved.',
  },
  hi: {
    brand: 'RBSE ठिकाना',
    tagline: 'राजस्थान बोर्ड छात्रों का भरोसेमंद डिजिटल स्टडी पार्टनर',
    announcement: '🎉 RBSE बोर्ड परीक्षा 2026–27 विशेष: सभी कम्प्लीट नोट्स कॉम्बो पर 50% तक की छूट!',
    navHome: 'होम',
    navClass10: 'कक्षा 10वीं',
    navClass12: 'कक्षा 12वीं',
    navPYQ: '5-वर्षीय पेपर व PYQs',
    navCombos: 'कॉम्बो पैक',
    navContact: 'संपर्क करें',
    navAdmin: 'एडमिन पैनल',
    navCart: 'कार्ट',
    navLogin: 'लॉगिन',
    navAccount: 'मेरा अकाउंट',
    heroBadge: 'राजस्थान बोर्ड (RBSE) नवीनतम पैटर्न',
    heroTitle: 'RBSE कक्षा 10वीं व 12वीं में 95%+ अंक पाएं',
    heroSubtitle: 'टॉपर्स द्वारा तैयार PDF नोट्स, पिछले 5 वर्षों के हल पेपर, PYQs, मॉडल पेपर और ब्लूप्रिंट आधारित अध्ययन सामग्री — हिंदी और अंग्रेजी माध्यम में अलग-अलग।',
    heroBtnExplore: 'नोट्स देखें',
    heroBtnPYQ: 'पिछले 5 साल के पेपर',
    statStudents: '25,000+ छात्र',
    statNotes: '150+ PDF व पेपर',
    statRating: '4.9/5 रेटिंग',
    statDelivery: 'त्वरित एक्सेस*',
    chooseClass: 'अपनी कक्षा चुनें',
    chooseClassSub: 'नवीनतम RBSE पाठ्यक्रम और ब्लूप्रिंट पर आधारित सटीक अध्ययन सामग्री।',
    class10Title: 'कक्षा 10वीं (माध्यमिक)',
    class10Desc: 'विज्ञान, गणित, सामाजिक विज्ञान, हिंदी, अंग्रेजी व संस्कृत नोट्स + 5 साल के पेपर।',
    class12Title: 'कक्षा 12वीं (उच्च माध्यमिक)',
    class12Desc: 'विज्ञान (PCM/PCB), वाणिज्य व कला संकाय के नोट्स, PYQs व कॉम्बो।',
    exploreNow: 'अभी देखें',
    chooseMedium: 'अपना माध्यम चुनें',
    chooseMediumSub: 'हिंदी और अंग्रेजी माध्यम की अध्ययन सामग्री पूरी तरह अलग रखी गई है।',
    hindiMedium: 'हिंदी माध्यम',
    hindiMediumDesc: 'शुद्ध एवं सरल हिंदी में RBSE के नवीनतम सिलेबस पर आधारित नोट्स व पेपर।',
    englishMedium: 'English Medium',
    englishMediumDesc: 'डायग्राम और हल उदाहरणों के साथ अंग्रेजी माध्यम के सटीक नोट्स।',
    allMediums: 'सभी माध्यम',
    featuredTitle: 'प्रमुख अध्ययन सामग्री',
    featuredSub: 'RBSE टॉपर्स द्वारा सबसे अधिक पसंद किए जाने वाले PDF नोट्स और किट।',
    searchPlaceholder: 'नोट्स, विषय, PYQs, मॉडल पेपर खोजें...',
    filterAll: 'सभी',
    filterClass: 'कक्षा',
    filterMedium: 'माध्यम',
    filterStream: 'संकाय',
    filterType: 'प्रकार',
    previewBtn: 'प्रीव्यू (5 पेज)',
    buyNowBtn: 'अभी खरीदें',
    addToCartBtn: 'कार्ट में जोड़ें',
    pagesLabel: 'पेज',
    offLabel: 'छूट',
    pyqSectionTitle: 'RBSE पिछले वर्षों के पेपर एवं परीक्षा तैयारी',
    pyqSectionSub: 'कक्षा, विषय, माध्यम और वर्ष (2022–2026) के अनुसार व्यवस्थित। ब्लूप्रिंट आधारित मॉडल पेपर सहित।',
    combosTitle: 'बेस्ट-सेलिंग कॉम्बो पैकेज',
    combosSub: 'कम्प्लीट नोट्स + 5-वर्षीय PYQs बंडल के साथ 50% तक की बचत करें।',
    whyTitle: 'RBSE ठिकाना ही क्यों चुनें?',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
    contactTitle: 'मदद चाहिए? हमसे जुड़ें',
    contactSub: 'सिलेबस, पेमेंट या PDF से जुड़े किसी भी सवाल के लिए Instagram या Gmail पर संपर्क करें।',
    cartTitle: 'आपका स्टडी कार्ट',
    cartEmpty: 'आपका कार्ट खाली है। शुरू करने के लिए नोट्स या कॉम्बो जोड़ें!',
    checkoutTitle: 'सुरक्षित UPI चेकआउट',
    totalLabel: 'कुल देय राशि',
    proceedCheckout: 'UPI भुगतान करें',
    upiInstructions: 'QR कोड स्कैन करें या नीचे दी गई UPI ID कॉपी करके सटीक राशि का भुगतान करें। भुगतान के बाद 12-अंकों का UTR / रेफरेंस नंबर दर्ज करें।',
    utrPlaceholder: '12-अंकों का UPI UTR / ट्रांजेक्शन नंबर दर्ज करें',
    submitPayment: 'सत्यापन के लिए भुगतान सबमिट करें',
    pendingNote: 'नोट: सुरक्षा के लिए PDF केवल एडमिन द्वारा आपके UPI ट्रांजेक्शन के सत्यापन के बाद ही अनलॉक होंगे।',
    orderPlaced: 'ऑर्डर सफलतापूर्वक सबमिट हो गया!',
    orderPendingMsg: 'आपका ऑर्डर सत्यापन के लिए पेंडिंग है। सत्यापन होते ही PDF "मेरी खरीद (My Purchases)" में स्वतः अनलॉक हो जाएंगे।',
    noProducts: 'आपके फ़िल्टर से कोई सामग्री मेल नहीं खाती। कृपया फ़िल्टर रीसेट करें।',
    resetFilters: 'फ़िल्टर रीसेट करें',
    footerRights: 'सर्वाधिकार सुरक्षित।',
  }
};

// ==========================================
// INITIAL SEED DATA (RBSE Class 10th & 12th)
// ==========================================
const INITIAL_PRODUCTS = [
  {
    id: 'p10-sci-hi',
    title: 'Class 10 Science Complete Notes',
    titleHi: 'कक्षा 10 विज्ञान कम्प्लीट हस्तलिखित नोट्स',
    classLevel: '10th',
    stream: 'General',
    subject: 'Science',
    medium: 'Hindi',
    type: 'Subject-wise Notes',
    year: '2026-27',
    pages: 142,
    originalPrice: 299,
    price: 149,
    featured: true,
    published: true,
    coverGradient: 'from-indigo-700 via-blue-700 to-cyan-600',
    description: 'Chapter 1 to 13 complete RBSE Science notes with labeled diagrams, important definitions, and numericals.',
    descriptionHi: 'अध्याय 1 से 13 तक के संपूर्ण RBSE विज्ञान नोट्स, नामांकित चित्र, महत्वपूर्ण परिभाषाएं और प्रश्नोत्तर।',
    previewPages: [
      { page: 1, heading: 'अध्याय 1: रासायनिक अभिक्रियाएँ एवं समीकरण', content: 'रासायनिक परिवर्तन को दर्शाने वाला समीकरण रासायनिक समीकरण कहलाता है। उदाहरण: Mg + O₂ → MgO\n\n• संयोजन अभिक्रिया (Combination Reaction)\n• वियोजन अभिक्रिया (Decomposition Reaction)\n• विस्थापन अभिक्रिया (Displacement Reaction)\n• द्विविस्थापन अभिक्रिया (Double Displacement Reaction)' },
      { page: 2, heading: 'अध्याय 2: अम्ल, क्षारक एवं लवण', content: 'अम्ल स्वाद में खट्टे होते हैं और नीले लिटमस को लाल कर देते हैं। क्षारक स्वाद में कड़वे होते हैं और लाल लिटमस को नीला कर देते हैं।\n\npH स्केल: 0 से 14 तक।\n• pH < 7 : अम्लीय\n• pH = 7 : उदासीन\n• pH > 7 : क्षारीय' },
      { page: 3, heading: 'अध्याय 6: जैव प्रक्रम (Life Processes)', content: 'वे सभी प्रक्रम जो सम्मिलित रूप से अनुरक्षण का कार्य करते हैं, जैव प्रक्रम कहलाते हैं — पोषण, श्वसन, वहन और उत्सर्जन।\n\nमहत्वपूर्ण प्रश्न: रंध्र (Stomata) के कार्य लिखिए।\nउत्तर: गैसों का आदान-प्रदान और वाष्पोत्सर्जन।' },
      { page: 4, heading: 'अध्याय 10: प्रकाश - परावर्तन तथा अपवर्तन', content: 'दर्पण सूत्र: 1/f = 1/v + 1/u\nआवर्धन (m) = h\'/h = -v/u\n\nस्नेल का नियम: sin i / sin r = स्थिरांक (अपवर्तनांक)' },
      { page: 5, heading: 'बोर्ड परीक्षा महत्वपूर्ण टिप्स', content: '✔ प्रत्येक उत्तर के साथ स्वच्छ व नामांकित चित्र बनाएं।\n✔ रासायनिक समीकरण हमेशा संतुलित लिखें।\n✔ यह केवल प्रीव्यू पेज है। संपूर्ण 142 पेज प्राप्त करने के लिए अभी खरीदें।' }
    ]
  },
  {
    id: 'p10-math-en',
    title: 'Class 10 Mathematics Full Notes & Formula Sheet',
    titleHi: 'कक्षा 10 गणित कम्प्लीट नोट्स व सूत्र शीट',
    classLevel: '10th',
    stream: 'General',
    subject: 'Mathematics',
    medium: 'English',
    type: 'Subject-wise Notes',
    year: '2026-27',
    pages: 128,
    originalPrice: 299,
    price: 149,
    featured: true,
    published: true,
    coverGradient: 'from-violet-700 via-purple-700 to-fuchsia-600',
    description: 'All 14 chapters solved step-by-step according to the latest RBSE blueprint with a 10-page formula handbook.',
    descriptionHi: 'नवीनतम RBSE ब्लूप्रिंट के अनुसार सभी 14 अध्यायों के हल और 10 पेज की सूत्र पुस्तिका।',
    previewPages: [
      { page: 1, heading: 'Chapter 1: Real Numbers', content: 'Fundamental Theorem of Arithmetic:\nEvery composite number can be expressed as a product of primes.\n\nHCF(a, b) × LCM(a, b) = a × b\n\nExample: Find HCF and LCM of 6 and 20.' },
      { page: 2, heading: 'Chapter 4: Quadratic Equations', content: 'Standard Form: ax² + bx + c = 0 (a ≠ 0)\nQuadratic Formula: x = [-b ± √(b² - 4ac)] / 2a\nDiscriminant D = b² - 4ac\n• D > 0: Two distinct real roots\n• D = 0: Two equal real roots\n• D < 0: No real roots' },
      { page: 3, heading: 'Chapter 8: Introduction to Trigonometry', content: 'Basic Identities:\n1. sin²θ + cos²θ = 1\n2. 1 + tan²θ = sec²θ\n3. 1 + cot²θ = cosec²θ\n\nStandard Values: sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2' },
      { page: 4, heading: 'Chapter 13: Statistics Quick Formulas', content: 'Mean (Direct): x̄ = Σfᵢxᵢ / Σfᵢ\nMedian = l + [(n/2 - cf) / f] × h\nMode = l + [(f₁ - f₀) / (2f₁ - f₀ - f₂)] × h' },
      { page: 5, heading: 'Preview End — Complete PDF Locked', content: 'This is a 5-page sample preview.\nPurchase the full 128-page PDF to unlock all solved board questions & formula sheets.' }
    ]
  },
  {
    id: 'p10-pyq-5yr-hi',
    title: 'Class 10 Last 5 Years Solved Papers (2022–2026)',
    titleHi: 'कक्षा 10 पिछले 5 वर्षों के हल प्रश्न पत्र (2022–2026)',
    classLevel: '10th',
    stream: 'General',
    subject: 'All Subjects',
    medium: 'Hindi',
    type: 'Previous 5 Years Papers',
    year: '2022–2026',
    pages: 210,
    originalPrice: 399,
    price: 199,
    featured: true,
    published: true,
    coverGradient: 'from-amber-600 via-orange-600 to-red-600',
    description: 'Authentic RBSE 2022–2026 question papers with topper-style answers for Hindi, English, Maths, Science & SST.',
    descriptionHi: 'हिंदी, अंग्रेजी, गणित, विज्ञान व सामाजिक विज्ञान के 2022–2026 के प्रामाणिक RBSE पेपर व उत्तरमाला।',
    previewPages: [
      { page: 1, heading: 'RBSE 2026 विज्ञान प्रश्न पत्र (अंश)', content: 'खंड अ (बहुविकल्पी प्रश्न):\n1. मानव में वृक्क एक तंत्र का भाग है जो संबंधित है:\n(अ) पोषण (ब) श्वसन (स) उत्सर्जन (द) परिवहन\nउत्तर: (स) उत्सर्जन' },
      { page: 2, heading: 'RBSE 2025 गणित प्रश्न पत्र (अंश)', content: 'प्रश्न: द्विघात समीकरण 2x² - 4x + 3 = 0 का विविक्तकर ज्ञात कीजिए।\nहल: D = (-4)² - 4(2)(3) = 16 - 24 = -8 (वास्तविक मूल नहीं)' },
      { page: 3, heading: 'RBSE 2024 सामाजिक विज्ञान (अंश)', content: 'प्रश्न: दांडी यात्रा का मुख्य उद्देश्य क्या था?\nउत्तर: नमक कानून तोड़ना और सविनय अवज्ञा आंदोलन की शुरुआत करना।' },
      { page: 4, heading: 'ब्लूप्रिंट व अंक विभाजन', content: 'बोर्ड परीक्षा में 80 अंकों का लिखित पेपर तथा 20 अंकों के सत्रांक भेजे जाते हैं।' },
      { page: 5, heading: 'प्रीव्यू समाप्त', content: 'सभी 5 वर्षों (2022–2026) के संपूर्ण हल पेपर प्राप्त करने के लिए अभी ऑर्डर करें।' }
    ]
  },
  {
    id: 'p12-phy-en',
    title: 'Class 12 Physics Complete Notes (RBSE)',
    titleHi: 'कक्षा 12 भौतिक विज्ञान कम्प्लीट नोट्स',
    classLevel: '12th',
    stream: 'Science',
    subject: 'Physics',
    medium: 'English',
    type: 'Subject-wise Notes',
    year: '2026-27',
    pages: 186,
    originalPrice: 349,
    price: 179,
    featured: true,
    published: true,
    coverGradient: 'from-slate-800 via-indigo-800 to-blue-700',
    description: 'Derivations, diagrams, solved numericals, and chapter-wise PYQs covering all 14 units of RBSE Class 12 Physics.',
    descriptionHi: 'RBSE कक्षा 12 भौतिक विज्ञान के सभी डेरिवेशन, चित्र, न्यूमेरिकल और अध्यायवार PYQs।',
    previewPages: [
      { page: 1, heading: 'Chapter 1: Electric Charges & Fields', content: 'Coulomb’s Law:\nF = k |q₁q₂| / r², where k = 1/(4πε₀) = 9 × 10⁹ N·m²/C²\n\nGauss’s Law: ∮ E·dA = q_in / ε₀' },
      { page: 2, heading: 'Chapter 3: Current Electricity', content: 'Ohm’s Law: V = IR\nDrift Velocity: v_d = -eEτ / m\nKirchhoff’s Laws: KCL (Charge conservation) & KVL (Energy conservation).' },
      { page: 3, heading: 'Chapter 9: Ray Optics', content: 'Lens Maker’s Formula:\n1/f = (n₂₁ - 1)(1/R₁ - 1/R₂)\nTotal Internal Reflection occurs when angle of incidence > critical angle.' },
      { page: 4, heading: 'Important Board Derivations Checklist', content: '1. Electric field on axial & equatorial line of dipole\n2. Wheatstone bridge balance condition\n3. Young’s Double Slit Experiment (YDSE)' },
      { page: 5, heading: 'Unlock Full 186-Page PDF', content: 'Purchase to download the high-resolution printable Physics notes PDF.' }
    ]
  },
  {
    id: 'p12-chem-hi',
    title: 'Class 12 Chemistry Complete Notes',
    titleHi: 'कक्षा 12 रसायन विज्ञान कम्प्लीट नोट्स',
    classLevel: '12th',
    stream: 'Science',
    subject: 'Chemistry',
    medium: 'Hindi',
    type: 'Subject-wise Notes',
    year: '2026-27',
    pages: 164,
    originalPrice: 349,
    price: 179,
    featured: false,
    published: true,
    coverGradient: 'from-emerald-700 via-teal-700 to-cyan-700',
    description: 'Physical, Inorganic & Organic Chemistry with all named reactions and RBSE important questions.',
    descriptionHi: 'भौतिक, अकार्बनिक व कार्बनिक रसायन विज्ञान — सभी नेम रिएक्शन और महत्वपूर्ण प्रश्नों सहित।',
    previewPages: [
      { page: 1, heading: 'अध्याय 1: विलयन (Solutions)', content: 'मोलरता (M) = विलेय के मोल / विलयन का आयतन (लीटर में)\nराउल्ट का नियम: p = p°x' },
      { page: 2, heading: 'अध्याय 2: वैद्युत रसायन', content: 'कोलराउश का नियम और नेर्न्स्ट समीकरण के हल सहित उदाहरण।' },
      { page: 3, heading: 'महत्वपूर्ण नेम रिएक्शन (Organic)', content: '• वुर्ट्ज अभिक्रिया\n• सैंडमायर अभिक्रिया\n• एल्डोल संघनन\n• कैनिजारो अभिक्रिया' },
      { page: 4, heading: 'd एवं f ब्लॉक तत्व', content: 'लैंथेनाइड संकुचन का कारण व परिणाम — हर साल पूछा जाने वाला महत्वपूर्ण प्रश्न।' },
      { page: 5, heading: 'प्रीव्यू समाप्त', content: 'पूरा 164 पेज का PDF डाउनलोड करने के लिए अभी खरीदें।' }
    ]
  },
  {
    id: 'p12-comm-acc-en',
    title: 'Class 12 Accountancy Notes & Model Papers',
    titleHi: 'कक्षा 12 लेखाशास्त्र (Accountancy) नोट्स व मॉडल पेपर',
    classLevel: '12th',
    stream: 'Commerce',
    subject: 'Accountancy',
    medium: 'English',
    type: 'Model Papers',
    year: '2026-27',
    pages: 155,
    originalPrice: 329,
    price: 169,
    featured: true,
    published: true,
    coverGradient: 'from-blue-800 via-sky-700 to-indigo-600',
    description: 'Partnership accounts, Company accounts, Cash Flow Statement & 5 blueprint-based solved model papers.',
    descriptionHi: 'साझेदारी खाते, कंपनी खाते, रोकड़ प्रवाह विवरण व 5 ब्लूप्रिंट आधारित हल मॉडल पेपर।',
    previewPages: [
      { page: 1, heading: 'Partnership Fundamentals', content: 'Profit & Loss Appropriation Account format and Interest on Capital/Drawings rules.' },
      { page: 2, heading: 'Goodwill Valuation Methods', content: '1. Average Profit Method\n2. Super Profit Method\n3. Capitalisation Method' },
      { page: 3, heading: 'Issue of Shares Journal Entries', content: 'Bank A/c Dr. To Share Application A/c\nShare Application A/c Dr. To Share Capital A/c' },
      { page: 4, heading: 'Ratio Analysis Formula Sheet', content: 'Current Ratio = Current Assets / Current Liabilities (Ideal 2:1)' },
      { page: 5, heading: 'Sample Preview Ended', content: 'Buy now to access all 155 pages & 5 solved model papers.' }
    ]
  },
  {
    id: 'p12-arts-hist-hi',
    title: 'Class 12 History (इतिहास) Blueprint Notes & PYQs',
    titleHi: 'कक्षा 12 इतिहास ब्लूप्रिंट नोट्स व PYQs',
    classLevel: '12th',
    stream: 'Arts',
    subject: 'History',
    medium: 'Hindi',
    type: 'Blueprint Papers',
    year: '2026-27',
    pages: 138,
    originalPrice: 249,
    price: 129,
    featured: true,
    published: true,
    coverGradient: 'from-rose-700 via-pink-700 to-amber-700',
    description: 'Map work, timelines, important dates, and chapter-wise blueprint-based Q&A for RBSE Arts students.',
    descriptionHi: 'मानचित्र कार्य, समयरेखा, महत्वपूर्ण तिथियां और RBSE कला संकाय के लिए अध्यायवार प्रश्नोत्तर।',
    previewPages: [
      { page: 1, heading: 'ईंटें, मनके तथा अस्थियाँ (हड़प्पा सभ्यता)', content: 'हड़प्पा सभ्यता का काल: लगभग 2600 ई.पू. से 1900 ई.पू.। प्रमुख स्थल: मोहनजोदड़ो, लोथल, कालीबंगा (राजस्थान)।' },
      { page: 2, heading: 'राजा, किसान और नगर', content: 'अशोक के अभिलेख, मौर्य साम्राज्य का प्रशासन और गुप्त काल की प्रमुख उपलब्धियां।' },
      { page: 3, heading: 'महात्मा गांधी और राष्ट्रीय आंदोलन', content: '1917 चंपारण, 1920 असहयोग आंदोलन, 1930 दांडी मार्च, 1942 भारत छोड़ो आंदोलन।' },
      { page: 4, heading: 'मानचित्र कार्य (Map Work Tips)', content: 'भारत के प्रमुख ऐतिहासिक स्थल याद करने की आसान ट्रिक।' },
      { page: 5, heading: 'प्रीव्यू समाप्त', content: 'संपूर्ण 138 पेज PDF अनलॉक करने के लिए खरीदें।' }
    ]
  },
  {
    id: 'combo-10-all-hi',
    title: 'Class 10 Complete Board Topper Combo (Hindi Medium)',
    titleHi: 'कक्षा 10 कम्प्लीट बोर्ड टॉपर कॉम्बो (हिंदी माध्यम)',
    classLevel: '10th',
    stream: 'General',
    subject: 'All Subjects',
    medium: 'Hindi',
    type: 'Combo Package',
    year: '2026-27',
    pages: 680,
    originalPrice: 999,
    price: 499,
    featured: true,
    published: true,
    coverGradient: 'from-amber-500 via-orange-600 to-rose-600',
    description: 'Includes All 6 Subjects Notes + 5-Year Solved PYQs + 10 Blueprint Model Papers (Save 50%).',
    descriptionHi: 'सभी 6 विषयों के कम्प्लीट नोट्स + 5 साल के हल पेपर + 10 ब्लूप्रिंट मॉडल पेपर (50% बचत)।',
    previewPages: [
      { page: 1, heading: 'कॉम्बो पैक में क्या-क्या शामिल है?', content: '1. विज्ञान कम्प्लीट नोट्स\n2. गणित नोट्स व सूत्र शीट\n3. सामाजिक विज्ञान नोट्स\n4. हिंदी, अंग्रेजी व संस्कृत व्याकरण\n5. पिछले 5 वर्षों के हल पेपर (2022–2026)\n6. 10 ब्लूप्रिंट मॉडल पेपर' },
      { page: 2, heading: 'अध्ययन योजना (Study Plan)', content: 'बोर्ड परीक्षा में 95%+ अंक लाने के लिए 60-दिवसीय टाइमटेबल।' },
      { page: 3, heading: 'सैंपल नोट्स झलक (विज्ञान)', content: 'रासायनिक समीकरणों को संतुलित करने की हिट एंड ट्रायल विधि।' },
      { page: 4, heading: 'सैंपल नोट्स झलक (गणित)', content: 'त्रिकोणमिति और सांख्यिकी के सभी सूत्र एक पेज पर।' },
      { page: 5, heading: '680 पेज का संपूर्ण पैक', content: 'अभी खरीदें और तुरंत अपनी तैयारी शुरू करें!' }
    ]
  },
  {
    id: 'combo-12-sci-en',
    title: 'Class 12 Science (PCM) Mega Combo (English Medium)',
    titleHi: 'कक्षा 12 विज्ञान (PCM) मेगा कॉम्बो (English Medium)',
    classLevel: '12th',
    stream: 'Science',
    subject: 'PCM Combo',
    medium: 'English',
    type: 'Combo Package',
    year: '2026-27',
    pages: 540,
    originalPrice: 1099,
    price: 549,
    featured: true,
    published: true,
    coverGradient: 'from-indigo-600 via-violet-600 to-purple-700',
    description: 'Physics + Chemistry + Maths complete notes, derivations, 5-year solved PYQs & model papers.',
    descriptionHi: 'फिजिक्स + केमिस्ट्री + मैथ्स कम्प्लीट नोट्स, डेरिवेशन, 5 साल के पेपर व मॉडल पेपर।',
    previewPages: [
      { page: 1, heading: 'What’s Inside This Mega Combo?', content: '• Physics Complete Notes (186 Pages)\n• Chemistry Complete Notes (164 Pages)\n• Mathematics Formula & Solved PYQs (190 Pages)' },
      { page: 2, heading: 'Physics Sample', content: 'Gauss Law & Kirchhoff’s Law quick revision notes.' },
      { page: 3, heading: 'Chemistry Sample', content: 'Top 25 Named Reactions for RBSE Class 12.' },
      { page: 4, heading: 'Maths Sample', content: 'Integration & Differentiation formula cheat-sheet.' },
      { page: 5, heading: 'Save ₹550 Today!', content: 'Purchase to unlock all 540 pages in My Purchases.' }
    ]
  }
];

const INITIAL_ORDERS = [
  {
    id: 'RBSE-100421',
    userId: 'demo-student-1',
    userName: 'Aarav Sharma',
    userEmail: 'aarav.rbse@gmail.com',
    items: [
      { id: 'p10-sci-hi', title: 'Class 10 Science Complete Notes', price: 149, medium: 'Hindi', classLevel: '10th' }
    ],
    total: 149,
    utr: '512398456712',
    status: 'Verified',
    createdAt: '2026-12-28 14:22',
  },
  {
    id: 'RBSE-100422',
    userId: 'demo-student-2',
    userName: 'Priya Rathore',
    userEmail: 'priya.rathore@gmail.com',
    items: [
      { id: 'combo-10-all-hi', title: 'Class 10 Complete Board Topper Combo (Hindi Medium)', price: 499, medium: 'Hindi', classLevel: '10th' }
    ],
    total: 499,
    utr: '512477889900',
    status: 'Pending',
    createdAt: '2026-12-30 09:15',
  }
];

const OWNER_EMAIL = 'rbsethikana@gmail.com';

// ==========================================
// INLINE SVG QR CODE GENERATOR (Visual UPI QR)
// ==========================================
const UpiQrCode = ({ upiId, amount }) => (
  <div className="bg-white p-3 rounded-2xl border-2 border-indigo-100 shadow-sm inline-flex flex-col items-center">
    <svg width="160" height="160" viewBox="0 0 160 160" className="rounded-lg">
      <rect width="160" height="160" fill="#ffffff" />
      {/* Corner Finder Patterns */}
      <rect x="10" y="10" width="40" height="40" fill="none" stroke="#1e1b4b" strokeWidth="6" />
      <rect x="20" y="20" width="20" height="20" fill="#1e1b4b" />
      <rect x="110" y="10" width="40" height="40" fill="none" stroke="#1e1b4b" strokeWidth="6" />
      <rect x="120" y="20" width="20" height="20" fill="#1e1b4b" />
      <rect x="10" y="110" width="40" height="40" fill="none" stroke="#1e1b4b" strokeWidth="6" />
      <rect x="20" y="120" width="20" height="20" fill="#1e1b4b" />
      {/* Stylized Data Modules */}
      <rect x="60" y="14" width="8" height="8" fill="#1e1b4b" />
      <rect x="74" y="14" width="8" height="8" fill="#1e1b4b" />
      <rect x="88" y="14" width="8" height="8" fill="#1e1b4b" />
      <rect x="60" y="28" width="8" height="8" fill="#1e1b4b" />
      <rect x="82" y="28" width="14" height="8" fill="#1e1b4b" />
      <rect x="60" y="42" width="16" height="8" fill="#1e1b4b" />
      <rect x="88" y="42" width="8" height="8" fill="#1e1b4b" />
      <rect x="14" y="64" width="10" height="10" fill="#1e1b4b" />
      <rect x="30" y="64" width="8" height="8" fill="#1e1b4b" />
      <rect x="46" y="64" width="8" height="16" fill="#1e1b4b" />
      <rect x="64" y="64" width="32" height="32" rx="6" fill="#4f46e5" />
      <text x="80" y="85" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">₹</text>
      <rect x="106" y="64" width="8" height="8" fill="#1e1b4b" />
      <rect x="122" y="64" width="12" height="12" fill="#1e1b4b" />
      <rect x="140" y="64" width="10" height="10" fill="#1e1b4b" />
      <rect x="14" y="84" width="16" height="8" fill="#1e1b4b" />
      <rect x="106" y="84" width="16" height="8" fill="#1e1b4b" />
      <rect x="132" y="84" width="18" height="8" fill="#1e1b4b" />
      <rect x="60" y="106" width="10" height="10" fill="#1e1b4b" />
      <rect x="78" y="106" width="18" height="10" fill="#1e1b4b" />
      <rect x="106" y="106" width="10" height="10" fill="#1e1b4b" />
      <rect x="124" y="106" width="24" height="10" fill="#1e1b4b" />
      <rect x="60" y="124" width="22" height="10" fill="#1e1b4b" />
      <rect x="92" y="124" width="14" height="14" fill="#1e1b4b" />
      <rect x="116" y="124" width="10" height="22" fill="#1e1b4b" />
      <rect x="134" y="128" width="14" height="18" fill="#1e1b4b" />
      <rect x="60" y="140" width="14" height="10" fill="#1e1b4b" />
    </svg>
    <div className="mt-2 text-center">
      <p className="text-[11px] font-semibold text-slate-500">UPI ID: <span className="text-indigo-700 font-bold">{upiId}</span></p>
      <p className="text-xs font-extrabold text-slate-900">Amount: ₹{amount}</p>
    </div>
  </div>
);

// ==========================================
// MAIN APPLICATION COMPONENT
// ==========================================
export default function App() {
  // Language & UI State
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];
  const [activeView, setActiveView] = useState('home'); // home | account | admin
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Business Data State (Admin Editable)
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [upiId, setUpiId] = useState('rbsethikana@upi');
  const [announcement, setAnnouncement] = useState(TRANSLATIONS.en.announcement);

  // Auth State
  const [user, setUser] = useState(null); // { id, name, email, isAdmin }
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // login | signup
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [filterClass, setFilterClass] = useState('All');
  const [filterMedium, setFilterMedium] = useState('All');
  const [filterStream, setFilterStream] = useState('All');
  const [filterType, setFilterType] = useState('All');

  // Cart & Checkout State
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [utrInput, setUtrInput] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);

  // PDF Preview Modal State
  const [previewProduct, setPreviewProduct] = useState(null);
  const [previewPageIdx, setPreviewPageIdx] = useState(0);
  const [previewZoom, setPreviewZoom] = useState(1);

  // Notification Toast
  const [toast, setToast] = useState(null);
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // FAQ State
  const [openFaq, setOpenFaq] = useState(0);

  // Admin Panel State
  const [adminTab, setAdminTab] = useState('orders'); // orders | products | combos | analytics | settings
  const [newProduct, setNewProduct] = useState({
    title: '',
    titleHi: '',
    classLevel: '10th',
    stream: 'General',
    subject: 'Science',
    medium: 'Hindi',
    type: 'Subject-wise Notes',
    year: '2026-27',
    pages: 100,
    originalPrice: 299,
    price: 149,
    description: '',
    coverGradient: 'from-indigo-700 via-blue-700 to-cyan-600',
    pdfFile: null,
    pdfFileName: '',
    thumbnailUrl: ''
  });

  // Admin: Combo Builder State (Combine multiple PDFs)
  const [newCombo, setNewCombo] = useState({
    title: '',
    titleHi: '',
    classLevel: '10th',
    stream: 'General',
    medium: 'Hindi',
    originalPrice: 999,
    price: 499,
    selectedProductIds: [],
    description: ''
  });

  // Security Check for Admin
  const isOwnerAdmin = user && user.email?.toLowerCase() === OWNER_EMAIL;

  // Derived: Filtered Products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      if (!p.published && !isOwnerAdmin) return false;
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.titleHi.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subject.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesClass = filterClass === 'All' || p.classLevel === filterClass;
      const matchesMedium = filterMedium === 'All' || p.medium === filterMedium;
      const matchesStream = filterStream === 'All' || p.stream === filterStream;
      const matchesType = filterType === 'All' || p.type === filterType;
      return matchesSearch && matchesClass && matchesMedium && matchesStream && matchesType;
    });
  }, [products, searchQuery, filterClass, filterMedium, filterStream, filterType, isOwnerAdmin]);

  // Derived: Student Orders & Purchased Product IDs
  const myOrders = useMemo(() => {
    if (!user) return [];
    return orders.filter(o => o.userEmail === user.email);
  }, [orders, user]);

  const purchasedProductIds = useMemo(() => {
    const ids = new Set();
    myOrders.filter(o => o.status === 'Verified').forEach(o => {
      o.items.forEach(item => ids.add(item.id));
    });
    return ids;
  }, [myOrders]);

  // Cart Helpers
  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price, 0), [cart]);

  const addToCart = (product) => {
    if (cart.some(i => i.id === product.id)) {
      showToast(lang === 'hi' ? 'यह PDF पहले से कार्ट में है!' : 'Already in cart!', 'info');
      setCartOpen(true);
      return;
    }
    setCart(prev => [...prev, product]);
    showToast(lang === 'hi' ? 'कार्ट में जोड़ा गया!' : 'Added to cart!');
  };

  const buyNow = (product) => {
    if (!user) {
      setAuthModalOpen(true);
      showToast(lang === 'hi' ? 'खरीदने के लिए कृपया लॉगिन करें' : 'Please login to continue checkout', 'info');
      return;
    }
    if (!cart.some(i => i.id === product.id)) {
      setCart(prev => [...prev, product]);
    }
    setCheckoutOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
    showToast(lang === 'hi' ? 'UPI ID कॉपी हो गई!' : 'UPI ID copied!');
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    if (utrInput.trim().length < 6) {
      showToast(lang === 'hi' ? 'कृपया सही UTR / ट्रांजेक्शन नंबर दर्ज करें' : 'Please enter a valid UTR / Transaction Ref No.', 'error');
      return;
    }
    const newOrderId = `RBSE-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: newOrderId,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      items: cart.map(i => ({ id: i.id, title: i.title, price: i.price, medium: i.medium, classLevel: i.classLevel })),
      total: cartTotal,
      utr: utrInput.trim(),
      status: 'Pending', // NEVER auto-unlock! Admin must verify.
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setUtrInput('');
    setCheckoutOpen(false);
    setCartOpen(false);
    setOrderSuccess(newOrder);
    showToast(lang === 'hi' ? 'ऑर्डर सत्यापन के लिए भेजा गया!' : 'Order submitted for admin verification!');
  };

  // Simulated PDF Download for Verified Purchases
  const handleDownloadPdf = (productId, title) => {
    const prod = products.find(p => p.id === productId);
    // If Admin uploaded a real PDF file, download that actual file
    if (prod?.pdfUrl) {
      const a = document.createElement('a');
      a.href = prod.pdfUrl;
      a.download = prod.pdfFileName || `${title.replace(/\s+/g, '_')}_RBSE_Thikana.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast(lang === 'hi' ? 'असली PDF डाउनलोड शुरू हुआ!' : 'PDF download started!');
      return;
    }

    const content = [
      `==========================================`,
      `RBSE THIKANA - VERIFIED DIGITAL PURCHASE`,
      `Website: rbsethikana | Email: rbsethikana@gmail.com`,
      `Instagram: @rbsethikana`,
      `Licensed to: ${user?.name || 'Student'} (${user?.email || ''})`,
      `==========================================\n`,
      `PRODUCT: ${title}`,
      prod ? `Class: ${prod.classLevel} | Medium: ${prod.medium} | Subject: ${prod.subject}` : '',
      prod ? `Pages: ${prod.pages} | Edition: ${prod.year}\n` : '',
      `Note: This is a protected digital download file generated for verified students.`,
      ...(prod?.previewPages?.map(p => `\n--- Page ${p.page}: ${p.heading} ---\n${p.content}`) || [])
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/\s+/g, '_')}_RBSE_Thikana.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(lang === 'hi' ? 'PDF डाउनलोड शुरू हुआ!' : 'Secure download started!');
  };

  // Auth Handlers
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!authForm.email.trim()) return;
    const isAdmin = authForm.email.trim().toLowerCase() === OWNER_EMAIL;
    setUser({
      id: isAdmin ? 'owner-admin' : `stu-${Date.now()}`,
      name: authForm.name.trim() || (isAdmin ? 'RBSE Thikana Owner' : authForm.email.split('@')[0]),
      email: authForm.email.trim().toLowerCase(),
      isAdmin,
    });
    setAuthModalOpen(false);
    setAuthForm({ name: '', email: '', password: '' });
    showToast(isAdmin ? 'Welcome Owner! Admin Panel unlocked.' : 'Logged in successfully!');
  };

  const quickGoogleLogin = (email, name) => {
    const isAdmin = email.toLowerCase() === OWNER_EMAIL;
    setUser({
      id: isAdmin ? 'owner-admin' : `stu-${Date.now()}`,
      name,
      email: email.toLowerCase(),
      isAdmin,
    });
    setAuthModalOpen(false);
    showToast(isAdmin ? 'Signed in as Owner (rbsethikana@gmail.com)' : `Signed in as ${name}`);
  };

  // Admin: Update Order Status
  const updateOrderStatus = (orderId, newStatus) => {
    if (!isOwnerAdmin) return;
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    showToast(`Order ${orderId} marked as ${newStatus}`);
  };

  // Admin: Add Product
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!isOwnerAdmin || !newProduct.title) return;
    const pdfUrl = newProduct.pdfFile ? URL.createObjectURL(newProduct.pdfFile) : '';
    const item = {
      ...newProduct,
      id: `custom-${Date.now()}`,
      titleHi: newProduct.titleHi || newProduct.title,
      published: true,
      featured: true,
      pdfUrl,
      previewPages: [
        { page: 1, heading: `${newProduct.subject} - Sample Page 1`, content: newProduct.description || 'Sample content preview for RBSE students.' },
        { page: 2, heading: 'Important Questions', content: 'Curated board exam important questions based on the latest RBSE blueprint.' },
        { page: 3, heading: 'Key Formulas & Definitions', content: 'Quick revision summary for high scoring.' },
        { page: 4, heading: 'Previous Year Reference', content: 'Includes solved patterns from 2022–2026 RBSE exams.' },
        { page: 5, heading: 'End of Preview', content: `Purchase the complete ${newProduct.pages}-page PDF to download.` }
      ]
    };
    setProducts(prev => [item, ...prev]);
    setNewProduct({
      title: '', titleHi: '', classLevel: '10th', stream: 'General', subject: 'Science',
      medium: 'Hindi', type: 'Subject-wise Notes', year: '2026-27', pages: 100,
      originalPrice: 299, price: 149, description: '',
      coverGradient: 'from-indigo-700 via-blue-700 to-cyan-600',
      pdfFile: null, pdfFileName: '', thumbnailUrl: ''
    });
    showToast('New PDF Product added & published!');
  };

  const deleteProduct = (id) => {
    if (!isOwnerAdmin) return;
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('Product removed');
  };

  // Admin: Toggle PDF selection inside Combo Builder
  const toggleComboProduct = (productId) => {
    setNewCombo(prev => {
      const exists = prev.selectedProductIds.includes(productId);
      return {
        ...prev,
        selectedProductIds: exists
          ? prev.selectedProductIds.filter(id => id !== productId)
          : [...prev.selectedProductIds, productId]
      };
    });
  };

  // Admin: Create Combo Package from Multiple PDFs
  const handleCreateCombo = (e) => {
    e.preventDefault();
    if (!isOwnerAdmin || !newCombo.title) return;
    if (newCombo.selectedProductIds.length < 2) {
      showToast('Please select at least 2 PDFs to create a Combo!', 'error');
      return;
    }
    const includedItems = products.filter(p => newCombo.selectedProductIds.includes(p.id));
    const totalPages = includedItems.reduce((sum, p) => sum + (Number(p.pages) || 0), 0);
    const comboItem = {
      id: `combo-${Date.now()}`,
      title: newCombo.title,
      titleHi: newCombo.titleHi || newCombo.title,
      classLevel: newCombo.classLevel,
      stream: newCombo.stream,
      subject: `${includedItems.length} PDFs Combo`,
      medium: newCombo.medium,
      type: 'Combo Package',
      year: '2022–2026',
      pages: totalPages,
      originalPrice: Number(newCombo.originalPrice),
      price: Number(newCombo.price),
      featured: true,
      published: true,
      includedProductIds: newCombo.selectedProductIds,
      coverGradient: 'from-amber-500 via-orange-600 to-rose-600',
      description: newCombo.description || `Includes: ${includedItems.map(i => i.title).join(', ')}`,
      descriptionHi: newCombo.description || `शामिल PDF: ${includedItems.map(i => i.titleHi || i.title).join(', ')}`,
      previewPages: [
        { page: 1, heading: 'Is Combo Mein Kya-Kya Shamil Hai?', content: includedItems.map((i, idx) => `${idx + 1}. ${i.title} (${i.pages} Pages)`).join('\n') },
        { page: 2, heading: 'Sample Preview 1', content: includedItems[0]?.previewPages?.[0]?.content || 'Preview of included study material.' },
        { page: 3, heading: 'Sample Preview 2', content: includedItems[1]?.previewPages?.[0]?.content || 'Preview of included study material.' },
        { page: 4, heading: 'Exam Preparation Strategy', content: 'Follow the latest RBSE blueprint and practice 2022–2026 PYQs thoroughly.' },
        { page: 5, heading: 'Complete Combo Unlocked After Purchase', content: `Total ${totalPages} pages included in this combo package.` }
      ]
    };
    setProducts(prev => [comboItem, ...prev]);
    setNewCombo({
      title: '', titleHi: '', classLevel: '10th', stream: 'General', medium: 'Hindi',
      originalPrice: 999, price: 499, selectedProductIds: [], description: ''
    });
    showToast(`Combo created with ${includedItems.length} PDFs!`);
  };

  // Admin Analytics
  const analytics = useMemo(() => {
    const totalOrders = orders.length;
    const verifiedOrders = orders.filter(o => o.status === 'Verified');
    const pendingOrders = orders.filter(o => o.status === 'Pending');
    const totalRevenue = verifiedOrders.reduce((s, o) => s + o.total, 0);
    return { totalOrders, verifiedCount: verifiedOrders.length, pendingCount: pendingOrders.length, totalRevenue };
  }, [orders]);

  // Smooth scroll to catalog
  const scrollToCatalog = (cls = 'All', med = 'All', type = 'All') => {
    setActiveView('home');
    setFilterClass(cls);
    setFilterMedium(med);
    setFilterType(type);
    setTimeout(() => {
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  // FAQ Items
  const faqs = [
    {
      q: lang === 'hi' ? 'पेमेंट करने के बाद मुझे PDF कब मिलेगा?' : 'When will I get my PDF after UPI payment?',
      a: lang === 'hi' ? 'आपके द्वारा UTR नंबर सबमिट करने के बाद हमारी टीम उसे सत्यापित करती है। सत्यापन होते ही PDF आपके "My Purchases" सेक्शन में तुरंत अनलॉक हो जाता है।' : 'After you submit your 12-digit UTR number, our team verifies the UPI payment. Once verified, the PDF is automatically unlocked inside your "My Purchases" section.'
    },
    {
      q: lang === 'hi' ? 'क्या मैं खरीदने से पहले नोट्स देख सकता हूँ?' : 'Can I preview the notes before buying?',
      a: lang === 'hi' ? 'हाँ! प्रत्येक प्रोडक्ट के लिए 4–5 सैंपल पेज का इन-बिल्ट प्रीव्यू उपलब्ध है। "Preview" बटन पर क्लिक करके देखें।' : 'Yes! Every product includes a built-in 5-page sample preview so you can check the quality and handwriting before purchasing.'
    },
    {
      q: lang === 'hi' ? 'क्या हिंदी और अंग्रेजी माध्यम के नोट्स अलग हैं?' : 'Are Hindi and English medium materials separate?',
      a: lang === 'hi' ? 'जी हाँ, दोनों माध्यम पूरी तरह से अलग रखे गए हैं ताकि छात्रों को कोई भ्रम न हो।' : 'Yes, Hindi Medium and English Medium study materials are completely separated and organized individually.'
    },
    {
      q: lang === 'hi' ? 'क्या एडमिन पैनल सभी के लिए खुला है?' : 'Who can access the Admin Panel?',
      a: lang === 'hi' ? 'नहीं, एडमिन पैनल केवल अधिकृत मालिक (rbsethikana@gmail.com) के Google अकाउंट के लिए सुरक्षित है।' : 'No, the Admin Panel is strictly locked to the authorized owner account (rbsethikana@gmail.com).'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-200">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[100] animate-bounce">
          <div className={`px-4 py-3 rounded-xl shadow-xl border flex items-center gap-2 text-sm font-semibold ${
            toast.type === 'error' ? 'bg-red-600 text-white border-red-700' :
            toast.type === 'info' ? 'bg-slate-900 text-white border-slate-700' :
            'bg-emerald-600 text-white border-emerald-700'
          }`}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast.msg}</span>
          </div>
        </div>
      )}

      {/* TOP ANNOUNCEMENT BAR */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-900 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium">
        <span>{lang === 'hi' ? t.announcement : announcement}</span>
      </div>

      {/* HEADER / NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button onClick={() => setActiveView('home')} className="flex items-center gap-2.5 text-left group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-700 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-tight text-slate-900 block leading-none">{t.brand}</span>
                <span className="text-[10px] font-semibold text-indigo-600 uppercase tracking-wider">rbsethikana</span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
              <button onClick={() => setActiveView('home')} className={`hover:text-indigo-600 transition ${activeView === 'home' ? 'text-indigo-600' : ''}`}>{t.navHome}</button>
              <button onClick={() => scrollToCatalog('10th', 'All', 'All')} className="hover:text-indigo-600 transition">{t.navClass10}</button>
              <button onClick={() => scrollToCatalog('12th', 'All', 'All')} className="hover:text-indigo-600 transition">{t.navClass12}</button>
              <button onClick={() => scrollToCatalog('All', 'All', 'Previous 5 Years Papers')} className="hover:text-indigo-600 transition">{t.navPYQ}</button>
              <button onClick={() => scrollToCatalog('All', 'All', 'Combo Package')} className="hover:text-indigo-600 transition">{t.navCombos}</button>
              {isOwnerAdmin && (
                <button
                  onClick={() => setActiveView('admin')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200 transition"
                >
                  <ShieldCheck className="w-4 h-4" />
                  {t.navAdmin}
                </button>
              )}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Switcher */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  onClick={() => setLang('hi')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${lang === 'hi' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  हिंदी
                </button>
                <button
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${lang === 'en' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  EN
                </button>
              </div>

              {/* Cart Button */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 transition"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow">
                    {cart.length}
                  </span>
                )}
              </button>

              {/* Auth / Account Button */}
              {user ? (
                <button
                  onClick={() => setActiveView('account')}
                  className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 text-sm font-bold hover:bg-indigo-100 transition"
                >
                  <User className="w-4 h-4" />
                  <span className="max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                </button>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm transition"
                >
                  <User className="w-4 h-4" />
                  {t.navLogin}
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-slate-200 flex flex-col gap-2 text-sm font-semibold">
              <button onClick={() => { setActiveView('home'); setMobileMenuOpen(false); }} className="text-left px-3 py-2 rounded-lg hover:bg-slate-100">{t.navHome}</button>
              <button onClick={() => { scrollToCatalog('10th'); setMobileMenuOpen(false); }} className="text-left px-3 py-2 rounded-lg hover:bg-slate-100">{t.navClass10}</button>
              <button onClick={() => { scrollToCatalog('12th'); setMobileMenuOpen(false); }} className="text-left px-3 py-2 rounded-lg hover:bg-slate-100">{t.navClass12}</button>
              <button onClick={() => { scrollToCatalog('All', 'All', 'Previous 5 Years Papers'); setMobileMenuOpen(false); }} className="text-left px-3 py-2 rounded-lg hover:bg-slate-100">{t.navPYQ}</button>
              <button onClick={() => { scrollToCatalog('All', 'All', 'Combo Package'); setMobileMenuOpen(false); }} className="text-left px-3 py-2 rounded-lg hover:bg-slate-100">{t.navCombos}</button>
              {user ? (
                <button onClick={() => { setActiveView('account'); setMobileMenuOpen(false); }} className="text-left px-3 py-2 rounded-lg bg-indigo-50 text-indigo-700">{t.navAccount} ({user.name})</button>
              ) : (
                <button onClick={() => { setAuthModalOpen(true); setMobileMenuOpen(false); }} className="text-left px-3 py-2 rounded-lg bg-indigo-600 text-white">{t.navLogin}</button>
              )}
              {isOwnerAdmin && (
                <button onClick={() => { setActiveView('admin'); setMobileMenuOpen(false); }} className="text-left px-3 py-2 rounded-lg bg-amber-100 text-amber-900 font-bold">
                  🛡 {t.navAdmin}
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* ==========================================
          VIEW 1: STUDENT ACCOUNT (MY ORDERS & PURCHASES)
         ========================================== */}
      {activeView === 'account' && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          {!user ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 shadow-sm">
              <Lock className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
              <h2 className="text-2xl font-bold mb-2">Please Login to View Your Account</h2>
              <button onClick={() => setAuthModalOpen(true)} className="mt-4 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold">Login / Sign Up</button>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-indigo-900 to-blue-800 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                <div>
                  <span className="text-xs uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full font-semibold">
                    {isOwnerAdmin ? 'Owner / Admin Account' : 'RBSE Student Account'}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">{user.name}</h1>
                  <p className="text-indigo-100 text-sm">{user.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  {isOwnerAdmin && (
                    <button onClick={() => setActiveView('admin')} className="px-4 py-2.5 bg-amber-400 text-slate-900 rounded-xl font-bold text-sm hover:bg-amber-300 transition flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" /> Open Admin Panel
                    </button>
                  )}
                  <button
                    onClick={() => { setUser(null); setActiveView('home'); showToast('Logged out successfully'); }}
                    className="px-4 py-2.5 bg-white/15 hover:bg-white/25 rounded-xl font-semibold text-sm flex items-center gap-1.5 transition"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>

              {/* MY PURCHASES (UNLOCKED PDFS) */}
              <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                <h2 className="text-xl font-extrabold flex items-center gap-2 mb-4">
                  <Download className="w-5 h-5 text-emerald-600" />
                  My Purchases (Unlocked PDFs)
                </h2>
                {purchasedProductIds.size === 0 ? (
                  <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                    <FileText className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-600 font-medium">No verified PDFs unlocked yet.</p>
                    <p className="text-xs text-slate-500 mt-1">Once admin verifies your UPI payment, PDFs will automatically appear here.</p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[...purchasedProductIds].map(pid => {
                      const p = products.find(item => item.id === pid);
                      const title = p ? (lang === 'hi' ? p.titleHi : p.title) : pid;
                      return (
                        <div key={pid} className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 flex flex-col justify-between gap-3">
                          <div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                              <CheckCircle2 className="w-3 h-3" /> Verified & Unlocked
                            </span>
                            <h3 className="font-bold text-slate-900 mt-2">{title}</h3>
                            {p && <p className="text-xs text-slate-600 mt-1">Class {p.classLevel} • {p.medium} Medium • {p.pages} Pages</p>}
                          </div>
                          <button
                            onClick={() => handleDownloadPdf(pid, title)}
                            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
                          >
                            <Download className="w-4 h-4" /> Download PDF
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* MY ORDERS */}
              <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                <h2 className="text-xl font-extrabold flex items-center gap-2 mb-4">
                  <Package className="w-5 h-5 text-indigo-600" />
                  My Orders History
                </h2>
                {myOrders.length === 0 ? (
                  <p className="text-slate-500 text-sm">You have not placed any orders yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4 font-semibold">Order ID</th>
                          <th className="py-3 px-4 font-semibold">Items</th>
                          <th className="py-3 px-4 font-semibold">UTR Ref</th>
                          <th className="py-3 px-4 font-semibold">Amount</th>
                          <th className="py-3 px-4 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {myOrders.map(o => (
                          <tr key={o.id}>
                            <td className="py-3 px-4 font-bold text-indigo-700">{o.id}<div className="text-[11px] font-normal text-slate-400">{o.createdAt}</div></td>
                            <td className="py-3 px-4">{o.items.map(i => i.title).join(', ')}</td>
                            <td className="py-3 px-4 font-mono text-xs">{o.utr}</td>
                            <td className="py-3 px-4 font-bold">₹{o.total}</td>
                            <td className="py-3 px-4">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                                o.status === 'Verified' ? 'bg-emerald-100 text-emerald-700' :
                                o.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                                'bg-rose-100 text-rose-700'
                              }`}>
                                {o.status === 'Verified' && <CheckCircle2 className="w-3 h-3" />}
                                {o.status === 'Pending' && <Clock className="w-3 h-3" />}
                                {o.status === 'Rejected' && <XCircle className="w-3 h-3" />}
                                {o.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>
          )}
        </main>
      )}

      {/* ==========================================
          VIEW 2: PRIVATE ADMIN PANEL (OWNER ONLY)
         ========================================== */}
      {activeView === 'admin' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {!isOwnerAdmin ? (
            <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-rose-200 text-center shadow-lg">
              <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900">Access Denied</h1>
              <p className="text-slate-600 text-sm mt-2">
                Only the authorized owner Google account (<span className="font-bold text-slate-900">{OWNER_EMAIL}</span>) can access the Admin Dashboard.
              </p>
              <button onClick={() => setActiveView('home')} className="mt-6 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm">
                Return to Home
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Admin Header */}
              <div className="bg-slate-900 text-white rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-amber-400 text-slate-900 px-3 py-1 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Owner: {OWNER_EMAIL}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">RBSE Thikana Admin Dashboard</h1>
                  <p className="text-slate-400 text-sm">Manage PDFs, verify UPI orders, update pricing, and track sales without touching code.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'orders', label: `Orders (${analytics.pendingCount} Pending)`, icon: Package },
                    { id: 'products', label: 'Products & PDFs', icon: FileText },
                    { id: 'combos', label: 'Combo Builder', icon: Layers },
                    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
                    { id: 'settings', label: 'UPI & Settings', icon: Settings },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setAdminTab(tab.id)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition ${
                        adminTab === tab.id ? 'bg-indigo-600 text-white' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Total Verified Revenue</p>
                  <p className="text-2xl font-extrabold text-emerald-600 mt-1">₹{analytics.totalRevenue}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Verified Sales</p>
                  <p className="text-2xl font-extrabold text-indigo-700 mt-1">{analytics.verifiedCount}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Pending UPI Approvals</p>
                  <p className="text-2xl font-extrabold text-amber-600 mt-1">{analytics.pendingCount}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Published PDFs</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">{products.length}</p>
                </div>
              </div>

              {/* ADMIN TAB: ORDERS */}
              {adminTab === 'orders' && (
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                  <h2 className="text-xl font-extrabold mb-4">Order Management & UPI Verification</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-slate-600 border-b">
                        <tr>
                          <th className="py-3 px-3">Order ID</th>
                          <th className="py-3 px-3">Student</th>
                          <th className="py-3 px-3">Products</th>
                          <th className="py-3 px-3">UTR Ref</th>
                          <th className="py-3 px-3">Amount</th>
                          <th className="py-3 px-3">Status</th>
                          <th className="py-3 px-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {orders.map(o => (
                          <tr key={o.id} className="hover:bg-slate-50">
                            <td className="py-3 px-3 font-bold text-indigo-700">{o.id}<div className="text-[11px] font-normal text-slate-400">{o.createdAt}</div></td>
                            <td className="py-3 px-3"><div className="font-semibold">{o.userName}</div><div className="text-xs text-slate-500">{o.userEmail}</div></td>
                            <td className="py-3 px-3 max-w-xs">{o.items.map(i => i.title).join(', ')}</td>
                            <td className="py-3 px-3 font-mono text-xs font-bold">{o.utr}</td>
                            <td className="py-3 px-3 font-bold">₹{o.total}</td>
                            <td className="py-3 px-3">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                o.status === 'Verified' ? 'bg-emerald-100 text-emerald-700' :
                                o.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                                'bg-rose-100 text-rose-700'
                              }`}>{o.status}</span>
                            </td>
                            <td className="py-3 px-3">
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => updateOrderStatus(o.id, 'Verified')}
                                  className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => updateOrderStatus(o.id, 'Rejected')}
                                  className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
                                >
                                  Reject
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ADMIN TAB: PRODUCTS */}
              {adminTab === 'products' && (
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Add Product Form */}
                  <form onSubmit={handleAddProduct} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
                    <h2 className="text-lg font-extrabold flex items-center gap-2"><Plus className="w-5 h-5 text-indigo-600" /> Add New PDF Product</h2>
                    <input required placeholder="Product Title (English)" value={newProduct.title} onChange={e => setNewProduct({ ...newProduct, title: e.target.value })} className="w-full px-3 py-2 rounded-xl border text-sm" />
                    <input placeholder="Product Title (Hindi)" value={newProduct.titleHi} onChange={e => setNewProduct({ ...newProduct, titleHi: e.target.value })} className="w-full px-3 py-2 rounded-xl border text-sm" />
                    <div className="grid grid-cols-2 gap-2">
                      <select value={newProduct.classLevel} onChange={e => setNewProduct({ ...newProduct, classLevel: e.target.value })} className="px-3 py-2 rounded-xl border text-sm">
                        <option value="10th">Class 10th</option>
                        <option value="12th">Class 12th</option>
                      </select>
                      <select value={newProduct.medium} onChange={e => setNewProduct({ ...newProduct, medium: e.target.value })} className="px-3 py-2 rounded-xl border text-sm">
                        <option value="Hindi">Hindi Medium</option>
                        <option value="English">English Medium</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <select value={newProduct.stream} onChange={e => setNewProduct({ ...newProduct, stream: e.target.value })} className="px-3 py-2 rounded-xl border text-sm">
                        <option value="General">General (10th)</option>
                        <option value="Science">Science</option>
                        <option value="Commerce">Commerce</option>
                        <option value="Arts">Arts</option>
                      </select>
                      <input placeholder="Subject (e.g. Physics)" value={newProduct.subject} onChange={e => setNewProduct({ ...newProduct, subject: e.target.value })} className="px-3 py-2 rounded-xl border text-sm" />
                    </div>
                    <select value={newProduct.type} onChange={e => setNewProduct({ ...newProduct, type: e.target.value })} className="w-full px-3 py-2 rounded-xl border text-sm font-semibold">
                      <option value="Subject-wise Notes">Subject-wise Notes</option>
                      <option value="Previous 5 Years Papers">Previous 5 Years Papers (2022–2026)</option>
                      <option value="Model Papers">Model Papers</option>
                      <option value="Blueprint Papers">Blueprint Papers</option>
                      <option value="Combo Package">Combo Package</option>
                    </select>
                    <div className="grid grid-cols-3 gap-2">
                      <input type="number" placeholder="Pages" value={newProduct.pages} onChange={e => setNewProduct({ ...newProduct, pages: Number(e.target.value) })} className="px-3 py-2 rounded-xl border text-sm" />
                      <input type="number" placeholder="MRP" value={newProduct.originalPrice} onChange={e => setNewProduct({ ...newProduct, originalPrice: Number(e.target.value) })} className="px-3 py-2 rounded-xl border text-sm" />
                      <input type="number" placeholder="Price" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: Number(e.target.value) })} className="px-3 py-2 rounded-xl border text-sm" />
                    </div>
                    <textarea placeholder="Short description..." value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} className="w-full px-3 py-2 rounded-xl border text-sm" rows={2} />

                    {/* PDF File Upload Field */}
                    <div className="p-3 rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 space-y-2">
                      <label className="text-xs font-bold text-indigo-800 flex items-center gap-1.5 cursor-pointer">
                        <Upload className="w-4 h-4" />
                        Upload Complete PDF File (.pdf)
                      </label>
                      <input
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={e => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setNewProduct(prev => ({ ...prev, pdfFile: file, pdfFileName: file.name }));
                            showToast(`PDF selected: ${file.name}`, 'info');
                          }
                        }}
                        className="w-full text-xs text-slate-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700 cursor-pointer"
                      />
                      {newProduct.pdfFileName && (
                        <p className="text-[11px] font-semibold text-emerald-700 truncate">
                          Selected: {newProduct.pdfFileName}
                        </p>
                      )}
                    </div>

                    {/* Optional Thumbnail Upload */}
                    <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                      <label className="text-xs font-bold text-slate-700 block">
                        Custom Cover Thumbnail (Optional)
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={e => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const imgUrl = URL.createObjectURL(file);
                            setNewProduct(prev => ({ ...prev, thumbnailUrl: imgUrl }));
                          }
                        }}
                        className="w-full text-xs text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-200 file:text-slate-800 hover:file:bg-slate-300 cursor-pointer"
                      />
                    </div>

                    <button type="submit" className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm">Publish PDF Product</button>
                  </form>

                  {/* Product List */}
                  <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                    <h2 className="text-lg font-extrabold mb-4">All PDF Products ({products.length})</h2>
                    <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                      {products.map(p => (
                        <div key={p.id} className="p-3 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            {p.thumbnailUrl ? (
                              <img src={p.thumbnailUrl} alt={p.title} className="w-12 h-14 rounded-lg object-cover shrink-0 border" />
                            ) : (
                              <div className={`w-12 h-14 rounded-lg bg-gradient-to-br ${p.coverGradient} text-white flex items-center justify-center font-bold text-xs shrink-0`}>
                                {p.classLevel}
                              </div>
                            )}
                            <div>
                              <h4 className="font-bold text-sm">{p.title}</h4>
                              <p className="text-xs text-slate-500">{p.medium} • {p.subject} • {p.pages} Pages • <span className="font-bold text-emerald-600">₹{p.price}</span></p>
                              {p.pdfFileName && (
                                <p className="text-[11px] font-semibold text-indigo-600 mt-0.5">PDF: {p.pdfFileName}</p>
                              )}
                            </div>
                          </div>
                          <button onClick={() => deleteProduct(p.id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ADMIN TAB: COMBO BUILDER (COMBINE MULTIPLE PDFs) */}
              {adminTab === 'combos' && (
                <div className="grid lg:grid-cols-2 gap-6">
                  <form onSubmit={handleCreateCombo} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                    <h2 className="text-lg font-extrabold flex items-center gap-2">
                      <Layers className="w-5 h-5 text-amber-600" />
                      Create Combo Package (Multiple PDFs Jodein)
                    </h2>
                    <input required placeholder="Combo Title (English)" value={newCombo.title} onChange={e => setNewCombo({ ...newCombo, title: e.target.value })} className="w-full px-3 py-2 rounded-xl border text-sm" />
                    <input placeholder="Combo Title (Hindi)" value={newCombo.titleHi} onChange={e => setNewCombo({ ...newCombo, titleHi: e.target.value })} className="w-full px-3 py-2 rounded-xl border text-sm" />
                    <div className="grid grid-cols-3 gap-2">
                      <select value={newCombo.classLevel} onChange={e => setNewCombo({ ...newCombo, classLevel: e.target.value })} className="px-3 py-2 rounded-xl border text-sm">
                        <option value="10th">Class 10th</option>
                        <option value="12th">Class 12th</option>
                      </select>
                      <select value={newCombo.medium} onChange={e => setNewCombo({ ...newCombo, medium: e.target.value })} className="px-3 py-2 rounded-xl border text-sm">
                        <option value="Hindi">Hindi Medium</option>
                        <option value="English">English Medium</option>
                      </select>
                      <select value={newCombo.stream} onChange={e => setNewCombo({ ...newCombo, stream: e.target.value })} className="px-3 py-2 rounded-xl border text-sm">
                        <option value="General">General</option>
                        <option value="Science">Science</option>
                        <option value="Commerce">Commerce</option>
                        <option value="Arts">Arts</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs font-bold text-slate-600">Original MRP (₹)</label>
                        <input type="number" value={newCombo.originalPrice} onChange={e => setNewCombo({ ...newCombo, originalPrice: e.target.value })} className="w-full px-3 py-2 rounded-xl border text-sm mt-1" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-600">Combo Offer Price (₹)</label>
                        <input type="number" value={newCombo.price} onChange={e => setNewCombo({ ...newCombo, price: e.target.value })} className="w-full px-3 py-2 rounded-xl border text-sm mt-1" />
                      </div>
                    </div>
                    <textarea placeholder="Combo description (optional)..." value={newCombo.description} onChange={e => setNewCombo({ ...newCombo, description: e.target.value })} className="w-full px-3 py-2 rounded-xl border text-sm" rows={2} />
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
                      Selected PDFs: {newCombo.selectedProductIds.length} (Kam se kam 2 PDF select karein)
                    </div>
                    <button type="submit" className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl font-extrabold text-sm">
                      Create & Publish Combo Package
                    </button>
                  </form>

                  <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                    <h3 className="text-lg font-extrabold mb-3">Select PDFs to Include in Combo</h3>
                    <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                      {products.filter(p => p.type !== 'Combo Package').map(p => {
                        const checked = newCombo.selectedProductIds.includes(p.id);
                        return (
                          <label
                            key={p.id}
                            className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition ${
                              checked ? 'bg-amber-50 border-amber-400' : 'bg-white border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleComboProduct(p.id)}
                                className="w-4 h-4 accent-amber-600"
                              />
                              <div>
                                <p className="font-bold text-sm text-slate-900">{p.title}</p>
                                <p className="text-xs text-slate-500">Class {p.classLevel} • {p.medium} • {p.pages} Pages</p>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-emerald-700">₹{p.price}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ADMIN TAB: ANALYTICS */}
              {adminTab === 'analytics' && (
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6">
                  <h2 className="text-xl font-extrabold flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-indigo-600" /> Business Analytics & Sales Report
                  </h2>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="p-5 rounded-2xl bg-indigo-50 border border-indigo-100">
                      <p className="text-xs font-bold text-indigo-700 uppercase">Total Orders</p>
                      <p className="text-3xl font-extrabold text-slate-900 mt-1">{analytics.totalOrders}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100">
                      <p className="text-xs font-bold text-emerald-700 uppercase">Verified Revenue</p>
                      <p className="text-3xl font-extrabold text-emerald-700 mt-1">₹{analytics.totalRevenue}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-amber-50 border border-amber-100">
                      <p className="text-xs font-bold text-amber-800 uppercase">Pending Approvals</p>
                      <p className="text-3xl font-extrabold text-amber-700 mt-1">{analytics.pendingCount}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* ADMIN TAB: SETTINGS */}
              {adminTab === 'settings' && (
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm max-w-2xl space-y-4">
                  <h2 className="text-xl font-extrabold flex items-center gap-2">
                    <Settings className="w-5 h-5 text-indigo-600" /> UPI & Website Settings
                  </h2>
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1">Admin UPI ID</label>
                    <input
                      value={upiId}
                      onChange={e => setUpiId(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border text-sm font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1">Homepage Announcement Banner</label>
                    <input
                      value={announcement}
                      onChange={e => setAnnouncement(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border text-sm"
                    />
                  </div>
                  <button
                    onClick={() => showToast('Settings saved successfully!')}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm"
                  >
                    Save Settings
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* ==========================================
          VIEW 3: HOMEPAGE & FULL CATALOG
         ========================================== */}
      {activeView === 'home' && (
        <main>
          {/* HERO SECTION */}
          <section className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-blue-900 text-white py-14 sm:py-20 px-4">
            <div className="max-w-7xl mx-auto text-center">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-amber-300 mb-5">
                <Sparkles className="w-3.5 h-3.5" /> {t.heroBadge}
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
                {t.heroTitle}
              </h1>
              <p className="text-indigo-100 mt-4 max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed">
                {t.heroSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => scrollToCatalog('All', 'All', 'All')}
                  className="px-7 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg transition flex items-center gap-2"
                >
                  {t.heroBtnExplore} <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToCatalog('All', 'All', 'Previous 5 Years Papers')}
                  className="px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm sm:text-base transition"
                >
                  {t.heroBtnPYQ}
                </button>
              </div>
              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                {[t.statStudents, t.statNotes, t.statRating, t.statDelivery].map((stat, i) => (
                  <div key={i} className="bg-white/10 border border-white/15 rounded-2xl py-3 px-4 text-xs sm:text-sm font-bold">
                    {stat}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CLASS & MEDIUM SELECTION */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-6">
            <div className="grid md:grid-cols-2 gap-5">
              <button
                onClick={() => scrollToCatalog('10th', 'All', 'All')}
                className="text-left p-6 rounded-3xl bg-white border border-slate-200 hover:border-indigo-400 shadow-sm hover:shadow-md transition"
              >
                <span className="text-xs font-extrabold text-indigo-600 uppercase">Secondary</span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1">{t.class10Title}</h3>
                <p className="text-sm text-slate-600 mt-1">{t.class10Desc}</p>
              </button>
              <button
                onClick={() => scrollToCatalog('12th', 'All', 'All')}
                className="text-left p-6 rounded-3xl bg-white border border-slate-200 hover:border-indigo-400 shadow-sm hover:shadow-md transition"
              >
                <span className="text-xs font-extrabold text-indigo-600 uppercase">Sr. Secondary</span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1">{t.class12Title}</h3>
                <p className="text-sm text-slate-600 mt-1">{t.class12Desc}</p>
              </button>
            </div>
          </section>

          {/* BEST-SELLING COMBOS & FULL CATALOG */}
          <section id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            {/* Featured Combo Packages First */}
            <div className="mb-14">
              <div className="mb-6">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">Most Popular • 2022–2026</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">{t.combosTitle}</h2>
                <p className="text-slate-600 mt-1 text-sm">{t.combosSub}</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products
                  .filter(p => p.published && (p.type === 'Combo Package' || p.id === 'p10-pyq-5yr-hi'))
                  .map(product => {
                    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
                    const isPurchased = purchasedProductIds.has(product.id);
                    return (
                      <article key={`featured-${product.id}`} className="bg-white rounded-3xl border-2 border-amber-300 overflow-hidden shadow-md hover:shadow-xl transition flex flex-col">
                        {/* A4 Portrait Thumbnail Container (No overlay text on custom thumbnail) */}
                        <div className="relative w-full aspect-[1/1.414] bg-slate-100 overflow-hidden border-b border-amber-200">
                          {product.thumbnailUrl ? (
                            <img
                              src={product.thumbnailUrl}
                              alt={lang === 'hi' ? product.titleHi : product.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className={`w-full h-full bg-gradient-to-br ${product.coverGradient} p-6 text-white flex flex-col justify-between`}>
                              <span className="self-start px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[11px] font-extrabold">
                                ★ {product.type === 'Combo Package' ? 'TOP COMBO' : '2022–2026 PYQ'}
                              </span>
                              <div>
                                <p className="text-xs font-semibold text-white/85 uppercase tracking-wider">Class {product.classLevel} • {product.medium} Medium</p>
                                <h3 className="text-xl font-extrabold leading-snug mt-2">
                                  {lang === 'hi' ? product.titleHi : product.title}
                                </h3>
                              </div>
                              <p className="text-xs font-bold text-white/80">RBSE Thikana • {product.pages} {t.pagesLabel}</p>
                            </div>
                          )}
                        </div>
                        <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold">
                                ★ {product.type === 'Combo Package' ? 'TOP COMBO' : '2022–2026 PYQ'}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                                Class {product.classLevel} • {product.medium}
                              </span>
                              {discount > 0 && (
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-extrabold">
                                  {discount}% {t.offLabel}
                                </span>
                              )}
                            </div>
                            <h3 className="text-base font-extrabold text-slate-900 leading-snug line-clamp-2">
                              {lang === 'hi' ? product.titleHi : product.title}
                            </h3>
                            <p className="text-xs text-slate-500 mt-1 font-medium">{product.subject} • {product.pages} {t.pagesLabel}</p>
                            <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mt-2">
                              {lang === 'hi' ? product.descriptionHi : product.description}
                            </p>
                          </div>
                          <div>
                            <div className="flex items-baseline gap-2 mb-3">
                              <span className="text-2xl font-extrabold text-slate-900">₹{product.price}</span>
                              <span className="text-sm text-slate-400 line-through">₹{product.originalPrice}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                onClick={() => { setPreviewProduct(product); setPreviewPageIdx(0); setPreviewZoom(1); }}
                                className="py-2 px-3 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center gap-1 transition"
                              >
                                <Eye className="w-4 h-4" /> {t.previewBtn}
                              </button>
                              {isPurchased ? (
                                <button
                                  onClick={() => handleDownloadPdf(product.id, lang === 'hi' ? product.titleHi : product.title)}
                                  className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1 transition"
                                >
                                  <Download className="w-4 h-4" /> Download
                                </button>
                              ) : (
                                <button
                                  onClick={() => buyNow(product)}
                                  className="py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1 transition shadow-sm"
                                >
                                  {t.buyNowBtn}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{t.featuredTitle}</h2>
                <p className="text-slate-600 mt-1 text-sm">{t.featuredSub}</p>
              </div>
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Filter Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-8 grid grid-cols-2 lg:grid-cols-5 gap-3">
              <select value={filterClass} onChange={e => setFilterClass(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold">
                <option value="All">{t.filterClass}: {t.filterAll}</option>
                <option value="10th">Class 10th</option>
                <option value="12th">Class 12th</option>
              </select>
              <select value={filterMedium} onChange={e => setFilterMedium(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold">
                <option value="All">{t.filterMedium}: {t.filterAll}</option>
                <option value="Hindi">हिंदी माध्यम (Hindi)</option>
                <option value="English">English Medium</option>
              </select>
              <select value={filterStream} onChange={e => setFilterStream(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold">
                <option value="All">{t.filterStream}: {t.filterAll}</option>
                <option value="General">General (10th)</option>
                <option value="Science">Science</option>
                <option value="Commerce">Commerce</option>
                <option value="Arts">Arts</option>
              </select>
              <select value={filterType} onChange={e => setFilterType(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold">
                <option value="All">{t.filterType}: {t.filterAll}</option>
                <option value="Subject-wise Notes">Subject-wise Notes</option>
                <option value="Previous 5 Years Papers">Previous 5 Years Papers</option>
                <option value="Model Papers">Model Papers</option>
                <option value="Blueprint Papers">Blueprint Papers</option>
                <option value="Combo Package">Combo Package</option>
              </select>
              <button
                onClick={() => { setSearchQuery(''); setFilterClass('All'); setFilterMedium('All'); setFilterStream('All'); setFilterType('All'); }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold transition col-span-2 lg:col-span-1"
              >
                {t.resetFilters}
              </button>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-600 font-medium">{t.noProducts}</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => {
                  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
                  const isPurchased = purchasedProductIds.has(product.id);
                  return (
                    <article key={product.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col">
                      {/* A4 Portrait Product Thumbnail (Clean image with zero text overlay) */}
                      <div className="relative w-full aspect-[1/1.414] bg-slate-100 overflow-hidden border-b border-slate-200">
                        {product.thumbnailUrl ? (
                          <img
                            src={product.thumbnailUrl}
                            alt={lang === 'hi' ? product.titleHi : product.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className={`w-full h-full bg-gradient-to-br ${product.coverGradient} p-6 text-white flex flex-col justify-between`}>
                            <span className="self-start px-2.5 py-1 rounded-full bg-white/20 text-[11px] font-bold">
                              {product.type}
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-white/80 uppercase tracking-wider">Class {product.classLevel} • {product.medium}</p>
                              <h3 className="text-xl font-extrabold leading-snug mt-2">
                                {lang === 'hi' ? product.titleHi : product.title}
                              </h3>
                            </div>
                            <p className="text-xs font-bold text-white/80">{product.subject} • {product.pages} {t.pagesLabel}</p>
                          </div>
                        )}
                      </div>

                      {/* Card Body (All product details cleanly below thumbnail) */}
                      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold">
                              Class {product.classLevel} • {product.medium}
                            </span>
                            {discount > 0 && (
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold">
                                {discount}% {t.offLabel}
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-extrabold text-slate-900 leading-snug line-clamp-2">
                            {lang === 'hi' ? product.titleHi : product.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-1 font-medium">{product.subject} • {product.pages} {t.pagesLabel}</p>
                          <p className="text-sm text-slate-600 line-clamp-2 mt-2">
                            {lang === 'hi' ? product.descriptionHi : product.description}
                          </p>
                        </div>

                        <div>
                          <div className="flex items-baseline gap-2 mb-4">
                            <span className="text-2xl font-extrabold text-slate-900">₹{product.price}</span>
                            <span className="text-sm text-slate-400 line-through">₹{product.originalPrice}</span>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => { setPreviewProduct(product); setPreviewPageIdx(0); setPreviewZoom(1); }}
                              className="py-2.5 px-3 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition"
                            >
                              <Eye className="w-4 h-4" />
                              {t.previewBtn}
                            </button>
                            {isPurchased ? (
                              <button
                                onClick={() => handleDownloadPdf(product.id, lang === 'hi' ? product.titleHi : product.title)}
                                className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition"
                              >
                                <Download className="w-4 h-4" />
                                Download
                              </button>
                            ) : (
                              <button
                                onClick={() => buyNow(product)}
                                className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition shadow-sm"
                              >
                                {t.buyNowBtn}
                              </button>
                            )}
                          </div>
                          {!isPurchased && (
                            <button
                              onClick={() => addToCart(product)}
                              className="w-full mt-2 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-indigo-700 hover:bg-slate-100 transition flex items-center justify-center gap-1.5"
                            >
                              <ShoppingCart className="w-3.5 h-3.5" /> {t.addToCartBtn}
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* DEDICATED 5 YEARS PYQs & EXAM PREPARATION SECTION */}
          <section className="bg-indigo-950 text-white py-16 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="max-w-3xl mb-10">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">2022 • 2023 • 2024 • 2025 • 2026</span>
                <h2 className="text-2xl sm:text-4xl font-extrabold mt-2">{t.pyqSectionTitle}</h2>
                <p className="text-indigo-200 mt-2 text-sm sm:text-base">{t.pyqSectionSub}</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: 'Last 5 Years Papers', desc: 'Solved authentic RBSE 2022–2026 board papers.', type: 'Previous 5 Years Papers', icon: FileText },
                  { title: 'Model Question Papers', desc: 'Latest pattern practice sets for full rehearsal.', type: 'Model Papers', icon: Layers },
                  { title: 'Blueprint-Based Material', desc: 'Strict chapter-wise weightage & marks distribution.', type: 'Blueprint Papers', icon: Award },
                  { title: 'Topper Combo Packs', desc: 'All subjects notes + PYQs bundled at 50% OFF.', type: 'Combo Package', icon: Package },
                ].map((box, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToCatalog('All', 'All', box.type)}
                    className="text-left p-6 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition group"
                  >
                    <box.icon className="w-8 h-8 text-amber-400 mb-3" />
                    <h3 className="font-bold text-lg">{box.title}</h3>
                    <p className="text-indigo-200 text-xs mt-1">{box.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-amber-300 group-hover:translate-x-1 transition">
                      View Collection <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* WHY CHOOSE RBSE THIKANA */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-10">{t.whyTitle}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Award, title: 'Topper-Curated Notes', desc: 'Written in crisp, exam-scoring language following the exact RBSE marking scheme.' },
                { icon: Globe, title: 'Separate Mediums', desc: 'Dedicated Hindi Medium and English Medium PDFs — never mixed together.' },
                { icon: Eye, title: 'Free 5-Page Preview', desc: 'Inspect sample pages right inside the browser before spending a single rupee.' },
                { icon: ShieldCheck, title: 'Verified UPI Security', desc: 'Manual owner/server verification ensures 100% genuine, secure PDF delivery.' },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ SECTION */}
          <section className="max-w-3xl mx-auto px-4 pb-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-8">{t.faqTitle}</h2>
            <div className="space-y-3">
              {faqs.map((f, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-slate-900 text-sm sm:text-base"
                  >
                    <span>{f.q}</span>
                    {openFaq === idx ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">{f.a}</div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* CONTACT & INSTAGRAM SECTION */}
          <section className="max-w-5xl mx-auto px-4 pb-16">
            <div className="bg-gradient-to-r from-indigo-600 to-blue-700 rounded-3xl p-8 sm:p-10 text-white text-center shadow-lg">
              <h2 className="text-2xl sm:text-3xl font-extrabold">{t.contactTitle}</h2>
              <p className="text-indigo-100 mt-2 text-sm sm:text-base max-w-xl mx-auto">{t.contactSub}</p>
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://www.instagram.com/rbsethikana/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-slate-900 font-bold text-sm flex items-center justify-center gap-2 hover:bg-amber-300 transition"
                >
                  <Instagram className="w-4 h-4 text-rose-600" /> @rbsethikana
                </a>
                <a
                  href="mailto:rbsethikana@gmail.com"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/15 border border-white/30 text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/25 transition"
                >
                  <Mail className="w-4 h-4" /> rbsethikana@gmail.com
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==========================================
          FOOTER
         ========================================== */}
      <footer className="bg-slate-950 text-slate-400 py-10 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 text-white font-extrabold">
            <GraduationCap className="w-5 h-5 text-amber-400" /> RBSE Thikana
          </div>
          <div className="flex items-center gap-5">
            <a href="https://www.instagram.com/rbsethikana/" target="_blank" rel="noreferrer" className="hover:text-white transition">Instagram: @rbsethikana</a>
            <a href="mailto:rbsethikana@gmail.com" className="hover:text-white transition">rbsethikana@gmail.com</a>
          </div>
          <p className="text-xs">© {new Date().getFullYear()} RBSE Thikana. {t.footerRights}</p>
        </div>
      </footer>

      {/* ==========================================
          MODAL: 5-PAGE PDF PREVIEW VIEWER
         ========================================== */}
      {previewProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-amber-400 uppercase">Sample Preview (Page {previewPageIdx + 1} of {previewProduct.previewPages.length})</span>
                <h3 className="font-bold text-sm sm:text-base">{lang === 'hi' ? previewProduct.titleHi : previewProduct.title}</h3>
              </div>
              <button onClick={() => setPreviewProduct(null)} className="p-2 hover:bg-white/10 rounded-xl"><X className="w-5 h-5" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-slate-100">
              <div
                className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-8 min-h-[320px] relative transition-transform origin-top"
                style={{ transform: `scale(${previewZoom})` }}
              >
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04] select-none -rotate-12 text-5xl font-extrabold text-slate-900">
                  RBSE THIKANA
                </div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4 text-xs font-bold text-slate-400">
                    <span>RBSE Thikana • {previewProduct.medium} Medium</span>
                    <span>Preview Page {previewProduct.previewPages[previewPageIdx].page}</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-extrabold text-indigo-900 mb-4">
                    {previewProduct.previewPages[previewPageIdx].heading}
                  </h4>
                  <p className="whitespace-pre-line text-slate-700 text-sm sm:text-base leading-relaxed">
                    {previewProduct.previewPages[previewPageIdx].content}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-5 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  disabled={previewPageIdx === 0}
                  onClick={() => setPreviewPageIdx(i => Math.max(0, i - 1))}
                  className="px-3 py-2 rounded-xl border text-xs font-bold disabled:opacity-40 flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <span className="text-xs font-bold text-slate-600">{previewPageIdx + 1} / {previewProduct.previewPages.length}</span>
                <button
                  disabled={previewPageIdx === previewProduct.previewPages.length - 1}
                  onClick={() => setPreviewPageIdx(i => Math.min(previewProduct.previewPages.length - 1, i + 1))}
                  className="px-3 py-2 rounded-xl border text-xs font-bold disabled:opacity-40 flex items-center gap-1"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setPreviewZoom(z => Math.max(0.8, z - 0.1))} className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200"><ZoomOut className="w-4 h-4" /></button>
                <button onClick={() => setPreviewZoom(z => Math.min(1.3, z + 0.1))} className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200"><ZoomIn className="w-4 h-4" /></button>
                <button
                  onClick={() => { const p = previewProduct; setPreviewProduct(null); buyNow(p); }}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold"
                >
                  Buy Full PDF (₹{previewProduct.price})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          DRAWER: SHOPPING CART
         ========================================== */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-extrabold text-lg flex items-center gap-2"><ShoppingCart className="w-5 h-5 text-indigo-600" /> {t.cartTitle} ({cart.length})</h3>
              <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-sm">{t.cartEmpty}</div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="p-3 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-sm">{lang === 'hi' ? item.titleHi : item.title}</h4>
                      <p className="text-xs text-slate-500">Class {item.classLevel} • {item.medium}</p>
                      <p className="text-sm font-extrabold text-indigo-700 mt-1">₹{item.price}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-center justify-between font-extrabold text-lg">
                  <span>{t.totalLabel}</span>
                  <span>₹{cartTotal}</span>
                </div>
                <button
                  onClick={() => {
                    if (!user) { setAuthModalOpen(true); return; }
                    setCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                  className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-md"
                >
                  {t.proceedCheckout}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL: UPI CHECKOUT
         ========================================== */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCheckoutSubmit} className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-lg flex items-center gap-2"><QrCode className="w-5 h-5 text-indigo-600" /> {t.checkoutTitle}</h3>
              <button type="button" onClick={() => setCheckoutOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl"><X className="w-5 h-5" /></button>
            </div>

            <div className="text-center">
              <UpiQrCode upiId={upiId} amount={cartTotal} />
              <div className="mt-3 flex items-center justify-center gap-2">
                <span className="text-xs font-mono bg-slate-100 px-3 py-1.5 rounded-lg font-bold">{upiId}</span>
                <button type="button" onClick={handleCopyUpi} className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center gap-1">
                  {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} Copy
                </button>
              </div>
              <p className="text-xs text-slate-600 mt-3">{t.upiInstructions}</p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">UPI Transaction Reference / 12-Digit UTR *</label>
              <input
                required
                value={utrInput}
                onChange={e => setUtrInput(e.target.value)}
                placeholder={t.utrPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <span>{t.pendingNote}</span>
            </div>

            <button type="submit" className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md">
              {t.submitPayment} (₹{cartTotal})
            </button>
          </form>
        </div>
      )}

      {/* ==========================================
          MODAL: ORDER SUBMITTED SUCCESS
         ========================================== */}
      {orderSuccess && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center shadow-2xl space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold">{t.orderPlaced}</h3>
            <p className="text-sm font-mono font-bold text-indigo-700 bg-indigo-50 py-2 rounded-xl">Order ID: {orderSuccess.id}</p>
            <p className="text-sm text-slate-600">{t.orderPendingMsg}</p>
            <button
              onClick={() => { setOrderSuccess(null); setActiveView('account'); }}
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm"
            >
              View Order Status
            </button>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL: AUTH (LOGIN / SIGN UP / GOOGLE)
         ========================================== */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold">{authMode === 'login' ? 'Student / Owner Login' : 'Create Student Account'}</h3>
              <button onClick={() => setAuthModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authMode === 'signup' && (
                <input required placeholder="Full Name" value={authForm.name} onChange={e => setAuthForm({ ...authForm, name: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border text-sm" />
              )}
              <input required type="email" placeholder="Email Address" value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border text-sm" />
              <input required type="password" placeholder="Password" value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border text-sm" />
              <button type="submit" className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm">
                {authMode === 'login' ? 'Login' : 'Sign Up'}
              </button>
            </form>

            <div className="relative text-center">
              <div className="border-t border-slate-200 my-2"></div>
              <span className="bg-white px-2 text-xs text-slate-400 font-semibold">Quick Google Sign-In (Demo)</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => quickGoogleLogin('student.rbse@gmail.com', 'Rohan Verma')}
                className="w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 font-semibold text-sm flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4 text-indigo-600" /> Continue as Student (Google)
              </button>
              <button
                onClick={() => quickGoogleLogin(OWNER_EMAIL, 'RBSE Thikana Owner')}
                className="w-full py-2.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-sm flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" /> Continue as Owner ({OWNER_EMAIL})
              </button>
            </div>

            <p className="text-center text-xs text-slate-500">
              {authMode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} className="text-indigo-600 font-bold">
                {authMode === 'login' ? 'Sign Up' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}