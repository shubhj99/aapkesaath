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
    { id: 'irritable',en: 'Irritability',                hi: 'चिड़चिड़ापन' },
    { id: 'hours', en: 'Long working hours', hi: 'Long working hours' },
    { id: 'switchoff', en: 'Can’t switch off after work', hi: 'Can’t switch off after work' },
    { id: 'jobsec', en: 'Job insecurity', hi: 'Job insecurity' },
    { id: 'growth', en: 'Career feels stuck', hi: 'Career feels stuck' },
    { id: 'boss', en: 'Difficult manager', hi: 'Difficult manager' },
    { id: 'politics', en: 'Office politics or team conflict', hi: 'Office politics or team conflict' },
    { id: 'recog', en: 'Not feeling valued', hi: 'Not feeling valued' },
    { id: 'commute', en: 'Long commute', hi: 'Long commute' },
    { id: 'unclear', en: 'Unclear role or expectations', hi: 'Unclear role or expectations' },
    { id: 'emi', en: 'Loans and EMIs', hi: 'Loans and EMIs' },
    { id: 'saving', en: 'Saving for the future', hi: 'Saving for the future' },
    { id: 'parents', en: 'Caring for ageing parents', hi: 'Caring for ageing parents' },
    { id: 'marriage', en: 'Relationship or marriage strain', hi: 'Relationship or marriage strain' },
    { id: 'kids', en: 'Children and their education', hi: 'Children and their education' },
    { id: 'city', en: 'Rent and city living', hi: 'Rent and city living' },
    { id: 'social', en: 'Family or social expectations', hi: 'Family or social expectations' },
    { id: 'selfdoubt', en: 'Self-doubt', hi: 'Self-doubt' },
    { id: 'motivation', en: 'Low motivation', hi: 'Low motivation' },
    { id: 'skills', en: 'Keeping up with new skills or AI', hi: 'Keeping up with new skills or AI' }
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
      stems: ['work', 'office', 'deadline', 'job', 'target', 'workload', 'meeting', 'appraisal',
              'kaam', 'kam ka', 'naukri', 'naukari', 'daftar', 'offic',
              'काम', 'ऑफिस', 'ऑफ़िस', 'दफ्तर', 'दफ़्तर', 'बॉस', 'नौकरी', 'डेडलाइन', 'टारगेट', 'मीटिंग'],
      phrases: ['kaam ka pressure', 'kaam ka load', 'work pressure', 'office ka', 'kaam zyada', 'kaam jyada', 'too much work']
    },
    money: {
      stems: ['money', 'salary', 'bills', 'finance', 'financ', 'expens', 'broke',
              'paisa', 'paise', 'paiso', 'paison', 'paisey', 'kharch', 'karz', 'karza', 'udhaar', 'udhar', 'kiraya', 'tankhwa', 'tankha',
              'पैसा', 'पैसे', 'पैसों', 'खर्च', 'ख़र्च', 'कर्ज', 'क़र्ज़', 'कर्ज़', 'उधार', 'किराया', 'तनख्वाह', 'सैलरी', 'ईएमआई', 'लोन'],
      phrases: ['month end', 'mahine ke end']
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
    hours: {
      stems: ['overtime', 'longhours', 'latesitting'],
      phrases: ['long hours', 'long working hours', 'working late', 'work late', 'late nights at work', 'late night work', 'office se late', 'ghar late', 'late tak kaam', 'din bhar kaam', 'weekend pe kaam', 'no weekend', 'extra hours', 'raat tak kaam', 'work on weekends', 'working weekends']
    },
    switchoff: {
      stems: ['whatsapp', 'notification', 'always-on', 'unplug'],
      phrases: ['cant switch off', "can't switch off", 'cannot switch off', 'switch off', 'after work calls', 'calls after hours', 'emails at night', 'work follows me', 'off hours', 'kaam band nahi', 'kaam ke baad bhi', 'phone pe kaam', 'always available', 'always on call']
    },
    jobsec: {
      stems: ['layoff', 'layoffs', 'retrench', 'fired', 'terminat', 'restructur', 'downsiz', 'attrition'],
      phrases: ['job security', 'laid off', 'lose my job', 'losing my job', 'job jaane', 'naukri jaane', 'naukri ka dar', 'naukri chali', 'naukri khatre', 'job ka dar', 'job khatre', 'job chala jaye', 'insecure about job', 'might get fired']
    },
    growth: {
      stems: ['promotion', 'promot', 'increment', 'hike', 'stagnant', 'growth', 'plateau', 'tarakki'],
      phrases: ['no growth', 'not growing', 'career stuck', 'career is stuck', 'career feels stuck', 'no promotion', 'no hike', 'no increment', 'growth nahi', 'promotion nahi', 'tarakki nahi', 'aage nahi badh', 'same role', 'dead end', 'stuck in my career', 'stuck in the same']
    },
    boss: {
      stems: ['boss', 'manager', 'supervisor', 'micromanag', 'toxic manager', 'bossy', 'dant', 'daant', 'daanta', 'डांट', 'बॉस', 'मैनेजर'],
      phrases: ['my boss', 'my manager', 'toxic boss', 'toxic manager', 'boss ne', 'manager ne', 'manager ka', 'boss ka', 'bad manager', 'difficult manager', 'bahut dant', 'blames me', 'shouts at me']
    },
    politics: {
      stems: ['politics', 'political', 'gossip', 'backstab', 'favouritism', 'favoritism', 'conflict', 'colleague', 'coworker', 'teammate', 'sabotag'],
      phrases: ['office politics', 'team conflict', 'team politics', 'toxic team', 'toxic culture', 'credit chori', 'takes credit', 'taking credit', 'pull down', 'taang kheench', 'taang khich', 'pakshpat', 'group bazi', 'groupism']
    },
    recog: {
      stems: ['recogni', 'apprecia', 'unappreciated', 'underappreciated', 'unvalued', 'undervalued', 'overlooked', 'ignored', 'neglected', 'tareef', 'kadar', 'qadar'],
      phrases: ['not valued', 'not appreciated', 'no recognition', 'not recognised', 'not recognized', 'go unnoticed', 'goes unnoticed', 'unnoticed', 'taken for granted', 'no credit', 'kadar nahi', 'qadar nahi', 'tareef nahi', 'koi nahi puchta', 'mehnat ki kadar', 'mehnat nahi dikhti']
    },
    commute: {
      stems: ['commute', 'commuting', 'traffic', 'metro', 'travelling', 'traveling'],
      phrases: ['long commute', 'daily commute', 'office jaane', 'office aane', 'aane jaane', 'aane-jaane', 'travel to office', 'traffic mein', 'ghanto traffic', 'two hours travel', '2 hours travel', 'local train', 'travel time']
    },
    unclear: {
      stems: ['unclear', 'ambiguous', 'ambiguity', 'priorit', 'goalpost'],
      phrases: ['unclear role', 'unclear expectations', 'role unclear', 'role clarity', 'not sure what', 'dont know what is expected', "don't know what's expected", 'changing priorities', 'shifting priorities', 'kya karna hai pata nahi', 'role samajh nahi', 'expectation pata nahi', 'job description', 'kaam ka scope']
    },
    emi: {
      stems: ['emi', 'loan', 'debt', 'mortgage', 'karz', 'karza', 'udhaar', 'udhar', 'instalment', 'installment', 'कर्ज', 'क़र्ज़', 'कर्ज़', 'लोन', 'ईएमआई', 'उधार'],
      phrases: ['home loan', 'car loan', 'personal loan', 'education loan', 'credit card bill', 'credit card debt', 'karz mein', 'karza chukana']
    },
    saving: {
      stems: ['saving', 'savings', 'invest', 'retire', 'retirement', 'pension', 'corpus', 'bachat', 'nivesh', 'बचत', 'निवेश', 'रिटायर'],
      phrases: ['save money', 'cant save', "can't save", 'no savings', 'future security', 'future ke liye', 'retirement ke liye', 'paise bacha', 'bachat nahi', 'kuch bacha nahi', 'mutual fund', 'emergency fund', 'financial security']
    },
    parents: {
      stems: ['ageing', 'aging', 'elderly', 'caregiv', 'caretak', 'bedridden', 'dementia', 'बुज़ुर्ग', 'बुजुर्ग', 'dekhbhal', 'dekhbal'],
      phrases: ['ageing parents', 'aging parents', 'old parents', 'elderly parents', 'parents ki', 'parents ka', 'parents are sick', 'parents ill', 'mummy papa ki', 'maa baap ki', 'maa-baap ki', 'mata pita ki', 'sasur ki', 'saas ki seva', 'parents alone']
    },
    marriage: {
      stems: ['marriage', 'married', 'divorce', 'spouse', 'partner', 'relationship', 'breakup', 'separat', 'shaadi', 'shadi', 'rishta', 'biwi', 'patni', 'शादी', 'रिश्ता', 'तलाक'],
      phrases: ['fight with wife', 'fight with husband', 'fights at home', 'argument with spouse', 'arguments with partner', 'not getting along', 'shaadi ka pressure', 'shaadi ki tension', 'rishte mein', 'ghar mein jhagda', 'jhagda', 'long distance', 'my wife', 'my husband', 'with my wife', 'with my husband']
    },
    kids: {
      stems: ['child', 'children', 'kids', 'school', 'tuition', 'admission', 'daycare', 'creche', 'parenting', 'padhai', 'पढ़ाई', 'बच्चों', 'स्कूल'],
      phrases: ['school fees', 'school admission', 'bachchon ki padhai', 'bachon ki padhai', 'bachcho ki padhai', 'kids education', 'childcare', 'child care', 'baby care', 'no one to look after', 'bachche ka school', 'exam ka pressure', 'board exams']
    },
    city: {
      stems: ['rent', 'landlord', 'housing', 'relocat', 'pollution', 'kiraya', 'kirayedar', 'makaan', 'makan', 'किराया', 'मकान'],
      phrases: ['city life', 'big city', 'cost of living', 'house rent', 'rent is high', 'rent bahut', 'kiraya bahut', 'pg mein', 'living away from home', 'away from home', 'ghar se door', 'ghar se dur', 'expensive city', 'flat dhundh', 'house hunting']
    },
    social: {
      stems: ['society', 'expectation', 'expectations', 'comparison', 'relatives', 'rishtedar', 'stigma', 'sharma'],
      phrases: ['log kya kahenge', 'log kya kahege', 'logon ki baatein', 'society pressure', 'social pressure', 'family pressure', 'family expectations', 'parents expect', 'ummeed', 'relatives taunt', 'compare karte', 'compare kiya', 'comparison with', 'others are ahead', 'sharma ji', 'sharmaji ka beta', 'peer pressure']
    },
    selfdoubt: {
      stems: ['imposter', 'impostor', 'inadequate', 'insecur', 'worthless', 'incompetent', 'unworthy', 'inferior'],
      phrases: ['self doubt', 'self-doubt', 'not good enough', 'am i good enough', 'not smart enough', 'feel like a fraud', 'imposter syndrome', 'doubt myself', 'doubting myself', 'lack confidence', 'low confidence', 'confidence nahi', 'khud pe shak', 'khud par shak', 'bharosa nahi', 'kaabil nahi', 'qabil nahi', 'kuch nahi kar sakta', 'kuch nahi kar sakti']
    },
    motivation: {
      stems: ['motivat', 'demotivat', 'unmotivat', 'apathy', 'apathetic', 'bored', 'boredom', 'aimless', 'lethargic', 'procrastinat', 'disengag'],
      phrases: ['no motivation', 'low motivation', 'lost motivation', 'dont feel like', "don't feel like", 'dont want to work', "don't want to work", 'no interest', 'lost interest', 'no purpose', 'going through the motions', 'mann nahi', 'man nahi', 'mood nahi', 'interest nahi', 'dil nahi lagta', 'dil nahi karta', 'bore ho', 'मन नहीं']
    },
    skills: {
      stems: ['skill', 'skills', 'upskill', 'reskill', 'automation', 'artificial', 'chatgpt', 'outdated', 'obsolete', 'redundant', 'certification'],
      phrases: ['keeping up', 'keep up with', 'left behind', 'falling behind', 'replaced by ai', 'ai will replace', 'ai taking my job', 'ai taking over', 'new technology', 'new tools', 'learn new', 'need to upskill', 'skills outdated', 'skill nahi', 'seekhna padega', 'peeche reh', 'peeche chhoot', 'ai se dar', 'ai ka dar', 'worried about ai', 'worried ai', 'replace my job']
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

  /* Looser vocabulary, used only when nothing matches exactly: "nearest match" fallback. */
  var NEAR = {
    work:      ['deadline','boss','manager','meeting','target','office','workload','appraisal','promotion','overtime','colleague','project','client','layoff','job','salary-cut','pressure','work','kaam','naukri','deadlines','review','rating','shift','hours'],
    money:     ['salary','emi','loan','debt','rent','expense','expenses','bills','inflation','savings','rupee','rupees','paisa','paise','kharcha','kharch','udhaar','budget','afford','money','cost','fees','paisay','credit'],
    sleep:     ['insomnia','awake','nightmare','tossing','bed','nap','restless','sleepless','sleep','sleeping','neend','nind','raat','night'],
    drained:   ['tired','exhausted','burnout','burnt','energy','fatigue','thaka','thak','thakan','lazy','motivation','motivated','drained','worn','weary','spent','overworked','empty'],
    family:    ['spouse','partner','relatives','marriage','shaadi','elder','parent','caregiving','child','home','wedding','sibling','brother','sister','daughter','son','rishtedar','biwi','pati','family'],
    lonely:    ['friend','friends','nobody','misunderstood','disconnected','homesick','isolated','lonely','dost','alone','ignored','unseen','outsider','miss'],
    overthink: ['worry','worried','anxious','anxiety','stress','stressed','tension','nervous','panic','doubt','thoughts','future','scared','fear','afraid','dar','ghabrahat','restlessness','what-if','uncertain'],
    fog:       ['confused','unclear','blank','numb','memory','concentrate','concentration','focus','attention','mind','zoned','spacing','distracted','forgetting','mental'],
    metime:    ['schedule','busy','hobby','rest','break','leisure','holiday','vacation','weekend','personal','myself','breathing','pause','free'],
    health:    ['weight','diet','fever','cold','surgery','injury','sugar','allergy','sick','illness','pain','bp','thyroid','migraine','treatment','checkup','body','unwell'],
    hours:     ['overtime','hours','weekend','weekends','sitting','extended'],
    switchoff: ['whatsapp','notifications','emails','calls','disconnect','unplug','available','online'],
    jobsec:    ['layoff','layoffs','fired','terminated','restructuring','downsizing','insecure','security','attrition','redundant','jobless','resign'],
    growth:    ['promotion','increment','hike','career','growth','stagnant','stuck','plateau','appraisal','designation','rating'],
    boss:      ['boss','manager','supervisor','micromanage','toxic','scolded','shouting','blame','taunt','bossy','dant','criticism','criticise'],
    politics:  ['politics','gossip','favouritism','conflict','colleagues','coworkers','teammates','backstabbing','jealousy','groupism','culture'],
    recog:     ['recognition','appreciation','valued','noticed','unnoticed','overlooked','ignored','invisible','kadar','acknowledged','respect'],
    commute:   ['commute','traffic','metro','train','travel','travelling','distance','driving','cab'],
    unclear:   ['unclear','confusing','ambiguous','priorities','scope','expectations','responsibility','responsibilities','direction','clarity','goalposts'],
    emi:       ['emi','loan','loans','debt','mortgage','instalment','installment','karz','udhaar','repayment','interest','overdue'],
    saving:    ['saving','savings','invest','investing','retirement','pension','corpus','bachat','insurance','wealth'],
    parents:   ['parents','elderly','ageing','aging','caregiving','caregiver','mummy','papa','mother','father','hospital','dementia','bedridden','seniors'],
    marriage:  ['marriage','married','divorce','spouse','partner','relationship','breakup','separation','shaadi','rishta','wife','husband','fights'],
    kids:      ['kids','children','child','school','tuition','admission','exams','studies','daycare','parenting','baby','bachche','padhai','homework'],
    city:      ['rent','landlord','flat','housing','relocation','moving','shifting','pollution','hostel','deposit','brokerage','crowded'],
    social:    ['society','expectations','comparison','compare','relatives','neighbours','neighbors','stigma','judged','judging','shaadi','peers'],
    selfdoubt: ['imposter','inadequate','insecure','confidence','worthless','incompetent','unworthy','inferior','doubt','fraud','failure'],
    motivation:['motivation','motivated','demotivated','bored','boredom','lazy','aimless','purpose','meaning','disinterested','apathy','uninterested','procrastinating'],
    skills:    ['skill','skills','upskill','upskilling','learning','automation','chatgpt','outdated','obsolete','technology','replaced','redundant','certification','course','behind'],
    irritable: ['rude','shout','shouting','yell','fight','argument','rage','mad','upset','hate','patience','temper','irritated','annoyed','snapping','jhagda','chidh','krodh']
  };

  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  function near(word, vocab) {                      // exact, prefix, or 1-2 typo distance
    for (var i = 0; i < vocab.length; i++) {
      var v = vocab[i];
      if (word === v || (v.length >= 4 && word.indexOf(v) === 0) || (word.length >= 4 && v.indexOf(word) === 0 && word.length >= v.length - 2)) return 2;
      if (word.length >= 6 && /^[a-z'-]+$/.test(word) && /^[a-z'-]+$/.test(v)) {
        var max = word.length >= 8 ? 2 : 1;
        if (lev(word, v, max) <= max) return 1;
      }
    }
    return 0;
  }

  /* Best themes for any text: exact cues first; otherwise typos and wider vocabulary; otherwise nothing. */
  function closestThemes(text) {
    var exact = suggestThemes(text);
    if (exact.length) return exact;
    var norm = normalise(text);
    if (!norm) return [];
    var words = norm.split(' ').filter(function (w) { return w.length >= 3; });
    var scores = [];
    Object.keys(DICT).forEach(function (id) {
      var stemWords = [];
      DICT[id].stems.forEach(function (x) { x = normalise(x); if (x.length >= 4 && x.indexOf(' ') < 0 && /^[a-z'-]+$/.test(x)) stemWords.push(x); });
      var vocab = stemWords.concat(NEAR[id] || []), score = 0;
      words.forEach(function (w) { score += near(w, vocab); });
      if (score > 0) scores.push({ id: id, score: score });
    });
    scores.sort(function (a, b) { return b.score - a.score; });
    return scores.slice(0, 3).map(function (x) { return x.id; });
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
              MAX_NICK: 30, MAX_TEXT: 200, MAX_ENTRIES: 150, SHOW_ENTRIES: 60, cleanText: cleanText, closestThemes: closestThemes };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SAATH = api;
})(this);
