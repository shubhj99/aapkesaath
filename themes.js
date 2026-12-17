/* Saath shared data: themes, nicknames, phrase dictionary, matcher.
   Works in the browser (window.SAATH) and in Node (require). */
(function (root) {
  var THEMES = [
    { id: 'work',     en: 'Work pressure',               hi: 'काम का दबाव' },
    { id: 'money',    en: 'Money worries',               hi: 'पैसों की चिंता' },
    { id: 'sleep',    en: 'Trouble sleeping',            hi: 'नींद की परेशानी' },
    { id: 'drained',  en: 'Feeling drained',             hi: 'थका-थका महसूस करना' },
    { id: 'family',   en: 'Family responsibilities',     hi: 'परिवार की ज़िम्मेदारियाँ' },
    { id: 'lonely',   en: 'Loneliness',                  hi: 'अकेलापन' },
    { id: 'overthink',en: 'Overthinking',                hi: 'ज़्यादा सोचना' },
    { id: 'fog',      en: 'Brain fog',                   hi: 'दिमाग़ में धुंध' },
    { id: 'metime',   en: 'Too little time for myself',  hi: 'अपने लिए समय कम' },
    { id: 'health',   en: 'Health worries',              hi: 'सेहत की चिंता' },
    { id: 'irritable',en: 'Irritability',                hi: 'चिड़चिड़ापन' }
  ];

  var NICKNAMES = [
    ['Chai Champion', 'चाय चैंपियन'], ['Quiet Mango', 'शांत आम'],
    ['Monsoon Walker', 'बारिश का राही'], ['Sunny Samosa', 'धूप वाला समोसा'],
    ['Kite Flyer', 'पतंगबाज़'], ['Sleepy Panda', 'उनींदा पांडा'],
    ['Starry Owl', 'तारों वाला उल्लू'], ['Brave Banyan', 'बहादुर बरगद'],
    ['Ginger Biscuit', 'अदरक बिस्कुट'], ['Happy Hibiscus', 'खुश गुड़हल'],
    ['Jalebi Juggler', 'जलेबी जादूगर'], ['Calm Coconut', 'शांत नारियल'],
    ['Lassi Legend', 'लस्सी लीजेंड'], ['Pocket Peacock', 'छोटा मोर'],
    ['Rangoli Rider', 'रंगोली राही'], ['Gentle Tiger', 'नरम दिल बाघ'],
    ['Paper Boat', 'काग़ज़ की नाव'], ['Marigold Dreamer', 'गेंदे का सपना'],
    ['Cosy Blanket', 'गरम कंबल'], ['Busy Bee', 'मेहनती मधुमक्खी'],
    ['Moonlit Mithai', 'चाँदनी मिठाई'], ['Curious Squirrel', 'जिज्ञासु गिलहरी'],
    ['Tulsi Tea', 'तुलसी चाय'], ['Mellow Mynah', 'मीठी मैना']
  ];

  /* Phrase dictionary. Matching is done on the device only.
     - "stems": a word in the text that STARTS WITH a stem counts (min 3 chars).
     - "phrases": matched as a substring of the normalised text (for multi-word cues). */
  var DICT = {
    work: {
      stems: ['work', 'office', 'boss', 'deadline', 'job', 'manager', 'target', 'workload', 'meeting', 'appraisal',
              'kaam', 'kam ka', 'naukri', 'naukari', 'daftar', 'offic',
              'काम', 'ऑफिस', 'ऑफ़िस', 'दफ्तर', 'दफ़्तर', 'बॉस', 'नौकरी', 'डेडलाइन', 'टारगेट', 'मीटिंग'],
      phrases: ['kaam ka pressure', 'kaam ka load', 'work pressure', 'office ka', 'kaam zyada', 'kaam jyada', 'too much work']
    },
    money: {
      stems: ['money', 'salary', 'emi', 'loan', 'debt', 'bills', 'rent', 'finance', 'financ', 'expens', 'savings', 'broke',
              'paisa', 'paise', 'paiso', 'paison', 'paisey', 'kharch', 'karz', 'karza', 'udhaar', 'udhar', 'kiraya', 'tankhwa', 'tankha',
              'पैसा', 'पैसे', 'पैसों', 'खर्च', 'ख़र्च', 'कर्ज', 'क़र्ज़', 'कर्ज़', 'उधार', 'किराया', 'तनख्वाह', 'सैलरी', 'ईएमआई', 'लोन'],
      phrases: ['emi ki', 'month end', 'mahine ke end']
    },
    sleep: {
      stems: ['sleep', 'insomnia', 'neend', 'nind', 'neend', 'नींद', 'नीन्द', 'अनिद्रा'],
      phrases: ['so nahi', 'so nhi', 'soya nahi', 'soti nahi', 'sota nahi', 'raat bhar jag', 'can\'t sleep', 'cant sleep',
                'awake at night', 'सो नहीं', 'सो नही', 'रात भर जाग']
    },
    drained: {
      stems: ['tired', 'exhaust', 'drained', 'burnout', 'burnt', 'fatigue', 'thak', 'thaka', 'thaki', 'thakan', 'thakaan',
              'थक', 'थकान', 'थका', 'थकी'],
      phrases: ['no energy', 'low energy', 'energy nahi', 'energy nhi', 'burn out', 'burned out', 'ऊर्जा नहीं', 'एनर्जी नहीं']
    },
    family: {
      stems: ['family', 'parents', 'kids', 'children', 'in-laws', 'inlaws', 'husband', 'wife', 'mother', 'father',
              'ghar', 'parivar', 'pariwar', 'bachch', 'bacch', 'bache', 'sasural', 'saas', 'mummy', 'papa', 'maa-baap', 'gharwal',
              'परिवार', 'घर', 'बच्च', 'बच्चे', 'ससुराल', 'सास', 'माता', 'पिता', 'मम्मी', 'पापा', 'घरवाल'],
      phrases: ['ghar ki zimmedari', 'ghar ki jimmedari', 'ghar ka kaam', 'zimmedari', 'jimmedari', 'ज़िम्मेदारी', 'जिम्मेदारी']
    },
    lonely: {
      stems: ['lonely', 'loneli', 'alone', 'isolat', 'akela', 'akeli', 'akelapan', 'akelepan', 'tanha', 'tanhai',
              'अकेला', 'अकेली', 'अकेलापन', 'अकेलेपन', 'तन्हा', 'तन्हाई'],
      phrases: ['no friends', 'no one to talk', 'koi nahi', 'koi nhi', 'baat karne wala', 'dost nahi', 'कोई नहीं', 'दोस्त नहीं']
    },
    overthink: {
      stems: ['overthink', 'over-think', 'ruminat', 'chinta', 'sochta', 'sochti', 'sochte', 'soch',
              'चिंता', 'चिन्ता', 'सोच', 'सोचता', 'सोचती'],
      phrases: ['over thinking', 'too many thoughts', 'mind racing', 'mind keeps', 'dimag chalta', 'dimaag chalta',
                'zyada sochna', 'jyada sochna', 'ज़्यादा सोच', 'ज्यादा सोच']
    },
    fog: {
      stems: ['fog', 'foggy', 'forget', 'forgetful', 'distract', 'dhundh', 'dhundhl', 'dhundhla', 'bhool', 'bhul',
              'भूल', 'धुंध', 'धुंधला', 'धुँध'],
      phrases: ['brain fog', 'cant focus', "can't focus", 'cant concentrate', "can't concentrate", 'unable to focus', 'hard to focus',
                'mind blank', 'mind goes blank', 'blank ho', 'focus nahi', 'focus nhi', 'concentrate nahi', 'concentrate nhi',
                'concentration nahi', 'dhyan nahi', 'dhyan nhi', 'yaad nahi', 'yaad nhi', 'dimaag dhundh', 'dimag dhundh',
                'sochne mein dikkat', 'ध्यान नहीं', 'फोकस नहीं', 'याद नहीं', 'दिमाग धुंध', 'दिमाग़ में धुंध', 'सोचने में दिक्कत']
    },
    metime: {
      stems: ['me-time', 'metime', 'hobby', 'hobbies'],
      phrases: ['no time', 'time nahi', 'time nhi', 'waqt nahi', 'waqt nhi', 'samay nahi', 'samay nhi', 'me time',
                'apne liye', 'khud ke liye', 'time for myself', 'time for me', 'अपने लिए', 'खुद के लिए', 'ख़ुद के लिए',
                'समय नहीं', 'वक्त नहीं', 'वक़्त नहीं', 'टाइम नहीं']
    },
    health: {
      stems: ['health', 'sick', 'illness', 'doctor', 'pain', 'headache', 'backache', 'hospital', 'medicine',
              'sehat', 'sehet', 'bimar', 'beemar', 'bimari', 'beemari', 'dard', 'tabiyat', 'tabiyet', 'tabiyaat', 'dawai', 'dawa',
              'सेहत', 'बीमार', 'बीमारी', 'दर्द', 'तबीयत', 'तबियत', 'डॉक्टर', 'दवा', 'दवाई', 'हेल्थ'],
      phrases: ['bp high', 'sugar badh', 'not well', 'theek nahi', 'thik nahi']
    },
    irritable: {
      stems: ['irritat', 'angry', 'anger', 'annoy', 'snappy', 'snap at', 'frustrat', 'short-temper',
              'gussa', 'gusse', 'gusa', 'chidchid', 'chid chid', 'chidh', 'jhunjhla', 'naraz',
              'गुस्सा', 'गुस्से', 'ग़ुस्सा', 'चिड़चिड़', 'चिड़', 'चिढ़', 'झुंझला', 'नाराज़', 'नाराज'],
      phrases: ['short tempered', 'lose my temper', 'gussa aata', 'jaldi gussa']
    }
  };

  function normalise(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFC')
      .replace(/[‌‍]/g, '')           // zero-width joiners
      .replace(/[^\p{L}\p{M}\p{N}'\- ]+/gu, ' ')  // keep letters/marks (incl. Devanagari matras)
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* Returns theme ids ranked by how many cues matched. Empty array = no good match. */
  function suggestThemes(text) {
    var norm = normalise(text);
    if (!norm) return [];
    var words = norm.split(' ');
    var padded = ' ' + norm + ' ';
    var scores = [];
    Object.keys(DICT).forEach(function (id) {
      var d = DICT[id], score = 0;
      d.stems.forEach(function (s) {
        s = normalise(s);
        if (s.indexOf(' ') > -1) { if (padded.indexOf(' ' + s) > -1) score++; return; }
        for (var i = 0; i < words.length; i++) {
          if (words[i].indexOf(s) === 0 && (s.length >= 3 || words[i] === s)) { score++; break; }
        }
      });
      d.phrases.forEach(function (p) { if (padded.indexOf(normalise(p)) > -1) score += 2; });
      if (score > 0) scores.push({ id: id, score: score });
    });
    scores.sort(function (a, b) { return b.score - a.score; });
    return scores.map(function (s) { return s.id; });
  }

  /* Privacy-safe view of the cloud. Never returns counts or totals:
     only which themes clear the threshold and a relative size level (1-5).
     Level 5 is reserved for the most-selected theme(s); equal counts get equal levels. */
  function cleanText(v, max) {
    return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028\u2029\ufeff]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  }
  function aggregate(counts, total, minTotal, minPerTheme) {
    minTotal = minTotal || 1; minPerTheme = minPerTheme || 1;
    if (!total || total < minTotal) return { ready: false, themes: [] };
    var visible = THEMES.filter(function (t) { return (counts[t.id] || 0) >= minPerTheme; })
                        .map(function (t) { return { id: t.id, c: counts[t.id] }; });
    if (!visible.length) return { ready: false, themes: [] };
    var max = Math.max.apply(null, visible.map(function (v) { return v.c; }));
    var out = visible.map(function (v) {
      return { id: v.id, level: v.c === max ? 5 : Math.min(4, 1 + Math.floor(4 * v.c / max)) };
    });
    out.sort(function (a, b) { return b.level - a.level; });
    return { ready: true, themes: out };
  }

  var api = { THEMES: THEMES, aggregate: aggregate, NICKNAMES: NICKNAMES, DICT: DICT, normalise: normalise, suggestThemes: suggestThemes,
              THEME_IDS: THEMES.map(function (t) { return t.id; }),
              MIN_TOTAL: 1, MIN_PER_THEME: 1, MAX_CHOICES: 3,
              MAX_NICK: 30, MAX_TEXT: 200, MAX_ENTRIES: 150, SHOW_ENTRIES: 60, cleanText: cleanText };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SAATH = api;
})(this);
