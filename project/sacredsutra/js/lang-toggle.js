(function (global) {
  'use strict';

  var STORAGE_KEY = 'ss_web_lang';
  var CANONICAL = 'https://digish.github.io/project/sacredsutra/';

  var COPY = {
    en: {
      langSwitchLabel: 'हिंदी',
      headerTagline: 'Offline Epics • Sacred Teachings • Listen & Search',
      headerLede:
        'Offline Mahabharata and Ramayana for deep study—English and Hindi, on-device search, and hands-free listening with on-device voice (not pundit chant recordings).',
      downloadPlay: 'Get it on Google Play',
      downloadIos: 'Download on the App Store',
      storeFreeNote:
        'No ads or payment required to read and listen to the authentic Mahabharata and Ramayana. A nominal one-time purchase—or an optional ad—unlocks advanced research tools only.',
      smartLink: 'Smart download link',
      socialInstagram: '@sacredsutra.app',
      socialYoutube: 'YouTube',
      heroTitle: 'The Full Epic, Structured for Seekers',
      heroBody:
        'Sacred Sutra is an offline library for India’s sacred epics—the texts themselves, not digests. Explore stories, characters, sacred geography, and teachings with tools built for reading, search, and listening on your commute.',
      listenTitle: 'Listen while you live your day',
      listenBody:
        'Hear English or Hindi translations spoken by on-device AI voice (Piper)—verse by verse, story scenes, and curated iconic moments. Optional Sanskrit or shloka display in the reader and listen UI. Background playback, a mini player, and a sleep timer support commuting and chores. This is text-to-speech of translations, not traditional pundit recitation of the full epics.',
      bilingualTitle: 'English and Hindi',
      bilingualBody:
        'Choose app and reading languages that fit you. Study Devanagari, transliteration, and bilingual meanings in Smart Reader—and download offline voice packs for natural Hindi or English listen mode.',
      sourcesTitle: 'Sources & attribution',
      sourcesMaha:
        'Mahabharata — BORI (Poona) Critical Edition, traditionally attributed to Veda Vyasa.',
      sourcesRama:
        'Valmiki Ramayana — traditional M.N. Dutt recension, traditionally attributed to Valmiki.',
      sourcesTrans:
        'English and Hindi meanings, structure, and related metadata were prepared locally with the aid of advanced AI technology.',
      featuresTitle: 'Explore the app',
      featTeachingsTitle: 'Sacred Teachings',
      featTeachings:
        'Curated entry to major discourses—Gita, Vidura Niti, Yaksha Prashna, Bhishma’s counsel, and more—with optional quizzes.',
      featReaderTitle: 'Smart Reader',
      featReader:
        'Devanagari, transliteration, and translations with verse context, speakers, places, and orientation tools.',
      featGeoTitle: 'Sacred Geography',
      featGeo:
        'Interactive maps for pilgrimages, exiles, and narrative journeys—linked back to verses.',
      featExplorerTitle: 'Epic Explorer',
      featExplorer:
        'Stories, characters, paths, wars, and relation maps that make scale navigable.',
      featSearchTitle: 'On-Device Search',
      featSearch:
        'Fast search across tens of thousands of verses—no account and no cloud dependency for core study.',
      featPrivacyTitle: 'Privacy First',
      featPrivacy:
        'Primarily offline. Reading progress and preferences stay on your device. No accounts required.',
      videoTitle: 'See Sacred Sutra in action',
      videoBody:
        'Short demos on YouTube; updates and reels on Instagram.',
      videoProblemTitle: 'What Sacred Sutra solves',
      videoListenTitle: 'Listen in the app',
      videoYoutube: 'More on YouTube',
      reviewsTitle: 'What listeners and readers say',
      reviewsIntro: 'Recent reviews from Google Play (English).',
      reviewsMore: 'Read more reviews on',
      faqTitle: 'Frequently asked questions',
      faq1_q: 'Is Sacred Sutra fully offline?',
      faq1_a:
        'Core reading, search, and listen use content and voice packs on your device. Some optional flows may use the network; everyday study is designed to work without cloud lookup.',
      faq2_q: 'What languages are supported?',
      faq2_a:
        'English and Hindi for app UI, reading text, and on-device listen voices. Sanskrit verses appear with transliteration where the edition provides them.',
      faq3_q: 'Can I listen while commuting?',
      faq3_a:
        'Yes. Play spoken translations in the background, use the mini player to return to the reader, and set a sleep timer. Iconic moments and story or chapter listen modes open quickly from the catalog.',
      faq4_q: 'Is the audio Sanskrit chanting by pundits?',
      faq4_a:
        'No. Listen mode uses on-device text-to-speech for English and Hindi translations (and optional shloka display). It is not a recording of traditional Vedic or pundit chanting of entire epics.',
      faq5_q: 'Which editions of the epics are included?',
      faq5_a:
        'Mahabharata follows the BORI critical edition. Ramayana follows the traditional M.N. Dutt recension. See Sources & attribution on this page for detail.',
      faq6_q: 'Do I need an account?',
      faq6_a: 'No login is required for reading, search, or listen. Your progress stays on your device.',
      faq7_q: 'Is the app free?',
      faq7_a:
        'Reading and listening to the entire Ramayana and Mahabharata is free. Deeper research tools are available through a nominal one-time purchase or by watching an ad.',
      supportNeed: 'Need help? Contact support at',
      supportPrivacy: 'For detailed information on how we protect your data, please read our',
      supportPrivacyLink: 'Full Privacy Policy',
      footerCopy: '© 2026 Digish Pandya. Dedicated to the seekers of Truth.',
      altListen8417: 'Listen mode with on-device voice in Sacred Sutra',
      altListen8730: 'Smart Reader listen bar and translation playback',
      altListen8422: 'Listen Theater style immersive listening UI',
      altHub: 'Sacred Sutra library with Mahabharata collection',
      altTeachings: 'Ramayana on device in the Sacred Sutra library',
      altVerse: 'Mahabharata narrative hub with canonical and immersive readings',
      altSearch: 'Smart reader with Sanskrit, transliteration, and translation',
      altBeyond: 'Beyond the Verse explorer with epic tools',
      altPlaces: 'Sacred Places map for Mahabharata geography',
      altGeo: 'Sacred Geography pilgrimage route on the map',
      altStory: 'Immersive story reading with takeaways',
    },
    hi: {
      langSwitchLabel: 'English',
      headerTagline: 'ऑफ़लाइन इतिहास • पवित्र शिक्षाएँ • सुनें और खोजें',
      headerLede:
        'गहन अध्ययन के लिए ऑफ़लाइन महाभारत और रामायण—अंग्रेज़ी और हिंदी, ऑन-डिवाइस खोज, और हाथ-मुक्त सुनना (ऑन-डिवाइस आवाज़; पंडितों के पाठ रिकॉर्डिंग नहीं)।',
      downloadPlay: 'Google Play पर पाएँ',
      downloadIos: 'App Store से डाउनलोड करें',
      storeFreeNote:
        'प्रामाणिक महाभारत और रामायण पढ़ने और सुनने के लिए न विज्ञापन चाहिए, न भुगतान। सामान्य एक बार का भुगतान या वैकल्पिक विज्ञापन केवल उन्नत शोध औज़ारों के लिए है।',
      smartLink: 'स्मार्ट डाउनलोड लिंक',
      socialInstagram: '@sacredsutra.app',
      socialYoutube: 'YouTube',
      heroTitle: 'पूरा इतिहास, साधकों के लिए सुव्यवस्थित',
      heroBody:
        'सेक्रेड सूत्र भारत के पवित्र इतिहासों की ऑफ़लाइन लाइब्रेरी है—सार नहीं, मूल पाठ। कहानियाँ, पात्र, पवित्र भूगोल और शिक्षाएँ पढ़ने, खोज और सुनने के औज़ारों से खोजें।',
      listenTitle: 'दिन-भर सुनते रहें',
      listenBody:
        'अंग्रेज़ी या हिंदी अनुवाद ऑन-डिवाइस AI आवाज़ (Piper) से सुनें—श्लोक-दर-श्लोक, दृश्य और चुनिंदा क्षण। पाठक और सुनाई UI में संस्कृत/श्लोक वैकल्पिक। बैकग्राउंड प्लेबैक, मिनी प्लेयर और स्लीप टाइमर। यह अनुवाद का TTS है, पूरे इतिहास के पारंपरिक पंडित-पाठ रिकॉर्डिंग नहीं।',
      bilingualTitle: 'अंग्रेज़ी और हिंदी',
      bilingualBody:
        'ऐप और पढ़ने की भाषा अपनी पसंद चुनें। स्मार्ट रीडर में देवनागरी, लिप्यंतरण और द्विभाषी अर्थ—और प्राकृतिक हिंदी/अंग्रेज़ी सुनने के लिए ऑफ़लाइन वॉइस पैक।',
      sourcesTitle: 'स्रोत और श्रेय',
      sourcesMaha:
        'महाभारत — BORI (पूना) क्रिटिकल संस्करण, परंपरागत रूप से वेद व्यास को समर्पित।',
      sourcesRama:
        'वाल्मीकि रामायण — परंपरागत M.N. Dutt संस्करण, परंपरागत रूप से वाल्मीकि को समर्पित।',
      sourcesTrans:
        'अंग्रेज़ी और हिंदी अर्थ, संरचना और संबंधित मेटाडेटा स्थानीय रूप से उन्नत AI सहायता से तैयार किए गए।',
      featuresTitle: 'ऐप की विशेषताएँ',
      featTeachingsTitle: 'पवित्र शिक्षाएँ',
      featTeachings:
        'गीता, विदुर नीति, यक्ष प्रश्न, भीष्म के उपदेश आदि—संदर्भ में, वैकल्पिक प्रश्नोत्तरी के साथ।',
      featReaderTitle: 'स्मार्ट रीडर',
      featReader:
        'देवनागरी, लिप्यंतरण और अनुवाद—श्लोक संदर्भ, वक्ता, स्थान और दिशा-सूचक औज़ार।',
      featGeoTitle: 'पवित्र भूगोल',
      featGeo:
        'तीर्थ, वनवास और यात्राओं के इंटरैक्टिव मानचित्र—श्लोकों से जुड़े हुए।',
      featExplorerTitle: 'इतिहास खोजक',
      featExplorer:
        'कहानियाँ, पात्र, मार्ग, युद्ध और संबंध मानचित्र—विशालता को सरल बनाते हुए।',
      featSearchTitle: 'ऑन-डिवाइस खोज',
      featSearch:
        'लाखों श्लोकों में तेज़ खोज—खाता या क्लाउड की ज़रूरत नहीं।',
      featPrivacyTitle: 'गोपनीयता पहले',
      featPrivacy:
        'मुख्य रूप से ऑफ़लाइन। प्रगति और पसंद आपके डिवाइस पर। खाता नहीं चाहिए।',
      videoTitle: 'सेक्रेड सूत्र देखें',
      videoBody:
        'YouTube पर छोटे डेमो; Instagram पर अपडेट और रील्स।',
      videoProblemTitle: 'सेक्रेड सूत्र किस समस्या का समाधान है',
      videoListenTitle: 'ऐप में सुनें',
      videoYoutube: 'और YouTube पर',
      reviewsTitle: 'पाठक और श्रोता क्या कहते हैं',
      reviewsIntro: 'Google Play की हाल की समीक्षाएँ (अंग्रेज़ी)।',
      reviewsMore: 'और समीक्षाएँ देखें',
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
      faq1_q: 'क्या ऐप पूरी तरह ऑफ़लाइन है?',
      faq1_a:
        'पढ़ना, खोज और सुनना डिवाइस पर सामग्री और वॉइस पैक से चलता है। कुछ वैकल्पिक फ़ीचर नेटवर्क ले सकते हैं; रोज़ के अध्ययन के लिए क्लाउड खोज ज़रूरी नहीं।',
      faq2_q: 'कौन-सी भाषाएँ हैं?',
      faq2_a:
        'अंग्रेज़ी और हिंदी—ऐप, पाठ और सुनने की आवाज़। संस्कृत श्लोक लिप्यंतरण सहित जहाँ संस्करण में हैं।',
      faq3_q: 'क्या मैं यात्रा में सुन सकता/सकती हूँ?',
      faq3_a:
        'हाँ। बैकग्राउंड में अनुवाद, मिनी प्लेयर से वापस पाठक, स्लीप टाइमर। चुनिंदा क्षण और अध्याय/कथा सुनना कैटलॉग से तुरंत।',
      faq4_q: 'क्या यह पंडितों का संस्कृत पाठ है?',
      faq4_a:
        'नहीं। सुनना ऑन-डिवाइस TTS से अंग्रेज़ी/हिंदी अनुवाद (और वैकल्पिक श्लोक दृश्य)। पूरे इतिहास के पारंपरिक वैदिक/पंडित रिकॉर्डिंग नहीं।',
      faq5_q: 'कौन-से संस्करण शामिल हैं?',
      faq5_a:
        'महाभारत BORI क्रिटिकल संस्करण। रामायण M.N. Dutt संस्करण। विवरण इस पृष्ठ पर स्रोत अनुभाग में।',
      faq6_q: 'क्या खाता चाहिए?',
      faq6_a: 'पढ़ने, खोज या सुनने के लिए लॉगिन नहीं। प्रगति डिवाइस पर रहती है।',
      faq7_q: 'क्या ऐप मुफ़्त है?',
      faq7_a:
        'पूरी रामायण और महाभारत पढ़ना और सुनना मुफ़्त है। गहरे शोध औज़ार सामान्य एक बार की खरीद या विज्ञापन देखकर उपलब्ध होते हैं।',
      supportNeed: 'मदद चाहिए? संपर्क:',
      supportPrivacy: 'डेटा सुरक्षा के विवरण के लिए पढ़ें',
      supportPrivacyLink: 'पूर्ण गोपनीयता नीति',
      footerCopy: '© 2026 दिगिश पांड्या। सत्य के साधकों को समर्पित।',
      altListen8417: 'सेक्रेड सूत्र में ऑन-डिवाइस आवाज़ के साथ सुनना',
      altListen8730: 'स्मार्ट रीडर सुनाई पट्टी और अनुवाद प्लेबैक',
      altListen8422: 'सुनाई थिएटर शैली का इमर्सिव UI',
      altHub: 'महाभारत संग्रह के साथ सेक्रेड सूत्र लाइब्रेरी',
      altTeachings: 'लाइब्रेरी में रामायण',
      altVerse: 'महाभारत नैरेटिव हब',
      altSearch: 'संस्कृत, लिप्यंतरण और अनुवाद के साथ स्मार्ट रीडर',
      altBeyond: 'श्लोक से परे खोजक',
      altPlaces: 'महाभारत पवित्र स्थान मानचित्र',
      altGeo: 'तीर्थ मार्ग मानचित्र',
      altStory: 'इमर्सिव कथा पढ़ना',
    },
  };

  function getLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'hi' || stored === 'en') return stored;
    } catch (e) { /* ignore */ }
    return 'en';
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'hi') lang = 'en';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }
    applyLang(lang);
  }

  function applyLang(lang) {
    var strings = COPY[lang] || COPY.en;
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (strings[key] != null) el.textContent = strings[key];
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (strings[key] != null) el.setAttribute('alt', strings[key]);
    });

    var btn = document.getElementById('lang-toggle-btn');
    if (btn && strings.langSwitchLabel) {
      btn.textContent = strings.langSwitchLabel;
      btn.setAttribute(
        'aria-label',
        lang === 'en' ? 'Switch to Hindi' : 'Switch to English'
      );
    }
  }

  function init() {
    applyLang(getLang());
    var btn = document.getElementById('lang-toggle-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        setLang(getLang() === 'en' ? 'hi' : 'en');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.SacredSutraLang = { setLang: setLang, getLang: getLang, CANONICAL: CANONICAL };
})(window);