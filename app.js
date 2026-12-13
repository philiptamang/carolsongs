// Song Data
const songs = [
    // English Songs
    {
        id: 'eng_1',
        category: 'English',
        number: 1,
        title: 'Joy to the World',
        chord: 'Scale: D',
        lyrics: `Joy to the World! the Lord has come; 
Let earth receive her king;
Let every heart prepare Him room,
And heaven and nature sing,
And heaven and nature sing, 
And heaven, and heaven, and nature sing.

Joy to the earth the Savior reigns;
Let men their songs employ;
White fields and floods, rocks, hills and plains
Repeat the sounding joy, 
Repeat the sounding joy
Repeat, repeat the sounding joy.

No more let sins and sorrows grow,
Nor thorns infest the ground
He comes to make his blessing flow
Far as the curse is found,
Far as the curse is found, 
Far as, far as, the curse is found.

He rules the world with truth and grace,
And makes the nations prove
The glories of His righteousness, 
And wonders of His love,
And wonders of His love,
And wonders, wonders of His love.`
    },
    {
        id: 'eng_2',
        category: 'English',
        number: 2,
        title: 'Silent Night',
        lyrics: `Silent night, Holy night
All is calm all is bright
Round yon Virgin, Mother and Child
Holy Infant so tender and mild,
Sleep in heavenly peace, 
Sleep in heavenly peace.

Silent night, Holy night
Shepherds quake at the sight, 
Glories stream from heaven afar,
Heavenly hosts sing alleluia
Christ the Savior is born!
Christ the Savior is born.

Silent night, Holy night
Son of God, love’s pure light
Radiant beams from Thy holy face
With the dawn of redeeming grace,
Jesus Lord at Thy birth,
Jesus Lord at thy birth.`
    },
    {
        id: 'eng_3',
        category: 'English',
        number: 3,
        title: 'Hark the Herald Angels Sing',
        lyrics: `Hark the herald angels sing
Glory to the new born king
Peace on Earth and mercy mild,
God and sinners reconciled
Joyful all ye nations, rise
Join the triumph of the skies; 
With the angelic hosts proclaim
Christ is born in Bethlehem.

Hark the herald angels sing
Glory to the newborn king

Christ, by highest heaven adored;
Christ the everlasting Lord;
Late in time behold Him come
Offspring of a Virgin’s womb
Veiled in flesh the Godhead see;
Hail the incarnate Deity,
Pleased as men with men to dwell;
Jesus, our Emmanuel.

Hark the herald angels sing
Glory to the newborn King.

Hail the heaven born Prince of peace!
Hail the Son of Righteousness!
Light and life to all the brings
Ris’n with healing in his wings
Mild he lays his glory by
Born that man no more may die,
Born to raise the sons of the Earth,
Born to give them second birth.
 
Hark the herald angels sing
Glory to the new born King.`
    },
    {
        id: 'eng_4',
        category: 'English',
        number: 4,
        title: 'O Come All Ye Faithful',
        chord: 'Scale: G',
        lyrics: `O’ come All Ye faithful, Joyful and Triumphant
O’ come Ye, O’ come ye to Bethlehem
Come and behold him born the King of Ages
O’ come let us adore him
O’ come let us adore him
O’ come let us adore him
Christ the Lord
Sing choirs of angles, sing in exaltation
O’ sing all ye bright hosts of heaven above 
Glory to God all glory in the highest
O’ come let us adore him
O’ come let us adore him
O’ come let us adore him
Christ the Lord
Yeah Lord we greet the born
This happy morning
Jesus to thee be all glory giv’n
Word of the father now in flesh appearing
O’ come let us adore him
O’ come let us adore him
O’ come let us adore him
Christ the Lord`
    },

    // Hindi Songs
    {
        id: 'hin_1',
        category: 'Hindi',
        number: 1,
        title: 'Mera Prabhu Janma',
        chord: 'Scale: G',
        lyrics: `मेरा प्रभु जन्मा, प्यारा यीशु जन्मा  -- 2
पापिन तारण कारण, मेरा प्यारा यीशु जन्मा  - 2

मरियम बैठी अपने घर में, आया दूत स्वर्ग से -- 2
बोला कुंआरी मरीयम से कि, लो सलाम हमारा जी- 2

मरियम बैठी गौषाले में, राजा बालक चरणी में -- 2
आये गड़रिये दंडवत करने, सारे जग के त्राता को - 2

आगे आगे तारा, पीछे पीछे पंडित लोग    -- 2
सोना, मुर, लोबान चढ़ाते, करते उसकी महिमा जी - 2`
    },
    {
        id: 'hin_2',
        category: 'Hindi',
        number: 2,
        title: 'Aaya Tu Jag Mein',
        chord: 'Scale: G',
        lyrics: `आया तू जग में उज्यिाला बनके
आजा तू दिल में मेरे........हाल्लेलुयाह......
शमा जला दे, ज्योति चमका दे
दिल में प्रभू जी मेरे..... 2

बंधन तोडा मौत का, आशा नयी दे गया   - 2
मुझको कोई डर नहीं, दुनियाँ मेरा घर नहीं - 2
मेरा राजा आएगा ले जाने को मुझको

प्यासी थी आत्मा मेरी, अंधेरों में डूबी थी    ---- 2
चमका जग का तारा जब, भाग्य खुला हमारा तब - 2
मेरा प्रभु दुनियाँ को बचाने आ गया 

हरदम तुझे मैं भजूँ, भक्ति मैं तेरी करूँ ---- 2
मेरे लिए मरा तू, मेरे लिए जीया तू ----2
मेरे लिए तूने कुर्बानी दे दिया।`
    },
    {
        id: 'hin_3',
        category: 'Hindi',
        number: 3,
        title: 'Gadariyaon Ne Dekha',
        chord: 'Scale: G',
        lyrics: `गड़रियों ने देखा उजियाला आधी रात - 2

वह बारी बारी गल्ले की करते रखवाली - 2
घबराया जबकी बोला फरिश्ता आधी रात -2

गड़रियों ने------------

फरमाया उनसे, बैतलेहम तुम जाओ    - 2
कि पैदा हुआ, यीशु मसीहा आधी रात  - 2

गड़रियों ने------------

कपड़े में लिपटा, तुमको मिलेगा एक बच्चा - 2
कि चरणी का भी, चमका सितारा आधी रात - 2

गड़रियों ने ------------
घबराया ---------------
कि पैदा -------------
कि चरणी -------------
गड़रियों ने -------------------- 3`
    },
    {
        id: 'hin_4',
        category: 'Hindi',
        number: 4,
        title: 'Yarushalam Shahar Ke',
        chord: 'Scale: Am',
        lyrics: `यरूशलेम शहर के बेतलेहम गाँव में
जन्मा बालक यीशु
उद्धार का द्वार खोल के मुक्ति का संदश लेके 
आया हैं राजा यीशु
आइए लोगों यीशु के बारे में सुने।

हस्ते हस्ते खुशी से सब चरवाहा आया
सोना, मुर, लोबान लेके पूर्व से ज्योतिषी आया
इन सब ने, मिलकर यीशु को महिमा दिया  - 2


प्रिय हो आओ सुनो
जन्मा बालक यीशु	
प्रिय हो आओ सुनो
जन्मा राजा यिशु


यरूशेलम शहर के ....`
    },
    {
        id: 'hin_5',
        category: 'Hindi',
        number: 5,
        title: 'Ho Gao Re Ho Nacho Re',
        chord: 'Scale: G',
        lyrics: `हो गाओ रे हो नाचो रे    ---- 2
अंधेरी जगत में रोशनी दिखाने
चम्का एक तारा
सारे जहाँ को राह दिखाने 
जन्मा यीशु प्यारा
हो गाओ रे      ---- 2

चरणी में है जो लेटा
ईश्वर का है वो बेटा  --- 2

आओ चले करें दर्शन
हो जाओ खुँशियों में मगन   --- 2

आओ रे गाओ रे झुमो रे नाचो रे
आओ रे गाओ रे  है ........है.....2
हो गाओ रे.....2

आशा के किरण एक छायी
जन्मा है नूर लिए कोई       --- 2

आओ चले करें दर्शन
हो जाओ खुँशियों में मगन   ---- 2

आओ रे गाओ रे झुमो रे नाचो रे
आओ रे गाओ रे  है .....है......2
हो गाओ रे.....2`
    },
    {
        id: 'hin_6',
        category: 'Hindi',
        number: 6,
        title: 'Dekho Bahar Leke',
        chord: 'Scale: G',
        lyrics: `देखो बाहार लेके, खुशियाँ हज़ार लेके
प्रभु मेरे चरणी में आया  -- 2
यीशु मेरे चरणी में आया

सब कुछ त्यागा प्रभु जी तूने
मेरा दिल माँगा प्रभु जी तूने           -- 2
प्रभुत्व का त्याग देके, जग का - उद्धार लेके
प्रभु मेरे चरणी में आया                 - 2

देखो बाहार लेके......

परमपिता के प्रीत यही है
हर जीवन का रीत यही है  -- 2
अदभुत प्यार देके, पापी का भार लेके
प्रभु मेरे चरणी में आया     -- 2

देखो बाहार लेके......`
    },
    {
        id: 'hin_7',
        category: 'Hindi',
        number: 7,
        title: 'Yeshu Bulata Tumhe',
        lyrics: `यीशु बुलाता तुम्हें	- 2
बडी चाहत से तुमको, बांहो में लेने
यीशु बुलाता तुम्हें

दुख की गहराइयों में, देगा शान्ति तुम्हें
सोच समझकर उसे निहारो
आनन्द अनोखा देगा तुम्हें

आँसू मिटाकर तेरे, रक्षा करेगा तेरी
अपनि आँखों की पुतलि जैसे 
वह सच्ची सुरक्षा देगा तुम्हें

अगर तेरा दिल दुःखित हो, वह शांति देगा तुम्हें
यीशु तेरी मुक्ति और रोशनी है 
संकोच मिटाकर आओ अभी

हर, रोग मिटाने की शक्ति है उसी के पास
बिना किसी भेद के तैयार है
उद्धारक अपनी दया से प्यार करने को`
    },
    {
        id: 'hin_8',
        category: 'Hindi',
        number: 8,
        title: 'Aaj Hamare Prabhu Khrist Ke',
        chord: 'Scale: G',
        lyrics: `आज हमारे प्रभु ख्रीष्ट के
जन्म हुआ चरणी में 
नई आशा मिला है
आज हमारे जीवन में    - 2

यरूशेलम के बेतलेहम गाँव में
एक पुत्र जन्मा है
उद्धार का द्वार खोल के
यीशु मसीह आया है        -- 2

आज हमारे......
 
उठो जागो संदेश सुनो
मुक्तिदाता आया है
तुम्हें हमें जीवनदान देने
वाला एक ही यीशु है        -- 2

आज हमारे......`
    },
    {
        id: 'hin_9',
        category: 'Hindi',
        number: 9,
        title: 'O Maine Pehle Se Keh Dayi',
        chord: 'Scale: G/E',
        lyrics: `ओ, मैने पहले से कह दई    
मसीह मरियम को जायो रे - 2

1 स्वर्ग लोक से चला फरिस्ता डिग मरियम के रे
  मरियम से वो यू बोला, की तेरा बेटा होगा रे।

2 ये सुन कर के मरियम बोली, सुनो फरिस्ता रे
  ब्याह हुआ ना अब तक मेरा, कैसे होगा रे

3 ये सुन कर के फरिस्ता बोला मै बतलाउ रे
  खुदा बाप की कुदरत, तोपे साया डाले रे

  ओ मैने पहले से ..............`
    },
    {
        id: 'hin_10',
        category: 'Hindi',
        number: 10,
        title: 'Aaya Hai Yeshu Aaya Hai',
        chord: 'Scale: G',
        lyrics: `आया है यीशु आया है - २
मुकत ले साथ आया है - २
1. जंगल मे मंगल दूत मिल गाते - २
जय जय हो प्रभु जय जय हो - २ 
शांति मेल लाया है

2.  देखन गडरिये चले रात में 
दूतो से सुन के दूतो से 
मसीह मरियम का जाया है

3. पूरब देश से चले मजूसी 
तारे से देखो तारे से 
पता यीशु का पाया है

4.  येरूशलेम जा पूछन लागे 
किस घर जी राजा किस घर जी
मुकत का राजा आया है

5.  दास सुना जब प्रेम मसीह का 
तन मन से लोगो तन मन से
शरण यीशु  की आया है`
    },
    {
        id: 'hin_11',
        category: 'Hindi',
        number: 11,
        title: 'Door Ek Tara Ja Raha Hai',
        chord: 'Scale: G',
        lyrics: `दूर एक तारा जा रहा है
पहुचेगा एक दिन बेतलेहम को
हम भी चलेंगे पीछे उसके 
दंडवत करेंगे ख्रीष्ट येशु को 
1. 	मरीयम का बेटा वो है 
	चरनी में जो आज आया है  (2)
	भूमि आकाश जल, खुशिया मानते (2)
	वो ही हमारा राजा है।
2. 	आया बचने को हमे 
	डूबे थे जब हम पापो मे (2)
	ये बात समझो मन फिराओ (2)
	क्यों आया जग मे प्यारा मसीहा । 
3. 	आएगा फिर से मसीहा 
	चिन्हों को देखो पूरे होते (2)
	न्याय करेगा आकर हमारा (2)
	न्याय का दिन अब निकट आया है।`
    },
    {
        id: 'hin_12',
        category: 'Hindi',
        number: 12,
        title: 'Le Linha Khrist Avtara',
        chord: 'Scale: G',
        lyrics: `ले लीन्हा ख्रीष्ट अवतारा 
मनाओ ख़ुशी, ख़ुशी मनाओ 
1. यहूदा देश के बेतलेहेम मे
चमका चमाचम तारा 
मनाओ ख़ुशी, ख़ुशी मनाओ 
2. जनम लिया है गोशाले में 
मरियम की आँखों का तारा 
मनाओ ख़ुशी, ख़ुशी मनाओ 
3. चले गडरिये बेतलेहेम को
देखन वो तारन्हारा
मनाओ ख़ुशी, ख़ुशी मनाओ 
4. ख़ुशी मनाओ गाओ बजाओ 
तबला मृदंग चिंकारा 
मनो ख़ुशी, ख़ुशी मनाओ 
5. आओ हमारे मन में हे स्वामी 
पापो का धोवन हारा 
मनाओ ख़ुशी, ख़ुशी मनाओ`
    },
    {
        id: 'hin_13',
        category: 'Hindi',
        number: 13,
        title: 'Hai Di Aawaz Farishto Ne',
        chord: 'Scale: E',
        lyrics: `है दी आवाज़ फरिश्तो ने ज़मी के लोगो को
उतर आया जहा में अब खुदा इंसान बन के 
है दी आवाज़ 
1. वो आया है गुनाह की कैद से आजाद करने को 
जो उजडे ज़िन्दगी के बाग़ उन्हें आबाद करने को 
न हो मायूस खुदा आया उमीदो का जहाँ बनके 
उतर आया जहाँ में ...
2. जो बैठे है अंधेरो में वो आये रौशनी ले ले 
गमो में रहने वाले ज़िन्दगी की हर ख़ुशी ले ले 
वो आया है खुदा इंसान, मेहरबान बनके 
उतर आया जहाँ में ...
3. हमारे वास्ते वो आसमानी प्यार लाया है
नया जीवन नयी राहे, नया संसार लाया है 
कभी जो ख़त्म न हो आया, ऐसी दास्ताँ बनके 
उतर आया जहाँ में ...`
    },
    {
        id: 'hin_14',
        category: 'Hindi',
        number: 14,
        title: 'Kya Din Khushi Ka Aaya',
        chord: 'Scale: G',
        lyrics: `क्या दिन खुशी का आया,
रहमत का बादल छाया,
दुनिया का मुन्जी आया, आ हा हा हाल्लेलुयाह।

1. एक दूत मरियम पास आया, बोला जन्मेगी तू बेटा,
 नाम उस का यीशु रखना आ हा हा हाल्लेलूयाह ।

2. पूरब से निकला तारा, जिसने किया इशारा,
 रास्तों का बना सहारा, आ हा हा हाल्लेलूयाह ।

3. स्वर्गदूत ज़मीन पर आये, परमेश्वर वचन सुनाये,
 चरनी में यीशु आए, आ हा हा हहाल्लेलूयाह।

4. वो आया प्रेम बढ़ान, दुखों को दूर भागने,
 पापों से मुक्ति दिलान, आ हा हा हाल्लेलूयाह।`
    },
    {
        id: 'hin_15',
        category: 'Hindi',
        number: 15,
        title: 'Bethlehem Mein Chamka Sitara',
        chord: 'Scale: G',
        lyrics: `बैतलहम में चमका सितारा 
मजूसियों को राह दिखाया -2 
चरनी में देखो, जन्म लिया है 
सारे जहाँ का उजाला -2 
बैतलहम में चमका सितारा 
मजूसियों को राह दिखाया -2

1. परमेश्वर का पुत्र है यीशु
मानव रूप जो धारण किया
स्वर्गीय महिमा छोड़कर उसने 
गौशाले में जन्म लिया -2 
चरनी में देखो, जन्म लिया है..

2. पापों में डूबे हुए जहाँ को 
पापों से मुक्ति देने वो आया
दुखों से टूटी मानवता को
अपनी शांति देने वो 
आया चरनी में देखो, जन्म लिया है....`
    },
    {
        id: 'hin_16',
        category: 'Hindi',
        number: 16,
        title: 'Sun Lo Mere Bhaiyon',
        chord: 'Scale: G',
        lyrics: `सुन लो मेरे भाइयों, मसीहा
मेरा दुनिया में आया
सुन लो मेरे बहनों, मसीहा
मेरा दुनिया में आया

1. दुनिया में आया, मुक्ति को लाया,
    पापी को आन  बचाया,
    बचाने यीशु, दुनियाँ में आया

2.  अंधो को आंखे, गूंगों को बोली,
     बहरों को शब्द  सुनाया,
     सुनाने यीशु, दुनियाँ में आया

3.  जब हम गुनाह में, पड़े हुए थे,
    अद्भुत प्रेम दिखाया,
    दिखाने यीशु, दुनियाँ में आया

4.  जो कोई उस पर, विश्वास लाया
     उसको मसीह ने बचाया,
     बचाने यीशु, दुनियाँ में आया`
    },
    {
        id: 'hin_17',
        category: 'Hindi',
        number: 17,
        title: 'Yeshu Bula Raha',
        chord: 'Scale: G',
        lyrics: `यीशु बुला रहा
यीशु बुला रहा
तेरा नाम ले ले कर
तुझे यीशु बुला रहा
1. क्या पायेगा तू
जीतकर इस दुनिया को
क्या लाभ होगा, खोकर आत्मा को
तू आजा यीशु के पास
तुझे यीशु बुला रहा
2. चोर आया चोरी करने
घात हत्या करने
यीशु आया जीवन देने
बहुतायत का जीवन देने
तू आजा यीशु के पास
तुझे यीशु बुला रहा`
    },
    {
        id: 'hin_18',
        category: 'Hindi',
        number: 18,
        title: 'Rajaon Ka Raja Paida Hua',
        lyrics: `राजाओ का राजा पैदा हुआ, इम्मानुएल आज पैदा हुआ
मसीहा, मसीहा, मसीहा, मसीहा, सबका मसीहा,
आज पैदा हुआ, अरे पैदा हुआ , आज पैदा हुआ, अरे पैदा हुआ

मृत्यु को हराने वाला पैदा हुआ, मुक्ति हमे दिलाने पैदा हुआ
मसीहा, मसीहा, मसीहा, मसीहा, सबका मसीहा,
आज पैदा हुआ, अरे पैदा हुआ आज पैदा हुआ, अरे पैदा हुआ

उद्धारकर्ता आज पैदा हुआ , जीवन अनंत देने पैदा हुआ
मसीहा, मसीहा, मसीहा, मसीहा, सबका मसीहा,
आज पैदा हुआ, अरे पैदा हुआ आज पैदा हुआ, अरे पैदा हुआ

पैदा हुआ (x2), येशु मसीह आज पैदा हुआ
पैदा हुआ (x2) , इम्मानुएल आज पैदा हुआ

मसीहा, मसीहा, मसीहा, मसीहा, सबका मसीहा,
आज पैदा हुआ, अरे पैदा हुआ , आज पैदा हुआ, अरे पैदा हुआ`
    },
    {
        id: 'hin_19',
        category: 'Hindi',
        number: 19,
        title: 'Mare Khushi Ke Ye Dil Na',
        lyrics: `{मारे खुशीके ये दिल न, हमरा आज सम्भले 
जनम लिया है यीशु ने, लो हमरे भाग बदले }२ 
{घर आँगन गलियारा सबका सजा, 
 गली-गली मे भी शोर मचा }-२
{सबके दिलोमे खुशी कि उमंग, 
 हर कोने-कोने मे ढोल बजा }-२
 आए बडे दिन कि छुट्टि मनाने हम निकले -२
 जनम लिया यीशु ने, लो हमरे भाग बदले -२

{सजधज के हमतो इठलायेंगे, 
 नाचेंगे ठुमके लगायेंगे हम }-२
{ऐसी खुशी के मोसम मे, 
 नाचेंगे उधम मचयेंगे हम} -२
जो प्यारा-प्यारा लगेगा, लगायेंगे उसको गले -२ 
जनम लिया यीशु ने, लो हमरे भाग बदले -२

{मेहफिल सजेगी सजयेंगे हम, 
 नाचेंगे ठुमके लगायेंगे हम }-२
{पकवान मिठाई हम खायेंगे 
 और केक भी खूब उडायेंगे हम} -२
 जो प्यारा-प्यारा लगेगा, लगायेंगे उसको गले -२ 
 जनम लिया यीशु ने, लो हमरे भाग बदले -२`
    },
    {
        id: 'hin_20',
        category: 'Hindi',
        number: 20,
        title: 'Shanti Ka Rajkumar Aaya Hai',
        lyrics: `शान्ति का राजकुमार, आया है
मेरा वो तारणहार, आया है

आओ चलें हम बेतलहम
चरनी में प्रभु, चरण में हम
करें स्तुति और आराधना,
संग चरवाहे हम - 2

आओ चलें मिल कलवरी हम
क्रूस निहारें मिलकर हम,
काँटों का ताज वो धारे है,
राजाधिराज स्वयं - 2

आओ चलें दर्शन को हम,
शीश नवाने, करने नमन
जी उठा प्रभु यीशु आज,
दंडवत करने हम - 2`
    },

    // Nepali Songs
    {
        id: 'nep_1',
        category: 'Nepali',
        number: 1,
        title: 'Suru Ru Ru Hawa Chalyo',
        chord: 'Scale: C',
        lyrics: `सुरु रु रु...  हवा चल्यो चिसैली रात म -2 
अन्धकार जगत म जोति छायो, पुर्व म तारा चम्क्यो -2 
संसार आज खुशी म छ, निन्द्रा त्यागी जगोव उठव -2
ख्रिस्ट लाई भेट न लाई -4
यो सुभ दिन म, 
सुभ बडा दिन तपाइलाई, सुभ बडा दिन -2`
    },
    {
        id: 'nep_2',
        category: 'Nepali',
        number: 2,
        title: 'Manisko Awtar Lii',
        chord: 'Scale: G',
        lyrics: `मनिसको औतार लिई
जन्मिए आज येशु ख्रीष्ट
संसारैमा दर्साउनलाई
महान ईश्वरको चोखो प्रेम ।

डुब्ढै थिए मानीस सारा पापमा
संसारैको रिती रिवाजमा
सुनी राख, बुझी राख
ख्रीष्ट हुन, पापीको साहारा
मनिसको........

स्र्वाग मुनी संसार भरमा पनि
कुनै अरू नामै छैना भनी
ईश्वरको दान, यीशु माहान
आए बचाउनलाई प्राण ।`
    },
    {
        id: 'nep_3',
        category: 'Nepali',
        number: 3,
        title: 'Janmiye Yeshu Raja',
        lyrics: `जन्मिए येशु राजा...........
बेथलहेमको गाईको गोठैमा ।  ---2

ईश्वर विहिन आशा रहितलाई
पापको बन्धनमा परेकाहरूलाई  -- 2
आए येशु जीवन दिनलाई   -- 2

हे बोझले दबेकाहरूलाई
अशांति र पीरले डुबेकाहरूलाई -- 2
आए येशु शांति दिनलाई	-- 2

अंधकारमा जीवनेहरूलाई
आफनै पनमा हिड़नेहरूलाई  --- 2
आए येशु ज्योति बनेर	--- 2`
    },
    {
        id: 'nep_4',
        category: 'Nepali',
        number: 4,
        title: 'Swargadutharule Geet Gaeka Thiye',
        lyrics: `स्वर्गदूतहरूले गीत गाएका थिए
ज्योतिषि गोठाला आनान्दित बनेका थिए	-2
आजको यो चिसो रातमा	- 2

रोएकाथे एउटा बालक
विश्वको यो अंध्यारो रातमा	      -- 2
क्रूस बोकि आउने बिहानी सम्झि
हाँस्न सकेनन् कहिले पनि		-- 2
स्वर्गदूतहरूले................................

थिएन ठाउँ उहाँलाइ शिर अड़ाउने	  
क्रूस बरब्बाको उहोंपो चढ़नू भो    -- 2
मर्नू अनि बिउतनू अर्काको चिहानमा
आफ्नै काहाँ आउनू भो आफ्नैले त्यागे -- 2	
स्वर्गदूतहरूले................................`
    },
    {
        id: 'nep_5',
        category: 'Nepali',
        number: 5,
        title: 'Ris Irsha Lobh Hatai',
        lyrics: `रीस इर्षा लोभ हटाई शांतिको ज्योति फिजाई
एकता भई हर्ष मनाउँ येशुको संदेश सुनाउँ

गाई गोठैमा जन्म लिई गरीबको नमुना दिए 
आज जन्मे यो संसारमा निर्दय मानिसको माझमा
रीस, इर्षा लोभ हटाई ........................

बटुली सहिर्दय दान गाउनेछौ हजुरको नाम
यो घरमा शांति रहोस् प्रभुको आशीष रहोस्
रीस इर्षा लोभ हटाई..................................`
    },
    {
        id: 'nep_6',
        category: 'Nepali',
        number: 6,
        title: 'Dhintang Tang Dhintang Tang',
        chord: 'Scale: G/E',
        lyrics: `धिन्तांड तांड धिंतांड तांड मादल बज्यो	- 2
हा हा लौ है हेर, बेथलेहम को गाईको गोठमा
जन्मिए है येशु राजा (हेर लौ हेर है हेर - 2)

भविष्यवक्ताले भनेको झै हा हा हा
शब्द शब्द पुरा हुन गयो   -- 2
मुक्तिमा दाता आउनू नै भो -- 2
थूमा नाउँले प्रख्यात भो    -- 2

धिन्तांड तांड धिंतांड........................

स्वर्गिय दूतले नै तर्साए हा हा हा
स्ंदेश पाई सबलाई सुनाई -- 2
खबर सत्य र उदेकै कै   -- 2
सरा संसार लाई नै भो   -- 2

धिन्तांड तांड धिंतांड........................`
    },
    {
        id: 'nep_7',
        category: 'Nepali',
        number: 7,
        title: 'Sunsan Chiso Ratma',
        lyrics: `सुनसान चिसो रातमा येशु प्रभु जन्मेको
खुशिको यो सुसमाचार तिम्रो मेरो निम्ति हो
तिम्रो मेरो निम्ति हो

एकमात्र सहारा उनी केवल हाम्रो आशा बनि
मानव रूप धारण गरी धरतिमा जन्मनु भो
मानव रूप धारण गरी धरतिमा जन्मनु भो

सुसान चिसो रातमा..............................................

एकमात्र बाटो उनि केवल हाम्रो ज्योति बनि 
पाप बंधन तोडन भनि धरतिमा आउनु भो
पाप बंधन तोडन भनि धरतिमा आउनु भो

सुनसान चिसो रातमा.....................................`
    },
    {
        id: 'nep_8',
        category: 'Nepali',
        number: 8,
        title: 'Herana Aakashma Tarako Ujyalo',
        chord: 'Scale: G',
        lyrics: `हेरन आकाशमा ताराको उज्यालो
नवजात प्रभुको दर्शन गर्न नगर बियाँलो

ईश्वरको वचन पूरा गर्नलाई आए प्रभु जगमा
मानवको सबै दुःख बुझनलाई पस्रिए डोड़ैमा
गोठालाहरू छक्क परे जब (2), देखे स्वर्गदुतलाई
ढाडस पाई रमाई गए खबर दिनलाई

तारालाई आफ्नो लक्ष्य बनाई बढ़े ज्योतिषीगण
भेटी चढाए दर्शन पाई गराए आंनदित मन
पपी जनको तारणहारा (2), मानिसको रूपमा
ख्याल नराखी डाँडं़ाकाँड़ा बढ़ौं सबै प्रभुमा`
    },
    {
        id: 'nep_9',
        category: 'Nepali',
        number: 9,
        title: 'Uthi Hera Aakashaima',
        chord: 'Scale: C',
        lyrics: `उठिहेर आकाशैमा नयाँ तारा उदाएको
सुनी हेर बताशैमा नयाँ संदेश ल्याएको
आनदले पूर्ण यो शांतिले पूर्ण यो
येशु राजा जन्मेको सुसंदेश तिम्रो मेरो निम्ति हो - 2

उठी हेर.........

अंधकारपूर्ण जगतमा ज्योति ल्याए उनैले
निराशाको जीवनमा आशा ल्याए उनैले - 2
परमेश्वर औतार लिई मानव बनी आउनुभो 
(तिमी मलाई बचाउनलाई डुढैमा पस्रनु भयो) - 2

उठी हेर.........
 
लक्ष्यहीन जीवन लक्ष्य बनी ख्रीष्ट आए जगतमा
प्राण दिनलाई जीवनदिन प्रभु पस्रिए डोढ़ैमा	- 2
बाटो सत्य र जीवन अनि मानव बनी आउनु भो
(हाम्रो मुक्तिदाता बनि जगतमा आउनुभयो)	-2

उठि हेर............`
    },
    {
        id: 'nep_10',
        category: 'Nepali',
        number: 10,
        title: 'Ho Ho Ho La La La',
        lyrics: `हो....हो हो हो.....ला ...ला ला ला
घुम्दै फिर्दै खुशिको संदेश यो
सुनाउन आएका छौ
सुनाउन यो सबैलाई खाँचो छ
त्यसैले आएका छौ	- 2

(हो... हो हो....हो हो हो, ला ल ल.....ला ल ल)

बेथलहेम गाँवको त्यो सानो गोठमा
येशु ख्रिष्टको जन्म भो
पापको मोल तिरीदिन हामीजस्तो पापीको
ए भेटी चढ़ाउन, जीउँदो बलिको रूपका हाम्रो जीवन 2

घुम्दै फिर्दै........

विश्वभरी आजभोलि जताततै हल्ला छ
बड़ादिनको उत्सव मनाउन, सबैको भेला छ
ए शुभकामना............ ख्रीष्टमसको बाड़दै एक अर्कामा  2

घुम्दैफिदै........`
    },
    {
        id: 'nep_11',
        category: 'Nepali',
        number: 11,
        title: 'Prabhu Hai Janme Gaiko Gothma',
        lyrics: `प्रभु है जन्मे गाईको गोठमा प्रचार नाउँ 
        हामी पापीको उद्धार गर्नलाई गर्नलाई	- 2

त्यो सानो डुँड़मा सुतेको प्रभु है, प्रभु है - 2
वारी र पारी ज्योति ले ढाकेको		- 2
ईश्वरले मानव अवतार लिएको		- 2

हेर्नलाई जाऔँ हामी सबै नै मिलेर है, मिलेर	- 2
हर्ष मनाउँदै जयजयकार गर्दै	- 2
उनको जन्मको प्रचार गर्दै	- 2

जाऔँ हामी सबै दण्डवत्‌ गर्नलाई, गर्नलाई	- 2
बालक प्रभुको दर्शन गरौं		- 2
आत्माको भेटी चढ़ाउँदै	- 2`
    },
    {
        id: 'nep_12',
        category: 'Nepali',
        number: 12,
        title: 'Sun Sun Yo Sandesh Sun',
        lyrics: `सुन सुन यो सन्देश सुन इम्यानुएल जन्मिए गोठैमा - 2
यो दिन उज्यालो सबै को हाँसो ओठै मा	- 2
सुन सुन यो सन्देश सुन

यो खुशिमा हांसु कि गाँउ कि
शुभ संदेश तिमीलाई बाँडु कि	- 2
उनि हुन हाम्रो मुक्तिमा दाता
परमेश्वर पिता ज्यू			- 2

सुन सुन................

मानीसको चोला लि, जन्म लिनु भो
सबले गर स्वागत ख्रीष्ट यीशु को	  - 2
उनि हुन् हाम्रो मुक्तिामा दाता
परमेश्वर तारणहार		  - 2

सुन सुन.......`
    },
    {
        id: 'nep_13',
        category: 'Nepali',
        number: 13,
        title: 'Chiso Chiso Hawama',
        chord: 'Scale: D',
        lyrics: `चिसो चिसो हावामा न्यानो माया बोकेर
येशु राजा आएका छन् है उद्धार लिएर	-2

परदेशी बनेर आए, स्वर्गलाई छोड़रे आए
पस्रिए गोठैमा, आकाशैमा तारा बनेर
धरतिमा ज्योति छरेर, अंधेरी हटाए
महिमा हाम्रो यिशुलाई, हृदय खोलेर    - 2 

चिसो....

अब त दुःखका दिन गए
शांति, आनन्द ओर्लेर आए, हाम्रो यो जीवनमा
आउ हामी उनलाई प्रचारौ
बदलिएर उनलाई पछ्याउ जयजयकार गरेर
धन्यवाद हाम्रो येशुलाई, हृदय खोलेर	- 2

चिसो....

नयाँ आशा हृदयमा छ
मुक्तिदाता येशुुको प्यारो, संदेश सुनेर
हृदयको ढोका खोलेर
जीवन लेऊ येशुमा आज, विश्वास गरेर
जयजयकार हाम्रो येशुलाई हृदय खोलेर	- 2

चिसो....`
    },
    {
        id: 'nep_14',
        category: 'Nepali',
        number: 14,
        title: 'Aayyo Huru Hur Aayyo',
        chord: 'Scale: G/A',
        lyrics: `आय्यो हुरु हुर आय्यो -२ 
सबैलै सुनौना, मनैमा गुनौना -२ 
घर घर नाच्दै आय्यो, घर घर गाओदै आय्यो
आय्यो हुरु हुर आय्यो वो वो! ......

पापको बाटो सबै मेटावनलाई, उद्धार मुक्ति दिन लै  -२ 
प्रभु येशु जन्मे बेथ्लेहम गावै म -२ 
जवै हेर्न असंग अंयी,  जवै हेर्न थेब चंग्बा 
जवै हेर्न प्रभु येशु लाई, लास्सो !   
जवै हेर्न असंग अंयी,  जवै हेर्न थेब चंग्बा 
जवै हेर्न प्रभु येशु लाई
येही सुनौना, घर घर नाच्दै आय्यो    
येही सुनौना, घर घर गाओदै आय्यो
आय्यो हुरु हुर आय्यो वो वो! ....

स्वर्ग जाने बाटो तैयार गर्न, हाम्रो निम्ति बलिदान दिन २ 
प्रभु येसु जन्मे बेथ्लेहम गावै म -२
जवै हेर्न अखीअमा,  जवै हेर्न अगु असू  
जवै हेर्न प्रभु येशु लाई, लास्सो ! 
जवै हेर्न अखीअमा,  जवै हेर्न अगु असू  
जवै हेर्न प्रभु येशु लाई!  
येही सुनौना, घर घर नाच्दै आय्यो    
येही सुनौना, घर घर गाओदै आय्यो

आय्यो हुरु हुर आय्यो -२ 
सबैलाई सुनौना, मनैमा गुनौना -२ 
घर घर नाच्दै आय्यो,घर घर गाओदै आय्यो
आय्यो हुरु हुर आय्यो वो वो! ......`
    },
    {
        id: 'nep_15',
        category: 'Nepali',
        number: 15,
        title: 'Bethlehem Gawaima Daudko Shaharaima',
        lyrics: `को. बेथलेहेम गावैंमा दाऊदको शहरैमा (2)
(जन्मिए मुक्तिदाता तिम्रो हाम्रो लागि) (2)

1. मानिसको चोला बोकी आउनुभो’ धर्तीमा,
पापलाई बोकी मर्नुभयो कलवरीको क्रूसैमा (2)
(आफैलाइ रित्याई आज बचाउनुभो’ तिमी हामीलाई) (2)

2. मुक्ति दिने कोही छैन यो पापी संसारमा,
स्वर्गलाने कोही छैन यो पापी जगत्‌मा (2)
(येशू जन्मे धर्तीमा स्वर्ग लान तिमी हामीलाई) (2)`
    },
    {
        id: 'nep_16',
        category: 'Nepali',
        number: 16,
        title: 'Bethlehem Nagarma Daud Ko Sahar Ma',
        lyrics: `बेत्थलेहेम नगरमा दाऊद को सहर मा (2)
{ सुन सुन दीदी बैनी, येसुआई शान्ति दिनालाई
सुन सुन दाजु भाई, येसु आई मुक्ति दिनलाई } (2)

{ गोठाला गौशाला छोडे रा,
ज्योतिषी गांव सहर छोडेर } (2)
{खोलानाला पहर काटेर, आ हा हा हा,
यो मीठो भाका बोकेर } (2)

बेत्थलेहेम …

{ लालुपाते फूलै फूलेर ,
संसार लाई के भन्छ } (2)
{ त्यो नौलो तारा आकास मा, आ हा हा हा
यो चीसो हावाले के भन्छ } (2)

बेत्थलेहेम …`
    },
    {
        id: 'nep_17',
        category: 'Nepali',
        number: 17,
        title: 'Bhedi Goth Charda Ni Charda',
        lyrics: `1. भेड़ी गोठ चर्दा नि चर्दा रात परिगयो
(लौ अब ल्याए गोठैमा गोठालाहरूले) (2)

2. आगोका वरि नि परि गोठाला बसे
(आफ्ना नि आफ्ना खोरैमा भेड़ी है सबै पसे) (2)

3. सबै ठाउँ अँध्यारो हुँदा उज्यालो भयो
(यो ज्योति केको भन्दै नि गोठाला सबै उठे) (2)

4. स्वर्गदूत छेउमा देखि डरले सब कामे
(“नडराऊ, सुन सुसमाचार” भनी है दूतले थामे) (2)

5. गाईको गोठैमा सुन बेथलेहेम गाउँमा
(तारणहार प्रभु जन्मिए गई हेर त्यो ठाउँमा) (2)`
    },
    {
        id: 'nep_18',
        category: 'Nepali',
        number: 18,
        title: 'Hans Khel Gardai Bhanideu Sansar Sabailai',
        lyrics: `को. हाँस-खेल गर्दै भनिदेऊ संसार सबैलाई
धरतीको बोझ उठाइलाने जन्मिए मुक्तिदाता
मानिसको चोला लिएर गरीब गोठैमा (2)

1. गोठालाहरूलाई पहिले दर्शन पठाए पिताले (2)
दूतगण आई भन्न लागे साँझको बेलामा
तारणहार प्रभु जन्मिए दाऊदको शहरमा (2)
गई हेर तिम्रो प्रभुलाई पहिले नजरमा (2)

2. पूर्वको ज्ञानी ज्योतिषी आकाश हेरेर बात गर्थे (2)
साँझको नौलो तारा देखी हर्षले रमाए
राजाहरूका राजा जन्मेको पत्तो लगाए (2)
परमपितालाई मन खोली धन्यवाद चढ़ाए (2)`
    },

    // Wishes Songs
    {
        id: 'wish_1',
        category: 'Wishes',
        number: 1,
        title: 'Feliz Navidad',
        lyrics: `Feliz Navidad
Feliz Navidad
Feliz Navidad
Prospero Ano y Felicidad

We wanna wish you a Merry Christmas
We wanna wish you a Merry Christmas
We wanna wish you a Merry Christmas
From the bottom of our heart

Feliz Navidad
Feliz Navidad
Feliz Navidad
Prospero Ano y Felicidad

Aapko bada din mubaarak ho
Aapko bada din mubaarak ho
Aapko bada din mubarak
Hum ye dil se kehte hain`
    },
    {
        id: 'wish_2',
        category: 'Wishes',
        number: 2,
        title: 'We Wish You a Merry Christmas',
        lyrics: `We wish you a Merry Christmas------3
And Happy New Year

Bada Din Mubarak......3
aur naya saal bhi

Original Version
We wish you a Merry Christmas (x3)
and a Happy New Year.
Good tidings we bring to you and your kin
We wish you a Merry Christmas and a Happy New Year.
Now! bring us some figgy pudding (x3)
and bring some out here.
For we all like figgy pudding (x3)
so bring some out here.
And we won't go until we've got some (x3)
so bring some out here.
It's a season for music (x3)
and a time of good Cheer.`
    }
];

// State
let state = {
    currentCategory: document.querySelector('.pill.active')?.dataset.lang || 'English',
    searchQuery: '',
    fontSize: 1.2, // rem
    isReaderOpen: false
};

let deferredInstallPrompt = null;
let installBannerDismissed = false;
let exitArmed = false;
let exitTimer = null;
let toastTimer = null;

// DOM Elements
const songListEl = document.getElementById('song-list');
const pills = document.querySelectorAll('.pill');
const searchInput = document.getElementById('search-bar');
const readerView = document.getElementById('reader-view');
const backBtn = document.getElementById('back-btn');
const increaseFontBtn = document.getElementById('increase-font');
const decreaseFontBtn = document.getElementById('decrease-font');
const installBanner = document.getElementById('install-banner');
const installBtn = document.getElementById('install-btn');
const installDismissBtn = document.getElementById('install-dismiss-btn');
const appToast = document.getElementById('app-toast');

// Reader Elements
const readerTitle = document.getElementById('reader-title');
const readerNumber = document.getElementById('reader-number');
const readerCategory = document.getElementById('reader-category');
const readerChord = document.getElementById('reader-chord');
const readerLyrics = document.getElementById('reader-lyrics');

// Initialization
function init() {
    renderList();
    setupEventListeners();
    setupInstallPrompt();
    setupBackNavigation();
}

// Event Listeners
function setupEventListeners() {
    // Category Switching
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Update Active Pill
            pills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            // Update State
            state.currentCategory = pill.dataset.lang;

            // Clear Search (Optional UX choice)
            state.searchQuery = '';
            searchInput.value = '';

            renderList();
        });
    });

    // Search
    searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase();
        renderList();
    });

    // Back Button
    backBtn.addEventListener('click', requestCloseReader);

    // Font Size Controls
    increaseFontBtn.addEventListener('click', () => adjustFontSize(0.1));
    decreaseFontBtn.addEventListener('click', () => adjustFontSize(-0.1));
}

// Toast Notification
function showToast(message, duration = 2000) {
    if (!appToast) return;
    appToast.textContent = message;
    appToast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        appToast.classList.add('hidden');
    }, duration);
}

// PWA Install Banner (Web Only)
function isRunningAsPwa() {
    return window.matchMedia('(display-mode: standalone)').matches ||
        window.matchMedia('(display-mode: minimal-ui)').matches ||
        window.matchMedia('(display-mode: fullscreen)').matches ||
        window.navigator.standalone === true ||
        document.referrer.startsWith('android-app://');
}

function updateInstallBannerVisibility() {
    if (!installBanner) return;
    if (isRunningAsPwa() || installBannerDismissed) {
        installBanner.classList.add('hidden');
        document.documentElement.classList.remove('show-install-banner');
    } else {
        installBanner.classList.remove('hidden');
        document.documentElement.classList.add('show-install-banner');
    }
}

function setupInstallPrompt() {
    updateInstallBannerVisibility();

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        updateInstallBannerVisibility();
    });

    window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        installBannerDismissed = true;
        updateInstallBannerVisibility();
    });

    const displayModeQuery = window.matchMedia('(display-mode: standalone)');
    if (displayModeQuery.addEventListener) {
        displayModeQuery.addEventListener('change', updateInstallBannerVisibility);
    }

    if (installBtn) {
        installBtn.addEventListener('click', async () => {
            if (deferredInstallPrompt) {
                deferredInstallPrompt.prompt();
                const { outcome } = await deferredInstallPrompt.userChoice;
                deferredInstallPrompt = null;
                if (outcome === 'accepted') {
                    installBannerDismissed = true;
                    updateInstallBannerVisibility();
                }
                return;
            }

            const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
            if (isIos) {
                showToast('Tap Share and choose "Add to Home Screen" to install.', 4000);
            } else {
                showToast('Use your browser menu to install or add to Home screen.', 4000);
            }
        });
    }

    if (installDismissBtn) {
        installDismissBtn.addEventListener('click', () => {
            installBannerDismissed = true;
            updateInstallBannerVisibility();
        });
    }
}

// Mobile Back Button Handling
function armHomeBackGuard() {
    if (state.isReaderOpen) return;
    if (history.state?.role !== 'guard' && history.state?.role !== 'reader') {
        history.pushState({ view: 'home', role: 'guard' }, '');
    }
}

function disarmExitPrompt() {
    if (!exitArmed) return;
    exitArmed = false;
    clearTimeout(exitTimer);
    if (appToast) {
        appToast.classList.add('hidden');
    }
    armHomeBackGuard();
}

function setupBackNavigation() {
    if (!history.state || !history.state.role) {
        history.replaceState({ view: 'home', role: 'base' }, '');
    }
    armHomeBackGuard();

    const ensureGuardOnInteraction = () => {
        if (exitArmed) {
            disarmExitPrompt();
        } else if (!state.isReaderOpen && history.state?.role === 'base') {
            armHomeBackGuard();
        }
    };

    document.addEventListener('pointerdown', ensureGuardOnInteraction, { passive: true });
    document.addEventListener('keydown', ensureGuardOnInteraction, { passive: true });

    window.addEventListener('popstate', (event) => {
        if (state.isReaderOpen) {
            closeReaderUI();
            armHomeBackGuard();
            return;
        }

        if (event.state?.role === 'base') {
            if (!exitArmed) {
                exitArmed = true;
                showToast('Press back again to exit', 2000);
                clearTimeout(exitTimer);
                exitTimer = setTimeout(() => {
                    exitArmed = false;
                    if (!state.isReaderOpen && history.state?.role === 'base') {
                        armHomeBackGuard();
                    }
                }, 2000);
            }
        }
    });
}

// Rendering
function renderList() {
    songListEl.innerHTML = '';

    // Filter Songs
    const filteredSongs = songs.filter(song => {
        const matchesCategory = song.category === state.currentCategory;
        const matchesSearch = song.title.toLowerCase().includes(state.searchQuery) ||
            song.number.toString().includes(state.searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Render Cards
    if (filteredSongs.length === 0) {
        songListEl.innerHTML = '<p style="text-align:center; color:#7f8c8d; grid-column: 1/-1;">No songs found.</p>';
        return;
    }

    filteredSongs.forEach(song => {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.innerHTML = `
            <div class="song-number">#${song.number}</div>
            <div class="song-title">${song.title}</div>
        `;
        card.addEventListener('click', () => openReader(song));
        songListEl.appendChild(card);
    });
}

// Reader Logic
function openReader(song) {
    readerTitle.textContent = song.title;
    readerNumber.textContent = `#${song.number}`;
    readerCategory.textContent = song.category;
    readerChord.textContent = song.chord ? ` | ${song.chord}` : '';
    readerLyrics.textContent = song.lyrics;

    if (!state.isReaderOpen) {
        armHomeBackGuard();
        history.pushState({ view: 'reader', role: 'reader', songId: song.id }, '');
    }
    state.isReaderOpen = true;

    readerView.classList.remove('hidden');
    // Small timeout to allow display:block to apply before transform
    requestAnimationFrame(() => {
        readerView.classList.add('active');
    });
}

function requestCloseReader() {
    if (!state.isReaderOpen) return;
    if (history.state?.role === 'reader') {
        history.back();
    } else {
        closeReaderUI();
    }
}

function closeReaderUI() {
    state.isReaderOpen = false;
    readerView.classList.remove('active');
    setTimeout(() => {
        if (!state.isReaderOpen) {
            readerView.classList.add('hidden');
        }
    }, 300); // Match transition duration
}

function adjustFontSize(delta) {
    state.fontSize = Math.round((state.fontSize + delta) * 10) / 10;
    // Clamp font size
    if (state.fontSize < 0.8) state.fontSize = 0.8;
    if (state.fontSize > 2.5) state.fontSize = 2.5;

    readerLyrics.style.fontSize = `${state.fontSize}rem`;
}

// Start App
init();

// Register Service Worker for PWA offline support
if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch((err) => {
            console.warn('Service worker registration failed:', err);
        });
    });
}
