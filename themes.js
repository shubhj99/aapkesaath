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
      return { id: v.id, c: v.c, level: v.c === max ? 5 : Math.min(4, 1 + Math.floor(4 * v.c / max)) };
    });
    out.sort(function (a, b) { return b.level - a.level; });
    return { ready: true, themes: out };
  }

  var SHORT = { family: 'Family duties', metime: 'Me time', irritable: 'Irritable', hours: 'Long hours', switchoff: "Can't switch off", jobsec: 'Job insecurity', growth: 'Career stuck', boss: 'Difficult manager', politics: 'Office politics', recog: 'Not valued', commute: 'Long commute', unclear: 'Unclear role', emi: 'Loans & EMIs', saving: 'Saving', parents: 'Ageing parents', marriage: 'Partner strain', kids: 'Kids & school', city: 'City living', social: 'Social pressure', skills: 'New skills & AI', overthink: 'Over-thinking', selfdoubt: 'Self-doubt', motivation: 'Low motivation' };
  /* ---------- Tips (real sources only; no invented statistics) ---------- */
  var SRC = {
    nhsStress: { n: 'NHS: Stress', u: 'https://www.nhs.uk/every-mind-matters/mental-health-issues/stress/' },
    nhsSleep: { n: 'NHS: Insomnia', u: 'https://www.nhs.uk/conditions/insomnia/' },
    nhsAnx: { n: 'NHS: Anxiety', u: 'https://www.nhs.uk/every-mind-matters/mental-health-issues/anxiety/' },
    nhsLow: { n: 'NHS: Low mood', u: 'https://www.nhs.uk/every-mind-matters/mental-health-issues/low-mood/' },
    nhsLone: { n: 'NHS: Loneliness', u: 'https://www.nhs.uk/every-mind-matters/lifes-challenges/loneliness/' },
    nhsMoney: { n: 'NHS: Money worries and mental health', u: 'https://www.nhs.uk/every-mind-matters/lifes-challenges/money-worries-mental-health/' },
    nhsRel: { n: 'NHS: Healthy relationships', u: 'https://www.nhs.uk/every-mind-matters/lifes-challenges/maintaining-healthy-relationships-and-mental-wellbeing/' },
    nhsAnger: { n: 'NHS: Anger', u: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anger/' },
    mindAnger: { n: 'Mind: Coping with anger', u: 'https://www.mind.org.uk/information-support/types-of-mental-health-problems/anger/long-term-coping/' },
    mindMoney: { n: 'Mind: Money and mental health', u: 'https://www.mind.org.uk/information-support/tips-for-everyday-living/money-and-mental-health/getting-support/' },
    whoWork: { n: 'WHO: Guidelines on mental health at work (2022)', u: 'https://www.who.int/publications/i/item/9789240053052' },
    whoBurn: { n: 'WHO: Burn-out (ICD-11)', u: 'https://www.who.int/standards/classifications/frequently-asked-questions/burn-out-an-occupational-phenomenon' },
    whoPA: { n: 'WHO: Physical activity', u: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity' },
    whoDWM: { n: 'WHO: Doing What Matters in Times of Stress', u: 'https://www.who.int/publications/i/item/9789240003927' },
    cdcSleep: { n: 'CDC: How much sleep do I need?', u: 'https://www.cdc.gov/sleep/features/getting-enough-sleep.html' },
    micro: { n: 'Albulescu et al. 2022, PLOS ONE (micro-breaks review)', u: 'https://pubmed.ncbi.nlm.nih.gov/36044424/' },
    ccFog: { n: 'Cleveland Clinic: Brain fog', u: 'https://my.clevelandclinic.org/health/symptoms/brain-fog' },
    whoMD: { n: 'WHO: Mental disorders', u: 'https://www.who.int/news-room/fact-sheets/detail/mental-disorders' },
    whoAnx: { n: 'WHO: Anxiety disorders', u: 'https://who.int/en/news-room/fact-sheets/detail/anxiety-disorders' },
    whoDep: { n: 'WHO: Depression', u: 'https://www.who.int/News-Room/Fact-Sheets/Detail/Depression' },
    nhsStressU: { n: 'NHS: Understanding stress', u: 'https://www.nhs.uk/conditions/stress-anxiety-depression/understanding-stress/' },
    nihAnx: { n: 'NIH News in Health: Understanding anxiety disorders', u: 'https://newsinhealth.nih.gov/2016/03/understanding-anxiety-disorders' },
    tele: { n: 'Government of India: Tele-MANAS', u: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1866498' }
  };
  /* k: 'h' = health-backed ideas from the listed sources; 'p' = practical workplace/life ideas, only partly backed by the sources */
  var TIPS = {
    work: { k: 'h', t: ['Break big tasks into smaller steps and plan the day with a short to-do list.', 'Talk to someone you trust about the pressure. Saying it out loud helps.', 'Take short breaks between tasks and add some movement during the day.'], s: ['nhsStress', 'micro', 'whoWork'] },
    money: { k: 'h', t: ['Talk about it with someone you trust. Avoiding the subject usually makes it heavier.', 'Be kind to yourself first. Money problems are easier to face from a calmer place.', 'Look for free, qualified money advice instead of working it out alone.'], s: ['nhsMoney', 'mindMoney'] },
    sleep: { k: 'h', t: ['Go to bed only when you feel sleepy, and wake up at the same time every day.', 'Wind down for an hour before bed. Keep the room dark and quiet, and keep screens away right before sleep.', 'Avoid tea or coffee in the 6 hours before bed, and avoid big late meals.', 'If it goes on for months or affects your days, see a doctor. CBT for insomnia is an option.'], s: ['nhsSleep', 'cdcSleep'] },
    drained: { k: 'h', t: ['Move a little every day. WHO says adults should aim for 150 to 300 minutes of moderate activity a week, and that any amount is better than none.', 'Protect your sleep. Most adults need at least 7 hours.', 'Take short breaks between tasks. Reviews find a small but real drop in tiredness.', 'If tiredness stays for weeks, see a doctor. WHO describes burn-out as a work-related phenomenon, not a medical condition.'], s: ['whoPA', 'cdcSleep', 'micro', 'whoBurn'] },
    family: { k: 'p', t: ['Say clearly what you can and cannot take on, and share tasks where you can.', 'Plan the week with a simple list so the load is visible to everyone.', 'Talk to someone you trust about how it feels, not only about the tasks.'], s: ['nhsStress'] },
    lonely: { k: 'h', t: ['Keep in touch with people, even in small ways like a short message or call.', 'Join a group or volunteer. Helping others can ease loneliness too.', 'Do not blame yourself. Loneliness is common and it can pass.'], s: ['nhsLone'] },
    overthink: { k: 'h', t: ['Set a fixed "worry time" each day and note worries down to deal with then.', 'Ask yourself what you would tell a friend in the same situation.', 'Try grounding and slow breathing. WHO also describes stepping back from stuck thoughts instead of arguing with them.'], s: ['nhsAnx', 'whoDWM'] },
    fog: { k: 'h', t: ['Brain fog is a description, not a diagnosis. Poor sleep and ongoing stress are common reasons.', 'Fix the basics first: sleep, movement, regular meals and breaks.', 'If it lasts or comes with other symptoms, check with a doctor.'], s: ['ccFog', 'nhsSleep'] },
    metime: { k: 'p', t: ['Put one small enjoyable thing in your calendar like any other meeting, even 15 minutes.', 'Start with easy activities you already like, not a big plan.', 'Use short breaks in the day as your own time instead of skipping them.'], s: ['nhsLow', 'micro'] },
    health: { k: 'h', t: ['Be active regularly. WHO links physical activity with fewer symptoms of anxiety and depression.', 'Talk to a doctor about physical symptoms instead of searching online.', 'If worry takes over, keep a short diary of what triggers it.'], s: ['whoPA', 'nhsAnx'] },
    irritable: { k: 'h', t: ['Learn your warning signs and triggers so the anger feels less sudden.', 'Keep a short list of calming steps in your phone and use it before you react.', 'Look at sleep, food and movement. Low energy makes everything sharper.'], s: ['mindAnger', 'nhsAnger'] },
    hours: { k: 'h', t: ['WHO recommends that employers look at workload and working hours as a cause of stress. Bring specifics to your manager: what, how long, what has to give.', 'Decide a stop time and protect your breaks.', 'Take short breaks through the day.'], s: ['whoWork', 'micro'] },
    switchoff: { k: 'h', t: ['Give yourself a wind-down hour before bed with no work messages.', 'Write tomorrow\'s top three tasks before you log off so your mind can let go.', 'Keep screens away right before sleep.'], s: ['nhsSleep', 'nhsStress'] },
    jobsec: { k: 'p', t: ['Talk to someone you trust. Carrying it alone makes it louder.', 'Focus on what you can control this week, in small steps.', 'Keep your skills and profile current, and plan your money so a gap feels less scary.'], s: ['nhsStress', 'nhsMoney'] },
    growth: { k: 'p', t: ['Ask your manager for a short career conversation with specific questions.', 'Pick one skill or project that moves you forward and give it a regular slot.', 'Find one person a step ahead of you and ask how they got there.'], s: [] },
    boss: { k: 'p', t: ['Note facts and examples instead of feelings when you raise an issue.', 'Ask for priorities and expectations in writing after meetings.', 'Talk to a trusted colleague or HR if it keeps happening. WHO guidance also recommends manager training.'], s: ['whoWork'] },
    politics: { k: 'p', t: ['Stay with facts and avoid passing gossip on.', 'Talk to a trusted peer before reacting.', 'If a pattern continues, raise it with HR or a senior you trust.'], s: ['whoWork'] },
    recog: { k: 'p', t: ['Keep a simple list of your wins and share it in your next 1:1.', 'Ask directly for feedback instead of waiting for it.', 'NHS suggests noting three things you are thankful for each day. It helps you see what is going well.'], s: ['nhsStress'] },
    commute: { k: 'p', t: ['Use the ride to switch off: music, a podcast or just quiet.', 'If you can, ask for flexible or remote days.', 'Walk part of the way when it is practical. Any movement counts.'], s: ['whoPA'] },
    unclear: { k: 'p', t: ['Ask for your top priorities in writing and check them every week.', 'Write down what you think is expected and confirm it with your manager.', 'WHO lists unclear organisational factors as something employers should address.'], s: ['whoWork'] },
    emi: { k: 'p', t: ['List every loan and EMI on one page so you can see the full picture.', 'Talk to your lender early if payments are getting hard. Do not wait.', 'Talk about it with someone you trust, and look for free, qualified money advice.'], s: ['nhsMoney', 'mindMoney'] },
    saving: { k: 'p', t: ['Start with a small fixed amount each month instead of waiting for a big one.', 'Write a simple monthly budget.', 'Talk about money goals with the people they affect.'], s: ['nhsMoney'] },
    parents: { k: 'p', t: ['Share caring tasks with siblings or relatives and be specific about who does what.', 'Ask for help early, including paid help if it is possible.', 'Protect your own sleep, movement and breaks. You cannot care well while running on empty.'], s: ['nhsStress', 'nhsSleep'] },
    marriage: { k: 'h', t: ['Set aside a regular time to talk, or write it down if saying it is hard.', 'Listen as much as you speak.', 'Talk to someone you trust outside the relationship, and keep some time for your own interests.'], s: ['nhsRel'] },
    kids: { k: 'p', t: ['Plan the week ahead so school and activities are not all last-minute.', 'Share the load with your partner or family and ask for help.', 'Keep a small slot for yourself so you do not run out.'], s: ['nhsStress'] },
    city: { k: 'p', t: ['Make one regular local habit: a walk, a gym slot or a weekly meet-up.', 'Look for people near you with a shared interest.', 'Keep in touch with people from home.'], s: ['whoPA', 'nhsLone'] },
    social: { k: 'p', t: ['Think about what matters to you, then act on that. WHO describes this as acting on your values.', 'You do not have to explain every choice. A short, kind answer is enough.', 'Talk to someone who gets it.'], s: ['whoDWM', 'nhsStress'] },
    selfdoubt: { k: 'h', t: ['Turn harsh thoughts into realistic ones. "I did not finish everything today, and I can try again tomorrow" is more accurate than "I am useless".', 'Treat yourself the way you would treat a friend.', 'Keep a list of things you handled well.'], s: ['nhsRel', 'whoDWM'] },
    motivation: { k: 'h', t: ['List things you enjoy or need to do, and start with the easy ones.', 'Do a small amount each day. Movement helps too.', 'Low mood often lifts in a few days. If it lasts more than about 2 weeks, talk to a doctor.'], s: ['nhsLow', 'whoPA'] },
    skills: { k: 'p', t: ['Break learning into small steps with one slot per week.', 'Learn with a colleague so it is shared.', 'Pick one tool that matters to your work and go deep, not wide.'], s: ['nhsStress'] }
  };
  var TIPV = {"work": [["📝", "Break it into steps"], ["🗣️", "Talk it out"], ["☕", "Take short breaks"]], "money": [["💬", "Talk about it"], ["💚", "Be kind to yourself"], ["🧾", "Get free advice"]], "sleep": [["🛏️", "Bed only when sleepy"], ["🌙", "Wind down an hour"], ["☕", "No coffee late"], ["🩺", "Still stuck? See a doctor"]], "drained": [["🚶", "Move a little daily"], ["😴", "Protect your sleep"], ["⏸️", "Take mini breaks"], ["🩺", "Weeks of tiredness? Check in"]], "family": [["🙋", "Say what you can take"], ["📋", "Plan the week"], ["💬", "Share how it feels"]], "lonely": [["📱", "Reach out small"], ["🤝", "Join or volunteer"], ["🌱", "It can pass"]], "overthink": [["⏰", "Set a worry time"], ["🧑‍🤝‍🧑", "What would you tell a friend?"], ["🌬️", "Ground and breathe"]], "fog": [["☁️", "It is not a diagnosis"], ["😴", "Sleep, move, eat"], ["🩺", "Lasting? Ask a doctor"]], "metime": [["📅", "Book 15 minutes"], ["🎵", "Start easy"], ["☕", "Own your breaks"]], "health": [["🏃", "Stay active"], ["🩺", "Ask a doctor"], ["📓", "Track worry triggers"]], "irritable": [["🔍", "Spot your triggers"], ["📱", "Keep a calm-down list"], ["🍽️", "Sleep, food, movement"]], "hours": [["📊", "Show specifics"], ["⏹️", "Set a stop time"], ["⏸️", "Take short breaks"]], "switchoff": [["🌙", "Wind-down hour"], ["✅", "Write tomorrow's top 3"], ["📵", "Screens away"]], "jobsec": [["💬", "Do not carry it alone"], ["🎯", "Control what you can"], ["📄", "Keep skills fresh"]], "growth": [["🗓️", "Ask for a career chat"], ["🎯", "Pick one skill"], ["🧭", "Find a guide"]], "boss": [["📝", "Facts, not feelings"], ["✉️", "Get it in writing"], ["🤝", "Ask HR or a peer"]], "politics": [["🧊", "Stay with facts"], ["💬", "Trusted peer first"], ["🛡️", "Raise patterns"]], "recog": [["🏆", "Keep a wins list"], ["🙋", "Ask for feedback"], ["🙏", "Note 3 thanks a day"]], "commute": [["🎧", "Switch off on the way"], ["🏠", "Ask for flexible days"], ["🚶", "Walk part of it"]], "unclear": [["📋", "Priorities in writing"], ["✅", "Confirm expectations"], ["🏢", "Employers should fix it"]], "emi": [["📄", "One-page loan list"], ["📞", "Call your lender early"], ["💬", "Get free money advice"]], "saving": [["🐷", "Start small"], ["🧮", "Monthly budget"], ["💬", "Share your goals"]], "parents": [["👨‍👩‍👧", "Split the care"], ["🙋", "Ask early"], ["🔋", "Protect your energy"]], "marriage": [["⏰", "Regular talk time"], ["👂", "Listen as much"], ["🤝", "A trusted outsider"]], "kids": [["📅", "Plan ahead"], ["🙋", "Share the load"], ["🔋", "Keep a slot for you"]], "city": [["🚶", "One local habit"], ["👥", "Find your people"], ["📞", "Call home"]], "social": [["🧭", "Know your values"], ["🙂", "Short, kind answers"], ["💬", "Talk to someone who gets it"]], "selfdoubt": [["🔄", "Swap harsh thoughts"], ["💛", "Be a friend to yourself"], ["🏆", "List your wins"]], "motivation": [["✅", "Start with easy"], ["📆", "A little each day"], ["🩺", "2+ weeks? Talk to a doctor"]], "skills": [["🧩", "Small steps"], ["👯", "Learn together"], ["🎯", "Go deep on one"]]};
  var THEME_EMO = {"work": "💼", "money": "💰", "sleep": "😴", "drained": "🔋", "family": "🏠", "lonely": "🫂", "overthink": "🌀", "fog": "☁️", "metime": "🧘", "health": "❤️", "irritable": "🔥", "hours": "⏳", "switchoff": "🔌", "jobsec": "🧱", "growth": "🪜", "boss": "👔", "politics": "🎭", "recog": "⭐", "commute": "🚆", "unclear": "❓", "emi": "🏦", "saving": "🐷", "parents": "👵", "marriage": "💞", "kids": "🎒", "city": "🏙️", "social": "👥", "selfdoubt": "🪞", "motivation": "🚀", "skills": "🤖"};
  Object.keys(TIPV).forEach(function (k) { TIPS[k].v = TIPV[k]; TIPS[k].e = THEME_EMO[k]; });
  var EM = { work: '💼', money: '💰', sleep: '🌙', drained: '🔋', family: '🏠', lonely: '🫂', overthink: '🌀', fog: '🌫️', metime: '⏳', health: '❤️‍🩹', irritable: '😤', hours: '⏰', switchoff: '🔌', jobsec: '🧗', growth: '🌱', boss: '🧑‍💼', politics: '🎭', recog: '🏆', commute: '🚆', unclear: '🧭', emi: '🏦', saving: '🐖', parents: '👵', marriage: '💞', kids: '🎒', city: '🏙️', social: '👥', selfdoubt: '🪞', motivation: '🚀', skills: '🤖' };
  /* one short headline + emoji per tip, in the same order as TIPS[id].t (the long text opens on tap) */
  var CARDS = {
    work: [['📝', 'Small steps, short list'], ['🗣️', 'Tell someone you trust'], ['☕', 'Short breaks, some movement']],
    money: [['🗣️', 'Talk about it'], ['💚', 'Be kind to yourself first'], ['🧾', 'Get free money advice']],
    sleep: [['🌙', 'Bed only when sleepy'], ['🕯️', 'Wind down for an hour'], ['☕', 'No tea or coffee late'], ['🩺', 'Months of bad sleep? See a doctor']],
    drained: [['🚶', 'Move a little daily'], ['😴', 'Protect your sleep'], ['⏸️', 'Tiny breaks help'], ['🩺', 'Lasting tiredness? See a doctor']],
    family: [['🙋', 'Say what you can take on'], ['📅', 'Plan the week together'], ['💬', 'Share how it feels']],
    lonely: [['📱', 'Keep in touch'], ['🤝', 'Join a group or volunteer'], ['🌱', 'Not your fault, it can pass']],
    overthink: [['⏰', 'Set a worry time'], ['👯', 'What would you tell a friend?'], ['🌬️', 'Breathe and ground yourself']],
    fog: [['🌫️', 'Not a diagnosis'], ['🥗', 'Sleep, move, eat, rest'], ['🩺', 'Lasting? Check with a doctor']],
    metime: [['📆', 'Book 15 minutes for you'], ['🎨', 'Start with easy joys'], ['🧘', 'Use breaks for yourself']],
    health: [['🏃', 'Be active regularly'], ['🩺', 'Ask a doctor, not the web'], ['📓', 'Note what triggers worry']],
    irritable: [['🚦', 'Know your warning signs'], ['📲', 'Keep a calm-down list'], ['🍎', 'Check sleep, food, movement']],
    hours: [['⏱️', 'Take workload to your manager'], ['🛑', 'Set a stop time'], ['☕', 'Short breaks']],
    switchoff: [['🌅', 'Wind down before bed'], ['✅', "Write tomorrow's top 3"], ['📵', 'Screens away before sleep']],
    jobsec: [['🗣️', 'Talk to someone you trust'], ['🎯', 'Focus on what you control'], ['📄', 'Update skills, plan money']],
    growth: [['💬', 'Ask for a career chat'], ['🎯', 'Pick one skill or project'], ['🧭', 'Find a guide ahead of you']],
    boss: [['📝', 'Facts, not feelings'], ['✉️', 'Confirm in writing'], ['🧑‍🤝‍🧑', 'Trusted colleague or HR']],
    politics: [['🧾', 'Stick to facts'], ['🤐', 'Skip the gossip'], ['🧑‍💼', 'Raise patterns with HR']],
    recog: [['🏆', 'Keep a wins list'], ['🙋', 'Ask for feedback'], ['🙏', 'Note 3 good things daily']],
    commute: [['🎧', 'Switch off with music'], ['🏠', 'Ask for flexible days'], ['👟', 'Walk part of the way']],
    unclear: [['📋', 'Priorities in writing'], ['✍️', 'Confirm what is expected'], ['🏢', 'Employers should fix gaps']],
    emi: [['📄', 'List every loan on one page'], ['📞', 'Talk to your lender early'], ['🗣️', 'Free money advice']],
    saving: [['🐖', 'Small fixed amount'], ['🧮', 'Simple monthly budget'], ['👨‍👩‍👧', 'Share goals']],
    parents: [['👫', 'Share the care'], ['🙌', 'Ask for help early'], ['🔋', 'Protect your own rest']],
    marriage: [['🗣️', 'Set a regular talk time'], ['👂', 'Listen as much as you speak'], ['🧑‍🤝‍🧑', 'Someone outside, plus me-time']],
    kids: [['📅', 'Plan the week ahead'], ['🤝', 'Share the load'], ['🕰️', 'Keep a slot for you']],
    city: [['🚶', 'One local habit'], ['👥', 'Find people who share an interest'], ['📞', 'Call home']],
    social: [['🧭', 'What matters to you?'], ['🙂', 'Short, kind answers are enough'], ['🫶', 'Talk to someone who gets it']],
    selfdoubt: [['🔄', 'Make thoughts realistic'], ['👯', 'Treat yourself like a friend'], ['📜', 'List what you handled well']],
    motivation: [['📋', 'Start with the easy things'], ['🌱', 'A little each day'], ['🩺', '2+ weeks? Talk to a doctor']],
    skills: [['🧩', 'Small steps, one slot a week'], ['👥', 'Learn with a colleague'], ['🔧', 'Go deep on one tool']]
  };
  var TIPS_FOOT = 'General information, not medical advice. If it has felt heavy for more than about 2 weeks, or it affects your daily life, talk to a doctor or counsellor. Tele-MANAS is free and open 24x7: 14416.';

  /* ---------- Quiz: myth or fact. Each answer is backed by one of the sources above ---------- */
  var QUIZ_ROUNDS = [{"n": "The minds behind the movies", "e": "\ud83c\udfac"}, {"n": "Your brain does some weird things", "e": "\ud83e\udde0"}, {"n": "Corporate life and the psychology of work", "e": "\ud83d\udcbc"}, {"n": "Mental health facts that might surprise you", "e": "\ud83d\udca1"}, {"n": "Bonus and closing", "e": "\ud83c\udfaf"}];
  var QUIZ = [
    { id: 'q1', r: 1, s: "The psychological term gaslighting originated from which of these?", o: ["A scientific experiment", "A play adapted into films"], a: 1, why: "Patrick Hamilton's 1938 play Gas Light inspired the 1944 film from which the psychological expression evolved.", src: "Taylor & Francis (tandfonline.com)" },
    { id: 'q2', r: 1, s: "Which Jim Carrey film inspired the name of a documented type of delusion?", o: ["The Truman Show", "Eternal Sunshine of the Spotless Mind"], a: 0, why: "The Truman Show delusion describes a belief that one's life is being staged or broadcast. It is a described delusional theme rather than a standalone diagnosis.", src: "APA Dictionary of Psychology" },
    { id: 'q3', r: 1, s: "In January 2024, which fictional character's innocent social media question about how everyone was doing triggered a massive conversation about emotional well-being?", o: ["SpongeBob", "Elmo"], a: 1, why: "A children's puppet asking people how they were feeling became an unexpected outlet for people discussing loneliness, exhaustion and distress.", src: "The Washington Post" },
    { id: 'q4', r: 1, s: "Inside Out gives Riley five emotions. Pixar left out one of the six 'basic emotions' from Paul Ekman's research. Which one?", o: ["Surprise", "Disgust"], a: 0, why: "Director Pete Docter felt Surprise looked a lot like Fear, so it was dropped. Psychologists Paul Ekman and Dacher Keltner advised the team, and Keltner pushed for Sadness to have a real role.", src: "NPR, Berkeley News" },
    { id: 'q5', r: 1, s: "In Inside Out 2, what does the French word ennui represent?", o: ["Boredom", "Embarrassment"], a: 0, why: "Ennui describes a feeling of listlessness or dissatisfaction, and Pixar portrays it as part of teenage emotional life.", src: "Pixar Animation Studios" },
    { id: 'q6', r: 1, s: "During his 2022 mental health break, how long did Virat Kohli say he went without touching a cricket bat?", o: ["One week", "One month"], a: 1, why: "Kohli's experience reminds us that even exceptionally accomplished performers can need time away from their profession.", src: "ICC" },
    { id: 'q7', r: 1, s: "Which actress established a mental health foundation in 2015 following her own experience with depression?", o: ["Anushka Sharma", "Deepika Padukone"], a: 1, why: "Her LiveLoveLaugh Foundation works to improve mental health awareness and access to support.", src: "LiveLoveLaugh Foundation" },
    { id: 'q8', r: 1, s: "The condition portrayed by Rani Mukerji in Hichki, Tourette syndrome, is primarily classified as what?", o: ["A neurological condition", "An anxiety disorder"], a: 0, why: "Tourette syndrome involves involuntary movements or sounds called tics." },
    { id: 'q9', r: 1, s: "What was Alia Bhatt's profession in Dear Zindagi?", o: ["Cinematographer", "Journalist"], a: 0, why: "Kaira is portrayed as a talented creative professional who also struggles emotionally.", src: "Hope Productions" },
    { id: 'q10', r: 1, s: "Which athlete brought the term twisties into mainstream conversation during the Tokyo Olympics?", o: ["Naomi Osaka", "Simone Biles"], a: 1, why: "The twisties involve a gymnast losing their usual spatial awareness during movements, creating a serious safety concern.", src: "olympics.com" },
    { id: 'q11', r: 2, s: "What do psychologists call a song that gets stuck in your head and plays repeatedly?", o: ["Earworm", "Sound loop"], a: 0, why: "Researchers formally describe this as involuntary musical imagery.", src: "apa.org" },
    { id: 'q12', r: 2, s: "Which chemical associated with the brain's reward system can be released when listening to intensely pleasurable music?", o: ["Melatonin", "Dopamine"], a: 1, why: "Researchers have observed dopamine release during both the anticipation and peak experience of pleasurable music.", src: "PubMed" },
    { id: 'q13', r: 2, s: "According to research, can listening to sad music sometimes produce genuinely pleasurable feelings?", o: ["No", "Yes"], a: 1, why: "Sad music can be comforting, aesthetically enjoyable or emotionally meaningful to some listeners.", src: "PubMed Central" },
    { id: 'q14', r: 2, s: "The term parasocial relationship, describing a perceived bond with a celebrity, dates back to which period?", o: ["The 1950s", "The 1990s"], a: 0, why: "The concept was introduced in 1956 to understand audiences' perceived relationships with television personalities, decades before Instagram existed.", src: "Oxford Academic" },
    { id: 'q15', r: 2, s: "You feel your phone vibrating in your pocket, but there is no notification. Is this a phenomenon documented in psychological research?", o: ["No", "Yes"], a: 1, why: "Phantom vibration syndrome has even been studied among medical students in India. Experiencing it occasionally does not itself establish a mental illness.", src: "PubMed" },
    { id: 'q16', r: 2, s: "You spill tea on your shirt and assume everyone in the office has noticed. Which psychological effect explains this tendency?", o: ["Spotlight effect", "Halo effect"], a: 0, why: "We tend to overestimate how much other people notice our appearance and mistakes.", src: "PubMed" },
    { id: 'q17', r: 2, s: "Why might people value a slightly imperfect piece of furniture they assembled themselves more than an identical ready-made product?", o: ["Placebo effect", "IKEA effect"], a: 1, why: "Research using IKEA furniture, origami and LEGO demonstrated how successful personal effort can increase our valuation of an object.", src: "ScienceDirect" },
    { id: 'q18', r: 2, s: "When you listen to an old school-time song and feel connected to your past, which emotion are you most likely experiencing?", o: ["Nostalgia", "D\u00e9j\u00e0 vu"], a: 0, why: "Nostalgia can strengthen feelings of social connection and continuity with our past.", src: "PubMed" },
    { id: 'q19', r: 2, s: "Which phrase was selected as Oxford's Word of the Year for 2024?", o: ["Brain rot", "Doomscrolling"], a: 0, why: "The expression reflects concerns about excessive consumption of low-quality online content. It is not a clinical diagnosis.", src: "Oxford University Press" },
    { id: 'q20', r: 2, s: "Which phrase subsequently became Oxford's Word of the Year for 2025?", o: ["Aura farming", "Rage bait"], a: 1, why: "It describes online content deliberately designed to provoke anger and generate engagement.", src: "Oxford University Press" },
    { id: 'q21', r: 3, s: "The term impostor phenomenon, describing the feeling of being undeserving of one's success, was introduced in which period?", o: ["After 2000", "In the 1970s"], a: 1, why: "Psychologists Pauline Clance and Suzanne Imes introduced the impostor phenomenon in 1978. LinkedIn did not invent it!", src: "APA Dictionary of Psychology" },
    { id: 'q22', r: 3, s: "How does the WHO officially classify burnout?", o: ["An occupational phenomenon", "A medical condition in its own right"], a: 0, why: "WHO specifically connects burnout with prolonged workplace stress that has not been effectively managed.", src: "who.int" },
    { id: 'q23', r: 3, s: "Google's famous Project Aristotle identified which factor as particularly important for effective teams?", o: ["The individual intelligence of team members", "Psychological safety"], a: 1, why: "Teams perform better when members feel comfortable raising concerns, asking questions and admitting mistakes." },
    { id: 'q24', r: 3, s: "In experiments involving public speaking and karaoke, which approach helped participants perform better?", o: ["Reinterpreting nervousness as excitement", "Trying to calm themselves down"], a: 0, why: "Alison Wood Brooks found that reframing pre-performance anxiety as excitement could improve performance in certain experimental tasks.", src: "PubMed" },
    { id: 'q25', r: 3, s: "After a sleepless night, are people generally more or less emotionally reactive to negative experiences?", o: ["Less reactive", "More reactive"], a: 1, why: "Sleep deprivation can impair the brain's regulation of emotional responses.", src: "Walker Lab, UC Berkeley" },
    { id: 'q26', r: 3, s: "Roughly how long does it take your body to clear half of the caffeine in a cup of chai or coffee?", o: ["About 5 hours", "About 1 hour"], a: 0, why: "The average is around 5 hours, but it can range from about 2 to 12 hours between people. So a 4 pm coffee may still be half active at 9 pm, which can affect sleep and anxiety.", src: "Sleep Foundation" },
    { id: 'q27', r: 3, s: "The Yerkes-Dodson law (1908) says we usually perform best under which level of pressure?", o: ["A moderate level", "The lowest level possible"], a: 0, why: "A little arousal sharpens focus. Too little leaves us flat, too much overwhelms us. Some pressure before a presentation can help, as long as it stays manageable.", src: "Yerkes & Dodson, 1908" },
    { id: 'q28', r: 3, s: "A colleague performs exceptionally well but believes their success is only due to luck. Which concept better describes this?", o: ["Impostor phenomenon", "Perfectionism"], a: 0, why: "People may attribute achievements to luck even when they have substantial evidence of their competence." },
    { id: 'q29', r: 3, s: "When assessing gaming disorder, which factor is more important than simply counting hours spent gaming?", o: ["Whether someone plays competitively", "Whether gaming disrupts their daily functioning"], a: 1, why: "WHO's gaming disorder criteria focus on impaired control and significant negative consequences.", src: "who.int" },
    { id: 'q30', r: 3, s: "The supposedly most depressing day of the year, called Blue Monday, originally emerged from what?", o: ["A travel company's publicity campaign", "A psychiatric research study"], a: 0, why: "Blue Monday originated as a publicity exercise intended to encourage holiday bookings. There is no scientifically established annual day when everyone is most depressed.", src: "rte.ie" },
    { id: 'q31', r: 4, s: "Which quick trick has research behind it for taking the heat out of a strong feeling?", o: ["Naming it: 'I'm feeling anxious'", "Pushing it out of your mind"], a: 0, why: "Affect labelling research suggests that putting a feeling into words can calm the brain's emotional alarm response, while suppression tends to backfire.", src: "PubMed (affect labelling research)" },
    { id: 'q32', r: 4, s: "How many primary emotions are represented in Robert Plutchik's original Wheel of Emotions model?", o: ["Six", "Eight"], a: 1, why: "Plutchik's model includes joy, trust, fear, surprise, sadness, disgust, anger and anticipation.", src: "BMJ Open" },
    { id: 'q33', r: 4, s: "According to WHO estimates, approximately how many people worldwide experience loneliness?", o: ["One in 20", "One in six"], a: 1, why: "Loneliness affects approximately 16% of the global population, according to WHO estimates.", src: "who.int" },
    { id: 'q34', r: 4, s: "A farewell party can make you feel happy and sad at the same time. What do psychologists call this?", o: ["Mixed emotions", "Emotional dissonance"], a: 0, why: "Mixed emotions are normal at graduations, weddings and farewells. 'Emotional dissonance' is something else: showing a feeling at work that you do not actually feel.", src: "PubMed" },
    { id: 'q35', r: 4, s: "Why do you get 'butterflies in the stomach' before a big presentation?", o: ["The gut and brain are closely linked, so stress shows up in the stomach", "Your stomach is simply empty and hungry"], a: 0, why: "The gut has its own network of nerves and talks to the brain all the time. Stress can change how the gut moves and what you feel from it, which is why nerves are felt in the belly.", src: "Harvard Health" },
    { id: 'q36', r: 4, s: "How much moderate physical activity does WHO recommend for adults each week, which also supports mood and anxiety?", o: ["At least 150 minutes", "About 60 minutes"], a: 0, why: "WHO suggests 150 to 300 minutes of moderate-intensity activity a week for adults. Even a brisk walk counts, and physical activity supports mental well-being.", src: "who.int" },
    { id: 'q37', r: 4, s: "When is World Mental Health Day observed?", o: ["10 October", "10 September"], a: 0, why: "The day promotes global mental health awareness and action.", src: "who.int" },
    { id: 'q38', r: 4, s: "Which of these better distinguishes clinical depression from ordinary sadness?", o: ["How visibly upset someone appears", "Persistence of symptoms and impact on daily life"], a: 1, why: "Depression can affect interest, energy, thinking, sleep and functioning. Outward appearance alone cannot establish someone's mental state." },
    { id: 'q39', r: 4, s: "What is the number for India's national mental health support service, Tele-MANAS?", o: ["14416", "1098"], a: 0, why: "Tele-MANAS offers free, round-the-clock mental health support in India and was launched on World Mental Health Day in 2022.", src: "pib.gov.in" },
    { id: 'q40', r: 4, s: "Which of these is generally a better first response when a colleague opens up about emotional struggles?", o: ["Immediately offering solutions", "Listening and asking what support they need"], a: 1, why: "Sometimes people need to feel heard before they are ready to discuss possible solutions." },
    { id: 'q41', r: 5, s: "Bonus tie-breaker: Which organisation employs a Chief Happiness Officer in the popular American series The Office?", o: ["Dunder Mifflin", "Neither: the company has a self-appointed Assistant to the Regional Manager"], a: 1, why: "A lighthearted trick question. Does employee well-being need fancy designations, or everyday supportive behaviour?" },
    { id: 'q42', r: 5, poll: true, s: "Closing question (not scored): When someone asks how you are feeling, how often do you give them a more specific answer than \"fine\", \"good\" or \"tired\"?", o: ["Quite often", "Almost never"], a: 0, why: "Naming a feeling more precisely is a skill, and the Wheel of Emotions can help. Scan the QR code to share what has been hard for you lately, anonymously, see how many others feel the same, and download the Wheel. This part is voluntary." },
    { id: 'x1', r: 1, s: "Taare Zameen Par (2007) brought which learning difficulty into mainstream conversation in India?", o: ["Dyslexia", "ADHD"], a: 0, why: "Ishaan Awasthi's struggles with reading and writing in the film are a portrayal of dyslexia. Many viewers recognised themselves or their children, and it got parents and teachers talking.", src: "Taare Zameen Par (2007)" },
    { id: 'x2', r: 1, s: "In Dear Zindagi, what is Shah Rukh Khan's character Dr. Jug (Jehangir Khan)?", o: ["A psychologist", "A life coach"], a: 0, why: "Dr. Jug helps Kaira through conversation. The film shows therapy as something ordinary, not something to be embarrassed about.", src: "Dear Zindagi (2016)" },
    { id: 'x3', r: 1, s: "Early in making Inside Out, the plan was a journey of Joy stranded with which emotion?", o: ["Fear", "Sadness"], a: 0, why: "The first idea paired Joy and Fear, which was funny but not very moving. Docter changed it, and the film became about Joy learning why Sadness matters.", src: "Reactor, NPR" },
    { id: 'x4', r: 2, s: "Why do generic horoscopes feel like they were written just for you?", o: ["The Barnum (Forer) effect", "The Dunning-Kruger effect"], a: 0, why: "In Forer's 1948 class, students rated one generic paragraph, taken from a newspaper astrology column, about 4.3 out of 5 for accuracy. Vague, mostly flattering statements feel personal.", src: "Forer, 1948" },
    { id: 'x5', r: 2, s: "Why do cliffhangers and unfinished tasks keep nagging at your mind?", o: ["The Zeigarnik effect", "The mere exposure effect"], a: 0, why: "Bluma Zeigarnik noticed that unfinished tasks tend to stay on our minds more than finished ones. Later studies show the effect is weaker than the popular version, but it is a fun reason to write down a to-do list.", src: "Zeigarnik, 1920s" },
    { id: 'x6', r: 2, s: "Which word did Cambridge Dictionary pick as its Word of the Year for 2025?", o: ["Parasocial", "Aura farming"], a: 0, why: "Cambridge chose 'parasocial', the one-sided bond we feel with celebrities, influencers and even AI characters. The idea dates back to 1956.", src: "Cambridge Dictionary, 2025" },
    { id: 'x7', r: 3, s: "Smiling at a client while you are frustrated, because the job demands it, is called:", o: ["Emotional labour", "Emotional intelligence"], a: 0, why: "Sociologist Arlie Hochschild coined 'emotional labour' in 1983 after studying flight attendants. Doing it all day is tiring and is linked to burnout.", src: "Hochschild, 1983" },
    { id: 'x8', r: 3, s: "You keep funding a failing project because you have already spent so much on it. What is this bias?", o: ["Sunk cost fallacy", "Planning fallacy"], a: 0, why: "Past spending cannot be recovered, so it should not decide the next move. The planning fallacy is different: underestimating how long a task will take." },
    { id: 'x9', r: 3, s: "Why does a task you were given a week for so often take the whole week?", o: ["Parkinson's law", "The Pareto principle"], a: 0, why: "C. Northcote Parkinson wrote in 1955 that work expands to fill the time available. A shorter, clearer deadline can help.", src: "The Economist, 1955" },
    { id: 'x10', r: 4, s: "What is the minimum number of hours of sleep most adults are advised to get each night?", o: ["7 hours", "5 hours"], a: 0, why: "The CDC advises adults to sleep 7 or more hours a night. Regularly sleeping less is linked to mood problems and poorer focus.", src: "cdc.gov" },
    { id: 'x11', r: 4, s: "In a 2023 Stanford study, which 5-minute daily practice lifted mood more?", o: ["A breathing exercise with extra-long exhales (cyclic sighing)", "Mindfulness meditation"], a: 0, why: "Cyclic sighing means two inhales through the nose, then a long, slow exhale. In a trial of 111 volunteers, it improved mood and lowered breathing rate more than mindfulness meditation.", src: "Cell Reports Medicine, 2023" }
  ];


  /* ---------- Game: shared logic (used by the Node server, the Worker and the demo) ---------- */
  var GAME = { SECONDS: 30, XP_CHECKIN: 10, XP_TIP: 5, XP_RIGHT: 10,
    LEVELS: [0, 60, 150, 300, 500, 800, 1200], NAMES: ['Warming up', 'Opening up', 'Good company', 'Steady circle', 'Strong circle', 'Safe space', 'Safe space+'] };
  var BADGES = [
    { id: 'b1', n: 'First voices', d: '3 check-ins', f: function (x) { return x.total >= 3; } },
    { id: 'b2', n: 'Full room', d: '10 check-ins', f: function (x) { return x.total >= 10; } },
    { id: 'b3', n: 'Tip explorers', d: '10 tips opened', f: function (x) { return x.tips >= 10; } },
    { id: 'b4', n: 'Quiz crew', d: '5 right answers', f: function (x) { return x.right >= 5; } },
    { id: 'b5', n: 'Level 3', d: 'Good company', f: function (x) { return x.level >= 2; } }
  ];
  function newGame() { return { st: 'idle', q: -1, order: [], pick: null, score: 0, tips: 0, tk: [], right: 0, r: 0, fl: false, t: 0, seen: [] }; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var PID_RE = /^[\w-]{8,40}$/;
  /* The quiz is played on the projector only: the group decides, the host taps FACT or MYTH on the big screen. */
  function act(g, a, p, now) {
    p = p || {};
    if (a === 'start') {
      var r = parseInt(p.r, 10); if (!(r >= 1 && r <= QUIZ_ROUNDS.length)) r = 1;
      g.r = r; g.order = []; g.seen = g.seen || [];
      var pool = []; QUIZ.forEach(function (q, i) { if (q.r === r) pool.push(i); });
      if (r === 5) g.order = pool;
      else {
        var fresh = shuffle(pool.filter(function (i) { return g.seen.indexOf(i) < 0; })), used = shuffle(pool.filter(function (i) { return g.seen.indexOf(i) >= 0; }));
        g.order = fresh.concat(used).slice(0, 10); g.seen = g.seen.concat(g.order).slice(-200);
      }
      g.q = 0; g.st = 'open'; g.pick = null; g.score = 0; g.fl = Math.random() < 0.5; g.t = now || Date.now(); return { ok: true };
    }
    if (a === 'pick') {
      if (g.st !== 'open' || (p.c !== 0 && p.c !== 1)) return { ok: false, error: 'closed' };
      var q = QUIZ[g.order[g.q]]; g.pick = p.c; g.st = 'reveal';
      if (!q.poll && p.c === q.a) { g.score += 1; g.right += 1; }
      return { ok: true };
    }
    if (a === 'next') {
      if (g.st === 'reveal') { if (g.q + 1 < g.order.length) { g.q += 1; g.st = 'open'; g.pick = null; g.fl = Math.random() < 0.5; g.t = now || Date.now(); } else g.st = 'done'; }
      return { ok: true };
    }
    if (a === 'end') { g.st = 'idle'; g.q = -1; g.pick = null; return { ok: true }; }
    if (a === 'tip') {
      if (!PID_RE.test(String(p.pid || ''))) return { ok: false, error: 'bad pid' };
      if (!TIPS[p.theme]) return { ok: false, error: 'bad theme' };
      var k = p.pid + ':' + p.theme;
      if (g.tk.indexOf(k) < 0) { g.tk.push(k); if (g.tk.length > 1500) g.tk.shift(); g.tips += 1; }
      return { ok: true };
    }
    return { ok: false, error: 'bad action' };
  }
  function view(g, now, pid, total) {
    var xp = (total || 0) * GAME.XP_CHECKIN + g.tips * GAME.XP_TIP + g.right * GAME.XP_RIGHT;
    var lv = 0; for (var i = 0; i < GAME.LEVELS.length; i++) if (xp >= GAME.LEVELS[i]) lv = i;
    var lo = GAME.LEVELS[lv], hi = GAME.LEVELS[lv + 1], ctx = { total: total || 0, tips: g.tips, right: g.right, level: lv };
    var out = { st: g.st, xp: xp, level: lv + 1, name: GAME.NAMES[lv], lo: lo, hi: hi || null,
      badges: BADGES.map(function (b) { return { n: b.n, d: b.d, on: b.f(ctx) }; }) };
    if (g.st === 'idle') return out;
    out.r = g.r; out.rname = QUIZ_ROUNDS[g.r - 1].n; out.re = QUIZ_ROUNDS[g.r - 1].e; out.rounds = QUIZ_ROUNDS.length;
    out.q = g.q + 1; out.of = g.order.length; out.score = g.score; out.total = g.right;
    var q = QUIZ[g.order[g.q]];
    if (q && g.st !== 'done') {
      var ix = g.fl ? [1, 0] : [0, 1];
      out.s = q.s; out.poll = !!q.poll; out.o = ix.map(function (i, k) { return { k: 'AB'.charAt(k), t: q.o[i], i: i }; });
      out.left = Math.max(0, GAME.SECONDS - Math.floor(((now || Date.now()) - g.t) / 1000));
    }
    if (g.st === 'reveal' && q) out.rev = { a: q.a, pick: g.pick, ok: !q.poll && g.pick === q.a, poll: !!q.poll, why: q.why, src: q.src || '' };
    return out;
  }

  var api = { EM: EM, CARDS: CARDS, SHORT: SHORT, TIPS: TIPS, TIPS_FOOT: TIPS_FOOT, SRC: SRC, QUIZ: QUIZ, QUIZ_ROUNDS: QUIZ_ROUNDS, GAME: GAME, newGame: newGame, gameAct: act, gameView: view,
               THEMES: THEMES, aggregate: aggregate, NICKNAMES: NICKNAMES, DICT: DICT, normalise: normalise, suggestThemes: suggestThemes,
              THEME_IDS: THEMES.map(function (t) { return t.id; }),
              MIN_TOTAL: 1, MIN_PER_THEME: 1, MAX_CHOICES: 3,
              MAX_NICK: 30, MAX_TEXT: 200, MAX_ENTRIES: 150, SHOW_ENTRIES: 60, cleanText: cleanText, closestThemes: closestThemes };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SAATH = api;
})(this);
