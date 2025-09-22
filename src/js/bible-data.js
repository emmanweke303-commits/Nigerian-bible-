/**
 * Nigerian Bible App - Bible Data
 * This file contains the structure and sample data for Bible content in multiple languages
 */

// Bible books data structure
const bibleBooks = {
    oldTestament: [
        { id: 'genesis', name: { english: 'Genesis', hausa: 'Farawa', yoruba: 'Genesisi', igbo: 'Jenesis' }, chapters: 50 },
        { id: 'exodus', name: { english: 'Exodus', hausa: 'Fitowa', yoruba: 'Eksodu', igbo: 'Ọpụpụ' }, chapters: 40 },
        { id: 'leviticus', name: { english: 'Leviticus', hausa: 'Firistoci', yoruba: 'Lefitiku', igbo: 'Lefitikọs' }, chapters: 27 },
        { id: 'numbers', name: { english: 'Numbers', hausa: 'Ƙidaya', yoruba: 'Numeri', igbo: 'Ọnụọgụgụ' }, chapters: 36 },
        { id: 'deuteronomy', name: { english: 'Deuteronomy', hausa: 'Maimaitawar Shari'a', yoruba: 'Diuteronomi', igbo: 'Ditronomi' }, chapters: 34 },
        { id: 'joshua', name: { english: 'Joshua', hausa: 'Joshuwa', yoruba: 'Josua', igbo: 'Jọshụa' }, chapters: 24 },
        { id: 'judges', name: { english: 'Judges', hausa: 'Alƙalai', yoruba: 'Awọn Onidajọ', igbo: 'Ndị Ikpe' }, chapters: 21 },
        { id: 'ruth', name: { english: 'Ruth', hausa: 'Rut', yoruba: 'Rutu', igbo: 'Rụtụ' }, chapters: 4 },
        { id: '1samuel', name: { english: '1 Samuel', hausa: '1 Sama'ila', yoruba: '1 Samueli', igbo: '1 Samuel' }, chapters: 31 },
        { id: '2samuel', name: { english: '2 Samuel', hausa: '2 Sama'ila', yoruba: '2 Samueli', igbo: '2 Samuel' }, chapters: 24 },
        { id: '1kings', name: { english: '1 Kings', hausa: '1 Sarakuna', yoruba: '1 Awọn Ọba', igbo: '1 Ndị Eze' }, chapters: 22 },
        { id: '2kings', name: { english: '2 Kings', hausa: '2 Sarakuna', yoruba: '2 Awọn Ọba', igbo: '2 Ndị Eze' }, chapters: 25 },
        { id: '1chronicles', name: { english: '1 Chronicles', hausa: '1 Tarihi', yoruba: '1 Kronika', igbo: '1 Ihe Emere' }, chapters: 29 },
        { id: '2chronicles', name: { english: '2 Chronicles', hausa: '2 Tarihi', yoruba: '2 Kronika', igbo: '2 Ihe Emere' }, chapters: 36 },
        { id: 'ezra', name: { english: 'Ezra', hausa: 'Ezra', yoruba: 'Esra', igbo: 'Ezra' }, chapters: 10 },
        { id: 'nehemiah', name: { english: 'Nehemiah', hausa: 'Nehemiya', yoruba: 'Nehemiah', igbo: 'Nehemaya' }, chapters: 13 },
        { id: 'esther', name: { english: 'Esther', hausa: 'Esta', yoruba: 'Esteri', igbo: 'Esta' }, chapters: 10 },
        { id: 'job', name: { english: 'Job', hausa: 'Ayuba', yoruba: 'Jobu', igbo: 'Job' }, chapters: 42 },
        { id: 'psalms', name: { english: 'Psalms', hausa: 'Zabura', yoruba: 'Orin Dafidi', igbo: 'Abụ Ọma' }, chapters: 150 },
        { id: 'proverbs', name: { english: 'Proverbs', hausa: 'Karin Magana', yoruba: 'Owe', igbo: 'Ilu' }, chapters: 31 },
        { id: 'ecclesiastes', name: { english: 'Ecclesiastes', hausa: 'Mai Wa'azi', yoruba: 'Oniwasu', igbo: 'Ekliziastis' }, chapters: 12 },
        { id: 'songofsolomon', name: { english: 'Song of Solomon', hausa: 'Waƙar Waƙoƙi', yoruba: 'Orin Solomoni', igbo: 'Abụ Solomọn' }, chapters: 8 },
        { id: 'isaiah', name: { english: 'Isaiah', hausa: 'Ishaya', yoruba: 'Isaiah', igbo: 'Aịzaya' }, chapters: 66 },
        { id: 'jeremiah', name: { english: 'Jeremiah', hausa: 'Irmiya', yoruba: 'Jeremiah', igbo: 'Jeremaya' }, chapters: 52 },
        { id: 'lamentations', name: { english: 'Lamentations', hausa: 'Makoki', yoruba: 'Ẹkún Jeremiah', igbo: 'Akwa Arịrị' }, chapters: 5 },
        { id: 'ezekiel', name: { english: 'Ezekiel', hausa: 'Ezekiyel', yoruba: 'Esekieli', igbo: 'Ezikiel' }, chapters: 48 },
        { id: 'daniel', name: { english: 'Daniel', hausa: 'Daniyel', yoruba: 'Danieli', igbo: 'Daniel' }, chapters: 12 },
        { id: 'hosea', name: { english: 'Hosea', hausa: 'Hosiya', yoruba: 'Hosea', igbo: 'Hosea' }, chapters: 14 },
        { id: 'joel', name: { english: 'Joel', hausa: 'Yowel', yoruba: 'Joeli', igbo: 'Joel' }, chapters: 3 },
        { id: 'amos', name: { english: 'Amos', hausa: 'Amos', yoruba: 'Amosi', igbo: 'Emos' }, chapters: 9 },
        { id: 'obadiah', name: { english: 'Obadiah', hausa: 'Obadiya', yoruba: 'Obadiah', igbo: 'Obadaya' }, chapters: 1 },
        { id: 'jonah', name: { english: 'Jonah', hausa: 'Yunana', yoruba: 'Jona', igbo: 'Jona' }, chapters: 4 },
        { id: 'micah', name: { english: 'Micah', hausa: 'Mika', yoruba: 'Mika', igbo: 'Maịka' }, chapters: 7 },
        { id: 'nahum', name: { english: 'Nahum', hausa: 'Nahum', yoruba: 'Nahumu', igbo: 'Nahum' }, chapters: 3 },
        { id: 'habakkuk', name: { english: 'Habakkuk', hausa: 'Habakuk', yoruba: 'Habakuku', igbo: 'Habakụk' }, chapters: 3 },
        { id: 'zephaniah', name: { english: 'Zephaniah', hausa: 'Zefaniya', yoruba: 'Sefaniah', igbo: 'Zefanaya' }, chapters: 3 },
        { id: 'haggai', name: { english: 'Haggai', hausa: 'Haggai', yoruba: 'Hagai', igbo: 'Hagai' }, chapters: 2 },
        { id: 'zechariah', name: { english: 'Zechariah', hausa: 'Zakariya', yoruba: 'Sekariah', igbo: 'Zekaraya' }, chapters: 14 },
        { id: 'malachi', name: { english: 'Malachi', hausa: 'Malaki', yoruba: 'Malaki', igbo: 'Malakaị' }, chapters: 4 }
    ],
    newTestament: [
        { id: 'matthew', name: { english: 'Matthew', hausa: 'Matiyu', yoruba: 'Matiu', igbo: 'Matiu' }, chapters: 28 },
        { id: 'mark', name: { english: 'Mark', hausa: 'Markus', yoruba: 'Marku', igbo: 'Mak' }, chapters: 16 },
        { id: 'luke', name: { english: 'Luke', hausa: 'Luka', yoruba: 'Luku', igbo: 'Luk' }, chapters: 24 },
        { id: 'john', name: { english: 'John', hausa: 'Yohanna', yoruba: 'Johanu', igbo: 'Jon' }, chapters: 21 },
        { id: 'acts', name: { english: 'Acts', hausa: 'Ayyukan Manzanni', yoruba: 'Ìṣe Àwọn Aposteli', igbo: 'Ọrụ Ndị Ozi' }, chapters: 28 },
        { id: 'romans', name: { english: 'Romans', hausa: 'Romawa', yoruba: 'Romu', igbo: 'Ndị Rom' }, chapters: 16 },
        { id: '1corinthians', name: { english: '1 Corinthians', hausa: '1 Korintiyawa', yoruba: '1 Korinti', igbo: '1 Ndị Kọrịnt' }, chapters: 16 },
        { id: '2corinthians', name: { english: '2 Corinthians', hausa: '2 Korintiyawa', yoruba: '2 Korinti', igbo: '2 Ndị Kọrịnt' }, chapters: 13 },
        { id: 'galatians', name: { english: 'Galatians', hausa: 'Galatiyawa', yoruba: 'Galatia', igbo: 'Ndị Galetia' }, chapters: 6 },
        { id: 'ephesians', name: { english: 'Ephesians', hausa: 'Afisawa', yoruba: 'Efesu', igbo: 'Ndị Efesọs' }, chapters: 6 },
        { id: 'philippians', name: { english: 'Philippians', hausa: 'Filibiyawa', yoruba: 'Filipi', igbo: 'Ndị Filipaị' }, chapters: 4 },
        { id: 'colossians', name: { english: 'Colossians', hausa: 'Kolossiyawa', yoruba: 'Kolose', igbo: 'Ndị Kọlọsi' }, chapters: 4 },
        { id: '1thessalonians', name: { english: '1 Thessalonians', hausa: '1 Tasalonikawa', yoruba: '1 Tesalonika', igbo: '1 Ndị Tesalonaịka' }, chapters: 5 },
        { id: '2thessalonians', name: { english: '2 Thessalonians', hausa: '2 Tasalonikawa', yoruba: '2 Tesalonika', igbo: '2 Ndị Tesalonaịka' }, chapters: 3 },
        { id: '1timothy', name: { english: '1 Timothy', hausa: '1 Timoti', yoruba: '1 Timotiu', igbo: '1 Timoti' }, chapters: 6 },
        { id: '2timothy', name: { english: '2 Timothy', hausa: '2 Timoti', yoruba: '2 Timotiu', igbo: '2 Timoti' }, chapters: 4 },
        { id: 'titus', name: { english: 'Titus', hausa: 'Titus', yoruba: 'Titu', igbo: 'Taịtọs' }, chapters: 3 },
        { id: 'philemon', name: { english: 'Philemon', hausa: 'Filimon', yoruba: 'Filemoni', igbo: 'Failimọn' }, chapters: 1 },
        { id: 'hebrews', name: { english: 'Hebrews', hausa: 'Ibraniyawa', yoruba: 'Heberu', igbo: 'Ndị Hibru' }, chapters: 13 },
        { id: 'james', name: { english: 'James', hausa: 'Yakubu', yoruba: 'Jakọbu', igbo: 'Jems' }, chapters: 5 },
        { id: '1peter', name: { english: '1 Peter', hausa: '1 Bitrus', yoruba: '1 Peteru', igbo: '1 Pita' }, chapters: 5 },
        { id: '2peter', name: { english: '2 Peter', hausa: '2 Bitrus', yoruba: '2 Peteru', igbo: '2 Pita' }, chapters: 3 },
        { id: '1john', name: { english: '1 John', hausa: '1 Yohanna', yoruba: '1 Johanu', igbo: '1 Jon' }, chapters: 5 },
        { id: '2john', name: { english: '2 John', hausa: '2 Yohanna', yoruba: '2 Johanu', igbo: '2 Jon' }, chapters: 1 },
        { id: '3john', name: { english: '3 John', hausa: '3 Yohanna', yoruba: '3 Johanu', igbo: '3 Jon' }, chapters: 1 },
        { id: 'jude', name: { english: 'Jude', hausa: 'Yahuda', yoruba: 'Juda', igbo: 'Jud' }, chapters: 1 },
        { id: 'revelation', name: { english: 'Revelation', hausa: 'Ru'uya ta Yohanna', yoruba: 'Ifihan', igbo: 'Mkpughe' }, chapters: 22 }
    ]
};

// Sample Bible content for demonstration (Genesis 1:1-10 in multiple languages)
const sampleBibleContent = {
    genesis: {
        1: {
            english: [
                "In the beginning God created the heaven and the earth.",
                "And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.",
                "And God said, Let there be light: and there was light.",
                "And God saw the light, that it was good: and God divided the light from the darkness.",
                "And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.",
                "And God said, Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.",
                "And God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament: and it was so.",
                "And God called the firmament Heaven. And the evening and the morning were the second day.",
                "And God said, Let the waters under the heaven be gathered together unto one place, and let the dry land appear: and it was so.",
                "And God called the dry land Earth; and the gathering together of the waters called he Seas: and God saw that it was good."
            ],
            hausa: [
                "A farko Allah ya halicci sama da ƙasa.",
                "Duniya kuwa ba ta da siffa, babu kome a cikinta; duhu ne kawai a bisa zurfafa, Ruhun Allah kuwa yana yawo a bisa ruwaye.",
                "Sai Allah ya ce, &quot;Bari haske ya kasance&quot;; sai haske ya kasance.",
                "Allah kuwa ya ga hasken, cewa yana da kyau; Allah kuwa ya raba hasken daga duhu.",
                "Allah ya kira hasken Yini, duhu kuma ya kira Dare. Da yamma da safe kuwa suka zama rana ta fari.",
                "Allah ya ce, &quot;Bari ya kasance akwai sarari a tsakanin ruwaye, ya kuma raba ruwaye daga ruwaye.&quot;",
                "Allah kuwa ya yi sararin nan, ya raba ruwaye da suke ƙarƙashin sararin daga ruwaye da suke bisa sararin. Haka kuwa ya kasance.",
                "Allah ya kira sararin Sama. Da yamma da safe kuwa suka zama rana ta biyu.",
                "Allah ya ce, &quot;Bari ruwaye da suke ƙarƙashin sama su tattaru wuri ɗaya, bari kuma busasshiyar ƙasa ta bayyana.&quot; Haka kuwa ya kasance.",
                "Allah ya kira busasshiyar ƙasar Duniya; tattaruwar ruwaye kuma ya kira Tekuna. Allah kuwa ya ga cewa yana da kyau."
            ],
            yoruba: [
                "Ni ipilẹṣẹ Ọlọrun dá ọrun on ilẹ.",
                "Ilẹ sì ṣófo, kò sì ní ìrísí; òkùnkùn sì wà lórí ibú omi. Ẹ̀mí Ọlọrun sì ń rábàbà lórí omi.",
                "Ọlọrun sì wí pé, &quot;Jẹ́ kí ìmọ́lẹ̀ kí ó wà&quot;: ìmọ́lẹ̀ sì wà.",
                "Ọlọrun sì rí ìmọ́lẹ̀ náà pé ó dára: Ọlọrun sì ya ìmọ́lẹ̀ kúrò nínú òkùnkùn.",
                "Ọlọrun sì pe ìmọ́lẹ̀ náà ní Ọ̀sán, òkùnkùn náà ni ó sì pe ní Òru. Àṣálẹ́ àti òwúrọ̀ sì jẹ́ ọjọ́ kìn-ín-ní.",
                "Ọlọrun sì wí pé, &quot;Jẹ́ kí òfúrufú kí ó wà láàrin omi, kí ó sì ya omi kúrò lára omi.&quot;",
                "Ọlọrun sì ṣe òfúrufú, ó sì ya omi tí ń bẹ lábẹ́ òfúrufú kúrò lára omi tí ń bẹ lókè òfúrufú: ó sì rí bẹ́ẹ̀.",
                "Ọlọrun sì pe òfúrufú náà ní Ọ̀run. Àṣálẹ́ àti òwúrọ̀ sì jẹ́ ọjọ́ kejì.",
                "Ọlọrun sì wí pé, &quot;Jẹ́ kí omi tí ń bẹ lábẹ́ ọ̀run kí ó kó jọ sí ojúkan, kí ilẹ̀ gbígbẹ sì farahàn&quot;: ó sì rí bẹ́ẹ̀.",
                "Ọlọrun sì pe ilẹ̀ gbígbẹ ní Ilẹ̀; àkójọpọ̀ omi náà ni ó sì pe ní Òkun: Ọlọrun sì rí i pé ó dára."
            ],
            igbo: [
                "Na mbu Chineke kere elu-igwe na uwa.",
                "Ma uwa bu ihe na-enweghi udi, na-enweghi ihe no na ya; ochichiri di n'elu omi omimi. Mmuo nke Chineke na-efe n'elu mmiri.",
                "Chineke we si, &quot;Ka ihè di&quot;: ihè we di.",
                "Chineke we hu ihè, na o di mma: Chineke we kepa ihè na ochichiri.",
                "Chineke we kpo ihè Ehihie, ochichiri ka O kporo Abali. Anyasi na ututu we bu ubochi nke mbu.",
                "Chineke we si, &quot;Ka mbara ikuku di n'etiti mmiri, ka o we kepa mmiri na mmiri.&quot;",
                "Chineke we mee mbara ikuku, we kepa mmiri nke di n'okpuru mbara ikuku na mmiri nke di n'elu mbara ikuku: o we di otua.",
                "Chineke we kpo mbara ikuku Elu-igwe. Anyasi na ututu we bu ubochi nke abuo.",
                "Chineke we si, &quot;Ka mmiri nke di n'okpuru elu-igwe gbakota n'otu ebe, ka ala akoro-aka we puta&quot;: o we di otua.",
                "Chineke we kpo ala akoro-aka Ala; mkotagbako mmiri ka O kporo Oké Osimiri: Chineke we hu na o di mma."
            ]
        }
    }
};

// API endpoints for Bible content
const bibleApiEndpoints = {
    hausa: "https://www.bible.com/versions/71-hau-littafi-mai-tsarki",
    yoruba: "https://www.bible.com/versions/207-bm-yoruba-bible",
    igbo: "https://www.bible.com/versions/77-igbob-bible-nso",
    english: "https://www.bible.com/versions/1-kjv-king-james-version"
};

// Reading plans data
const readingPlans = [
    {
        id: "yearly",
        title: "Through the Bible in a Year",
        description: "Read through the entire Bible in 365 days with daily readings from both Old and New Testament.",
        duration: 365,
        progress: 45
    },
    {
        id: "nt90",
        title: "New Testament in 90 Days",
        description: "Focus on the teachings of Jesus and the early church with this 90-day reading plan.",
        duration: 90,
        progress: 20
    },
    {
        id: "wisdom30",
        title: "Psalms and Proverbs",
        description: "Meditate on wisdom literature with this 30-day journey through Psalms and Proverbs.",
        duration: 30,
        progress: 0
    }
];

// Export the data for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        bibleBooks,
        sampleBibleContent,
        bibleApiEndpoints,
        readingPlans
    };
}