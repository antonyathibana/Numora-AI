export let lang = 0;
export const codes = ["en", "ta", "ta-Latn"];
export const languages = ["English", "தமிழ்", "Tanglish"];
export function setLang(n: number) {
  lang = n;
  document.documentElement.lang = codes[n];
}
export const t = (s: string) => s.split("|")[lang] || s.split("|")[0];
export const disclaimer =
  "Numerology is a traditional belief system. Results are intended for entertainment and self-reflection and are not scientifically proven predictions of future events.|எண் கணிதம் ஒரு பாரம்பரிய நம்பிக்கை. இந்தப் பலன்கள் பொழுதுபோக்கிற்கும் சுய சிந்தனைக்கும் மட்டுமே. எதிர்காலத்தை அறிவியல் முறையில் கணிப்பதில்லை.|Numerology oru paarambariya nambikkai. Indha readings pozhudhupokkukkum suyama yosikkavum mattum. Idhu ariviyal reethiyaana future prediction illai.";
export const tools = [
  [
    "numerology-calculator",
    "Personal Reading|தனிப்பட்ட பலன்|Unga Reading",
    "Explore your life path and core numbers.|உங்கள் வாழ்க்கைப் பாதை, முக்கிய எண்களை அறியுங்கள்.|Unga life path matrum mukkiya engalai paarunga.",
  ],
  [
    "name-correction",
    "Name Correction|பெயர் மாற்றம்|Peyar Maatram",
    "Compare spellings of your name.|பெயரின் எழுத்து மாற்றங்களை ஒப்பிடுங்கள்.|Unga peyar spellings-ai compare pannunga.",
  ],
  [
    "business-names",
    "Business Names|தொழில் பெயர்கள்|Business Peyargal",
    "Find a name for your next venture.|உங்கள் தொழிலுக்குப் பெயரைத் தேர்ந்தெடுங்கள்.|Unga thozhilukku peyar thedunga.",
  ],
  [
    "baby-names",
    "Baby Names|குழந்தைப் பெயர்கள்|Kuzhandhai Peyargal",
    "Find a meaningful Tamil name.|அர்த்தமுள்ள தமிழ்ப் பெயரைத் தேடுங்கள்.|Arthamulla Tamil peyar thedunga.",
  ],
  [
    "compatibility",
    "Compatibility|பொருத்தம்|Porutham",
    "Explore the bond between two people.|இருவரின் எண்ணியல் தொடர்பை அறியுங்கள்.|Rendu perin en porutham paarunga.",
  ],
  [
    "daily-numerology",
    "Daily Reading|இன்றைய பலன்|Indraiya Reading",
    "Get a reflection for today.|இன்றைய சிந்தனையைப் பாருங்கள்.|Innaikku oru sindhanai.",
  ],
];
export const labels = {
  life: "Life Path|வாழ்க்கைப் பாதை|Vaazhkai Paadhai",
  birth: "Birth Number|பிறப்பு எண்|Pirappu En",
  expression: "Destiny / Expression|விதி எண்|Vidhi En",
  soul: "Soul Urge|உள் விருப்பம்|Ull Viruppam",
  personality: "Personality|ஆளுமை|Aalumai",
  name: "Name Number|பெயர் எண்|Peyar En",
  year: "Personal Year|ஆண்டு எண்|Varuda En",
  month: "Personal Month|மாத எண்|Maadha En",
  day: "Personal Day|நாள் எண்|Naal En",
};
export const meanings: Record<number, string[]> = {
  0: [
    "No matching letters|பொருந்தும் எழுத்து இல்லை|Ezhuthugal illai",
    "No number applies.|எண் இல்லை.|En illai.",
    "",
  ],
  1: [
    "Initiative|முன்முயற்சி|Muyarchi",
    "You may enjoy starting things. Leave space for a second opinion.|புதிதாகத் தொடங்குவது பிடிக்கலாம். பிறர் கருத்துக்கும் இடம் கொடுங்கள்.|Pudhusa thodanga pidikkalaam. Matravanga karuthukkum idam kudunga.",
    "What could you begin in ten minutes?|பத்து நிமிடத்தில் எதைத் தொடங்கலாம்?|Pathu nimishathula edhai aarambikkalaam?",
  ],
  2: [
    "Cooperation|ஒத்துழைப்பு|Otthuzhaippu",
    "Listening can be a strength. Say what you need as well.|கேட்பது உங்கள் பலமாக இருக்கலாம். உங்கள் தேவையையும் சொல்லுங்கள்.|Kekkuradhu unga balam. Unga thevaiyaiyum sollunga.",
    "Who would bring a different perspective?|யார் வேறொரு பார்வையைத் தருவார்?|Yaar vera paarvai kuduppaanga?",
  ],
  3: [
    "Expression|வெளிப்பாடு|Velippaadu",
    "Sharing ideas may come naturally. Finish one before chasing the next.|கருத்துகளைப் பகிர்வது எளிதாக இருக்கலாம். அடுத்ததைத் தொடங்கும் முன் ஒன்றை முடியுங்கள்.|Ideas share pannuvathu easy. Adutha idea munnaadi onna mudinga.",
    "What would you love to write or say?|எதை எழுத அல்லது சொல்ல விரும்புகிறீர்கள்?|Edhai ezhudha illa solla viruppam?",
  ],
  4: [
    "Structure|ஒழுங்கு|Ozhungu",
    "Steady routines can help. Keep a little space for surprises.|தொடர்ச்சியான பழக்கங்கள் உதவும். மாற்றத்திற்கும் இடம் கொடுங்கள்.|Ozhungaana pazhakkam udhavum. Maatrathukkum idam vainga.",
    "Which small routine would make tomorrow easier?|எந்தச் சிறு பழக்கம் நாளையை எளிதாக்கும்?|Endha pazhakkam naalaikku udhavum?",
  ],
  5: [
    "Discovery|புதிய அனுபவம்|Pudhu Anubavam",
    "Curiosity can open doors. Test a small change before a large one.|ஆர்வம் புதிய வழிகளைக் காட்டலாம். முதலில் சிறிய மாற்றத்தை முயலுங்கள்.|Aarvam pudhu vazhi kaattalaam. Mudhalil siriya maatram muyalunga.",
    "What could you try a different way?|எதை வேறு விதமாக முயலலாம்?|Edhai vera maadhiri try pannalaam?",
  ],
  6: [
    "Care|அக்கறை|Akkarai",
    "Taking care of others may feel rewarding. Protect time for yourself too.|பிறருக்கு உதவுவது மகிழ்ச்சி தரலாம். உங்களுக்கும் நேரம் ஒதுக்குங்கள்.|Matravangalukku udhavina sandhosham. Ungalukkum neram vainga.",
    "Where would a kind boundary help?|எங்கு அன்பாக ஒரு வரம்பை வைக்கலாம்?|Enga anba oru limit vaikkalaam?",
  ],
  7: [
    "Reflection|ஆழ்ந்த சிந்தனை|Sindhanai",
    "Quiet study may suit you. Share a discovery with someone you trust.|அமைதியான ஆய்வு பிடிக்கலாம். அறிந்ததை நம்பிக்கையானவருடன் பகிருங்கள்.|Amaidhiya padikka pidikkalaam. Kathadhai oruthar kitta share pannunga.",
    "Which question deserves a closer look?|எந்தக் கேள்வியை ஆழமாக ஆராயலாம்?|Endha kelviyai aazhama yosikkalaam?",
  ],
  8: [
    "Stewardship|நிர்வாகம்|Nirvaagam",
    "Organising resources may feel satisfying. Define success beyond money.|வளங்களை நிர்வகிப்பது பிடிக்கலாம். பணத்தைக் கடந்து வெற்றியை வரையறுங்கள்.|Vala nirvaagam pidikkalaam. Panathai thaandi vetriyai yosiyunga.",
    "What deserves more of your time?|எதற்கு மேலும் நேரம் ஒதுக்க வேண்டும்?|Edhukku innum neram kudukkanum?",
  ],
  9: [
    "Compassion|கருணை|Karunai",
    "You may see the bigger picture. Let yourself finish an old commitment.|பெரிய இலக்கைக் காணலாம். பழைய பொறுப்பு ஒன்றை முடிக்க முயலுங்கள்.|Periya ilakkai paarkkalaam. Pazhaya velai onna mudinga.",
    "What are you ready to let go of?|எதை விடத் தயாராக இருக்கிறீர்கள்?|Edhai vidalaamnu ninaikkireenga?",
  ],
  11: [
    "Insight|உள்ளுணர்வு|Ullunarvu",
    "Notice your hunches and check them against facts.|உள்ளுணர்வைக் கவனித்து உண்மைகளுடன் சரிபாருங்கள்.|Ullunarvai unmaigaloda check pannunga.",
    "Which idea could you test today?|இன்று எந்த யோசனையைச் சோதிக்கலாம்?|Innaikku endha idea test pannalaam?",
  ],
  22: [
    "Building|உருவாக்கம்|Uruvaakkam",
    "Ambitious plans benefit from small, repeatable steps.|பெரிய திட்டங்களுக்கு சிறு தொடர் முயற்சிகள் உதவும்.|Periya plan-ku chinna muyarchigal udhavum.",
    "What could become a first draft?|எதற்கு முதல் வரைவை உருவாக்கலாம்?|Edhukku first draft seyyalaam?",
  ],
  33: [
    "Mentoring|வழிகாட்டல்|Vazhikaattal",
    "Teaching can feel meaningful. Ask before offering advice.|கற்றுத் தருவது நிறைவளிக்கலாம். அறிவுரை வழங்கும் முன் கேளுங்கள்.|Kaththu tharuvathu pidikkalaam. Advice kudukka munnaadi kelunga.",
    "What skill could you pass on?|எந்தத் திறனை மற்றவருக்குக் கற்றுத் தரலாம்?|Endha skill-ai solli kudukkalaam?",
  ],
};
export const theme = (n: number) => t(meanings[n][0]);
export const reflect = (n: number) => t(meanings[n][1]);
export const question = (n: number) => t(meanings[n][2]);
export const faq = [
  [
    "Can numbers predict my future?|எண்கள் எதிர்காலத்தைக் கணிக்குமா?|Engalaal future solla mudiyuma?",
    disclaimer,
  ],
  [
    "Should I change my name?|என் பெயரை மாற்ற வேண்டுமா?|En peyarai maathanuma?",
    "No spelling is wrong. Use the comparison to explore the sound, meaning and personal value of your options. A different number cannot guarantee a different outcome.|தவறான பெயர் என்று எதுவும் இல்லை. ஒலி, பொருள், உங்களது விருப்பம் ஆகியவற்றைக் கவனியுங்கள். எண் மாறினால் வெற்றி உறுதி எனக் கூற முடியாது.|Thappana peyar nu edhuvum illai. Artham, osai, viruppathai paarunga. En maarina vetri nichayam illa.",
  ],
  [
    "Can I use my Tamil name?|தமிழ்ப் பெயரைப் பயன்படுத்தலாமா?|Tamil peyar use pannalaama?",
    "Yes. Enter it in Tamil, then confirm your usual English spelling. The calculator uses those Latin letters. For example, Nila and Nilaa give different totals for நிலா.|ஆம். தமிழில் பெயரை உள்ளிட்டு ஆங்கில எழுத்துகளை உறுதிசெய்யுங்கள். நிலா என்பதற்கு Nila, Nilaa ஆகியவற்றின் கூட்டுத் தொகை மாறும்.|Aama. Tamil-la type panni unga English spelling confirm pannunga. Nila, Nilaa rendukkum total maarum.",
  ],
  [
    "Is my reading saved?|என் பலன் சேமிக்கப்படுமா?|Reading save aaguma?",
    "Calculations run in this browser. Closing or refreshing the page clears form details, your shortlist and guided chat. Only share what you are comfortable making public.|கணக்கீடுகள் உங்கள் உலாவியில் நடக்கும். பக்கத்தை மூடினாலோ புதுப்பித்தாலோ விவரங்கள், பட்டியல், உரையாடல் நீங்கும்.|Kanakku browser-la nadakkum. Refresh pannina details, shortlist, chat ellaam clear aagum.",
  ],
];
export const guides = [
  [
    "life-path",
    "How to calculate a Life Path Number|வாழ்க்கைப் பாதை எண்ணைக் கணிப்பது எப்படி?|Life Path Number eppadi kanakkidanum?",
    "Add all the digits of the birth date. For 14 May 1996, the sum is 1 + 4 + 0 + 5 + 1 + 9 + 9 + 6 = 35, then 3 + 5 = 8. The birth number uses just the day, so 14 becomes 5.|பிறந்த தேதியின் எல்லா இலக்கங்களையும் கூட்டுங்கள். 14 மே 1996 என்றால் 1 + 4 + 0 + 5 + 1 + 9 + 9 + 6 = 35. பிறகு 3 + 5 = 8. பிறப்பு எண்ணுக்கு நாளை மட்டும் கூட்டுங்கள். 14 என்றால் 5.|Pirandha thethiyin ella digits-aiyum koottunga. 14 May 1996-ku total 35. 3 + 5 = 8. Birth number-ku naal mattum. 14-na 5.",
    "We use a straight digit sum. In Pythagorean mode we keep 11, 22 and 33 at each completed reduction. In Chaldean mode we show the compound total and reduce to a single digit. Other traditions may group the digits differently.|பித்தகோரஸ் முறையில் 11, 22, 33 ஆகிய எண்களைத் தக்க வைக்கிறோம். கால்டியன் முறையில் மொத்தத்தைக் காட்டி ஒற்றை இலக்கமாகக் குறைக்கிறோம்.|Pythagorean-la 11, 22, 33 vandhaal niruthuvom. Chaldean-la total kaatti single digit varai koottuvom.",
  ],
  [
    "name-numbers",
    "Two ways to read a name|பெயரைக் கணிக்கும் இரு முறைகள்|Peyar kanakkida rendu muraigal",
    "In Pythagorean numerology, letters repeat from 1 to 9. Chaldean tables group letters differently and assign no letter to 9. ARUN totals 18 (9) in Pythagorean and 14 (5) in Chaldean.|பித்தகோரஸ் முறையில் 1 முதல் 9 வரை எண்கள் மீண்டும் வரும். கால்டியன் முறையில் 9க்கு எழுத்து இல்லை. ARUN என்பதற்கு 18 (9) மற்றும் 14 (5) கிடைக்கும்.|Pythagorean-la 1 mudhal 9 varai. Chaldean-la 9-ku ezhuthu illai. ARUN-ku 18 (9), 14 (5) kidaikkum.",
    "We count initials, ignore spaces and punctuation, and strip Latin accents. A, E, I, O, U count towards Soul Urge. All remaining letters, including Y, count towards Personality. Expression and Name Number both use the full spelling here. These are our display conventions for both tables.|முதலெழுத்தையும் சேர்ப்போம். இடைவெளி, நிறுத்தற்குறிகளை விடுவோம். A E I O U உள் விருப்பத்திற்கு. Y உட்பட மற்றவை ஆளுமைக்கு. முழுப் பெயரே விதி எண்ணுக்கும் பெயர் எண்ணுக்கும் அடிப்படை.|Initial-um serppom. Space, punctuation vittuviduvom. A E I O U Soul Urge-ku. Y utpada mattravai Personality-ku. Full spelling Expression-kum Name Number-kum.",
  ],
  [
    "personal-year",
    "Your year, month and day|உங்கள் ஆண்டு, மாதம், நாள்|Unga varudam, maadham, naal",
    "For your personal year, add the digits of your birth month and day to the digits of the current year. We use January through December. Add each calendar month number to the reduced year value to find a month number, then add the day of the month for your daily reading.|பிறந்த மாதம், நாள் மற்றும் நடப்பு ஆண்டின் இலக்கங்களைக் கூட்டுங்கள். கிடைத்த ஆண்டு எண்ணுடன் மாத எண்ணைச் சேர்த்துக் குறையுங்கள். அதனுடன் இன்றைய தேதியைச் சேர்த்துக் குறையுங்கள்.|Pirandha maadham, naal, current year digits-ai koottunga. Reduced year-oda month-ai serthu kurainga. Adhoda indraiya day serthu kurainga.",
    "Try using a theme as a journaling prompt. If a month suggests expression, choose one message you want to send. At the end of the month, review what you actually did.|மாதத்தின் கருத்தை நாட்குறிப்புக்குப் பயன்படுத்தலாம். வெளிப்பாடு என வந்தால் ஒரு செய்தியை எழுதுங்கள். மாத இறுதியில் செய்ததைப் பாருங்கள்.|Maadha theme-ai diary-la ezhudhunga. Expression endraal oru message ezhudhunga. Month end-la enna senjeenganu paarunga.",
  ],
];
