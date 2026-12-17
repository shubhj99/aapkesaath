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
  var QUIZ = [
    { id: 'q1', th: 'health', s: 'Mental health problems are rare.', a: false, why: 'WHO says nearly 1 in 7 people in the world live with a mental disorder.', src: 'whoMD' },
    { id: 'q2', th: 'overthink', s: 'Anxiety disorders are the most common mental disorders in the world.', a: true, why: 'WHO counts about 359 million people with an anxiety disorder in 2021, the most of any mental disorder.', src: 'whoAnx' },
    { id: 'q3', th: 'motivation', s: 'Depression is just feeling sad for a day or two.', a: false, why: 'WHO describes depression as a depressed mood or loss of interest in activities for long periods of time. It is a mental disorder, not a passing mood.', src: 'whoDep' },
    { id: 'q4', th: 'overthink', s: 'Anxiety disorders can be treated effectively.', a: true, why: 'WHO says there are highly effective treatments for anxiety disorders.', src: 'whoAnx' },
    { id: 'q5', th: 'overthink', s: 'Talk therapy like CBT can help people with anxiety.', a: true, why: 'NIH describes CBT as a talk therapy known to be effective for anxiety, though it does not work for everyone.', src: 'nihAnx' },
    { id: 'q6', th: 'work', s: 'All stress is harmful.', a: false, why: 'NHS notes stress can help you get things done or feel motivated for a while. Long-term stress is the problem.', src: 'nhsStressU' },
    { id: 'q7', th: 'drained', s: 'WHO classifies burn-out as a medical condition.', a: false, why: 'In ICD-11, WHO calls burn-out an occupational phenomenon, not a medical condition.', src: 'whoBurn' },
    { id: 'q8', th: 'overthink', s: 'Setting a fixed daily "worry time" can help with anxious thoughts.', a: true, why: 'NHS lists a daily worry time among its self-help ideas for anxiety.', src: 'nhsAnx' },
    { id: 'q9', th: 'lonely', s: 'Feeling lonely means something is wrong with you.', a: false, why: 'NHS says do not blame yourself for feeling lonely. It is common and it can pass.', src: 'nhsLone' },
    { id: 'q10', th: 'lonely', s: 'You can feel lonely even when you are surrounded by people.', a: true, why: 'NHS describes loneliness as feeling alone even in a room full of people you know.', src: 'nhsLone' },
    { id: 'q11', th: 'motivation', s: 'If low mood lasts more than about 2 weeks, it is worth talking to a doctor.', a: true, why: 'NHS says low mood that lasts longer than about 2 weeks may be a sign of depression, so talk to a GP.', src: 'nhsLow' },
    { id: 'q12', th: 'work', s: 'Tele-MANAS is a free, 24x7 mental health helpline in India.', a: true, why: 'The Government of India runs it on 14416 (or 1-800-891-4416), in many languages.', src: 'tele' },
    { id: 'q13', th: 'hours', s: 'Looking after mental health at work is only the employee\'s job.', a: false, why: 'WHO\'s 2022 guidelines recommend that employers also act on workload, working hours and manager training.', src: 'whoWork' },
    { id: 'q14', th: 'motivation', s: 'Starting with small, easy, enjoyable activities can help when your mood is low.', a: true, why: 'NHS suggests listing activities you enjoy or need to do and starting with the easy ones.', src: 'nhsLow' },
    { id: 'q15', th: 'irritable', s: 'Knowing your warning signs and triggers can make anger feel less sudden.', a: true, why: 'Mind suggests noting what you felt before you got angry, to spot your triggers early.', src: 'mindAnger' },
    { id: 'q16', th: 'health', s: 'Most people with a mental disorder get effective care.', a: false, why: 'WHO says effective treatment exists, but most people with mental disorders do not have access to it.', src: 'whoMD' }
  ];

  /* ---------- Game: shared logic (used by the Node server, the Worker and the demo) ---------- */
  var GAME = { DUR: 20000, ROUNDS: 8, XP_CHECKIN: 10, XP_TIP: 5, XP_RIGHT: 10,
    LEVELS: [0, 60, 150, 300, 500, 800, 1200], NAMES: ['Warming up', 'Opening up', 'Good company', 'Steady circle', 'Strong circle', 'Safe space', 'Safe space+'] };
  var BADGES = [
    { id: 'b1', n: 'First voices', d: '3 check-ins', f: function (x) { return x.total >= 3; } },
    { id: 'b2', n: 'Full room', d: '10 check-ins', f: function (x) { return x.total >= 10; } },
    { id: 'b3', n: 'Tip explorers', d: '10 tips opened', f: function (x) { return x.tips >= 10; } },
    { id: 'b4', n: 'Quiz crew', d: '15 right answers', f: function (x) { return x.right >= 15; } },
    { id: 'b5', n: 'Level 3', d: 'Good company', f: function (x) { return x.level >= 2; } }
  ];
  function newGame() { return { st: 'idle', q: -1, order: [], t0: 0, ans: {}, sc: {}, last: {}, tips: 0, tk: [], right: 0 }; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function reveal(g) {
    if (g.st !== 'open') return;
    var q = QUIZ[g.order[g.q]]; g.last = {};
    Object.keys(g.ans).forEach(function (pid) {
      var a = g.ans[pid], pts = 0;
      if (a.c === q.a) { pts = 100 + Math.max(0, Math.round(100 * (1 - a.ms / GAME.DUR))); g.right += 1; }
      g.last[pid] = pts;
      var s = g.sc[pid] || (g.sc[pid] = { n: a.n || 'Someone', p: 0 }); s.p += pts; if (a.n) s.n = a.n;
    });
    g.st = 'reveal';
  }
  function tick(g, now) { if (g.st === 'open' && now - g.t0 > GAME.DUR + 1500) reveal(g); }
  var PID_RE = /^[\w-]{8,40}$/;
  function act(g, a, p, now) {
    tick(g, now); p = p || {};
    if (a === 'start') { g.order = shuffle(QUIZ.map(function (_, i) { return i; })).slice(0, GAME.ROUNDS); g.q = 0; g.st = 'open'; g.t0 = now; g.ans = {}; g.sc = {}; g.last = {}; return { ok: true }; }
    if (a === 'reveal') { reveal(g); return { ok: true }; }
    if (a === 'next') {
      if (g.st === 'open') reveal(g);
      else if (g.st === 'reveal') { if (g.q + 1 < g.order.length) { g.q += 1; g.st = 'open'; g.t0 = now; g.ans = {}; g.last = {}; } else g.st = 'done'; }
      return { ok: true };
    }
    if (a === 'end') { g.st = 'idle'; g.q = -1; g.ans = {}; g.last = {}; return { ok: true }; }
    if (!PID_RE.test(String(p.pid || ''))) return { ok: false, error: 'bad pid' };
    if (a === 'tip') {
      if (!TIPS[p.theme]) return { ok: false, error: 'bad theme' };
      var k = p.pid + ':' + p.theme;
      if (g.tk.indexOf(k) < 0) { g.tk.push(k); if (g.tk.length > 1500) g.tk.shift(); g.tips += 1; }
      return { ok: true };
    }
    if (a === 'answer') {
      if (g.st !== 'open' || typeof p.c !== 'boolean') return { ok: false, error: 'closed' };
      if (g.ans[p.pid]) return { ok: true, dup: true };
      if (Object.keys(g.ans).length >= 400) return { ok: false, error: 'full' };
      g.ans[p.pid] = { c: p.c, ms: Math.max(0, Math.min(GAME.DUR, now - g.t0)), n: cleanText(p.nick, 30) };
      return { ok: true };
    }
    return { ok: false, error: 'bad action' };
  }
  function view(g, now, pid, total) {
    tick(g, now);
    var right = g.right, xp = (total || 0) * GAME.XP_CHECKIN + g.tips * GAME.XP_TIP + right * GAME.XP_RIGHT;
    var lv = 0; for (var i = 0; i < GAME.LEVELS.length; i++) if (xp >= GAME.LEVELS[i]) lv = i;
    var lo = GAME.LEVELS[lv], hi = GAME.LEVELS[lv + 1], ctx = { total: total || 0, tips: g.tips, right: right, level: lv };
    var out = { st: g.st, xp: xp, level: lv + 1, name: GAME.NAMES[lv], lo: lo, hi: hi || null,
      badges: BADGES.map(function (b) { return { n: b.n, d: b.d, on: b.f(ctx) }; }) };
    if (g.st === 'idle') return out;
    out.q = g.q + 1; out.of = g.order.length;
    var q = QUIZ[g.order[g.q]];
    if (q) { out.s = q.s; out.th = q.th; }
    out.answered = Object.keys(g.ans).length;
    if (g.st === 'open') { out.left = Math.max(0, GAME.DUR - (now - g.t0)); out.mine = pid && g.ans[pid] ? { c: g.ans[pid].c } : null; }
    if (g.st === 'reveal' && q) {
      var src = SRC[q.src], ok = 0, vf = 0; Object.keys(g.ans).forEach(function (k) { if (g.ans[k].c === q.a) ok++; if (g.ans[k].c) vf++; });
      out.rev = { a: q.a, why: q.why, src: src, ok: ok, tot: out.answered, vf: vf, vm: out.answered - vf };
      out.mine = pid && g.ans[pid] ? { c: g.ans[pid].c, pts: g.last[pid] || 0 } : null;
    }
    var rows = Object.keys(g.sc).map(function (k) { return { id: k, n: g.sc[k].n, p: g.sc[k].p }; }).sort(function (a, b) { return b.p - a.p; });
    out.board = rows.slice(0, 10).map(function (r) { return { n: r.n, p: r.p }; });
    if (pid) { var ix = rows.findIndex(function (r) { return r.id === pid; }); if (ix >= 0) out.me = { rank: ix + 1, p: rows[ix].p, of: rows.length }; }
    return out;
  }

  var api = { EM: EM, CARDS: CARDS, SHORT: SHORT, TIPS: TIPS, TIPS_FOOT: TIPS_FOOT, SRC: SRC, QUIZ: QUIZ, GAME: GAME, newGame: newGame, gameAct: act, gameView: view,
               THEMES: THEMES, aggregate: aggregate, NICKNAMES: NICKNAMES, DICT: DICT, normalise: normalise, suggestThemes: suggestThemes,
              THEME_IDS: THEMES.map(function (t) { return t.id; }),
              MIN_TOTAL: 1, MIN_PER_THEME: 1, MAX_CHOICES: 3,
              MAX_NICK: 30, MAX_TEXT: 200, MAX_ENTRIES: 150, SHOW_ENTRIES: 60, cleanText: cleanText, closestThemes: closestThemes };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SAATH = api;
})(this);
