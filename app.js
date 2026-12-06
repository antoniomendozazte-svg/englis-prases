const staticPhrases = [
  { id: "how-are-you", category: "basics", categoryName: "Básicas", level: "A1", phrase: "How are you?", translation: "¿Cómo estás?" },
  { id: "fine-thanks", category: "basics", categoryName: "Básicas", level: "A1", phrase: "I'm fine, thanks.", translation: "Estoy bien, gracias." },
  { id: "my-name-is", category: "basics", categoryName: "Básicas", level: "A1", phrase: "My name is Alex.", translation: "Me llamo Alex." },
  { id: "repeat-that", category: "basics", categoryName: "Básicas", level: "A2", phrase: "Could you repeat that?", translation: "¿Podrías repetir eso?" },
  { id: "where-bathroom", category: "travel", categoryName: "Viajes", level: "A1", phrase: "Where is the bathroom?", translation: "¿Dónde está el baño?" },
  { id: "thank-you-help", category: "basics", categoryName: "Básicas", level: "A1", phrase: "Thank you for your help.", translation: "Gracias por tu ayuda." },
];

const levelPhrases = [
  { id: "a2-book-room", level: "A2", phrase: "I'd like to book a room for two nights.", translation: "Me gustaría reservar una habitación por dos noches." },
  { id: "a2-ever-visited", level: "A2", phrase: "Have you ever visited another country?", translation: "¿Has visitado alguna vez otro país?" },
  { id: "a2-try-soup", level: "A2", phrase: "You should try the soup; it's delicious.", translation: "Deberías probar la sopa; está deliciosa." },
  { id: "a2-movie-yet", level: "A2", phrase: "I haven't seen that movie yet.", translation: "Todavía no he visto esa película." },
  { id: "a2-study-abroad", level: "A2", phrase: "She's going to study abroad next year.", translation: "Ella va a estudiar en el extranjero el próximo año." },
  { id: "b1-learning-english", level: "B1", phrase: "I've been learning English for six months.", translation: "Llevo seis meses aprendiendo inglés." },
  { id: "b1-rain-tomorrow", level: "B1", phrase: "If it rains tomorrow, we'll stay at home.", translation: "Si llueve mañana, nos quedaremos en casa." },
  { id: "b1-used-to-walk", level: "B1", phrase: "I used to walk to school when I was a child.", translation: "Solía ir caminando a la escuela cuando era niño." },
  { id: "b1-directions", level: "B1", phrase: "Could you tell me how to get to the train station?", translation: "¿Podrías decirme cómo llegar a la estación de tren?" },
  { id: "b1-homework-yet", level: "B1", phrase: "She hasn't finished her homework yet.", translation: "Ella todavía no ha terminado la tarea." },
  { id: "b1-tired-report", level: "B1", phrase: "Although I was tired, I finished the report.", translation: "Aunque estaba cansado, terminé el informe." },
  { id: "b1-free-time", level: "B1", phrase: "I would travel more if I had more free time.", translation: "Viajaría más si tuviera más tiempo libre." },
  { id: "b2-meeting-started", level: "B2", phrase: "By the time we arrived, the meeting had already started.", translation: "Para cuando llegamos, la reunión ya había empezado." },
  { id: "b2-match-rain", level: "B2", phrase: "Despite the heavy rain, the match went ahead as planned.", translation: "A pesar de la fuerte lluvia, el partido siguió según lo planeado." },
  { id: "b2-proposal-review", level: "B2", phrase: "The proposal will be considered once the committee has reviewed the evidence.", translation: "La propuesta se considerará una vez que el comité haya revisado las pruebas." },
  { id: "b2-root-cause", level: "B2", phrase: "Unless we address the underlying problem, it is likely to happen again.", translation: "A menos que abordemos el problema subyacente, es probable que vuelva a ocurrir." },
  { id: "b2-postpone-launch", level: "B2", phrase: "She suggested postponing the launch until further tests had been completed.", translation: "Sugirió posponer el lanzamiento hasta que se hubieran completado más pruebas." },
  { id: "b2-deadline-budget", level: "B2", phrase: "Not only did the team meet the deadline, but it also stayed within budget.", translation: "El equipo no solo cumplió el plazo, sino que también se mantuvo dentro del presupuesto." },
  { id: "b2-remote-work", level: "B2", phrase: "The findings indicate that remote work can improve employee satisfaction.", translation: "Los hallazgos indican que el trabajo remoto puede mejorar la satisfacción de los empleados." },
  { id: "c1-known-changes", level: "C1", phrase: "Had I known about the changes, I would have revised the proposal.", translation: "Si hubiera sabido de los cambios, habría revisado la propuesta." },
  { id: "c1-argument-access", level: "C1", phrase: "Her argument hinges on the assumption that everyone has equal access to reliable information.", translation: "Su argumento depende de la suposición de que todos tienen el mismo acceso a información fiable." },
  { id: "c1-policy-consequences", level: "C1", phrase: "While the policy may appear effective, its long-term consequences remain unclear.", translation: "Aunque la política pueda parecer eficaz, sus consecuencias a largo plazo siguen sin estar claras." },
  { id: "c1-little-realize", level: "C1", phrase: "Little did we realize how profoundly the decision would affect the community.", translation: "No imaginábamos cuánto afectaría esa decisión a la comunidad." },
  { id: "c1-procedure-complications", level: "C1", phrase: "Far from resolving the issue, the new procedure has introduced additional complications.", translation: "Lejos de resolver el problema, el nuevo procedimiento ha introducido complicaciones adicionales." },
  { id: "c1-report-disparity", level: "C1", phrase: "The report draws attention to a disparity that has largely gone unnoticed.", translation: "El informe señala una desigualdad que en gran medida había pasado desapercibida." },
  { id: "c1-negotiations", level: "C1", phrase: "Provided that all parties agree, the negotiations could resume next week.", translation: "Siempre que todas las partes estén de acuerdo, las negociaciones podrían reanudarse la próxima semana." },
  { id: "c2-consensus-objections", level: "C2", phrase: "Notwithstanding the apparent consensus, several substantive objections remain unresolved.", translation: "A pesar del aparente consenso, varias objeciones sustanciales siguen sin resolverse." },
  { id: "c2-dismiss-findings", level: "C2", phrase: "To dismiss the findings outright would be to overlook the methodological limitations of the study.", translation: "Descartar los hallazgos sin más supondría pasar por alto las limitaciones metodológicas del estudio." },
  { id: "c2-measures-effective", level: "C2", phrase: "The extent to which these measures will prove effective is contingent upon consistent implementation.", translation: "El grado en que estas medidas resulten eficaces dependerá de que se implementen de manera coherente." },
  { id: "c2-technical-disagreement", level: "C2", phrase: "What is ostensibly a technical disagreement is, on closer inspection, a dispute about underlying values.", translation: "Lo que a primera vista parece un desacuerdo técnico, tras un análisis más detenido, es una disputa sobre valores subyacentes." },
  { id: "c2-policy-consequences", level: "C2", phrase: "Rarely has a single policy decision generated such far-reaching and unforeseen consequences.", translation: "Pocas veces una sola decisión política ha generado consecuencias tan amplias e imprevistas." },
  { id: "c2-replicated-findings", level: "C2", phrase: "Had the findings been replicated independently, they might have warranted a more definitive conclusion.", translation: "Si los hallazgos se hubieran replicado de forma independiente, podrían haber justificado una conclusión más concluyente." },
  { id: "c2-initiative-merits", level: "C2", phrase: "Much as we may acknowledge the initiative's merits, it does not follow that its implementation was justified.", translation: "Aunque podamos reconocer los méritos de la iniciativa, no se deduce que su implementación estuviera justificada." },
].map((phrase) => ({ ...phrase, category: "basics", categoryName: "Básicas" }));

const needs = [
  { en: "help", es: "ayuda", category: "basics", categoryName: "Básicas" },
  { en: "some water", es: "agua", category: "food", categoryName: "Comida" },
  { en: "a taxi", es: "un taxi", category: "travel", categoryName: "Viajes" },
  { en: "more time", es: "más tiempo", category: "basics", categoryName: "Básicas" },
  { en: "the address", es: "la dirección", category: "travel", categoryName: "Viajes" },
];

const wants = [
  { en: "some coffee", es: "café", category: "food", categoryName: "Comida" },
  { en: "a table", es: "una mesa", category: "food", categoryName: "Comida" },
  { en: "a ticket", es: "un boleto", category: "travel", categoryName: "Viajes" },
  { en: "some tea", es: "té", category: "food", categoryName: "Comida" },
  { en: "a menu", es: "un menú", category: "food", categoryName: "Comida" },
];

const places = [
  { en: "the hotel", es: "el hotel", category: "travel", categoryName: "Viajes" },
  { en: "the airport", es: "el aeropuerto", category: "travel", categoryName: "Viajes" },
  { en: "the station", es: "la estación", category: "travel", categoryName: "Viajes" },
  { en: "the restaurant", es: "el restaurante", category: "travel", categoryName: "Viajes" },
  { en: "the museum", es: "el museo", category: "travel", categoryName: "Viajes" },
  { en: "the bank", es: "el banco", category: "travel", categoryName: "Viajes" },
];

const actions = [
  { en: "eat", es: "comer", category: "food", categoryName: "Comida" },
  { en: "rest", es: "descansar", category: "basics", categoryName: "Básicas" },
  { en: "call you", es: "llamarte", category: "basics", categoryName: "Básicas" },
  { en: "go home", es: "ir a casa", category: "basics", categoryName: "Básicas" },
  { en: "find a pharmacy", es: "encontrar una farmacia", category: "travel", categoryName: "Viajes" },
];

const subjects = [
  { id: "i", en: "I", needVerb: "need", needTranslation: "Necesito", wantVerb: "want", wantTranslation: "Quiero", be: "am", goTranslation: "Voy" },
  { id: "you", en: "You", needVerb: "need", needTranslation: "Necesitas", wantVerb: "want", wantTranslation: "Quieres", be: "are", goTranslation: "Vas" },
  { id: "we", en: "We", needVerb: "need", needTranslation: "Necesitamos", wantVerb: "want", wantTranslation: "Queremos", be: "are", goTranslation: "Vamos" },
  { id: "they", en: "They", needVerb: "need", needTranslation: "Necesitan", wantVerb: "want", wantTranslation: "Quieren", be: "are", goTranslation: "Van" },
  { id: "he", en: "He", needVerb: "needs", needTranslation: "Él necesita", wantVerb: "wants", wantTranslation: "Él quiere", be: "is", goTranslation: "Él va" },
  { id: "she", en: "She", needVerb: "needs", needTranslation: "Ella necesita", wantVerb: "wants", wantTranslation: "Ella quiere", be: "is", goTranslation: "Ella va" },
];

const colors = [
  { word: "red", meaning: "rojo" },
  { word: "blue", meaning: "azul" },
  { word: "yellow", meaning: "amarillo" },
  { word: "green", meaning: "verde" },
  { word: "orange", meaning: "naranja" },
  { word: "purple", meaning: "morado" },
  { word: "pink", meaning: "rosado" },
  { word: "black", meaning: "negro" },
  { word: "white", meaning: "blanco" },
  { word: "brown", meaning: "café / marrón" },
  { word: "gray", meaning: "gris" },
  { word: "gold", meaning: "dorado" },
  { word: "turquoise", meaning: "turquesa" },
  { word: "cyan", meaning: "cian" },
  { word: "navy blue", meaning: "azul marino" },
  { word: "sky blue", meaning: "azul cielo" },
  { word: "teal", meaning: "verde azulado" },
  { word: "mint green", meaning: "verde menta" },
  { word: "olive green", meaning: "verde oliva" },
  { word: "lime green", meaning: "verde lima" },
  { word: "lavender", meaning: "lavanda" },
  { word: "violet", meaning: "violeta" },
  { word: "indigo", meaning: "índigo" },
  { word: "magenta", meaning: "magenta" },
  { word: "maroon", meaning: "granate" },
  { word: "burgundy", meaning: "burdeos" },
  { word: "beige", meaning: "beige" },
  { word: "cream", meaning: "crema" },
  { word: "silver", meaning: "plateado" },
  { word: "bronze", meaning: "bronce" },
  { word: "peach", meaning: "durazno" },
  { word: "coral", meaning: "coral" },
  { word: "salmon", meaning: "salmón" },
];

const letterNameIPA = {
  A: "eɪ", B: "biː", C: "siː", D: "diː", E: "iː", F: "ɛf", G: "dʒiː",
  H: "eɪtʃ", I: "aɪ", J: "dʒeɪ", K: "keɪ", L: "ɛl", M: "ɛm", N: "ɛn",
  O: "oʊ", P: "piː", Q: "kjuː", R: "ɑr", S: "ɛs", T: "tiː", U: "juː",
  V: "viː", W: "ˈdʌbəl juː", X: "ɛks", Y: "waɪ", Z: "ziː",
};

const letterNameGuide = {
  A: "ei", B: "bii", C: "sii", D: "dii", E: "ii", F: "ef", G: "yii",
  H: "eich", I: "ai", J: "yei", K: "kei", L: "el", M: "em", N: "en",
  O: "ou", P: "pii", Q: "kiu", R: "ar", S: "es", T: "tii", U: "iu",
  V: "vii", W: "dóbol iu", X: "eks", Y: "uai", Z: "zii",
};

const alphabet = Object.keys(letterNameIPA).map((word) => ({
  word,
  pronunciationIPA: letterNameIPA[word],
  meaning: `letra ${word}`,
}));

const vowelsSet = new Set(["A", "E", "I", "O", "U"]);
const consonants = alphabet.filter((item) => !vowelsSet.has(item.word));
const alphabetExamples = [
  { word: "A — apple", pronunciationIPA: "eɪ ˈæpəl", meaning: "A de apple: manzana" },
  { word: "B — book", pronunciationIPA: "biː bʊk", meaning: "B de book: libro" },
  { word: "C — cat", pronunciationIPA: "siː kæt", meaning: "C de cat: gato" },
  { word: "D — dog", pronunciationIPA: "diː dɔɡ", meaning: "D de dog: perro" },
  { word: "E — elephant", pronunciationIPA: "iː ˈɛlɪfənt", meaning: "E de elephant: elefante" },
  { word: "F — fish", pronunciationIPA: "ɛf fɪʃ", meaning: "F de fish: pez" },
  { word: "G — green", pronunciationIPA: "dʒiː ɡriːn", meaning: "G de green: verde" },
  { word: "H — house", pronunciationIPA: "eɪtʃ haʊs", meaning: "H de house: casa" },
  { word: "I — ice", pronunciationIPA: "aɪ aɪs", meaning: "I de ice: hielo" },
  { word: "J — juice", pronunciationIPA: "dʒeɪ dʒuːs", meaning: "J de juice: jugo" },
  { word: "K — kite", pronunciationIPA: "keɪ kaɪt", meaning: "K de kite: cometa" },
  { word: "L — lemon", pronunciationIPA: "ɛl ˈlɛmən", meaning: "L de lemon: limón" },
  { word: "M — moon", pronunciationIPA: "ɛm muːn", meaning: "M de moon: luna" },
  { word: "N — nose", pronunciationIPA: "ɛn noʊz", meaning: "N de nose: nariz" },
  { word: "O — orange", pronunciationIPA: "oʊ ˈɔrɪndʒ", meaning: "O de orange: naranja" },
  { word: "P — pencil", pronunciationIPA: "piː ˈpɛnsəl", meaning: "P de pencil: lápiz" },
  { word: "Q — queen", pronunciationIPA: "kjuː kwiːn", meaning: "Q de queen: reina" },
  { word: "R — red", pronunciationIPA: "ɑr rɛd", meaning: "R de red: rojo" },
  { word: "S — sun", pronunciationIPA: "ɛs sʌn", meaning: "S de sun: sol" },
  { word: "T — table", pronunciationIPA: "tiː ˈteɪbəl", meaning: "T de table: mesa" },
  { word: "U — umbrella", pronunciationIPA: "juː ʌmˈbrɛlə", meaning: "U de umbrella: paraguas" },
  { word: "V — violin", pronunciationIPA: "viː ˌvaɪəˈlɪn", meaning: "V de violin: violín" },
  { word: "W — water", pronunciationIPA: "ˈdʌbəl juː ˈwɔtər", meaning: "W de water: agua" },
  { word: "X — xylophone", pronunciationIPA: "ɛks ˈzaɪləfoʊn", meaning: "X de xylophone: xilófono" },
  { word: "Y — yellow", pronunciationIPA: "waɪ ˈjɛloʊ", meaning: "Y de yellow: amarillo" },
  { word: "Z — zebra", pronunciationIPA: "ziː ˈziːbrə", meaning: "Z de zebra: cebra" },
];

const vowels = [
  { word: "A", pronunciationIPA: letterNameIPA.A, meaning: "vocal A" },
  { word: "E", pronunciationIPA: letterNameIPA.E, meaning: "vocal E" },
  { word: "I", pronunciationIPA: letterNameIPA.I, meaning: "vocal I" },
  { word: "O", pronunciationIPA: letterNameIPA.O, meaning: "vocal O" },
  { word: "U", pronunciationIPA: letterNameIPA.U, meaning: "vocal U" },
];

const numberPairs = [
  ["zero", "cero"], ["one", "uno"], ["two", "dos"], ["three", "tres"],
  ["four", "cuatro"], ["five", "cinco"], ["six", "seis"], ["seven", "siete"],
  ["eight", "ocho"], ["nine", "nueve"], ["ten", "diez"], ["eleven", "once"],
  ["twelve", "doce"], ["thirteen", "trece"], ["fourteen", "catorce"],
  ["fifteen", "quince"], ["sixteen", "dieciséis"], ["seventeen", "diecisiete"],
  ["eighteen", "dieciocho"], ["nineteen", "diecinueve"], ["twenty", "veinte"],
];
const englishUnits = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const spanishUnits = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
const englishTens = { 2: "twenty", 3: "thirty", 4: "forty", 5: "fifty", 6: "sixty", 7: "seventy", 8: "eighty", 9: "ninety" };
const spanishTens = { 3: "treinta", 4: "cuarenta", 5: "cincuenta", 6: "sesenta", 7: "setenta", 8: "ochenta", 9: "noventa" };
const spanishTwenties = ["veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];

for (let value = 21; value < 100; value += 1) {
  const tens = Math.floor(value / 10);
  const units = value % 10;
  const english = `${englishTens[tens]}${units ? `-${englishUnits[units]}` : ""}`;
  const spanish = tens === 2
    ? spanishTwenties[units - 1]
    : `${spanishTens[tens]}${units ? ` y ${spanishUnits[units]}` : ""}`;
  numberPairs.push([english, spanish]);
}

numberPairs.push(["one hundred", "cien"], ["one thousand", "mil"], ["one million", "un millón"]);
const numbers = numberPairs.map(([word, meaning]) => ({ word, meaning }));

function makeGeneratedPhrases() {
  const generated = [];

  for (const subject of subjects) {
    for (const item of needs) {
      generated.push({
        id: `need-${subject.id}-${item.en}`,
        category: item.category,
        categoryName: item.categoryName,
        level: "A1",
        phrase: `${subject.en} ${subject.needVerb} ${item.en}.`,
        translation: `${subject.needTranslation} ${item.es}.`,
      });
    }

    for (const item of wants) {
      generated.push({
        id: `want-${subject.id}-${item.en}`,
        category: item.category,
        categoryName: item.categoryName,
        level: "A1",
        phrase: `${subject.en} ${subject.wantVerb} ${item.en}.`,
        translation: `${subject.wantTranslation} ${item.es}.`,
      });
    }

    for (const item of places) {
      const destination = item.es.startsWith("el ") ? `al ${item.es.slice(3)}` : `a la ${item.es.slice(3)}`;
      generated.push({
        id: `go-${subject.id}-${item.en}`,
        category: item.category,
        categoryName: item.categoryName,
        level: "A2",
        phrase: `${subject.en} ${subject.be} going to ${item.en}.`,
        translation: `${subject.goTranslation} ${destination}.`,
      });
    }

    for (const item of actions) {
      generated.push({
        id: `action-${subject.id}-${item.en}`,
        category: item.category,
        categoryName: item.categoryName,
        level: "A1",
        phrase: `${subject.en} ${subject.needVerb} to ${item.en}.`,
        translation: `${subject.needTranslation} ${item.es}.`,
      });
    }
  }

  return generated;
}

function makeVocabularyCards(topic, items) {
  return items.map((item) => ({
    id: `${topic}-${item.word}`,
    category: topic,
    categoryName: topic,
    phrase: item.word,
    pronunciationIPA: item.pronunciationIPA,
    translation: item.meaning,
  }));
}

const allPhrases = [...staticPhrases, ...makeGeneratedPhrases(), ...levelPhrases];
const vocabularyByTopic = {
  colors: makeVocabularyCards("Colores", colors),
  alphabet: makeVocabularyCards("Alfabeto", alphabet),
  consonants: makeVocabularyCards("Consonantes", consonants),
  letterExamples: makeVocabularyCards("Palabras por letra", alphabetExamples),
  vowels: makeVocabularyCards("Vocales", vowels),
  numbers: makeVocabularyCards("Números", numbers),
};
const modeButtons = [...document.querySelectorAll(".mode-button")];
const cardsView = document.querySelector("#cards-view");
const practiceView = document.querySelector("#practice-view");
const translatorView = document.querySelector("#translator-view");
const topicPicker = document.querySelector("#topic-picker");
const topicFilter = document.querySelector("#topic-filter");
const levelPicker = document.querySelector("#level-picker");
const levelFilter = document.querySelector("#level-filter");
const categoryFilter = document.querySelector("#category-filter");
const categoryFilterContainer = document.querySelector("#phrase-category-filter");
const cardWritten = document.querySelector("#card-written");
const cardPronunciation = document.querySelector("#card-pronunciation");
const cardPronunciationIPA = document.querySelector("#card-pronunciation-ipa");
const cardTranslation = document.querySelector("#card-translation");
const cardCategory = document.querySelector("#card-category");
const cardCount = document.querySelector("#card-count");
const practicePhrase = document.querySelector("#practice-phrase");
const practiceTranslation = document.querySelector("#practice-translation");
const practicePronunciation = document.querySelector("#practice-pronunciation");
const practicePronunciationIPA = document.querySelector("#practice-pronunciation-ipa");
const practicePronunciationIPADetails = document.querySelector("#practice-pronunciation-ipa-details");
const practiceScore = document.querySelector("#practice-score");
const answerInput = document.querySelector("#answer-input");
const answerFeedback = document.querySelector("#answer-feedback");
const toggleEnglish = document.querySelector("#toggle-english");
const toggleTranslation = document.querySelector("#toggle-translation");
const installButton = document.querySelector("#install-button");
const practiceCategory = document.querySelector("#practice-category");
const answerLabel = document.querySelector("#answer-label");
const nextLabel = document.querySelector("#next-label");
const practiceNextLabel = document.querySelector("#practice-next-label");
const spanishInput = document.querySelector("#spanish-input");
const translateResult = document.querySelector("#translate-result");
const translateFeedback = document.querySelector("#translate-feedback");
const translateAnswer = document.querySelector("#translate-answer");
const translatedEnglish = document.querySelector("#translated-english");
const translatedPronunciation = document.querySelector("#translated-pronunciation");
const translatedPronunciationIPA = document.querySelector("#translated-pronunciation-ipa");
const translatedSpeakButton = document.querySelector("#translated-speak");
const translateButton = document.querySelector("#translate-submit");
const translateButtonLabel = document.querySelector("#translate-button-label");

let currentPhrase;
let deferredInstallPrompt;
let practiceCorrectCount = 0;
let practiceAttemptCount = 0;
let currentPhraseAnsweredCorrectly = false;
let pronunciationRequestId = 0;
const pronunciationCache = new Map();
const commonWordIPA = {
  "i'm": "aɪm",
  i: "aɪ",
  am: "æm",
  you: "juː",
  my: "maɪ",
  he: "hiː",
  she: "ʃiː",
  we: "wiː",
  they: "ðeɪ",
  is: "ɪz",
  this: "ðɪs",
  how: "haʊ",
  fine: "faɪn",
  be: "biː",
  with: "wɪð",
  tired: "ˈtaɪɚd",
  thanks: "θæŋks",
  where: "wɛr",
};
const commonSimpleGuide = {
  "i'm": "aim",
  i: "ai",
  am: "am",
  you: "iu",
  my: "mai",
  he: "hii",
  she: "shii",
  we: "ui",
  they: "dhei",
  is: "iz",
  this: "dis",
  how: "hau",
  be: "bi",
  with: "uiz",
  tired: "táierd",
  where: "uer",
  are: "ar",
  to: "tu",
  and: "and",
  of: "av",
  for: "for",
};

function getVisiblePhrases() {
  const topic = topicFilter.value;
  if (topic !== "phrases") return vocabularyByTopic[topic];

  const category = categoryFilter.value;
  const categoryPhrases = category === "all"
    ? allPhrases
    : allPhrases.filter((phrase) => phrase.category === category);
  if (levelFilter.value === "all") return categoryPhrases;
  if (levelFilter.value === "a1-a2") {
    return categoryPhrases.filter((phrase) => phrase.level === "A1" || phrase.level === "A2");
  }
  return categoryPhrases.filter((phrase) => phrase.level.toLowerCase() === levelFilter.value);
}

function choosePhrase() {
  const phrases = getVisiblePhrases();
  const choices = phrases.filter((phrase) => phrase.id !== currentPhrase?.id);
  const pool = choices.length ? choices : phrases;
  currentPhrase = pool[Math.floor(Math.random() * pool.length)];
  renderPhrase();
}

function renderPhrase() {
  if (!currentPhrase) return;

  cardWritten.textContent = currentPhrase.phrase;
  cardPronunciation.textContent = "Consultando pronunciación...";
  cardPronunciationIPA.textContent = "Consultando IPA...";
  cardTranslation.textContent = currentPhrase.translation;
  const isPhraseTopic = topicFilter.value === "phrases";
  const categoryLabel = isPhraseTopic && currentPhrase.level
    ? `${currentPhrase.categoryName} · ${currentPhrase.level}`
    : currentPhrase.categoryName;
  cardCategory.textContent = categoryLabel;
  cardCount.textContent = `${getVisiblePhrases().length} ${isPhraseTopic ? "frases" : "elementos"} disponibles`;
  practicePhrase.textContent = currentPhrase.phrase;
  practiceTranslation.textContent = currentPhrase.translation;
  practicePronunciation.querySelector("strong").textContent = "Consultando el diccionario...";
  practicePronunciationIPA.textContent = "Consultando IPA...";
  practiceCategory.textContent = categoryLabel;
  answerLabel.textContent = isPhraseTopic ? "Escribe la frase en inglés" : "Escribe en inglés";
  nextLabel.textContent = `Siguiente ${isPhraseTopic ? "frase" : "tarjeta"}`;
  practiceNextLabel.textContent = `Cambiar ${isPhraseTopic ? "frase" : "tarjeta"}`;
  answerInput.value = "";
  answerFeedback.textContent = "";
  answerFeedback.className = "feedback";
  currentPhraseAnsweredCorrectly = false;
  showAnswer("english", false);
  showAnswer("translation", true);
  updatePhrasePronunciation(currentPhrase);
}

async function updatePhrasePronunciation(phrase) {
  const requestId = ++pronunciationRequestId;
  try {
    const pronunciation = await makePronunciationGuide(phrase.phrase, phrase.pronunciationIPA);
    if (requestId !== pronunciationRequestId) return;

    const guide = pronunciation.guide || "No disponible; verifica tu conexión.";
    cardPronunciation.textContent = pronunciation.isComplete ? guide : `${guide} (incompleta)`;
    cardPronunciationIPA.textContent = pronunciation.ipa || "No disponible; verifica tu conexión.";
    practicePronunciation.querySelector("strong").textContent = pronunciation.isComplete ? guide : `${guide} (incompleta)`;
    practicePronunciationIPA.textContent = pronunciation.ipa || "No disponible; verifica tu conexión.";
  } catch (error) {
    if (requestId !== pronunciationRequestId) return;
    console.error("No se pudo obtener la pronunciación IPA:", error);
    cardPronunciation.textContent = "No disponible; verifica tu conexión.";
    practicePronunciation.querySelector("strong").textContent = "No disponible; verifica tu conexión.";
    cardPronunciationIPA.textContent = "No disponible; verifica tu conexión.";
    practicePronunciationIPA.textContent = "No disponible; verifica tu conexión.";
  }
}

function showAnswer(kind, visible) {
  const isEnglish = kind === "english";
  const element = isEnglish ? practicePhrase : practiceTranslation;
  const button = isEnglish ? toggleEnglish : toggleTranslation;
  const hidden = !visible;
  element.classList.toggle("is-hidden-answer", hidden);
  if (isEnglish) {
    practicePronunciation.hidden = hidden;
    practicePronunciation.classList.toggle("is-hidden-answer", hidden);
    practicePronunciationIPADetails.hidden = hidden;
  }
  button.setAttribute("aria-pressed", String(hidden));
  button.textContent = `${hidden ? "Mostrar" : "Ocultar"} ${isEnglish ? "inglés" : "traducción"}`;
}

function setMode(mode) {
  const showPractice = mode === "practice";
  const showTranslator = mode === "translator";
  cardsView.hidden = showPractice || showTranslator;
  practiceView.hidden = !showPractice;
  translatorView.hidden = !showTranslator;
  topicPicker.hidden = showTranslator;
  levelPicker.hidden = showTranslator || topicFilter.value !== "phrases";
  modeButtons.forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function normalizeAnswer(value) {
  return value.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeSpanish(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const translationAliases = {
  "como estas tu": "como estas",
};

function stripIPABrackets(ipa) {
  return ipa.trim().replace(/^[/\[]/, "").replace(/[/\]]$/, "");
}

function ipaToSpanishGuide(ipa, word) {
  const key = word.toLowerCase().replace("’", "'");
  if (commonSimpleGuide[key]) return commonSimpleGuide[key];

  const marker = "*";
  const simple = stripIPABrackets(ipa)
    .toLowerCase()
    .replace(/ˈ/g, marker)
    .replace(/ˌ/g, "")
    .replace(/[.·]/g, "")
    .replace(/[()[\]]/g, "")
    .replace(/tʃ/g, "ch")
    .replace(/dʒ/g, "~")
    .replace(/θ/g, "`")
    .replace(/ð/g, "^")
    .replace(/ʃ/g, "sh")
    .replace(/ʒ/g, "zh")
    .replace(/ŋ/g, "ng")
    .replace(/ɹ/g, "r")
    .replace(/ɡ/g, "g")
    .replace(/ɾ/g, "r")
    .replace(/ɚ|ɝ|ɜː?/g, "er")
    .replace(/iː/g, "ii")
    .replace(/uː/g, "uu")
    .replace(/ɑː?/g, "a")
    .replace(/ɔː?/g, "o")
    .replace(/əʊ|oʊ/g, "ou")
    .replace(/eɪ/g, "ei")
    .replace(/aɪ/g, "ai")
    .replace(/aʊ/g, "au")
    .replace(/ɔɪ/g, "oi")
    .replace(/ɛə/g, "er")
    .replace(/ɪə/g, "ia")
    .replace(/ʊə/g, "ua")
    .replace(/æ|ʌ|ə|ɐ/g, "a")
    .replace(/ɒ|ɔ/g, "o")
    .replace(/ɛ/g, "e")
    .replace(/ɪ/g, "i")
    .replace(/ʊ/g, "u")
    .replace(/w/g, "u")
    .replace(/j/g, "y")
    .replace(/h/g, "j")
    .replace(/~/g, "y")
    .replace(/`/g, "th")
    .replace(/\^/g, "dh")
    .replace(/[ː~`^]/g, "")
    .replace(/[^a-z *-]/g, "")
    .trim();
  const stressMarker = simple.indexOf(marker);
  if (stressMarker < 0) return simple;

  const vowelOffset = simple.slice(stressMarker + marker.length).search(/[aeiou]/);
  if (vowelOffset < 0) return simple.replace(marker, "");

  const vowelIndex = stressMarker + marker.length + vowelOffset;
  const stressedVowels = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };
  return `${simple.slice(0, stressMarker)}${simple.slice(stressMarker + marker.length, vowelIndex)}${stressedVowels[simple[vowelIndex]]}${simple.slice(vowelIndex + 1)}`;
}

async function translateWithMyMemory(text) {
  const url = new URL("https://api.mymemory.translated.net/get");
  url.searchParams.set("q", text);
  url.searchParams.set("langpair", "es|en");
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`El servicio de traducción respondió con el estado ${response.status}.`);
  }

  const data = await response.json();
  const reliableMatch = data.matches
    ?.filter((match) =>
      Number(match.quality) >= 70
      && typeof match.translation === "string"
      && normalizeSpanish(match.segment || "") === normalizeSpanish(text),
    )
    .sort((first, second) =>
      Number(second.quality) - Number(first.quality) || Number(second.match) - Number(first.match),
    )[0];
  const translatedText = reliableMatch?.translation.trim().replace(/^[-–—]\s*/, "")
    || data.responseData?.translatedText?.trim();
  if (Number(data.responseStatus) !== 200 || data.quotaFinished || !translatedText) {
    throw new Error(data.responseDetails || "El servicio no devolvió una traducción.");
  }
  return translatedText;
}

async function translateWithGoogle(text) {
  const url = new URL("https://translate.googleapis.com/translate_a/single");
  url.searchParams.set("client", "gtx");
  url.searchParams.set("sl", "es");
  url.searchParams.set("tl", "en");
  url.searchParams.set("dt", "t");
  url.searchParams.set("q", text);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`El servicio alternativo respondió con el estado ${response.status}.`);
  }

  const data = await response.json();
  const translatedText = data[0]?.map((segment) => segment[0] || "").join("").trim();
  if (!translatedText) {
    throw new Error("El servicio alternativo no devolvió una traducción.");
  }
  return translatedText;
}

async function translateOnline(text) {
  try {
    return await translateWithMyMemory(text);
  } catch (primaryError) {
    try {
      return await translateWithGoogle(text);
    } catch (fallbackError) {
      throw new Error(
        `No respondieron los servicios de traducción. MyMemory: ${primaryError.message}. Alternativo: ${fallbackError.message}`,
      );
    }
  }
}

async function getWordIPA(word) {
  const key = word.toLowerCase().replace("’", "'");
  if (commonWordIPA[key]) return commonWordIPA[key];
  if (pronunciationCache.has(key)) return pronunciationCache.get(key);

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(key)}`);
    if (!response.ok) {
      pronunciationCache.set(key, null);
      return null;
    }
    const entries = await response.json();
    for (const entry of entries) {
      const phonetics = entry.phonetics || [];
      const americanPhonetic = phonetics.find((item) =>
        item.text && (item.audio?.includes("-us.") || item.audio?.includes("/us/")),
      )?.text;
      const phonetic = americanPhonetic || phonetics.find((item) => item.text)?.text || entry.phonetic;
      if (phonetic) {
        pronunciationCache.set(key, phonetic);
        return phonetic;
      }
    }
    pronunciationCache.set(key, null);
    return null;
  } catch {
    pronunciationCache.set(key, null);
    return null;
  }
}

async function getContextualWordIPA(word, nextWord) {
  const key = word.toLowerCase().replace("’", "'");
  if (key === "a") return "ə";
  if (key === "an") return "ən";
  if (key === "to") return "tə";
  if (key === "and") return "ənd";
  if (key === "of") return "əv";
  if (key === "for") return "fər";
  if (key === "are") return "ər";
  if (key === "the") return /^[aeiou]/i.test(nextWord || "") ? "ði" : "ðə";
  return getWordIPA(key);
}

async function makePronunciationGuide(text, knownIPA) {
  if (knownIPA) {
    const word = text.toUpperCase();
    return {
      guide: letterNameGuide[word] || ipaToSpanishGuide(knownIPA, word),
      ipa: `/${knownIPA}/`,
      isComplete: true,
    };
  }

  const contractions = {
    "i'm": ["I'm"],
    "you're": ["you're"],
    "we're": ["we're"],
    "they're": ["they're"],
    "he's": ["he's"],
    "she's": ["she's"],
    "it's": ["it's"],
    "that's": ["that's"],
    "don't": ["do", "not"],
    "doesn't": ["does", "not"],
    "can't": ["can", "not"],
    "couldn't": ["could", "not"],
    "isn't": ["is", "not"],
    "aren't": ["are", "not"],
    "won't": ["will", "not"],
  };
  const tokens = text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || [];
  const words = tokens.flatMap((word) => contractions[word.toLowerCase()] || [word]);
  const transcriptions = [];

  for (let index = 0; index < words.length; index += 5) {
    const batch = words.slice(index, index + 5);
    const pronunciations = await Promise.all(batch.map((word, batchIndex) => {
      const nextWord = words[index + batchIndex + 1];
      return getContextualWordIPA(word, nextWord);
    }));
    transcriptions.push(...pronunciations);
  }

  const missingWords = transcriptions.filter((ipa) => !ipa);
  const guideText = words.map((word, index) => transcriptions[index]
    ? ipaToSpanishGuide(transcriptions[index], word)
    : "?").join(" ");
  const guide = /^[A-Z]/.test(text) ? guideText.charAt(0).toUpperCase() + guideText.slice(1) : guideText;
  const ipa = transcriptions.map((item) => item ? stripIPABrackets(item) : "?").join(" ");

  return {
    guide,
    ipa: ipa ? `/${ipa}/` : "",
    isComplete: missingWords.length === 0 && words.length > 0,
  };
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

document.querySelector("#next-button").addEventListener("click", choosePhrase);
document.querySelector("#practice-next-button").addEventListener("click", choosePhrase);
categoryFilter.addEventListener("change", choosePhrase);
levelFilter.addEventListener("change", choosePhrase);
topicFilter.addEventListener("change", () => {
  const isPhraseTopic = topicFilter.value === "phrases";
  categoryFilterContainer.hidden = !isPhraseTopic;
  levelPicker.hidden = !isPhraseTopic;
  choosePhrase();
});

toggleEnglish.addEventListener("click", () => {
  showAnswer("english", toggleEnglish.getAttribute("aria-pressed") === "true");
});

toggleTranslation.addEventListener("click", () => {
  showAnswer("translation", toggleTranslation.getAttribute("aria-pressed") === "true");
});

document.querySelector("#answer-form").addEventListener("submit", (event) => {
  event.preventDefault();
  practiceAttemptCount += 1;
  const correct = normalizeAnswer(answerInput.value) === normalizeAnswer(currentPhrase.phrase);
  if (correct && !currentPhraseAnsweredCorrectly) {
    practiceCorrectCount += 1;
    currentPhraseAnsweredCorrectly = true;
  }
  practiceScore.textContent = `Aciertos: ${practiceCorrectCount} · Intentos: ${practiceAttemptCount}`;
  answerFeedback.textContent = correct
    ? "¡Correcto! Puedes revelar la pronunciación o cambiar de tarjeta."
    : "Aún no coincide. Inténtalo otra vez; las mayúsculas y la puntuación no importan.";
  answerFeedback.className = `feedback ${correct ? "is-correct" : "is-incorrect"}`;
});

document.querySelector("#translate-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  translateResult.hidden = false;
  translateAnswer.hidden = true;
  translateFeedback.textContent = "Buscando traducción...";
  translateFeedback.className = "feedback";
  translateButton.disabled = true;
  translateButtonLabel.textContent = "Traduciendo...";

  const runTranslation = async () => {
    try {
      const input = normalizeSpanish(spanishInput.value);
      const canonicalInput = translationAliases[input] || input;
      const entries = [...allPhrases, ...Object.values(vocabularyByTopic).flat()];
      const match = entries.find((entry) => normalizeSpanish(entry.translation) === canonicalInput);

      if (match) {
        const pronunciation = await makePronunciationGuide(match.phrase, match.pronunciationIPA);
        translatedEnglish.textContent = match.phrase;
        translatedPronunciation.textContent = pronunciation.guide || "No disponible; verifica tu conexión.";
        translatedPronunciationIPA.textContent = pronunciation.ipa || "No disponible; verifica tu conexión.";
        translateFeedback.textContent = pronunciation.isComplete
          ? "Traducción del catálogo local. Guía de pronunciación:"
          : "Traducción del catálogo local. Guía incompleta; ? indica palabras no encontradas:";
        translateFeedback.className = "feedback is-correct";
        translateAnswer.hidden = false;
        return;
      }

      const translated = await translateOnline(spanishInput.value.trim());
      const pronunciation = await makePronunciationGuide(translated);
      translatedEnglish.textContent = translated;
      translatedPronunciation.textContent = pronunciation.guide || "No disponible; verifica tu conexión.";
      translatedPronunciationIPA.textContent = pronunciation.ipa || "No disponible; verifica tu conexión.";
      translateFeedback.textContent = pronunciation.isComplete
        ? "Traducción online. Guía de pronunciación:"
        : "Traducción online. Guía incompleta; ? indica palabras no encontradas:";
      translateFeedback.className = "feedback is-correct";
      translateAnswer.hidden = false;
    } catch (error) {
      translateFeedback.textContent = `No se pudo completar la traducción. Revisa tu conexión e inténtalo de nuevo. ${error.message}`;
      translateFeedback.className = "feedback is-incorrect";
    } finally {
      translateButton.disabled = false;
      translateButtonLabel.textContent = "Traducir";
    }
  };

  runTranslation();
});

translatedSpeakButton.addEventListener("click", () => {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    translateFeedback.textContent = "Este navegador no permite reproducir voz. Prueba con otro navegador.";
    translateFeedback.className = "feedback is-incorrect";
    return;
  }

  const utterance = new SpeechSynthesisUtterance(translatedEnglish.textContent);
  utterance.lang = "en-US";
  utterance.rate = 0.88;
  const voices = window.speechSynthesis.getVoices();
  utterance.voice = voices.find((voice) => /^en-US$/i.test(voice.lang))
    || voices.find((voice) => /^en/i.test(voice.lang))
    || null;
  utterance.onerror = (event) => {
    if (event.error === "canceled" || event.error === "interrupted") return;
    translateFeedback.textContent = "No se pudo reproducir la pronunciación en este dispositivo.";
    translateFeedback.className = "feedback is-incorrect";
  };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
});

choosePhrase();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("No se pudo activar el modo sin conexión:", error);
    });
  });
}
