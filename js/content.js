/* ============================================================
   LEARNING CONTENT (bilingual)  —  en / uk
   ============================================================ */
const THINKERS = [
  { id:'zeno', era:'ancient', photo:'zeno.jpg', image:'linear-gradient(135deg,#5B7B7A,#3D5554)',
    title:{en:'Zeno of Citium', uk:'Зенон із Кітіону'},
    dates:{en:'c. 334 – c. 262 BCE', uk:'бл. 334 – бл. 262 до н.е.'},
    summary:{en:'Founder of Stoicism. Taught at the Stoa Poikile (Painted Porch) in Athens after losing everything in a shipwreck.',
             uk:'Засновник стоїцизму. Викладав у Стійі Пойкіле (Розписаному портику) в Афінах після того, як втратив усе внаслідок корабельної аварії.'},
    detail:{en:'Zeno studied under the Cynic Crates and the Megarian Stilpo. He taught that virtue is the only good and that living "in agreement with nature" means living according to reason. His school gave Stoicism its name.',
            uk:'Зенон навчався у кініка Кратета та мегарця Стильпона. Він вчив, що чеснота — єдине благо, а жити "згідно з природою" означає жити за розумом. Його школа дала стоїцизму назву.'},
    links:[{n:'Wikipedia (EN)',u:'https://en.wikipedia.org/wiki/Zeno_of_Citium'},
           {n:'Wikipedia (UA)',u:'https://uk.wikipedia.org/wiki/Зенон_із_Кітіона'},
           {n:'SEP: Stoicism',u:'https://plato.stanford.edu/entries/stoicism/'}] },

  { id:'cleanthes', era:'ancient', photo:'cleanthes.jpg', image:'linear-gradient(135deg,#7A9E9C,#5B7B7A)',
    title:{en:'Cleanthes', uk:'Клеанф'},
    dates:{en:'c. 330 – c. 230 BCE', uk:'бл. 330 – бл. 230 до н.е.'},
    summary:{en:'Second head of the Stoa. A former boxer who wrote the famous "Hymn to Zeus".',
             uk:'Другий очільник Стої. Колишній кулачний боєць, автор відомого "Гімну Зевсу".'},
    detail:{en:'Cleanthes emphasized that reason pervades the cosmos as a living fire (logos). His Hymn to Zeus is one of the earliest surviving Stoic texts.',
            uk:'Клеанф наголошував, що розум пронизує космос як живий вогонь (логос). Його Гімн Зевсу — один із найдавніших збережених стоїчних текстів.'},
    links:[{n:'Wikipedia (EN)',u:'https://en.wikipedia.org/wiki/Cleanthes'},
           {n:'Wikipedia (UA)',u:'https://uk.wikipedia.org/wiki/Клеанф'},
           {n:'SEP: Stoicism',u:'https://plato.stanford.edu/entries/stoicism/'}] },

  { id:'chrysippus', era:'ancient', photo:'chrysippus.jpg', image:'linear-gradient(135deg,#8B6F47,#5B7B7A)',
    title:{en:'Chrysippus', uk:'Хрисіпп'},
    dates:{en:'c. 279 – c. 206 BCE', uk:'бл. 279 – бл. 206 до н.е.'},
    summary:{en:'The great systematizer of Stoic logic, physics and ethics. "Without Chrysippus, there would have been no Stoa."',
             uk:'Великий систематизатор стоїчної логіки, фізики та етики. "Без Хрисіппа не було би Стої".'},
    detail:{en:'Chrysippus developed propositional logic and the Stoic theory of fate and "assent". He defended determinism while preserving moral responsibility.',
            uk:'Хрисіпп розвинув логіку висловлень і стоїчну теорію долі та "згоди". Він відстоював детермінізм, зберігаючи моральну відповідальність.'},
    links:[{n:'Wikipedia (EN)',u:'https://en.wikipedia.org/wiki/Chrysippus'},
           {n:'Wikipedia (UA)',u:'https://uk.wikipedia.org/wiki/Хрисіпп'},
           {n:'SEP: Stoicism',u:'https://plato.stanford.edu/entries/stoicism/'}] },

  { id:'seneca', era:'roman', photo:'seneca.jpg', image:'linear-gradient(135deg,#3D5554,#8B6F47)',
    title:{en:'Seneca', uk:'Сенека'},
    dates:{en:'c. 4 BCE – 65 CE', uk:'бл. 4 до н.е. – 65 н.е.'},
    summary:{en:'Roman statesman, dramatist and tutor to Nero. Author of "Letters to Lucilius".',
             uk:'Римський державний діяч, драматург і наставник Нерона. Автор "Листів до Луцілія".'},
    detail:{en:'Seneca wrote practical essays on anger, grief, time and friendship. His letters are a masterclass in applying Stoic ideas to daily life.',
            uk:'Сенека написав практичні трактати про гнів, горе, час і дружбу. Його листи — зразок застосування стоїчних ідей у повсякденні.'},
    links:[{n:'Wikipedia (EN)',u:'https://en.wikipedia.org/wiki/Seneca_the_Younger'},
           {n:'Wikipedia (UA)',u:'https://uk.wikipedia.org/wiki/Луцій_Анней_Сенека'},
           {n:'SEP: Stoicism',u:'https://plato.stanford.edu/entries/stoicism/'}] },

  { id:'musonius', era:'roman', photo:'musonius.jpg', image:'linear-gradient(135deg,#5B7B7A,#7A9E9C)',
    title:{en:'Musonius Rufus', uk:'Музоній Руф'},
    dates:{en:'c. 30 – c. 101 CE', uk:'бл. 30 – бл. 101 н.е.'},
    summary:{en:'"The Roman Socrates." Exiled twice; taught that philosophy must be practiced, not merely discussed, and argued for the education of women.',
             uk:'"Римський Сократ". Двічі засланець; вчив, що філософію треба практикувати, а не лише обговорювати, і відстоював освіту жінок.'},
    detail:{en:'Musonius insisted on simple living, hard training of the body and the equality of virtue between men and women.',
            uk:'Музоній наполягав на простому житті, тренуванні тіла та рівності чесноти між чоловіками й жінками.'},
    links:[{n:'Wikipedia (EN)',u:'https://en.wikipedia.org/wiki/Gaius_Musonius_Rufus'},
           {n:'Wikipedia (UA)',u:'https://uk.wikipedia.org/wiki/Гай_Музоній_Руф'},
           {n:'SEP: Stoicism',u:'https://plato.stanford.edu/entries/stoicism/'}] },

  { id:'epictetus', era:'roman', photo:'epictetus.jpg', image:'linear-gradient(135deg,#8B6F47,#3D5554)',
    title:{en:'Epictetus', uk:'Епіктет'},
    dates:{en:'c. 50 – c. 135 CE', uk:'бл. 50 – бл. 135 н.е.'},
    summary:{en:'Born a slave, freed, then a teacher. His core idea: the dichotomy of control.',
             uk:'Народився рабом, отримав волю, став учителем. Головна ідея: дихотомія контролю.'},
    detail:{en:'His Discourses and Enchiridion were written by his student Arrian. "It is not events that disturb us, but our judgments about them."',
            uk:'Його "Бесіди" та "Енхірідіон" записав учень Арріан. "Нас турбують не події, а наші судження про них."'},
    links:[{n:'Wikipedia (EN)',u:'https://en.wikipedia.org/wiki/Epictetus'},
           {n:'Wikipedia (UA)',u:'https://uk.wikipedia.org/wiki/Епіктет'},
           {n:'SEP: Stoicism',u:'https://plato.stanford.edu/entries/stoicism/'}] },

  { id:'marcus', era:'roman', photo:'marcus.jpg', image:'linear-gradient(135deg,#3D5554,#5B7B7A)',
    title:{en:'Marcus Aurelius', uk:'Марк Аврелій'},
    dates:{en:'121 – 180 CE', uk:'121 – 180 н.е.'},
    summary:{en:'Roman Emperor and Stoic. Wrote "Meditations" as private notes on campaign.',
             uk:'Римський імператор і стоїк. Написав "Роздуми" як приватні нотатки під час військових походів.'},
    detail:{en:'The most powerful man of his age writing daily reminders to stay humble, just and mortal. A unique document of philosophy in action.',
            uk:'Наймогутніша людина своєї епохи щодня нагадувала собі про скромність, справедливість і смертність. Унікальний документ філософії в дії.'},
    links:[{n:'Wikipedia (EN)',u:'https://en.wikipedia.org/wiki/Marcus_Aurelius'},
           {n:'Wikipedia (UA)',u:'https://uk.wikipedia.org/wiki/Марк_Аврелій'},
           {n:'SEP: Stoicism',u:'https://plato.stanford.edu/entries/stoicism/'}] },

  { id:'hadot', era:'modern', photo:'hadot.jpg', image:'linear-gradient(135deg,#7A9E9C,#8B6F47)',
    title:{en:'Pierre Hadot', uk:"П'єр Адо"},
    dates:{en:'1922 – 2010', uk:'1922 – 2010'},
    summary:{en:'French scholar who revived Stoicism as a "way of life" and a set of spiritual exercises.',
             uk:'Французький філолог, який відродив стоїцизм як "спосіб життя" та систему духовних вправ.'},
    detail:{en:'His book "Philosophy as a Way of Life" reshaped how modern readers understand ancient philosophy.',
            uk:'Його книга "Філософія як спосіб життя" змінила розуміння античної філософії сучасними читачами.'},
    links:[{n:'Wikipedia (EN)',u:'https://en.wikipedia.org/wiki/Pierre_Hadot'},
           {n:'Wikipedia (UA)',u:'https://uk.wikipedia.org/wiki/П%27єр_Адо'}] },

  { id:'pigliucci', era:'modern', photo:'pigliucci.jpg', image:'linear-gradient(135deg,#5B7B7A,#3D5554)',
    title:{en:'Massimo Pigliucci', uk:'Массімо Пільюччі'},
    dates:{en:'b. 1964', uk:'нар. 1964'},
    summary:{en:'Philosopher and biologist; author of "How to Be a Stoic", a modern manual.',
             uk:'Філософ і біолог; автор "Як бути стоїком" — сучасного посібника.'},
    detail:{en:'He argues Stoicism is a complete, practical philosophy for modern life, not just a self-help trend.',
            uk:'Він стверджує, що стоїцизм — це цілісна практична філософія для сучасного життя, а не просто тренд самодопомоги.'},
    links:[{n:'Wikipedia (EN)',u:'https://en.wikipedia.org/wiki/Massimo_Pigliucci'},
           {n:'Personal site',u:'https://massimopigliucci.net/'}] }
];

const CONCEPTS = [
  { id:'virtue', era:'ancient', title:{en:'Virtue (aretē)', uk:'Чеснота (aretē)'},
    summary:{en:'The only true good. Everything else — health, wealth, fame — is "indifferent".',
             uk:'Єдине справжнє благо. Усе інше — здоров\'я, багатство, слава — "байдужі" речі.'},
    detail:{en:'For Stoics, a good life is a virtuous life. Virtue is excellence of reason, and it is sufficient for happiness (eudaimonia).',
            uk:'Для стоїків добре життя — чесне життя. Чеснота — досконалість розуму, і її достатньо для щастя (евдемонії).'} },
  { id:'dichotomy', era:'ancient', title:{en:'Dichotomy of Control', uk:'Дихотомія контролю'},
    summary:{en:'Some things are up to us (judgment, desire, action); others are not (body, reputation, events).',
             uk:'Деякі речі залежать від нас (судження, бажання, вчинки); інші — ні (тіло, репутація, події).'},
    detail:{en:'The single most practical Stoic tool. Freedom comes from focusing only on what is truly yours.',
            uk:'Найпрактичніший стоїчний інструмент. Свобода приходить, коли фокусуєшся лише на тому, що справді твоє.'} },
  { id:'amorfati', era:'roman', title:{en:'Amor Fati', uk:'Amor Fati (любов до долі)'},
    summary:{en:'Not merely bearing fate, but loving it — embracing everything that happens as necessary.',
             uk:'Не просто терпіти долю, а любити її — приймати все, що стається, як необхідне.'},
    detail:{en:'Marcus and Nietzsche both used the phrase. It turns obstacles into material for virtue.',
            uk:'І Марк, і Ніцше вживали цей вислів. Він перетворює перешкоди на матеріал для чесноти.'} },
  { id:'memorimori', era:'roman', title:{en:'Memento Mori', uk:'Memento Mori (пам\'ятай про смерть)'},
    summary:{en:'Remember you will die. Not morbid — a reminder to value the present and stop wasting time.',
             uk:'Пам\'ятай, що помреш. Не похмуро, а нагадування цінувати теперішнє й не марнувати час.'},
    detail:{en:'Seneca: "You act as if you were to live forever... while life is slipping away."',
            uk:'Сенека: "Ти живеш так, ніби маєш жити вічно... хоча життя вислизає."' } },
  { id:'apatheia', era:'ancient', title:{en:'Apatheia', uk:'Апатейя (безстрастя)'},
    summary:{en:'Freedom from the "passions" — destructive, irrational emotions like rage and terror.',
             uk:'Звільнення від "пристрастей" — руйнівних, ірраціональних емоцій, як гнів і жах.'},
    detail:{en:'Not numbness. The Stoic sage still feels healthy "good feelings" (joy, wish, caution).',
            uk:'Не оніміння. Стоїчний мудрець відчувати й здорові "гарні почуття" (радість, бажання, обачність).'} },
  { id:'prosoche', era:'ancient', title:{en:'Prosoché', uk:'Prosokhé (уважність)'},
    summary:{en:'Continuous attention to the present moment and to one\'s own judgments.',
             uk:'Безперервна увага до теперішнього моменту та власних суджень.'},
    detail:{en:'The mental "watchfulness" that makes all other practices possible. The root of mindfulness.',
            uk:'Розумна "пильність", яка робить можливими всі інші практики. Корінь усвідомленості.'} },
  { id:'sympatheia', era:'roman', title:{en:'Sympatheia', uk:'Sympatheia (взаємозв\'язок)'},
    summary:{en:'The cosmos is a single living whole; all parts are interconnected.',
             uk:'Космос — єдине живе ціле; всі частини взаємопов\'язані.'},
    detail:{en:'Grounds Stoic cosmopolitanism: we are citizens of the world, duty to the common good.',
            uk:'Основа стоїчного космополітизму: ми — громадяни світу, маємо обов\'язок перед спільним добром.'} },
  { id:'cardinal', era:'ancient', title:{en:'Four Cardinal Virtues', uk:'Чотири основні чесноти'},
    summary:{en:'Wisdom, Courage, Justice, Temperance — the matrix of all virtue.',
             uk:'Мудрість, Мужність, Справедливість, Помірність — матриця всякої чесноти.'},
    detail:{en:'Every right action expresses one or more of these. No other virtue exists apart from them.',
            uk:'Кожна правильна дія виражає одну чи кілька з них. Інших чеснот поза ними немає.'} }
];

const QUOTES = [
  /* ================= ANCIENT (Early Stoa) — 20 ================= */
  { era:'ancient', author:'Zeno of Citium', source:'DL 7.1',
    en:'We have two ears and one mouth, so we should listen more than we speak.',
    uk:'У нас два вуха й один рот, тож слухаймо більше, ніж говоримо.' },
  { era:'ancient', author:'Zeno of Citium', source:'DL 7.87',
    en:'The goal of life is to live in agreement with nature.',
    uk:'Мета життя — жити згідно з природою.' },
  { era:'ancient', author:'Zeno of Citium', source:'DL 7.39',
    en:'The whole of philosophy is like an egg: logic is the shell, physics the white, and ethics the yolk.',
    uk:'Уся філософія подібна до яйця: логіка — шкаралупа, фізика — білок, а етика — жовток.' },
  { era:'ancient', author:'Zeno of Citium', source:'Stobaeus',
    en:'A man conquers by not fighting, if he does not fight for things not in his power.',
    uk:'Людина перемагає, не воюючи, якщо не воює за те, що не владне їй.' },
  { era:'ancient', author:'Zeno of Citium', source:'DL 7.26',
    en:'Good people are friendly and kind to one another.',
    uk:'Добрі люди приязні й лагідні одне до одного.' },
  { era:'ancient', author:'Zeno of Citium', source:'DL 7.87',
    en:'The end of life is to live in agreement with virtue.',
    uk:'Кінцева мета життя — жити згідно з чеснотою.' },
  { era:'ancient', author:'Cleanthes', source:'Hymn to Zeus',
    en:'Lead me, O Zeus, and thou, O Fate, whithersoever thou hast appointed me.',
    uk:'Веди мене, Зевсе, і ти, Долю, куди б ти мене не призначив.' },
  { era:'ancient', author:'Cleanthes', source:'Fragment',
    en:'Nothing can happen contrary to the universal law.',
    uk:'Ніщо не може статися всупереч всесвітньому закону.' },
  { era:'ancient', author:'Cleanthes', source:'On the Soul',
    en:'The common reason pervades all things, governing them with justice.',
    uk:'Спільний розум пронизує все, керуючи усім справедливо.' },
  { era:'ancient', author:'Chrysippus', source:'DL 7.179',
    en:'Fate is the chain of causes.',
    uk:'Доля — це ланцюг причин.' },
  { era:'ancient', author:'Chrysippus', source:'DL 7.179',
    en:'The law is king over both gods and men.',
    uk:'Закон — цар і над богами, і над людьми.' },
  { era:'ancient', author:'Chrysippus', source:'DL 7.120',
    en:'We are as fellow-citizens with the gods.',
    uk:'Ми ніби співгромадяни з богами.' },
  { era:'ancient', author:'Chrysippus', source:'DL 7.89',
    en:'Virtue is a soul in harmony with itself.',
    uk:'Чеснота — це душа в гармонії з собою.' },
  { era:'ancient', author:'Chrysippus', source:'DL 7.110',
    en:'The passions are nothing but false judgments.',
    uk:'Пристрасті — це ніщо інше, як хибні судження.' },
  { era:'ancient', author:'Aristo of Chios', source:'DL 7.160',
    en:'Everything except virtue is indifferent.',
    uk:'Усе, крім чесноти, є байдужим.' },
  { era:'ancient', author:'Sphaerus', source:'DL 7.176',
    en:'The wise man is self-sufficient.',
    uk:'Мудрець самодостатній.' },
  { era:'ancient', author:'Early Stoa', source:'On the State',
    en:'The cosmos is a city shared by gods and men.',
    uk:'Космос — це місто, спільне для богів і людей.' },
  { era:'ancient', author:'Early Stoa', source:'Fragment',
    en:'Virtue is its own reward; it needs nothing further.',
    uk:'Чеснота є власною нагородою; їй нічого більше не треба.' },
  { era:'ancient', author:'Early Stoa', source:'Fragment',
    en:'The wise man lacks nothing, for he is rich in himself.',
    uk:'Мудрець ні в чому не потребує, бо він багатий у собі.' },
  { era:'ancient', author:'Early Stoa', source:'Fragment',
    en:'Reason alone makes us superior to the beasts.',
    uk:'Лише розум робить нас вищими за звірів.' },

  /* ================= ROMAN (Middle & Imperial Stoa) — 15 ================= */
  { era:'roman', author:'Seneca', source:'Letters 13',
    en:'We suffer more often in imagination than in reality.',
    uk:'Уяві ми страждаємо частіше, ніж насправді.' },
  { era:'roman', author:'Seneca', source:'On the Shortness of Life 1',
    en:'It is not that we have a short time to live, but that we waste a lot of it.',
    uk:'Не тому, що нам мало жити, а тому, що ми багато втрачаємо.' },
  { era:'roman', author:'Seneca', source:'On Providence',
    en:'Difficulties strengthen the mind, as labor does the body.',
    uk:'Труднощі зміцнюють розум, як праця — тіло.' },
  { era:'roman', author:'Seneca', source:'On the Shortness of Life 3',
    en:'You live as if you were to live forever; your own frailty never occurs to you.',
    uk:'Ти живеш так, ніби маєш жити вічно; про власну смертність тобі й на думку не спадає.' },
  { era:'roman', author:'Seneca', source:'On the Shortness of Life 9',
    en:'The greatest obstacle to living is expectancy, which hangs upon tomorrow and loses today.',
    uk:'Найбільша перешкода для життя — очікування, що висить на завтра і втрачає сьогодні.' },
  { era:'roman', author:'Epictetus', source:'Enchiridion 5',
    en:'It is not things that disturb us, but our judgments about things.',
    uk:'Нас турбують не речі, а наші судження про речі.' },
  { era:'roman', author:'Epictetus', source:'Discourses',
    en:'No man is free who is not master of himself.',
    uk:'Не вільний той, хто не є володарем себе.' },
  { era:'roman', author:'Epictetus', source:'Discourses',
    en:'We cannot choose our circumstances, but we can always choose how we respond to them.',
    uk:'Ми не можемо обирати обставини, але завжди можемо обрати, як на них реагувати.' },
  { era:'roman', author:'Epictetus', source:'Enchiridion 17',
    en:'First say to yourself what you would be; then do what you have to do.',
    uk:'Спершу скажи собі, ким ти хочеш бути; потім роби те, що маєш робити.' },
  { era:'roman', author:'Epictetus', source:'Enchiridion 13',
    en:'If you want to improve, be content to be thought foolish and stupid.',
    uk:'Якщо хочеш покращитися, будь готовий, що тебе вважатимуть нерозумним і дурним.' },
  { era:'roman', author:'Marcus Aurelius', source:'Meditations 8.47',
    en:'You have power over your mind — not outside events. Realize this, and you will find strength.',
    uk:'Ти маєш владу над своїм розумом — не над зовнішніми подіями. Усвідом це, і знайдеш силу.' },
  { era:'roman', author:'Marcus Aurelius', source:'Meditations 7.67',
    en:'The happiness of your life depends upon the quality of your thoughts.',
    uk:'Щастя твого життя залежить від якості твоїх думок.' },
  { era:'roman', author:'Marcus Aurelius', source:'Meditations 10.16',
    en:'Waste no more time arguing about what a good man should be. Be one.',
    uk:'Не витрачай більше часу на суперечки про те, яким має бути добрий чоловік. Будь ним.' },
  { era:'roman', author:'Marcus Aurelius', source:'Meditations 6.6',
    en:'The best revenge is not to be like your enemy.',
    uk:'Найкраща помста — не бути схожим на ворога.' },
  { era:'roman', author:'Musonius Rufus', source:'Lecture 3',
    en:'Women have the same rational capacity as men and should study philosophy.',
    uk:'Жінки мають таку саму раціональну здатність, як і чоловіки, і повинні вивчати філософію.' },

  /* ================= MODERN (Revival & Practice) — 20 ================= */
  { era:'modern', author:'Pierre Hadot', source:'Philosophy as a Way of Life',
    en:'Philosophy is a way of life, not merely a discourse.',
    uk:'Філософія — це спосіб життя, а не лише дискурс.' },
  { era:'modern', author:'Pierre Hadot', source:'The Inner Citadel',
    en:'The goal of ancient philosophy was to transform one\'s way of seeing and living.',
    uk:'Метою античної філософії було перетворити спосіб бачення й життя.' },
  { era:'modern', author:'Massimo Pigliucci', source:'How to Be a Stoic',
    en:'Stoicism is not a religion or a self-help technique; it is a complete philosophy of life.',
    uk:'Стоїцизм — не релігія й не метод самодопомоги; це цілісна філософія життя.' },
  { era:'modern', author:'Massimo Pigliucci', source:'A Field Guide to a Happy Life',
    en:'We can choose how we react to events, and that is where our freedom lies.',
    uk:'Ми можемо обрати, як реагувати на події, і в цьому полягає наша свобода.' },
  { era:'modern', author:'William B. Irvine', source:'A Guide to the Good Life',
    en:'The Stoics practiced negative visualization: imagining losing what we have, so we appreciate it more.',
    uk:'Стоїки практикували негативну візуалізацію: уявляли втрату того, що маємо, щоб більше цінувати це.' },
  { era:'modern', author:'Donald Robertson', source:'How to Think Like a Roman Emperor',
    en:'Stoicism is a form of cognitive therapy for the soul.',
    uk:'Стоїцизм — це форма когнітивної терапії для душі.' },
  { era:'modern', author:'Donald Robertson', source:'The Philosophy of CBT',
    en:'The dichotomy of control is the single most powerful idea in Stoicism.',
    uk:'Дихотомія контролю — найпотужніша ідея в стоїцизмі.' },
  { era:'modern', author:'Ryan Holiday', source:'The Obstacle Is the Way',
    en:'The obstacle is the way.',
    uk:'Перешкода і є шляхом.' },
  { era:'modern', author:'Ryan Holiday', source:'Meditations (translation)',
    en:'What stands in the way becomes the way.',
    uk:'Те, що стоїть на дорозі, стає дорогою.' },
  { era:'modern', author:'A. A. Long', source:'Epictetus: A Stoic and Socratic Guide',
    en:'Stoicism teaches that the only thing truly good is a virtuous mind.',
    uk:'Стоїцизм вчить, що єдине справді добре — чесний розум.' },
  { era:'modern', author:'John Sellars', source:'Stoicism',
    en:'To be a Stoic is to practice philosophy as a daily exercise, not an academic subject.',
    uk:'Бути стоїком — це практикувати філософію як щоденну вправу, а не як академічну дисципліну.' },
  { era:'modern', author:'James Stockdale', source:'Courage Under Fire',
    en:'You must never forget the distinction between the courage of your convictions and the brutal facts of your situation.',
    uk:'Ніколи не забувай розрізнення між мужністю твоїх переконань і жорстокою реальністю твоєї ситуації.' },
  { era:'modern', author:'Pierre Hadot', source:'The Present Alone is Our Happiness',
    en:'Each day, prepare for every eventuality, as if it were your last.',
    uk:'Щодня готуйся до будь-якого повороту, ніби це твій останній.' },
  { era:'modern', author:'Massimo Pigliucci', source:'How to Be a Stoic',
    en:'Virtue is the only thing genuinely good; everything else is a preferred or dispreferred indifferent.',
    uk:'Чеснота — єдине справді добре; решта — переважаючі чи відхилювані байдужі речі.' },
  { era:'modern', author:'Donald Robertson', source:'How to Think Like a Roman Emperor',
    en:'The Stoic goal is eudaimonia — flourishing — achieved through excellence of character.',
    uk:'Мета стоїка — евдемонія, розквіт, досягнений через досконалість характеру.' },
  { era:'modern', author:'William B. Irvine', source:'A Guide to the Good Life',
    en:'Premeditatio malorum is not pessimism; it is inoculation against disappointment.',
    uk:'Premeditatio malorum — це не песимізм; це щеплення від розчарування.' },
  { era:'modern', author:'Ryan Holiday', source:'The Daily Stoic',
    en:'Discipline is the bridge between goals and accomplishment.',
    uk:'Дисципліна — це міст між цілями й досягненням.' },
  { era:'modern', author:'A. A. Long', source:'Stoic Studies',
    en:'The Stoic sage is an ideal we strive toward, not a person we expect to find.',
    uk:'Стоїчний мудрець — ідеал, до якого прагнуть, а не людина, яку очікують знайти.' },
  { era:'modern', author:'John Sellars', source:'Stoicism',
    en:'Stoicism is a philosophy for the world, not for a lecture hall.',
    uk:'Стоїцизм — філософія для світу, а не для лекційної аудиторії.' },
  { era:'modern', author:'Pierre Hadot', source:'The Inner Citadel',
    en:'The present moment is the only thing that truly belongs to us.',
    uk:'Теперішній момент — єдине, що справді належить нам.' }
];


const TEXTS = [
  { id:'meditations', era:'roman', author:'Marcus Aurelius', source:'https://www.gutenberg.org/ebooks/2680', title:{en:'Meditations', uk:'Роздуми'},
    summary:{en:'Private notebooks of a Roman emperor — the most personal Stoic book ever written.',
             uk:'Приватні нотатки римського імператора — найособистіша стоїчна книга.'},
    detail:{en:'12 books of short reflections. Read slowly, a few passages a day, as a mirror for your own thoughts.',
            uk:'12 книг коротких роздумів. Читайте повільно, по кілька уривків на день, як дзеркало власних думок.'} },
  { id:'letters', era:'roman', author:'Seneca', source:'https://en.wikisource.org/wiki/Moral_letters_to_Lucilius', title:{en:'Letters to Lucilius', uk:'Листи до Луцілія'},
    summary:{en:'124 letters on friendship, death, time, wealth and the good life.',
             uk:'124 листи про дружбу, смерть, час, багатство та добре життя.'},
    detail:{en:'The best entry point to Stoicism for modern readers. Each letter is a short, vivid lesson.',
            uk:'Найкращий вхід у стоїцизм для сучасного читача. Кожен лист — короткий яскравий урок.'} },
  { id:'discourses', era:'roman', author:'Epictetus', source:'https://www.gutenberg.org/ebooks/10661', title:{en:'Discourses', uk:'Бесіди'},
    summary:{en:'Recorded lectures, full of dialogue and sharp reasoning.',
             uk:'Записані лекції, сповнені діалогу й гострої аргументації.'},
    detail:{en:'Four books survive. Demanding but the richest source of Epictetus\' teaching.',
            uk:'Збереглося чотири книги. Складні, але найбагатше джерело вчення Епіктета.'} },
  { id:'enchiridion', era:'roman', author:'Epictetus', source:'https://www.gutenberg.org/ebooks/45109', title:{en:'Enchiridion (Handbook)', uk:'Енхірідіон (Посібник)'},
    summary:{en:'A tiny manual of practical rules for living.',
             uk:'Крихітний посібник практичних правил життя.'},
    detail:{en:'53 short sections. Perfect for memorization and daily review.',
            uk:'53 короткі розділи. Ідеальний для запам\'ятовування та щоденного повторення.'} },
  { id:'brevitate', era:'roman', author:'Seneca', source:'https://en.wikisource.org/wiki/Moral_essays/Volume_2/On_the_shortness_of_life', title:{en:'On the Shortness of Life', uk:'Про короткість життя'},
    summary:{en:'A fierce essay against wasting time.',
             uk:'Палкий есе проти марнування часу.'},
    detail:{en:'Read in one sitting. A wake‑up call about how we spend our days.',
            uk:'Читається за один присід. Пробудження про те, як ми проводимо дні.'} },
  { id:'ira', era:'roman', author:'Seneca', source:'https://en.wikisource.org/wiki/Moral_essays/Volume_1/On_Anger', title:{en:'On Anger', uk:'Про гнів'},
    summary:{en:'Three books analyzing anger and how to tame it.',
             uk:'Три книги, що аналізують гнів і як його приборкати.'},
    detail:{en:'Surprisingly modern psychology of emotion and impulse control.',
            uk:'Дивовижно сучасна психологія емоцій та контролю імпульсів.'} }
];

const EXERCISES = [
  { id:'premeditatio', era:'roman', title:{en:'Premeditatio Malorum', uk:'Premeditatio Malorum'},
    summary:{en:'Morning: vividly imagine what could go wrong today, and accept it in advance.',
             uk:'Ранок: яскраво уяви, що може піти не так сьогодні, і прийми це заздалегідь.'},
    detail:{en:'Purpose: removes the shock of misfortune and trains gratitude for the present. Marcus did it before every day.',
            uk:'Мета: зняти шок від нещасть і тренувати вдячність за теперішнє. Марк робив це щоранку.'} },
  { id:'evening', era:'roman', title:{en:'Evening Review', uk:'Вечірній огляд'},
    summary:{en:'Night: ask "What did I do wrong? What did I do right? What was left undone?"',
             uk:'Ніч: запитай "Що я зробив неправильно? Що правильно? Що не зробив?".'},
    detail:{en:'Seneca\'s daily self‑examination. Honest, not self‑punishing.',
            uk:'Щоденний самоогляд Сенеки. Чесний, а не самокараючий.'} },
  { id:'dichotomy', era:'ancient', title:{en:'Dichotomy of Control', uk:'Дихотомія контролю'},
    summary:{en:'When stressed, list what is in your control vs. what is not. Act only on the first.',
             uk:'У стресі виписати, що залежить від тебе, а що ні. Діяти лише щодо першого.'},
    detail:{en:'The single most effective Stoic practice for anxiety.',
            uk:'Найефективніша стоїчна практика проти тривоги.'} },
  { id:'viewabove', era:'roman', title:{en:'View From Above', uk:'Погляд згори'},
    summary:{en:'Imagine rising above yourself, seeing your city, then Earth, then the cosmos.',
             uk:'Уяви, що піднімаєшся над собою, бачиш місто, потім Землю, потім космос.'},
    detail:{en:'Shrinks petty worries and cultivates sympathy for all humans.',
            uk:'Зменшує дрібні турботи та виховує співчуття до всіх людей.'} },
  { id:'discomfort', era:'roman', title:{en:'Voluntary Discomfort', uk:'Добровільний дискомфорт'},
    summary:{en:'Occasionally sleep on the floor, fast, take a cold shower.',
             uk:'Іноді спати на підлозі, постити, приймати холодний душ.'},
    detail:{en:'Proves to yourself that "hardship" is bearable, so you fear it less.',
            uk:'Доводить собі, що "негаразд" витримне, тож ти менше боїшся.'} },
  { id:'pause', era:'ancient', title:{en:'The Stoic Pause', uk:'Стоїчна пауза'},
    summary:{en:'Before reacting to an insult or provocation, say: "This is only an impression."',
             uk:'Перед реакцією на образу скажи: "Це лише враження".'},
    detail:{en:'Epictetus\' trick to stop a passion before it becomes action.',
            uk:'Трюк Епіктета, щоб зупинити пристрасть до того, як вона стане вчинком.'} }
];

const TIMELINE = {
  eras: [
    {
      id: 'early',
      dates: { en: 'c. 300 – 130 BCE', uk: 'бл. 300 – 130 до н.е.' },
      title: { en: 'The Early Stoa', uk: 'Рання Стоя' },
      location: { en: 'Athens — the Stoa Poikile ("Painted Porch")', uk: 'Афіни — Стоя Пойкіле ("Розписаний портик")' },
      focus: {
        en: 'System-building, rigorous logic, physics (materialist pantheism), and uncompromising ethics.',
        uk: 'Побудова системи, суворі логіка, фізика (матеріалістичний пантеїзм) та безкомпромісна етика.'
      },
      context: {
        en: 'Founded after Alexander the Great\'s death, when Greek city-states lost autonomy. Stoicism offered a cosmopolitan worldview — citizens of the cosmos (cosmopolis).',
        uk: 'Заснована після смерті Олександра Великого, коли грецькі поліси втратили автономію. Стоїцизм запропонував космополітичний світогляд — громадяни космосу (космополіс).'
      },
      figures: [
        {
          name: { en: 'Zeno of Citium', uk: 'Зенон із Кітіону' },
          dates: { en: 'c. 334 – 262 BCE', uk: 'бл. 334 – 262 до н.е.' },
          bio: {
            en: 'The founder. A Phoenician merchant shipwrecked near Athens, he studied under Cynic, Megarian, and Academic philosophers before founding his school around 300 BCE. He formulated the foundational triad: Logic (the fence), Physics (the soil/trees), Ethics (the fruit).',
            uk: 'Засновник. Фінікійський купець, який зазнав корабельної аварії біля Афін, навчався у кініків, мегарців та академіків, перш ніж заснувати школу близько 300 р. до н.е. Сформулював фундаментальну тріаду: Логіка (паркан), Фізика (ґрунт/дерева), Етика (плоди).'
          }
        },
        {
          name: { en: 'Cleanthes of Assos', uk: 'Клеанф з Асса' },
          dates: { en: 'c. 330 – 230 BCE', uk: 'бл. 330 – 230 до н.е.' },
          bio: {
            en: 'Second scholarch (head) of the school. Known for endurance and religious devotion. He infused Stoic physics with Heraclitean fire cosmology and authored the Hymn to Zeus, framing the universe as a rational, living divinity.',
            uk: 'Другий схолаарх (очільник) школи. Відомий витривалістю та релігійною відданістю. Наповнив стоїчну фізику гераклітовою космологією вогню та створив "Гімн Зевсу", уявляючи всесвіт як розумне, живе божество.'
          }
        },
        {
          name: { en: 'Chrysippus of Soli', uk: 'Хрисіпп із Сол' },
          dates: { en: 'c. 279 – 206 BCE', uk: 'бл. 279 – 206 до н.е.' },
          bio: {
            en: 'Third scholarch and the "second founder" of Stoicism ("Without Chrysippus, there would have been no Stoa"). He systematized Stoic propositional logic (rivaling Aristotle\'s syllogisms), defended determinism against Academic skeptics, and wrote over 700 scrolls — nearly all lost.',
            uk: 'Третій схолаарх і "другий засновник" стоїцизму ("Без Хрисіппа не було би Стої"). Систематизував стоїчну логіку висловлень (конкуруючи з силлогізмами Аристотеля), захищав детермінізм проти академічних скептиків, написав понад 700 сувоїв — майже всі втрачені.'
          }
        }
      ]
    },
    {
      id: 'middle',
      dates: { en: 'c. 130 – 30 BCE', uk: 'бл. 130 – 30 до н.е.' },
      title: { en: 'The Middle Stoa', uk: 'Середня Стоя' },
      location: { en: 'Athens, Rhodes, and Rome', uk: 'Афіни, Родос і Рим' },
      focus: {
        en: 'Eclecticism, integration of Platonic and Aristotelian ideas, and adaptation to Roman civic duty.',
        uk: 'Еклектизм, інтеграція платонівських та арістотелівських ідей, адаптація до римського громадянського обов\'язку.'
      },
      context: {
        en: 'Stoicism migrated from Greek philosophical circles into the Roman aristocracy. Middle Stoics softened severe paradoxes (e.g., "everyone who is not a Sage is equally a fool") to make philosophy practical for statesmen and generals.',
        uk: 'Стоїцизм перейшов із грецьких філософських кіл до римської аристократії. Середні стоїки пом\'якшили суворі парадокси (напр., "кожен, хто не Мудрець, однаково дурень"), щоб зробити філософію практичною для державних діячів і полководців.'
      },
      figures: [
        {
          name: { en: 'Panaetius of Rhodes', uk: 'Панетій Родоський' },
          dates: { en: 'c. 185 – 110 BCE', uk: 'бл. 185 – 110 до н.е.' },
          bio: {
            en: 'Introduced Stoicism to the Roman elite (the Scipionic Circle). Shifted focus from rigid asceticism toward appropriate actions (kathekonta) and social duties. His lost work On Duty was the direct blueprint for Cicero\'s De Officiis.',
            uk: 'Представив стоїцизм римській еліті (Сципіонівському гуртку). Змістив фокус із суворого аскетизму на належні дії (kathekonta) та соціальні обов\'язки. Його втрачена праця "Про обов\'язок" стала прямим прообразом "De Officiis" Цицерона.'
          }
        },
        {
          name: { en: 'Posidonius of Apamea', uk: 'Посідоній з Апамеї' },
          dates: { en: 'c. 135 – 51 BCE', uk: 'бл. 135 – 51 до н.е.' },
          bio: {
            en: 'A polymath (astronomer, geographer, historian, philosopher) who taught in Rhodes — Cicero and Pompey attended his lectures. He broke with Chrysippus\'s purely intellectualist psychology, reintroducing Plato\'s tripartite soul to explain irrational emotions.',
            uk: 'Полімат (астроном, географ, історик, філософ), який викладав на Родосі — Цицерон і Помпей відвідували його лекції. Відійшов від суто інтелектуалістської психології Хрисіппа, повернувши платонівську тричастинну душу для пояснення ірраціональних емоцій.'
          }
        }
      ]
    },
    {
      id: 'late',
      dates: { en: 'c. 1st – 2nd Centuries CE', uk: 'бл. I – II ст. н.е.' },
      title: { en: 'The Late (Imperial) Stoa', uk: 'Пізня (Імператорська) Стоя' },
      location: { en: 'Rome and the wider Roman Empire', uk: 'Рим та весь Римський імперія' },
      focus: {
        en: 'Practical ethics, psychological resilience, self-examination, and inner freedom.',
        uk: 'Практична етика, психологічна стійкість, самоаналіз та внутрішня свобода.'
      },
      context: {
        en: 'Stoicism was no longer a formal school in Athens but a decentralized way of life practiced from enslaved people to emperors. Almost all complete Stoic texts surviving today come from this era.',
        uk: 'Стоїцизм більше не був формальною школою в Афінах, а децентралізованим способом життя — від рабів до імператорів. Майже всі повні стоїчні тексти, що дійшли до нас, походять із цієї епохи.'
      },
      figures: [
        {
          name: { en: 'Gaius Musonius Rufus', uk: 'Гай Музоній Руф' },
          dates: { en: 'c. 30 – 101 CE', uk: 'бл. 30 – 101 н.е.' },
          bio: {
            en: 'The "Roman Socrates." A Roman equestrian exiled twice by emperors Nero and Vespasian. He taught that philosophy must be lived through daily habits (diet, dress, resilience) and argued that women possess the same rational capacity for philosophy as men.',
            uk: '"Римський Сократ". Римський вершник, двічі засланець імператорами Нероном і Веспасіаном. Вчив, що філософію треба жити через щоденні звички (дієта, одяг, стійкість), і стверджував, що жінки мають таку саму раціональну здатність до філософії, як чоловіки.'
          }
        },
        {
          name: { en: 'Seneca the Younger', uk: 'Сенека Молодший' },
          dates: { en: 'c. 4 BCE – 65 CE', uk: 'бл. 4 до н.е. – 65 н.е.' },
          bio: {
            en: 'Roman statesman, dramatist, and advisor to Nero. Writing in vivid Latin prose (Letters to Lucilius, On the Shortness of Life), he focused on managing anger, grief, wealth, and mortality. Forced to commit suicide by Nero in 65 CE.',
            uk: 'Римський державний діяч, драматург і радник Нерона. Писав яскравою латинською прозою ("Листи до Луцілія", "Про короткість життя"), фокусуючись на управлінні гнівом, горем, багатством і смертністю. Змушений Нероном до самогубства у 65 р. н.е.'
          }
        },
        {
          name: { en: 'Epictetus', uk: 'Епіктет' },
          dates: { en: 'c. 50 – 135 CE', uk: 'бл. 50 – 135 н.е.' },
          bio: {
            en: 'Born enslaved in Phrygia and crippled in youth, he studied under Musonius Rufus before gaining freedom and founding a school in Nicopolis. Recorded by his student Arrian in the Discourses and Enchiridion, his philosophy centers on the dichotomy of control.',
            uk: 'Народився рабом у Фригії, покалічений у юності, навчався у Музонія Руфа, здобув волю і заснував школу в Нікополі. Записаний учнем Арріаном у "Бесідах" та "Енхірідіоні", його філософія зосереджена на дихотомії контролю.'
          }
        },
        {
          name: { en: 'Marcus Aurelius', uk: 'Марк Аврелій' },
          dates: { en: '121 – 180 CE', uk: '121 – 180 н.е.' },
          bio: {
            en: 'Roman Emperor from 161 to 180 CE and the last major figure of ancient Stoicism. While campaigning along the Danubian frontier, he wrote private notes in Greek — published posthumously as the Meditations. His reflections blend Epictetus\'s discipline with a cosmic perspective on duty, impermanence, and brotherhood.',
            uk: 'Римський імператор з 161 по 180 р. н.е., остання велика постать античного стоїцизму. Під час походів на дунайському кордоні писав приватні нотатки грецькою — опубліковані посмертно як "Роздуми". Його роздуми поєднують дисципліну Епіктета з космічною перспективою обов\'язку, минущості та братерства.'
          }
        }
      ]
    }
  ],
  legacy: {
    title: { en: 'Post-Classical Decline and Legacy', uk: 'Занепад і спадщина після античності' },
    text: {
      en: 'After Marcus Aurelius\'s death in 180 CE, Stoicism gradually ceased to exist as a distinct movement, superseded by Neoplatonism and Christianity. Yet its ethical framework shaped early Christian writers (Tertullian, Ambrose), sparked 16th-century Neostoicism (Justus Lipsius), influenced Descartes and Spinoza, and formed the direct philosophical foundation for modern Cognitive Behavioral Therapy (CBT).',
      uk: 'Після смерті Марка Аврелія у 180 р. н.е. стоїцизм поступово припинив існування як окремий рух, витіснений неоплатонізмом і християнством. Проте його етична система вплинула на ранніх християнських письменників (Тертулліан, Амвросій), започаткувала неостоїцизм XVI ст. (Юст Ліпсій), вплинула на Декарта і Спінозу, та стала прямою філософською основою сучасної когнітивно-поведінкової терапії (КПТ).'
    }
  }
};

/* ============================================================
   MODERN STOICISM QUIZ (40 scenario-based questions)
   Era: modern — contemporary applications
   ============================================================ */
const MODERN_QUIZ = [
  { era:'modern', q:{en:'You spend two hours doomscrolling outrage posts and feel exhausted and bitter. How would a Stoic view this?', uk:'Ви дві години гортаєте обурливі дописи і почуваєтеся виснаженим. Як би це розглянув стоїк?'},
    o:[{en:'The headline is an external impression; your prolonged outrage is an assent you chose.', uk:'Заголовок — зовнішнє враження; ваше тривале обурення — це згода, яку ви обрали.'},
       {en:'Social media companies control your emotions, so it is not your fault.', uk:'Соцмережі контролюють ваші емоції, тож це не ваша провина.'},
       {en:'Your reaction proves you care deeply about justice.', uk:'Ваша реакція доводить, що ви глибоко дбаєте про справедливість.'},
       {en:'The news is always biased, so you should ignore it completely.', uk:'Новини завжди упереджені, тому їх треба повністю ігнорувати.'}], c:0 },

  { era:'modern', q:{en:'A colleague gets promoted ahead of you despite your long hours. Which response aligns with Stoic ethics?', uk:'Колегу підвищили перед вами, попри ваші довгі години роботи. Яка реакція відповідає стоїчній етиці?'},
    o:[{en:'Demand an explanation from your boss immediately.', uk:'Негайно вимагати пояснення від начальника.'},
       {en:'Focus on your craft, honesty, and fairness while treating the promotion as outside your full control.', uk:'Зосередитись на майстерності, чесності та справедливості, сприймаючи підвищення як те, що не повністю в вашій владі.'},
       {en:'Work twice as hard to prove them wrong next time.', uk:'Працювати вдвічі більше, щоб наступного разу довести їхню неправоту.'},
       {en:'Quit and find a better job where effort is rewarded.', uk:'Звільнитися і знайти кращу роботу, де зусилля винагороджуються.'}], c:1 },

  { era:'modern', q:{en:'You constantly check notification badges during focused work. Which Stoic habit counters this?', uk:'Ви постійно перевіряєте сповіщення під час роботи. Яка стоїчна звичка цьому протидіє?'},
    o:[{en:'Multitasking more efficiently.', uk:'Багатозадачність.'},
       {en:'Deliberately setting boundaries on impulses to train self-restraint and attention.', uk:'Свідомо встановлювати межі імпульсам, тренуючи стриманість і увагу.'},
       {en:'Checking notifications only once per hour.', uk:'Перевіряти сповіщення лише раз на годину.'},
       {en:'Turning off your phone completely during work.', uk:'Повністю вимкнути телефон під час роботи.'}], c:1 },

  { era:'modern', q:{en:'A market downturn shrinks your savings before a planned expense. How does a Stoic frame this?', uk:'Ринковий спад скоротив ваші заощадження перед запланованою витратою. Як стоїк це розгляне?'},
    o:[{en:'Money is a preferred indifferent that can be lost; your character and adaptability are not.', uk:'Гроші — переважне байдуже, яке можна втратити; ваш характер і адаптивність — ні.'},
       {en:'Financial loss is always a true evil that must be avoided.', uk:'Фінансова втрата — завжди справжнє зло, якого треба уникати.'},
       {en:'You should have invested more aggressively.', uk:'Треба було інвестувати агресивніше.'},
       {en:'Money does not matter at all to a wise person.', uk:'Гроші взагалі не мають значення для мудрої людини.'}], c:0 },

  { era:'modern', q:{en:'You are stuck in heavy traffic on the way to an appointment. What is the most Stoic response?', uk:'Ви застрягли в заторах по дорозі на зустріч. Яка найстоїчніша реакція?'},
    o:[{en:'Honk and complain to release your frustration.', uk:'Сигналити і скаржитися, щоб випустити фрустрацію.'},
       {en:'Accept the delay as given and use the time to reflect, listen thoughtfully, or practice patience.', uk:'Прийняти затримку як даність і використати час для роздумів, уважного слухання чи практики терпіння.'},
       {en:'Call ahead and cancel the appointment entirely.', uk:'Зателефонувати і повністю скасувати зустріч.'},
       {en:'Blame the city planners for poor infrastructure.', uk:'Звинуватити міських планувальників за погану інфраструктуру.'}], c:1 },

  { era:'modern', q:{en:'Someone leaves a harsh, unfair comment on your creative work online. How would a Stoic evaluate it?', uk:'Хтось залишив жорстокий несправедливий коментар під вашою творчою роботою. Як би стоїк його оцінив?'},
    o:[{en:'Delete the comment and block the person immediately.', uk:'Видалити коментар і заблокувати людину негайно.'},
       {en:'Respond with equal harshness to defend your reputation.', uk:'Відповісти з такою ж жорстокістю, щоб захистити репутацію.'},
       {en:'Extract any useful critique, disregard insults as mere opinions, and keep working steadily.', uk:'Виділити будь-яку корисну критику, відкинути образи як прості думки і продовжувати працювати.'},
       {en:'Ignore all feedback to protect your creative vision.', uk:'Ігнорувати всі відгуки, щоб захистити творче бачення.'}], c:2 },

  { era:'modern', q:{en:'You feel overwhelmed by a long to-do list and keep putting off the hardest task. Which Stoic approach helps?', uk:'Ви почуваєтеся перевантаженим довгим списком справ і відкладаєте найскладніше завдання. Який стоїчний підхід допоможе?'},
    o:[{en:'Focus on doing the next right action in the present moment rather than carrying the whole future at once.', uk:'Зосередитись на наступній правильній дії в теперішньому моменті, а не нести все майбутнє одразу.'},
       {en:'Do the easiest tasks first to build momentum.', uk:'Виконувати найпростіші завдання спочатку, щоб набрати імпульс.'},
       {en:'Delegate the hardest task to someone else.', uk:'Делегувати найскладніше завдання комусь іншому.'},
       {en:'Remove the hardest task from the list entirely.', uk:'Повністю видалити найскладніше завдання зі списку.'}], c:0 },

  { era:'modern', q:{en:'A close friend is going through a painful breakup and vents repeatedly. How does Stoic care apply?', uk:'Близький друг переживає болісне розставання і постійно скаржиться. Як застосувати стоїчну турботу?'},
    o:[{en:'Listen with genuine care and steady support without absorbing their despair as your own crisis.', uk:'Слухати з щирою турботою і стійкою підтримкою, не поглинаючи їхній відчай як власну кризу.'},
       {en:'Tell them to stop complaining and move on.', uk:'Сказати їм припинити скаржитися і рухатися далі.'},
       {en:'Absorb their pain fully to show empathy.', uk:'Повністю поглинути їхній біль, щоб проявити емпатію.'},
       {en:'Avoid them until they feel better.', uk:'Уникати їх, поки їм не стане краще.'}], c:0 },

  { era:'modern', q:{en:'Before a major interview, you imagine everything that could go wrong. How does Stoic premeditatio malorum differ from anxious catastrophizing?', uk:'Перед важливою співбесідою ви уявляєте все, що може піти не так. Чим стоїчна premeditatio malorum відрізняється від тривожного катастрофізування?'},
    o:[{en:'It calmly prepares practical responses and reminds you that setbacks are manageable, rather than spiraling in fear.', uk:'Вона спокійно готує практичні відповіді і нагадує, що setbacks керовані, замість того щоб занурюватися в страх.'},
       {en:'It eliminates all anxiety by guaranteeing success.', uk:'Вона усуває всю тривогу, гарантуючи успіх.'},
       {en:'It focuses only on worst-case scenarios to prepare for disaster.', uk:'Вона фокусується лише на найгірших сценаріях, готуючись до катастрофи.'},
       {en:'It replaces anxiety with complete indifference.', uk:'Вона замінює тривогу повною байдужістю.'}], c:0 },

  { era:'modern', q:{en:'You bought an expensive gadget on impulse because everyone online praised it, and now regret it. What lesson does Stoicism highlight?', uk:'Ви купили дорогий гаджет імпульсивно, бо всі в інтернеті його хвалили, і тепер шкодуєте. Який урок виділяє стоїцизм?'},
    o:[{en:'Social hype and desire can masquerade as need; pause before giving assent to impulses.', uk:'Соціальний ажіотаж і бажання можуть маскуватися під потребу; пауза перед тим, як дати згоду імпульсам.'},
       {en:'You should never buy expensive items.', uk:'Ніколи не слід купувати дорогі речі.'},
       {en:'Online reviews are always unreliable.', uk:'Онлайн-відгуки завжди ненадійні.'},
       {en:'Regret is a sign of poor character.', uk:'Шкода — ознака поганого характеру.'}], c:0 },

  { era:'modern', q:{en:'A family argument escalates over minor misunderstandings. Which Stoic principle helps de-escalate?', uk:'Сімейна сварка загострюється через незначні непорозуміння. Який стоїчний принцип допоможе?'},
    o:[{en:'Win the argument with better logic.', uk:'Виграти суперечку кращою логікою.'},
       {en:'Pause before replying, check your own anger, and seek fairness rather than winning.', uk:'Пауза перед відповіддю, перевірка власного гніву і пошук справедливості замість перемоги.'},
       {en:'Walk away from the conversation entirely.', uk:'Повністю вийти з розмови.'},
       {en:'Apologize immediately to end the conflict.', uk:'Негайно вибачитися, щоб закінчити конфлікт.'}], c:1 },

  { era:'modern', q:{en:'You feel burned out from saying "yes" to every request. How does Stoicism guide setting boundaries?', uk:'Ви вигоріли, кажучи "так" кожному проханню. Як стоїцизм спрямовує встановлення меж?'},
    o:[{en:'Say "no" to everything to protect your peace.', uk:'Казати "ні" всьому, щоб захистити спокій.'},
       {en:'Prioritize your core duties and capacity honestly so you can act reliably rather than resentfully.', uk:'Чесно визначати пріоритети основних обов\'язків і можливостей, щоб діяти надійно, а не з образою.'},
       {en:'Accept that burnout is inevitable in modern life.', uk:'Прийняти, що вигорання неминуче в сучасному житті.'},
       {en:'Ask others to reduce their demands on you.', uk:'Попросити інших зменшити вимоги до вас.'}], c:1 },

  { era:'modern', q:{en:'You make a careless error on an important project. How does a Stoic treat the mistake?', uk:'Ви припустилися необережної помилки у важливому проєкті. Як стоїк ставиться до помилки?'},
    o:[{en:'Own it plainly, fix what can be fixed, learn the lesson, and avoid self-flagellation.', uk:'Визнати її plainly, виправити що можна, засвоїти урок і уникати самобичування.'},
       {en:'Blame external circumstances for the error.', uk:'Звинуватити зовнішні обставини за помилку.'},
       {en:'Punish yourself to ensure it never happens again.', uk:'Покарати себе, щоб це ніколи не повторилося.'},
       {en:'Hide the mistake to protect your reputation.', uk:'Приховати помилку, щоб захистити репутацію.'}], c:0 },

  { era:'modern', q:{en:'You keep comparing your life to peers on social media. How does Stoicism address this?', uk:'Ви постійно порівнюєте своє життя з однолітками в соцмережах. Як стоїцизм це вирішує?'},
    o:[{en:'Delete all social media accounts.', uk:'Видалити всі акаунти в соцмережах.'},
       {en:'Judge your life by your own character and choices rather than curated external snapshots of others.', uk:'Оцінювати своє життя за власним характером і вибором, а не за курованими зовнішніми знімками інших.'},
       {en:'Remember that social media shows only highlights.', uk:'Пам\'ятати, що соцмережі показують лише найкраще.'},
       {en:'Focus on outperforming your peers.', uk:'Зосередитись на тому, щоб перевершити однолітків.'}], c:1 },

  { era:'modern', q:{en:'A flight is cancelled and you are stranded overnight. Which Stoic mindset helps?', uk:'Рейс скасували, і ви застрягли на ніч. Який стоїчний mindset допоможе?'},
    o:[{en:'Treat the disrupted plan as a real situation to navigate calmly, adjusting logistics without drama.', uk:'Сприймати зруйнований план як реальну ситуацію, яку треба спокійно вирішити, коригуючи логістику без драми.'},
       {en:'Complain loudly to airline staff to get compensation.', uk:'Голосно скаржитися персоналу авіакомпанії для отримання компенсації.'},
       {en:'Accept that the universe is against you.', uk:'Прийняти, що всесвіт проти вас.'},
       {en:'Book the most expensive hotel to comfort yourself.', uk:'Забронювати найдорожчий готель для комфорту.'}], c:0 },

  { era:'modern', q:{en:'You are about to speak up against an unethical shortcut at work. Which Stoic virtue is most central?', uk:'Ви збираєтесь виступити проти неетичного shortcut на роботі. Яка стоїчна чеснота найважливіша?'},
    o:[{en:'Temperance — moderating your response.', uk:'Помірність — пом\'якшення вашої реакції.'},
       {en:'Courage paired with justice — doing what is right despite social discomfort.', uk:'Мужність у парі зі справедливістю — робити правильне попри соціальний дискомфорт.'},
       {en:'Wisdom — analyzing all possible outcomes.', uk:'Мудрість — аналіз усіх можливих результатів.'},
       {en:'Patience — waiting for the right moment.', uk:'Терпіння — очікування слушного моменту.'}], c:1 },

  { era:'modern', q:{en:'You wake up anxious about an uncertain future a year from now. How does a Stoic reframe this?', uk:'Ви прокидаєтесь тривожним через невизначене майбутнє через рік. Як стоїк це переформулює?'},
    o:[{en:'Separate what you can prepare for today from hypothetical scenarios that have not happened.', uk:'Відокремити те, до чого можна готуватися сьогодні, від гіпотетичних сценаріїв, які ще не сталися.'},
       {en:'Create detailed plans for every possible outcome.', uk:'Створити детальні плани для кожного можливого результату.'},
       {en:'Accept that anxiety is a natural human response.', uk:'Прийняти, що тривога — природна людська реакція.'},
       {en:'Focus only on the present and ignore the future entirely.', uk:'Фокусуватися лише на теперішньому і повністю ігнорувати майбутнє.'}], c:0 },

  { era:'modern', q:{en:'You receive praise for a modest contribution. How does a Stoic keep balance?', uk:'Ви отримуєте похвалу за скромний внесок. Як стоїк зберігає баланс?'},
    o:[{en:'Receive goodwill politely without letting praise inflate your ego or make you dependent on applause.', uk:'Прийняти доброзичливість ввічливо, не дозволяючи похвалі роздувати его або робити залежним від оплесків.'},
       {en:'Deflect the praise to others.', uk:'Перенаправити похвалу на інших.'},
       {en:'Use the praise as motivation to do more.', uk:'Використати похвалу як мотивацію робити більше.'},
       {en:'Reject the praise as meaningless.', uk:'Відкинути похвалу як безглузду.'}], c:0 },

  { era:'modern', q:{en:'A long-term personal goal takes months of quiet, unglamorous repetition. How does Stoicism help?', uk:'Довгострокова особиста ціль вимагає місяців тихої, непривабливої повторюваності. Як стоїцизм допомагає?'},
    o:[{en:'Value steady, disciplined practice itself as meaningful rather than waiting for instant gratification.', uk:'Цінувати стійку, дисципліновану практику саму по собі як значущу, замість того щоб чекати миттєвого задоволення.'},
       {en:'Set smaller milestones to stay motivated.', uk:'Встановлювати менші віхи для мотивації.'},
       {en:'Reward yourself after each session.', uk:'Нагороджувати себе після кожного сеансу.'},
       {en:'Focus on the end result to stay inspired.', uk:'Фокусуватися на кінцевому результаті для натхнення.'}], c:0 },

  { era:'modern', q:{en:'You feel irritated by a family member\'s repetitive habits. How does Marcus Aurelius\'s perspective apply?', uk:'Ви дратуєтесь через повторювані звички члена родини. Як застосувати перспективу Марка Аврелія?'},
    o:[{en:'Remember your own flaws and habits, and respond with patience and shared humanity.', uk:'Пам\'ятати власні вади і звички і відповідати з терпінням та спільною людяністю.'},
       {en:'Confront them directly about their habits.', uk:'Прямо конфронтувати з ними щодо їхніх звичок.'},
       {en:'Avoid spending time with them.', uk:'Уникати часу з ними.'},
       {en:'Accept that people cannot change.', uk:'Прийняти, що люди не можуть змінитися.'}], c:0 },

  { era:'modern', q:{en:'You have a health setback that pauses your workout routine. What is the Stoic response?', uk:'У вас здоров\'ятий setback, який перериває тренування. Яка стоїчна реакція?'},
    o:[{en:'Respect recovery needs, adapt to what you can safely do, and train your mental steadiness.', uk:'Поважати потреби відновлення, адаптуватися до того, що можна безпечно робити, і тренувати розумову стійкість.'},
       {en:'Push through the pain to maintain discipline.', uk:'Прорватися через біль для підтримки дисципліни.'},
       {en:'Abandon the routine entirely until fully recovered.', uk:'Повністю залишити рутину до повного одужання.'},
       {en:'Feel angry at your body for failing you.', uk:'Злитися на своє тіло за те, що воно підвело.'}], c:0 },

  { era:'modern', q:{en:'You face a tough decision with no guaranteed outcome. How does a Stoic decide?', uk:'Ви стикаєтесь з важким рішенням без гарантованого результату. Як стоїк вирішує?'},
    o:[{en:'Weigh facts and duties rationally, choose the most virtuous option, and accept the outcome.', uk:'Раціонально зважити факти і обов\'язки, обрати найчесніший варіант і прийняти результат.'},
       {en:'Flip a coin to avoid responsibility.', uk:'Підкинути монету, щоб уникнути відповідальності.'},
       {en:'Choose the option with the highest potential reward.', uk:'Обрати варіант з найвищою потенційною нагородою.'},
       {en:'Delay the decision until more information appears.', uk:'Відкласти рішення до появи більшої інформації.'}], c:0 },

  { era:'modern', q:{en:'During a busy week, you notice you have been rushing through meals and conversations. What Stoic practice helps?', uk:'Протягом зайнятого тижня ви помічаєте, що поспішаєте через їжу і розмови. Яка стоїчна практика допоможе?'},
    o:[{en:'Slowing down to pay full attention to one thing at a time and reviewing the day honestly at night.', uk:'Уповільнитися, щоб приділяти повну увагу одній речі за раз, і чесно переглядати день ввечері.'},
       {en:'Scheduling every minute of your day.', uk:'Планувати кожну хвилину дня.'},
       {en:'Taking a full day off to recover.', uk:'Взяти повний вихідний для відновлення.'},
       {en:'Multitasking more efficiently.', uk:'Багатозадачність.'}], c:0 },

  { era:'modern', q:{en:'A rumor spreads about you at work. How does a Stoic handle reputation?', uk:'Чутки поширюються про вас на роботі. Як стоїк ставиться до репутації?'},
    o:[{en:'Clarify facts calmly where appropriate, keep your conduct honorable, and do not let gossip control your peace.', uk:'Спокійно уточнити факти де доречно, зберігати чесну поведінку і не дозволяти пліткам контролювати спокій.'},
       {en:'Confront everyone who heard the rumor.', uk:'Конфронтувати з усіма, хто чув чутки.'},
       {en:'Ignore it completely and hope it passes.', uk:'Повністю ігнорувати і сподіватися, що пройде.'},
       {en:'Spread a counter-rumor to defend yourself.', uk:'Поширити контр-чутки для захисту.'}], c:0 },

  { era:'modern', q:{en:'You feel envious when a friend achieves something you wanted. How can Stoicism transform that feeling?', uk:'Ви відчуваєте заздрість, коли друг досягає того, чого хотіли ви. Як стоїцизм може трансформувати це?'},
    o:[{en:'Examine what you actually desire, wish your friend well, and focus on your own disciplined steps.', uk:'Дослідити, чого ви насправді бажаєте, побажати другу добра і зосередитись на власних дисциплінованих кроках.'},
       {en:'Suppress the envy and pretend you are happy.', uk:'Придушити заздрість і вдавати, що ви раді.'},
       {en:'Distance yourself from the friend.', uk:'Дистанціюватися від друга.'},
       {en:'Work harder to achieve it first.', uk:'Працювати більше, щоб досягти цього першим.'}], c:0 },

  { era:'modern', q:{en:'You are learning a difficult new skill and feel foolish making beginner mistakes. How does Epictetus\'s view apply?', uk:'Ви вивчаєте новий складний навык і почуваєтеся дурним через помилки початківця. Як застосувати погляд Епіктета?'},
    o:[{en:'Accept being a beginner as part of training—nobody masters a skill without practicing and stumbling.', uk:'Прийняти бути початківцем як частину тренування — ніхто не опановує навык без практики і помилок.'},
       {en:'Find a different skill that comes more naturally.', uk:'Знайти інший навык, який дається легше.'},
       {en:'Hide your mistakes from others.', uk:'Приховувати свої помилки від інших.'},
       {en:'Expect to master it quickly with enough effort.', uk:'Очікувати швидкого опанування за достатніх зусиль.'}], c:0 },

  { era:'modern', q:{en:'A global crisis makes you feel helpless. How does Stoicism help you act constructively?', uk:'Глобальна криза змушує вас почуватися безпорадним. Як стоїцизм допомагає діяти конструктивно?'},
    o:[{en:'Accept the scale of what you cannot control alone, and do what is right and helpful in your immediate sphere.', uk:'Прийняти масштаб того, що неможливо контролювати наодинці, і робити правильне і корисне у своїй безпосередній сфері.'},
       {en:'Focus only on global solutions.', uk:'Фокусуватися лише на глобальних рішеннях.'},
       {en:'Withdraw from all news and social engagement.', uk:'Відсторонитися від усіх новин і соціальної участі.'},
       {en:'Blame those in power for the crisis.', uk:'Звинуватити владу за кризу.'}], c:0 },

  { era:'modern', q:{en:'You are tempted to cut corners on a promise because no one is watching. What does a Stoic value?', uk:'Ви спокушаєтесь зрізати кути в обіцянці, бо ніхто не дивиться. Що цінує стоїк?'},
    o:[{en:'Keeping your word because integrity matters even when unobserved.', uk:'Дотримуватися слова, бо цілісність важлива навіть коли не спостерігають.'},
       {en:'The practical outcome of the promise.', uk:'Практичний результат обіцянки.'},
       {en:'Whether anyone will ever find out.', uk:'Чи дізнається хтось коли-небудь.'},
       {en:'The efficiency of the shortcut.', uk:'Ефективність shortcut.'}], c:0 },

  { era:'modern', q:{en:'You feel restless and dissatisfied even when basic needs are met. How does Seneca analyze this?', uk:'Ви почуваєтеся неспокійним і незадоволеним навіть коли базові потреби задоволені. Як Сенека це аналізує?'},
    o:[{en:'Discontent often comes from chasing endless wants rather than training gratitude and clear priorities.', uk:'Незадоволеність часто походить від переслідування нескінченних бажань замість тренування вдячності і чітких пріоритетів.'},
       {en:'Human nature is inherently dissatisfied.', uk:'Людська природа внутрішньо незадоволена.'},
       {en:'You need more material comfort to feel secure.', uk:'Вам потрібно більше матеріального комфорту для безпеки.'},
       {en:'Restlessness is a sign of ambition.', uk:'Неспокій — ознака амбіцій.'}], c:0 },

  { era:'modern', q:{en:'A teammate misses their share of a group deadline. Which Stoic response is most effective?', uk:'Член команди пропускає свою частину дедлайну. Яка стоїчна реакція найефективніша?'},
    o:[{en:'Address the practical next steps calmly, communicate clearly, and avoid getting pulled into drama.', uk:'Спокійно вирішити практичні наступні кроки, чітко комунікувати і уникати втягування в драму.'},
       {en:'Complain about them to the rest of the team.', uk:'Скаржитися на них решті команди.'},
       {en:'Do their work yourself to ensure success.', uk:'Зробити їхню роботу самому для успіху.'},
       {en:'Report them to management immediately.', uk:'Негайно повідомити керівництво.'}], c:0 },

  { era:'modern', q:{en:'You find yourself holding a grudge for months over a past slight. What does Stoicism suggest?', uk:'Ви тримаєте образу місяцями через минулу образу. Що пропонує стоїцизм?'},
    o:[{en:'Releasing the grudge so the past slight does not keep hurting you in the present.', uk:'Відпустити образу, щоб минула образа не продовжувала боліти в теперішньому.'},
       {en:'Confront the person who wronged you.', uk:'Конфронтувати з людиною, яка вас образила.'},
       {en:'Use the grudge as motivation to succeed.', uk:'Використати образу як мотивацію для успіху.'},
       {en:'Accept that some people deserve your anger.', uk:'Прийняти, що деякі люди заслуговують на ваш гнів.'}], c:0 },

  { era:'modern', q:{en:'You are starting a new chapter—moving cities, changing jobs—and feel uncertainty. How does a Stoic approach transitions?', uk:'Ви починаєте новий етап — переїзд, зміна роботи — і відчуваєте невизначеність. Як стоїк підходить до переходів?'},
    o:[{en:'Carry your core values with you, stay curious, and accept change as a natural part of life.', uk:'Нести свої основні цінності з собою, залишатися допитливим і приймати зміни як природну частину життя.'},
       {en:'Plan every detail to minimize uncertainty.', uk:'Планувати кожну деталь для мінімізації невизначеності.'},
       {en:'Cling to familiar routines from your past.', uk:'Триматися за знайомі рутини з минулого.'},
       {en:'Avoid making decisions until you feel certain.', uk:'Уникати рішень, поки не відчуєте впевненості.'}], c:0 },

  { era:'modern', q:{en:'You notice you are speaking harshly to yourself after a tough day. How does Stoic self-correction work?', uk:'Ви помічаєте, що говорите з собою різко після важкого дня. Як працює стоїчне самокоригування?'},
    o:[{en:'Correct mistakes firmly and honestly like a good coach, without cruel self-abuse.', uk:'Виправляти помилки твердо і чесно як хороший тренер, без жорстокого самобичування.'},
       {en:'Punish yourself to ensure better performance tomorrow.', uk:'Покарати себе для кращої продуктивності завтра.'},
       {en:'Ignore the harsh self-talk as normal.', uk:'Ігнорувати різку самокритику як нормальну.'},
       {en:'Replace all self-criticism with positive affirmations.', uk:'Замінити всю самокритику позитивними афірмаціями.'}], c:0 },

  { era:'modern', q:{en:'You are tempted to exaggerate a story to look better. What Stoic principle applies?', uk:'Ви спокушаєтесь перебільшити історію, щоб виглядати краще. Який стоїчний принцип застосувати?'},
    o:[{en:'Speak plainly and truthfully—your character does not need embellishment.', uk:'Говорити plainly і правдиво — ваш характер не потребує прикрас.'},
       {en:'Consider whether the exaggeration will be discovered.', uk:'Розглянути, чи буде виявлено перебільшення.'},
       {en:'Weigh the social benefits of the embellishment.', uk:'Зважити соціальні вигоди прикраси.'},
       {en:'Remember that everyone exaggerates sometimes.', uk:'Пам\'ятати, що всі іноді перебільшують.'}], c:0 },

  { era:'modern', q:{en:'A sudden power outage interrupts your evening plans. How does a Stoic respond?', uk:'Раптове відключення електроенергії перериває ваші вечірні плани. Як стоїк реагує?'},
    o:[{en:'Accept the interruption calmly and pivot to something useful, restful, or connected offline.', uk:'Спокійно прийняти перерву і переключитися на щось корисне, відпочинкове або офлайн-спілкування.'},
       {en:'Complain about the utility company.', uk:'Скаржитися на комунальну компанію.'},
       {en:'Sit in frustration until power returns.', uk:'Сидіти у фрустрації, поки не повернуть електроенергію.'},
       {en:'Immediately go to a public place with power.', uk:'Негайно піти в громадське місце з електроенергією.'}], c:0 },

  { era:'modern', q:{en:'You are helping someone who is defensive and ungrateful. How does a Stoic stay steady?', uk:'Ви допомагаєте комусь, хто обороняється і невдячний. Як стоїк залишається стійким?'},
    o:[{en:'Do what is right and helpful because it fits your character, without demanding immediate gratitude as payment.', uk:'Робити правильне і корисне, бо це відповідає вашому характеру, не вимагаючи негайної вдячності як оплати.'},
       {en:'Stop helping them immediately.', uk:'Негайно припинити допомагати.'},
       {en:'Demand they acknowledge your help.', uk:'Вимагати, щоб вони визнали вашу допомогу.'},
       {en:'Feel resentful but continue helping.', uk:'Відчувати образу, але продовжувати допомагати.'}], c:0 },

  { era:'modern', q:{en:'You keep putting off important health or relationship habits until "someday." What Stoic reminder applies?', uk:'Ви постійно відкладаєте важливі звички здоров\'я чи стосунків на "колись". Яке стоїчне нагадування застосувати?'},
    o:[{en:'Life rarely slows down on its own; meaningful habits are built through small choices today.', uk:'Життя рідко уповільнюється само по собі; значущі звички будуються через малі вибори сьогодні.'},
       {en:'Wait for the perfect moment to start.', uk:'Чекати ідеального моменту для початку.'},
       {en:'Set a specific date in the future to begin.', uk:'Встановити конкретну дату в майбутньому для початку.'},
       {en:'Accept that you are too busy right now.', uk:'Прийняти, що ви зараз занадто зайняті.'}], c:0 },

  { era:'modern', q:{en:'Two people hold opposing views and debate loudly. What does a Stoic approach emphasize?', uk:'Дві людини мають протилежні погляди і голосно дебатовують. Що підкреслює стоїчний підхід?'},
    o:[{en:'Listen carefully, examine reasons and evidence calmly, and avoid turning disagreement into personal hatred.', uk:'Уважно слухати, спокійно досліджувати причини і докази, і уникати перетворення незгоди на особисту ненависть.'},
       {en:'Choose the side with better arguments.', uk:'Обрати сторону з кращими аргументами.'},
       {en:'Stay neutral and avoid taking any position.', uk:'Залишатися нейтральним і уникати будь-якої позиції.'},
       {en:'Defend the view you were raised with.', uk:'Захищати погляд, з яким ви виросли.'}], c:0 },

  { era:'modern', q:{en:'You feel pressured by family expectations to choose a path conflicting with your integrity. How does Stoicism guide you?', uk:'Ви відчуваєте тиск сімейних очікувань обрати шлях, що конфліктує з вашою цілісністю. Як стоїцизм спрямовує?'},
    o:[{en:'Respect others\' perspective without surrendering your moral integrity and considered judgment.', uk:'Поважати перспективу інших, не віддаючи моральної цілісності і обдуманого судження.'},
       {en:'Follow your family\'s wishes to maintain harmony.', uk:'Слідувати бажанням родини для підтримки гармонії.'},
       {en:'Reject all family input entirely.', uk:'Повністю відкинути всі сімейні поради.'},
       {en:'Compromise your values slightly to keep peace.', uk:'Трохи скомпрометувати цінності для збереження миру.'}], c:0 },

  { era:'modern', q:{en:'At the end of a challenging week, what is the clearest Stoic measure of whether you lived well?', uk:'Наприкінці складного тижня, який найясніший стоїчний вимірювач того, чи добре ви жили?'},
    o:[{en:'Whether you met your challenges with wisdom, courage, justice, and temperance—regardless of luck.', uk:'Чи зустріли ви виклики з мудрістю, мужністю, справедливістю і помірністю — незалежно від удачі.'},
       {en:'How many tasks you completed.', uk:'Скільки завдань ви завершили.'},
       {en:'How others perceived your performance.', uk:'Як інші сприйняли вашу продуктивність.'},
       {en:'How much money or recognition you gained.', uk:'Скільки грошей чи визнання ви здобули.'}], c:0 }
];

/* ============================================================
   STOICISM MASTERY QUIZ (40 knowledge-based questions)
   Era: ancient/roman — history, physics, ethics, psychology
   ============================================================ */
const MASTERY_QUIZ = [
  { era:'roman', q:{en:'Which Stoic philosopher wrote the Meditations as private reflections while campaigning on the Roman frontier?', uk:'Який стоїчний філософ написав "Роздуми" як приватні роздуми під час походів на римському кордоні?'},
    o:[{en:'Marcus Aurelius', uk:'Марк Аврелій'},{en:'Seneca', uk:'Сенека'},{en:'Epictetus', uk:'Епіктет'},{en:'Zeno', uk:'Зенон'}], c:0 },

  { era:'ancient', q:{en:'Where did Zeno of Citium deliver his lectures, giving the Stoic school its name?', uk:'Де Зенон із Кітіону читав лекції, давши стоїчній школі назву?'},
    o:[{en:'The Painted Porch (Stoa Poikile)', uk:'Розписаний портик (Стоя Пойкіле)'},{en:'The Lyceum', uk:'Лікей'},{en:'The Academy', uk:'Академія'},{en:'The Agora', uk:'Агора'}], c:0 },

  { era:'roman', q:{en:'In Epictetus\'s Enchiridion, what is the fundamental distinction made at the very beginning?', uk:'Яке фундаментальне розрізнення робиться на початку "Енхірідіону" Епіктета?'},
    o:[{en:'Things up to us versus things not up to us (the Dichotomy of Control)', uk:'Речі в нашій владі проти речей не в нашій владі (дихотомія контролю)'},
       {en:'Good versus evil', uk:'Добро проти зла'},{en:'Body versus soul', uk:'Тіло проти душі'},{en:'Past versus future', uk:'Минуле проти майбутнього'}], c:0 },

  { era:'ancient', q:{en:'Which common external good is classified as a "preferred indifferent" in traditional Stoic ethics?', uk:'Яке звичайне зовнішнє благо класифікується як "переважне байдуже" в традиційній стоїчній етиці?'},
    o:[{en:'Health (as well as wealth, reputation, etc.)', uk:'Здоров\'я (а також багатство, репутація тощо)'},
       {en:'Virtue', uk:'Чеснота'},{en:'Wisdom', uk:'Мудрість'},{en:'Rationality', uk:'Раціональність'}], c:0 },

  { era:'ancient', q:{en:'What are the four cardinal virtues recognized across mainstream Stoic ethics?', uk:'Які чотири основні чесноти визнані в головній стоїчній етиці?'},
    o:[{en:'Wisdom, courage, justice, and temperance', uk:'Мудрість, мужність, справедливість і помірність'},
       {en:'Faith, hope, love, and humility', uk:'Віра, надія, любов і смиренність'},
       {en:'Strength, speed, intelligence, and charm', uk:'Сила, швидкість, інтелект і чарівність'},
       {en:'Logic, physics, ethics, and rhetoric', uk:'Логіка, фізика, етика і риторика'}], c:0 },

  { era:'ancient', q:{en:'In Stoic psychology, what is a "passion" (pathos)?', uk:'Що таке "пристрасть" (pathos) в стоїчній психології?'},
    o:[{en:'An irrational or excessive impulse rooted in a false judgment', uk:'Ірраціональний або надмірний імпульс, вкорінений у хибному судженні'},
       {en:'Any strong emotion', uk:'Будь-яка сильна емоція'},{en:'Love for wisdom', uk:'Любов до мудрості'},{en:'Physical desire', uk:'Фізичне бажання'}], c:0 },

  { era:'roman', q:{en:'What does the Stoic principle of amor fati mean?', uk:'Що означає стоїчний принцип amor fati?'},
    o:[{en:'Loving whatever fate brings', uk:'Любити все, що приносить доля'},
       {en:'Fearing fate', uk:'Боятися долі'},{en:'Accepting fate reluctantly', uk:'Неохоче приймати долю'},{en:'Fighting against fate', uk:'Боротися проти долі'}], c:0 },

  { era:'roman', q:{en:'Which Stoic exercise involves imagining potential setbacks before they occur?', uk:'Яка стоїчна вправа передбачає уявлення можливих setbacks до їх настання?'},
    o:[{en:'Premeditatio malorum (premeditation of evils)', uk:'Premeditatio malorum (передбачення лих)'},
       {en:'Memento mori', uk:'Memento mori'},{en:'View from above', uk:'Погляд згори'},{en:'Evening review', uk:'Вечірній огляд'}], c:0 },

  { era:'ancient', q:{en:'What is the Stoic concept of oikeiosis?', uk:'Що таке стоїчне поняття oikeiosis?'},
    o:[{en:'A natural progression from self-preservation toward care for others and the cosmos', uk:'Природний прогрес від самозбереження до турботи про інших і космос'},
       {en:'The study of logic', uk:'Вивчення логіки'},{en:'Physical exercise', uk:'Фізична вправа'},{en:'Political organization', uk:'Політична організація'}], c:0 },

  { era:'ancient', q:{en:'In Stoic physics, what is the Logos?', uk:'Що таке Логос в стоїчній фізиці?'},
    o:[{en:'Active rational reason permeating and ordering the cosmos', uk:'Активний раціональний розум, що пронизує і впорядковує космос'},
       {en:'A written text', uk:'Письмовий текст'},{en:'A type of argument', uk:'Тип аргументу'},{en:'A moral law', uk:'Моральний закон'}], c:0 },

  { era:'ancient', q:{en:'Which figure is often called the "Second Founder" of Stoicism?', uk:'Кого часто називають "другим засновником" стоїцизму?'},
    o:[{en:'Chrysippus', uk:'Хрисіпп'},{en:'Cleanthes', uk:'Клеанф'},{en:'Panaetius', uk:'Панетій'},{en:'Posidonius', uk:'Посідоній'}], c:0 },

  { era:'roman', q:{en:'A student loses a scholarship and feels furious. How would a Stoic analyze the anger?', uk:'Студент втрачає стипендію і лютує. Як стоїк проаналізує гнів?'},
    o:[{en:'Anger comes from the student\'s judgment that the outcome is a catastrophic evil (not from the event itself)', uk:'Гнів походить від судження студента, що результат — катастрофічне зло (а не від самої події)'},
       {en:'The anger is justified because the loss is real', uk:'Гнів виправданий, бо втрата реальна'},
       {en:'The student should suppress all emotion', uk:'Студент повинен придушити всі емоції'},
       {en:'The committee made a mistake', uk:'Комітет припустився помилки'}], c:0 },

  { era:'roman', q:{en:'What does the Stoic practice of memento mori encourage?', uk:'До чого закликає стоїчна практика memento mori?'},
    o:[{en:'Live each day with clarity and urgency because life is finite', uk:'Жити кожен день з ясністю і терміновістю, бо життя скінченне'},
       {en:'Fear death above all else', uk:'Боятися смерті понад усе'},{en:'Ignore mortality', uk:'Ігнорувати смертність'},{en:'Plan for the afterlife', uk:'Планувати загробне життя'}], c:0 },

  { era:'roman', q:{en:'Which Stoic wrote On the Shortness of Life?', uk:'Який стоїк написав "Про короткість життя"?'},
    o:[{en:'Seneca', uk:'Сенека'},{en:'Marcus Aurelius', uk:'Марк Аврелій'},{en:'Epictetus', uk:'Епіктет'},{en:'Musonius Rufus', uk:'Музоній Руф'}], c:0 },

  { era:'ancient', q:{en:'In Stoicism, what is apatheia?', uk:'Що таке апатейя в стоїцизмі?'},
    o:[{en:'Freedom from destructive passions and irrational distress', uk:'Звільнення від руйнівних пристрастей і ірраціонального страждання'},
       {en:'Complete emotional numbness', uk:'Повне емоційне оніміння'},{en:'Indifference to everything', uk:'Байдужість до всього'},{en:'Depression', uk:'Депресія'}], c:0 },

  { era:'ancient', q:{en:'What are eupatheiai ("good feelings") in Stoic psychology?', uk:'Що таке евпатейї ("гарні почуття") в стоїчній психології?'},
    o:[{en:'Rational, healthy emotional responses aligned with virtue and reality', uk:'Раціональні, здорові емоційні реакції, узгоджені з чеснотою і реальністю'},
       {en:'Pleasurable sensations', uk:'Приємні відчуття'},{en:'Suppressed emotions', uk:'Придушені емоції'},{en:'Irrational joys', uk:'Ірраціональні радості'}], c:0 },

  { era:'roman', q:{en:'How did Epictetus describe the role of a philosopher compared to an athlete?', uk:'Як Епіктет описав роль філософа порівняно з атлетом?'},
    o:[{en:'A philosopher trains impressions and judgments just as an athlete trains the body', uk:'Філософ тренує враження і судження так само, як атлет тренує тіло'},
       {en:'A philosopher is weaker than an athlete', uk:'Філософ слабший за атлета'},
       {en:'An athlete is superior to a philosopher', uk:'Атлет перевершує філософа'},
       {en:'They have nothing in common', uk:'Вони не мають нічого спільного'}], c:0 },

  { era:'ancient', q:{en:'What is captured by "living in agreement with nature"?', uk:'Що означає "жити згідно з природою"?'},
    o:[{en:'Living rationally in harmony with human nature and cosmic order', uk:'Жити раціонально в гармонії з людською природою і космічним порядком'},
       {en:'Living in the wilderness', uk:'Жити в дикій природі'},{en:'Following animal instincts', uk:'Слідувати тваринним інстинктам'},{en:'Rejecting civilization', uk:'Відкидати цивілізацію'}], c:0 },

  { era:'ancient', q:{en:'What does the Stoic concept of "cosmopolitanism" mean?', uk:'Що означає стоїчне поняття "космополітизм"?'},
    o:[{en:'Viewing all human beings as citizens of one shared cosmic community', uk:'Розглядати всіх людей як громадян однієї спільної космічної спільноти'},
       {en:'Loving your home city above all', uk:'Любити своє рідне місто понад усе'},
       {en:'Traveling the world', uk:'Подорожувати світом'},{en:'Rejecting all governments', uk:'Відкидати всі уряди'}], c:0 },

  { era:'ancient', q:{en:'In Stoic epistemology, what is "assent" (synkatathesis)?', uk:'Що таке "згода" (synkatathesis) в стоїчній епістемології?'},
    o:[{en:'The mind\'s decision to accept or reject an impression as true', uk:'Рішення розуму прийняти або відхилити враження як істинне'},
       {en:'Agreeing with others', uk:'Згода з іншими'},{en:'Nodding in approval', uk:'Кивок схвалення'},{en:'Following authority', uk:'Слідування авторитету'}], c:0 },

  { era:'roman', q:{en:'Which Stoic exercise helps step back from dramatic situations by describing them plainly?', uk:'Яка стоїчна вправа допомагає відсторонитися від драматичних ситуацій, описуючи їх plainly?'},
    o:[{en:'Objective description (stripping away value labels)', uk:'Об\'єктивний опис (зняття ціннісних ярликів)'},
       {en:'Premeditatio malorum', uk:'Premeditatio malorum'},{en:'Memento mori', uk:'Memento mori'},{en:'Evening review', uk:'Вечірній огляд'}], c:0 },

  { era:'roman', q:{en:'Why did Marcus Aurelius advise reminding himself each morning about difficult people?', uk:'Чому Марк Аврелій радив щоранку нагадувати собі про складних людей?'},
    o:[{en:'To anticipate annoyance and respond with patience and fairness rather than surprise', uk:'Щоб передбачити раздраження і відповісти з терпінням і справедливістю, а не здивуванням'},
       {en:'To prepare for conflict', uk:'Готуватися до конфлікту'},{en:'To avoid those people', uk:'Уникати цих людей'},{en:'To judge them harshly', uk:'Суворо їх судити'}], c:0 },

  { era:'roman', q:{en:'What does the Stoic concept of "the inner citadel" represent?', uk:'Що представляє стоїчне поняття "внутрішня цитадель"?'},
    o:[{en:'One\'s rational judgment and moral character, invulnerable to external harm unless surrendered', uk:'Раціональне судження і моральний характер, невразливі до зовнішньої шкоди, якщо не віддані'},
       {en:'A physical fortress', uk:'Фізична фортеця'},{en:'The mind\'s memory', uk:'Пам\'ять розуму'},{en:'Emotional walls', uk:'Емоційні стіни'}], c:0 },

  { era:'ancient', q:{en:'In Stoic ethics, why is virtue "sufficient for happiness"?', uk:'Чому в стоїчній етиці чеснота "достатня для щастя"?'},
    o:[{en:'Because living virtuously fulfills human rational nature regardless of external fortune', uk:'Бо життя чеснотою виконує людську раціональну природу незалежно від зовнішньої долі'},
       {en:'Because virtue brings wealth', uk:'Бо чеснота приносить багатство'},
       {en:'Because happiness requires nothing else', uk:'Бо щастя нічого більше не вимагає'},
       {en:'Because external goods do not exist', uk:'Бо зовнішніх благ не існує'}], c:0 },

  { era:'roman', q:{en:'Which ancient teacher of Epictetus emphasized practical moral habits?', uk:'Який давній учитель Епіктета наголошував на практичних моральних звичках?'},
    o:[{en:'Musonius Rufus', uk:'Музоній Руф'},{en:'Seneca', uk:'Сенека'},{en:'Marcus Aurelius', uk:'Марк Аврелій'},{en:'Zeno', uk:'Зенон'}], c:0 },

  { era:'roman', q:{en:'How did Seneca advise dealing with someone who insults you?', uk:'Як Сенека радив поводитися з тим, хто вас ображає?'},
    o:[{en:'Recognize that most wrongdoing stems from ignorance and respond without being conquered by anger', uk:'Визнати, що більшість неправди походить від незнання, і відповісти, не будучи переможеним гнівом'},
       {en:'Respond with equal force', uk:'Відповісти з такою ж силою'},{en:'Ignore them completely', uk:'Повністю ігнорувати їх'},{en:'Report them to authorities', uk:'Повідомити владу'}], c:0 },

  { era:'ancient', q:{en:'What is an example of a "dispreferred indifferent" in Stoic ethics?', uk:'Що є прикладом "відхилюваного байдужого" в стоїчній етиці?'},
    o:[{en:'Illness (as well as poverty, death, or bad reputation)', uk:'Хвороба (а також бідність, смерть або погана репутація)'},
       {en:'Virtue', uk:'Чеснота'},{en:'Wisdom', uk:'Мудрість'},{en:'Justice', uk:'Справедливість'}], c:0 },

  { era:'roman', q:{en:'What does the Stoic metaphor of the "view from above" help practice?', uk:'До чого допомагає стоїчна метафора "погляду згори"?'},
    o:[{en:'Perspective and proportion by placing personal worries within a broader human and cosmic context', uk:'Перспектива і пропорція через розміщення особистих турбот у ширшому людському і космічному контексті'},
       {en:'Astronomy', uk:'Астрономія'},{en:'Geography', uk:'Географія'},{en:'Detachment from all concerns', uk:'Відсторонення від усіх турбот'}], c:0 },

  { era:'roman', q:{en:'A student studies diligently but gets ill on test day. According to Stoicism, where does excellence lie?', uk:'Студент старанно вчиться, але захворів у день тесту. Згідно зі стоїцизмом, де лежить досконалість?'},
    o:[{en:'In their preparation, honesty, and response to the setback—not solely in the final score', uk:'У підготовці, чесності та реакції на setback — не лише в кінцевому балі'},
       {en:'In the final test score', uk:'У кінцевому балі тесту'},{en:'In the teacher\'s judgment', uk:'У судженні вчителя'},{en:'In avoiding illness', uk:'В уникненні хвороби'}], c:0 },

  { era:'ancient', q:{en:'Which three branches traditionally made up the Stoic philosophical curriculum?', uk:'Які три гілки традиційно складали стоїчну філософську програму?'},
    o:[{en:'Logic, physics, and ethics', uk:'Логіка, фізика і етика'},
       {en:'Math, science, and art', uk:'Математика, наука і мистецтво'},
       {en:'Rhetoric, poetry, and history', uk:'Риторика, поезія і історія'},
       {en:'Metaphysics, epistemology, and aesthetics', uk:'Метафізика, епістемологія і естетика'}], c:0 },

  { era:'ancient', q:{en:'In the Stoic orchard metaphor, what does the "fruit" represent?', uk:'Що представляє "плід" в стоїчній метафорі саду?'},
    o:[{en:'Ethics (with logic as the fence and physics as the fertile soil/trees)', uk:'Етика (з логікою як парканом і фізикою як родючим ґрунтом/деревами)'},
       {en:'Logic', uk:'Логіка'},{en:'Physics', uk:'Фізика'},{en:'Rhetoric', uk:'Риторика'}], c:0 },

  { era:'roman', q:{en:'What is prohairesis in Epictetus\'s philosophy?', uk:'Що таке prohairesis у філософії Епіктета?'},
    o:[{en:'Moral choice, volition, or the faculty of deliberate judgment and self-direction', uk:'Моральний вибір, воля або здатність до обдуманого судження і самонаправлення'},
       {en:'Physical strength', uk:'Фізична сила'},{en:'Emotional reaction', uk:'Емоційна реакція'},{en:'Social status', uk:'Соціальний статус'}], c:0 },

  { era:'roman', q:{en:'What does voluntas fati or "willing what happens" mean in practical Stoicism?', uk:'Що означає voluntas fati або "бажання того, що стається" в практичному стоїцизмі?'},
    o:[{en:'Accepting reality as it unfolds while still acting wisely and ethically within your role', uk:'Прийняття реальності такою, якою вона розгортається, продовжуючи діяти мудро і етично в своїй ролі'},
       {en:'Giving up on all plans', uk:'Відмова від усіх планів'},{en:'Blind obedience to fate', uk:'Сліпа покірність долі'},{en:'Passive resignation', uk:'Пасивна resigned'}], c:0 },

  { era:'roman', q:{en:'Which Stoic practice involves evening self-examination?', uk:'Яка стоїчна практика передбачає вечірній самоаналіз?'},
    o:[{en:'Evening review (examining what went well, what went poorly, and how to improve)', uk:'Вечірній огляд (дослідження того, що пішло добре, що погано, і як покращити)'},
       {en:'Morning meditation', uk:'Ранкова медитація'},{en:'Weekly reflection', uk:'Тижнева рефлексія'},{en:'Annual review', uk:'Річний огляд'}], c:0 },

  { era:'ancient', q:{en:'In Stoicism, how does "courage" differ from rashness?', uk:'Чим "мужність" відрізняється від безрозсудства в стоїцизмі?'},
    o:[{en:'Courage is guided by reason and moral duty, whereas rashness acts recklessly without sound judgment', uk:'Мужність керується розумом і моральним обов\'язком, тоді як безрозсудство діє recklessly без здорового судження'},
       {en:'Courage is stronger', uk:'Мужність сильніша'},{en:'Rashness is braver', uk:'Безрозсудство сміливіше'},{en:'They are the same', uk:'Вони однакові'}], c:0 },

  { era:'ancient', q:{en:'How does Stoic "temperance" operate in everyday life?', uk:'Як стоїчна "помірність" діє в повсякденному житті?'},
    o:[{en:'Practicing self-restraint, balance, and moderation in desires and impulses', uk:'Практика стриманості, балансу і помірності в бажаннях і імпульсах'},
       {en:'Denying all pleasures', uk:'Заперечення всіх задоволень'},{en:'Indulging moderately', uk:'Помірне потурання'},{en:'Following all desires', uk:'Слідувати всім бажанням'}], c:0 },

  { era:'ancient', q:{en:'What does the Stoic concept of sympatheia refer to?', uk:'До чого відноситься стоїчне поняття sympatheia?'},
    o:[{en:'The interconnectedness of all parts of the cosmos as a unified whole', uk:'Взаємопов\'язаність усіх частин космосу як єдиного цілого'},
       {en:'Personal sympathy', uk:'Особиста симпатія'},{en:'Emotional contagion', uk:'Емоційне зараження'},{en:'Social empathy', uk:'Соціальна емпатія'}], c:0 },

  { era:'ancient', q:{en:'What is the Stoic view on wealth and poverty?', uk:'Який стоїчний погляд на багатство і бідність?'},
    o:[{en:'Wealth can be a preferred indifferent if used wisely, but neither wealth nor poverty makes a person good or bad', uk:'Багатство може бути переважним байдужим, якщо використовується мудро, але ні багатство, ні бідність не роблять людину доброю або поганою'},
       {en:'Wealth is always evil', uk:'Багатство завжди зло'},{en:'Poverty is virtuous', uk:'Бідність чеснотна'},{en:'Both are irrelevant', uk:'Обидва не мають значення'}], c:0 },

  { era:'ancient', q:{en:'Why do Stoics emphasize "the present moment"?', uk:'Чому стоїки наголошують на "теперішньому моменті"?'},
    o:[{en:'The past is already gone, the future is uncertain, and the present is where choices and virtue happen', uk:'Минуле вже минуло, майбутнє невизначене, а теперішнє — там, де відбуваються вибори і чеснота'},
       {en:'The future does not exist', uk:'Майбутнє не існує'},{en:'The past is irrelevant', uk:'Минуле не має значення'},{en:'Only the present is real', uk:'Тільки теперішнє реальне'}], c:0 },

  { era:'roman', q:{en:'A friend repeatedly cancels plans at the last minute. How would you respond using Stoic reasoning?', uk:'Друг постійно скасовує плани в останню мить. Як відповісти, використовуючи стоїчне мислення?'},
    o:[{en:'Accept that you cannot force another person\'s choices, communicate clearly, and adjust your plans calmly', uk:'Прийняти, що неможливо змусити іншу людину до вибору, чітко комунікувати і спокійно коригувати плани'},
       {en:'End the friendship immediately', uk:'Негайно припинити дружбу'},{en:'Demand an explanation', uk:'Вимагати пояснення'},{en:'Stop making plans with anyone', uk:'Припинити будувати плани з ким-небудь'}], c:0 }
];

/* ============================================================
   TRAINING PLAN — bilingual long-form content
   ============================================================ */
const TRAINING_PLAN = {
  intro: {
    title: {
      en: 'Stoicism in Practice: Comprehensive Guide & Training Plans',
      uk: 'Стоїцизм на практиці: Повний посібник і плани тренувань'
    },
    p1: {
      en: 'Stoicism is not a specialized technical skill; rather, it functions as a cognitive and ethical operating system. Historically divided into Logic (how we evaluate impressions and reason clearly), Physics (understanding cause, effect, and our place in an interconnected system), and Ethics (how we act with virtue), it yields the highest return in environments where rational self-regulation, clear judgment under pressure, and principled action matter more than controlling external outcomes.',
      uk: 'Стоїцизм — це не спеціалізований технічний навик; скоріше, він функціонує як когнітивна та етична операційна система. Історично поділений на Логіку (як ми оцінюємо враження і мислимо ясно), Фізику (розуміння причини, наслідку та нашого місця у взаємопов\'язаній системі) і Етику (як ми діємо з чеснотою), він дає найвищий результат у середовищах, де раціональне саморегулювання, ясність судження під тиском і принципові дії важливіші за контроль зовнішніх результатів.'
    },
    p2: {
      en: 'Below you will find a detailed breakdown of where Stoicism delivers the highest practical value, where it has limitations, and a structured 4-week training protocol you can start today.',
      uk: 'Нижче ви знайдете детальний розбір того, де стоїцизм дає найвищу практичну цінність, де він має обмеження, і структурований 4-тижневий протокол тренувань, який ви можете почати сьогодні.'
    }
  },

  domains: {
    title: { en: 'High-Impact Domains & Specialties', uk: 'Сфери високого впливу та спеціальності' },
    subtitle: {
      en: 'Where Stoicism delivers the highest practical value and the philosophical mechanisms at work.',
      uk: 'Де стоїцизм дає найвищу практичну цінність і які філософські механізми діють.'
    },
    headers: {
      en: ['Domain / Specialty', 'Operational Value & Mechanism', 'Core Stoic Concepts'],
      uk: ['Сфера / Спеціальність', 'Операційна цінність і механізм', 'Основні стоїчні концепції']
    },
    rows: [
      {
        domain: { en: 'High-Stakes Leadership & Crisis Management', uk: 'Лідерство в умовах високих ризиків та управління кризами' },
        value: { en: 'Prevents emotional contagion during emergencies. By separating immediate duty from outcome anxiety, leaders maintain clarity when timelines slip or data is incomplete.', uk: 'Запобігає емоційному зараженню під час надзвичайних ситуацій. Відокремлюючи негайний обов\'язок від тривоги за результат, лідери зберігають ясність, коли терміни зсуваються або дані неповні.' },
        concepts: { en: 'Dichotomy of Control; Appropriate Action (kathekon)', uk: 'Дихотомія контролю; Належна дія (kathekon)' }
      },
      {
        domain: { en: 'Engineering, Operations & Technical Problem-Solving', uk: 'Інженерія, операції та технічне вирішення проблем' },
        value: { en: 'Eliminates ego attachment to failing hypotheses or designs. Trains practitioners to observe system failures without catastrophizing, accelerating root-cause analysis.', uk: 'Усуває его-прив\'язаність до невдалих гіпотез чи дизайнів. Тренує фахівців спостерігати за збоями системи без катастрофізації, прискорюючи аналіз першопричин.' },
        concepts: { en: 'Objective Representation; Assent (synkatathesis)', uk: 'Об\'єктивне уявлення; Згода (synkatathesis)' }
      },
      {
        domain: { en: 'High-Pressure & High-Variance Professions', uk: 'Професії з високим тиском і високою дисперсією' },
        value: { en: 'Equips surgeons, trial lawyers, traders, emergency responders, and founders to absorb asymmetric risk, variance, and sudden losses without decision fatigue or burnout.', uk: 'Озброює хірургів, судових адвокатів, трейдерів, рятувальників і засновників здатністю поглинати асиметричний ризик, дисперсію і раптові втрати без втоми від рішень чи вигорання.' },
        concepts: { en: 'Preferred vs. Dispreferred Indifferents; Inner Citadel', uk: 'Переважні та відхилювані байдужі; Внутрішня цитадель' }
      },
      {
        domain: { en: 'Teaching, Mentoring & Coaching', uk: 'Викладання, менторство та коучинг' },
        value: { en: 'Builds enduring patience with learners\' mistakes. Shifts focus from forcing student outcomes to modeling consistent habits, clear feedback, and fairness.', uk: 'Будує стійке терпіння до помилок учнів. Зміщує фокус з примусових результатів учнів на моделювання послідовних звичок, чіткого зворотного зв\'язку та справедливості.' },
        concepts: { en: 'Oikeiosis (expanding circles of care); Discipline of Action', uk: 'Oikeiosis (розширення кіл турботи); Дисципліна дії' }
      },
      {
        domain: { en: 'Negotiation, Conflict & Difficult Conversations', uk: 'Переговори, конфлікти та складні розмови' },
        value: { en: 'Strips away status-seeking and reactive anger. Enables active listening, firm ethical boundaries, and commitment to equitable resolutions rather than hollow ego victories.', uk: 'Знімає пошук статусу і реактивний гнів. Дозволяє активне слухання, тверді етичні межі та відданість справедливим рішенням замість порожніх его-перемог.' },
        concepts: { en: 'Justice (dikaiosyne); Temperance (sophrosyne)', uk: 'Справедливість (dikaiosyne); Помірність (sophrosyne)' }
      },
      {
        domain: { en: 'Personal Finance & Long-Term Planning', uk: 'Особисті фінанси та довгострокове планування' },
        value: { en: 'Inoculates against lifestyle inflation, FOMO-driven speculation, and market panic by anchoring financial behavior to sufficiency and pre-planned risk thresholds.', uk: 'Щеплює проти інфляції способу життя, спекуляцій на основі FOMO та ринкової паніки, закріплюючи фінансову поведінку на достатності та заздалегідь визначених порогах ризику.' },
        concepts: { en: 'Premeditatio Malorum; Moderation', uk: 'Premeditatio Malorum; Помірність' }
      },
      {
        domain: { en: 'Creative & Deep-Focus Craft', uk: 'Творчість та глибока концентрація' },
        value: { en: 'Protects attention in distraction-heavy environments. Detaches artistic or intellectual self-worth from algorithmic metrics, critics, or public reception.', uk: 'Захищає увагу в середовищах з великою кількістю відволікань. Відокремлює художню чи інтелектуальну самоцінність від алгоритмічних метрик, критиків чи публічного сприйняття.' },
        concepts: { en: 'Focus on the Present (kairos); Reserve Clause (hypexairesis)', uk: 'Фокус на теперішньому (kairos); Застереження (hypexairesis)' }
      }
    ]
  },

  clarifications: {
    title: { en: 'Where Stoicism Is Less Suited', uk: 'Де стоїцизм менш застосовний' },
    subtitle: {
      en: 'Misapplying Stoicism creates predictable blind spots. Recognizing its boundaries ensures healthy, evidence-aligned application.',
      uk: 'Неправильне застосування стоїцизму створює передбачувані сліпі зони. Визнання його меж забезпечує здорове, доказове застосування.'
    },
    items: [
      {
        letter: 'A',
        title: { en: 'Clinical Mental Health & Trauma Recovery', uk: 'Клінічне психічне здоров\'я та відновлення після травми' },
        limitation: {
          en: 'Stoic cognitive reframing directly inspired modern CBT and REBT. However, self-directed Stoic philosophy is not a substitute for licensed clinical diagnosis, trauma-informed therapy, or medical treatment for major depressive disorder, PTSD, OCD, or severe anxiety disorders.',
          uk: 'Стоїчне когнітивне переформулювання безпосередньо надихнуло сучасну КПТ та РЕТ. Проте самостійна стоїчна філософія не є заміною ліцензованій клінічній діагностиці, травмо-інформованій терапії чи медичному лікуванню великого депресивного розладу, ПТСР, ОКР чи тяжких тривожних розладів.'
        },
        risk: {
          en: 'Using Stoic self-reliance to avoid professional care or shame oneself for experiencing involuntary neurobiological distress.',
          uk: 'Використання стоїчної самодостатності для уникнення професійної допомоги або сорому за переживання мимовільного нейробіологічного стресу.'
        }
      },
      {
        letter: 'B',
        title: { en: 'Domain-Specific Technical & Quantitative Mastery', uk: 'Спеціалізоване технічне та кількісне майстерність' },
        limitation: {
          en: 'Stoicism governs meta-cognition (how you manage your mind while working), not domain expertise. Staying calm during a surgical complication, software outage, or legal cross-examination is useless without deep technical competence.',
          uk: 'Стоїцизм керує мета-когніцією (як ви керуєте розумом під час роботи), а не предметною експертизою. Зберігати спокій під час хірургічного ускладнення, збою програмного забезпечення чи юридичного перехресного допиту марно без глибокої технічної компетентності.'
        },
        risk: {
          en: 'Confusing philosophical equanimity with preparedness.',
          uk: 'Плутати філософську рівновагу з підготовленістю.'
        }
      },
      {
        letter: 'C',
        title: { en: 'Relational Intimacy, Grief, and Spontaneous Art', uk: 'Реляційна близькість, горе та спонтанне мистецтво' },
        limitation: {
          en: 'Ancient Stoics distinguished between destructive passions (pathē, irrational impulses like rage or panic) and healthy rational feelings (eupatheiai, such as joy, caution, and goodwill). However, modern practitioners frequently misinterpret apatheia as cold emotional suppression.',
          uk: 'Давні стоїки розрізняли руйнівні пристрасті (pathē, ірраціональні імпульси, як гнів чи паніка) і здорові раціональні почуття (eupatheiai, як радість, обачність і доброзичливість). Проте сучасні практики часто неправильно тлумачать апатейю як холодне емоційне придушення.'
        },
        risk: {
          en: 'Becoming overly analytical, distant, or rigid when a partner needs emotional validation, when grieving a profound loss, or when creative work requires uninhibited play and spontaneity.',
          uk: 'Ставати надто аналітичним, відстороненим чи жорстким, коли партнер потребує емоційної валідації, під час глибокого горя, чи коли творча робота вимагає вільної гри та спонтанності.'
        }
      }
    ]
  },

  training: {
    title: { en: '4-Week Progressive Training Protocol', uk: '4-тижневий прогресивний протокол тренувань' },
    subtitle: {
      en: 'Built for professionals in leadership, engineering, finance, medicine, law, and high-output creative fields.',
      uk: 'Створений для професіоналів у лідерстві, інженерії, фінансах, медицині, праві та високопродуктивних творчих сферах.'
    },
    daily: {
      title: { en: 'Daily Core Practices (15 Minutes Total)', uk: 'Щоденні базові практики (15 хвилин загалом)' },
      items: [
        {
          title: { en: 'Morning Premeditatio & Reserve Clause (5 mins)', uk: 'Ранкова Premeditatio та застереження (5 хв)' },
          text: {
            en: 'Review your calendar and identify the highest-friction task or interaction. Apply the Reserve Clause: "I will prepare thoroughly and execute X to the best of my ability, fate permitting." Explicitly list what lies inside your control (preparation, tone, integrity) versus outside (client decisions, market swings, system bugs).',
            uk: 'Перегляньте календар і визначте завдання чи взаємодію з найбільшим тертям. Застосуйте застереження: "Я ретельно підготуюся і виконаю X найкращим чином, якщо доля дозволить." Чітко випишіть, що в вашій владі (підготовка, тон, цілісність), а що ні (рішення клієнтів, ринкові коливання, баги системи).'
          }
        },
        {
          title: { en: 'The Assent Pause & Physical Definition (In the moment — 30 seconds)', uk: 'Пауза згоди та фізичне визначення (В моменті — 30 секунд)' },
          text: {
            en: 'When triggered by bad news, criticism, or a sudden failure, halt action for one full breath before responding. Practice Objective Description: strip away loaded adjectives ("disastrous," "unfair," "ruined") and describe the event in plain, literal terms.',
            uk: 'Коли спровоковані поганими новинами, критикою чи раптовим провалом, зупиніть дію на один повний вдих перед відповіддю. Практикуйте Об\'єктивний Опис: зніміть навантажені прикметники ("катастрофічний", "несправедливий", "зруйнований") і опишіть подію простими, буквальними термінами.'
          }
        },
        {
          title: { en: 'Evening Philosophical Audit (5–10 mins)', uk: 'Вечірній філософський аудит (5–10 хв)' },
          text: {
            en: 'Following Seneca\'s nightly routine, journal briefly on three prompts without self-flagellation: Where did I act with wisdom, courage, justice, or restraint today? Where did I give assent to an unhelpful impression or react impulsively? What concrete adjustment will I make tomorrow?',
            uk: 'Дотримуючись вечірньої рутини Сенеки, коротко запишіть у щоденник три пункти без самобичування: Де я діяв з мудрістю, мужністю, справедливістю чи стриманістю сьогодні? Де я дав згоду непотрібному враженню чи реагував імпульсивно? Яке конкретне коригування я зроблю завтра?'
          }
        }
      ]
    },
    weeks: [
      {
        num: 1,
        title: { en: 'Dichotomy of Control & Attention Hygiene', uk: 'Дихотомія контролю та гігієна уваги' },
        target: { en: 'Operations, Engineering, Executive Leadership, Finance', uk: 'Операції, Інженерія, Виконавче лідерство, Фінанси' },
        objective: {
          en: 'Eliminate wasted cognitive energy on uncontrollable variables.',
          uk: 'Усунути марнування когнітивної енергії на неконтрольовані змінні.'
        },
        drill: {
          en: 'Audit your active task list and inbox each morning. Categorize every item into Direct Control, Influence, or No Control. Drop or archive "No Control" items immediately. Execute two 60-minute deep-work blocks daily with all digital notifications disabled.',
          uk: 'Щоранку перевіряйте активний список завдань і пошту. Класифікуйте кожен пункт як Прямий контроль, Вплив, чи Без контролю. Негайно відкиньте або архівуйте пункти "Без контролю". Виконуйте два 60-хвилинні блоки глибокої роботи щодня з вимкненими цифровими сповіщеннями.'
        }
      },
      {
        num: 2,
        title: { en: 'Structured Premeditatio Malorum & Pre-Mortems', uk: 'Структурована Premeditatio Malorum та передсмертний аналіз' },
        target: { en: 'Crisis Management, Risk/Finance, Software Architecture, Medicine', uk: 'Управління кризами, Ризик/Фінанси, Архітектура ПЗ, Медицина' },
        objective: {
          en: 'Convert diffuse anxiety into concrete contingency planning.',
          uk: 'Перетворити дифузну тривогу на конкретне планування непередбачених ситуацій.'
        },
        drill: {
          en: 'Run a 15-minute written pre-mortem on your highest-stakes project. Assume the project has failed six months from now. Identify the three most likely causes, design a concrete mitigation protocol for each today, and then deliberately release worry about the rest.',
          uk: 'Проведіть 15-хвилинний письмовий передсмертний аналіз вашого найризикованішого проєкту. Припустіть, що проєкт провалився через шість місяців. Визначте три найімовірніші причини, розробіть конкретний протокол пом\'якшення для кожної сьогодні, а потім свідомо відпустіть турботу про решту.'
        }
      },
      {
        num: 3,
        title: { en: 'Detachment from Outcomes & External Validation', uk: 'Відокремлення від результатів та зовнішнього визнання' },
        target: { en: 'Entrepreneurship, Law, Sales, Creative & Academic Craft', uk: 'Підприємництво, Право, Продажі, Творчість та академічна робота' },
        objective: {
          en: 'Anchor self-worth to process integrity rather than external verdicts.',
          uk: 'Закріпити самоцінність на цілісності процесу, а не на зовнішніх вердиктах.'
        },
        drill: {
          en: 'Before submitting work, pitching, or publishing, write down your Internal Standard of Excellence (e.g., clarity, honesty, rigor). Once delivered, treat the external outcome (acceptance, critique, metrics) strictly as neutral data for future iteration rather than a verdict on your character.',
          uk: 'Перед поданням роботи, пітчингом чи публікацією випишіть свій Внутрішній Стандарт Досконалості (напр., ясність, чесність, строгість). Після доставки сприймайте зовнішній результат (прийняття, критику, метрики) строго як нейтральні дані для майбутньої ітерації, а не як вердикт вашому характеру.'
        }
      },
      {
        num: 4,
        title: { en: 'Oikeiosis & Non-Reactive Conflict Resolution', uk: 'Oikeiosis та нереактивне вирішення конфліктів' },
        target: { en: 'Negotiation, Management, Teaching, Coaching', uk: 'Переговори, Менеджмент, Викладання, Коучинг' },
        objective: {
          en: 'Replace adversarial ego-defense with fairness and clear communication.',
          uk: 'Замінити ворожу его-оборону справедливістю та чіткою комунікацією.'
        },
        drill: {
          en: 'In every tense meeting or disagreement this week, restate the other person\'s core concern accurately before presenting your own argument. Separate the person\'s behavior (often driven by stress, incentives, or blind spots) from your own calm, principled response.',
          uk: 'На кожній напруженій зустрічі чи незгоді цього тижня точно переформулюйте основне занепокоєння іншої людини перед тим, як представити власний аргумент. Відокремте поведінку людини (часто керовану стресом, стимулами чи сліпими зонами) від вашої власної спокійної, принципової реакції.'
        }
      }
    ]
  },

  complementary: {
    title: { en: 'Complementary Training for Stoic Blind Spots', uk: 'Доповнююче тренування для сліпих зон стоїцизму' },
    subtitle: {
      en: 'To build a complete, balanced toolkit, pair Stoic practices with these evidence-based complements.',
      uk: 'Для побудови повного, збалансованого набору інструментів поєднуйте стоїчні практики з цими доказовими доповненнями.'
    },
    headers: {
      en: ['Domain / Blind Spot', 'Complementary Discipline', 'Actionable Training Protocol'],
      uk: ['Сфера / Сліпа зона', 'Доповнююча дисципліна', 'Дієвий протокол тренувань']
    },
    rows: [
      {
        domain: { en: 'Clinical Mental Health & Trauma', uk: 'Клінічне психічне здоров\'я та травма' },
        discipline: { en: 'Evidence-Based Psychotherapy & Somatic Grounding', uk: 'Доказова психотерапія та соматичне заземлення' },
        protocol: { en: 'Practice daily interoceptive body scans (noticing physical tension, heart rate, or fatigue without immediately intellectualizing them). Partner with a licensed therapist for persistent anxiety, depression, or trauma.', uk: 'Практикуйте щоденні інтероцептивні сканування тіла (помічаючи фізичну напругу, серцевий ритм чи втому без негайної інтелектуалізації). Співпрацюйте з ліцензованим терапевтом при стійкій тривозі, депресії чи травмі.' }
      },
      {
        domain: { en: 'Emotional Intimacy & Interpersonal Care', uk: 'Емоційна близькість та міжособистісна турбота' },
        discipline: { en: 'Nonviolent Communication (NVC) & Active Empathy', uk: 'Ненасильницька комунікація (NVC) та активна емпатія' },
        protocol: { en: 'During personal conversations, suspend problem-solving and Stoic reframing. Practice Reflective Listening: validate the other person\'s emotions first before offering perspective.', uk: 'Під час особистих розмов призупиніть вирішення проблем і стоїчне переформулювання. Практикуйте Рефлексивне Слухання: спочатку валідуйте емоції іншої людини, перш ніж пропонувати перспективу.' }
      },
      {
        domain: { en: 'Spontaneous Artistic & Creative Flow', uk: 'Спонтанний художній та творчий потік' },
        discipline: { en: 'Improvisation, Divergent Play & Flow Training', uk: 'Імпровізація, дивергентна гра та тренування потоку' },
        protocol: { en: 'Schedule 30-minute "zero-judgment creation" blocks (freewriting, sketching, musical improv, rapid prototyping) where Stoic self-monitoring is deliberately turned off until the editing phase.', uk: 'Заплануйте 30-хвилинні блоки "творчості без судження" (вільне письмо, малювання, музична імпровізація, швидке прототипування), де стоїчний самоконтроль свідомо вимкнено до фази редагування.' }
      },
      {
        domain: { en: 'Deep Technical & Scientific Mastery', uk: 'Глибока технічна та наукова майстерність' },
        discipline: { en: 'Deliberate Practice & Empirical Feedback Loops', uk: 'Навмисна практика та емпіричні цикли зворотного зв\'язку' },
        protocol: { en: 'Pair Stoic patience with structured skill acquisition: isolate weak sub-skills, run controlled experiments, measure objective error rates, and seek rigorous peer review from domain experts.', uk: 'Поєднуйте стоїчне терпіння зі структурованим набуттям навичок: ізолюйте слабкі піднавички, проводьте контрольовані експерименти, вимірюйте об\'єктивні рівні помилок і шукайте сувору рецензію від експертів предметної області.' }
      }
    ]
  },

  sources: {
    title: { en: 'Curated Sources & Further Reading', uk: 'Відібрані джерела та подальше читання' },
    sections: [
      {
        title: { en: 'Primary Ancient Texts (Free Online Access)', uk: 'Первинні давні тексти (безкоштовний онлайн-доступ)' },
        items: [
          {
            title: { en: 'Epictetus — Enchiridion & Discourses', uk: 'Епіктет — Енхірідіон та Бесіди' },
            desc: { en: 'Essential reading on the Dichotomy of Control, prohairesis (moral choice), and training impressions.', uk: 'Обов\'язкове читання про дихотомію контролю, prohairesis (моральний вибір) та тренування вражень.' },
            link: 'http://classics.mit.edu/Epictetus/epicench.html'
          },
          {
            title: { en: 'Marcus Aurelius — Meditations', uk: 'Марк Аврелій — Роздуми' },
            desc: { en: 'Private field notes on leadership, duty, perspective, and working with difficult people.', uk: 'Приватні польові нотатки про лідерство, обов\'язок, перспективу та роботу зі складними людьми.' },
            link: 'http://classics.mit.edu/Antoninus/meditations.html'
          },
          {
            title: { en: 'Seneca — Moral Letters & On the Shortness of Life', uk: 'Сенека — Моральні листи та Про короткість життя' },
            desc: { en: 'Practical essays on time management, anger, wealth, friendship, and adversity.', uk: 'Практичні есе про управління часом, гнів, багатство, дружбу та негаразди.' },
            link: 'https://en.wikisource.org/wiki/Moral_letters_to_Lucilius'
          }
        ]
      },
      {
        title: { en: 'Academic Overviews & Reference Guides', uk: 'Академічні огляди та довідкові посібники' },
        items: [
          {
            title: { en: 'Stanford Encyclopedia of Philosophy — Stoicism', uk: 'Стенфордська енциклопедія філософії — Стоїцизм' },
            desc: { en: 'Peer-reviewed, comprehensive academic breakdown of Stoic logic, physics, ethics, and psychology.', uk: 'Рецензований, всебічний академічний розбір стоїчної логіки, фізики, етики та психології.' },
            link: 'https://plato.stanford.edu/entries/stoicism/'
          },
          {
            title: { en: 'Internet Encyclopedia of Philosophy — Stoicism & Stoic Ethics', uk: 'Інтернет-енциклопедія філософії — Стоїцизм та стоїчна етика' },
            desc: { en: 'Accessible scholarly introductions to Stoic virtue theory, emotions (pathē vs. eupatheiai), and moral progress.', uk: 'Доступні наукові вступи до стоїчної теорії чесноти, емоцій (pathē проти eupatheiai) та морального прогресу.' },
            link: 'https://iep.utm.edu/stoicism/'
          }
        ]
      },
      {
        title: { en: 'Modern Psychology, Evidence & Practice', uk: 'Сучасна психологія, докази та практика' },
        items: [
          {
            title: { en: 'Modern Stoicism Organization', uk: 'Організація Modern Stoicism' },
            desc: { en: 'Academic and clinical research consortium behind Stoic Week and Stoic Mindfulness and Resilience Training (SMRT), publishing annual empirical data on Stoic practice and wellbeing.', uk: 'Академічний та клінічний дослідницький консорціум за Stoic Week та SMRT, що публікує річні емпіричні дані про стоїчну практику та благополуччя.' },
            link: 'https://modernstoicism.com/'
          },
          {
            title: { en: 'Donald Robertson — Stoic Philosophy as CBT', uk: 'Дональд Робертсон — Стоїчна філософія як КПТ' },
            desc: { en: 'Detailed exploration of how ancient Stoic exercises map onto modern CBT/REBT, along with clinical boundaries.', uk: 'Детальне дослідження того, як давні стоїчні вправи відображаються на сучасній КПТ/РЕТ, разом з клінічними межами.' },
            link: 'https://donaldrobertson.name/2019/09/16/stoic-philosophy-as-a-cognitive-behavioral-therapy-2/'
          },
          {
            title: { en: 'Massimo Pigliucci — Stoicism Resources & Modern Practice', uk: 'Массімо Пільюччі — Ресурси стоїцизму та сучасна практика' },
            desc: { en: 'Philosophical guides bridging classical Stoic ethics with contemporary science and daily civic life.', uk: 'Філософські посібники, що з\'єднують класичну стоїчну етику з сучасною наукою та щоденним громадянським життям.' },
            link: 'https://massimopigliucci.net/stoicism/'
          }
        ]
      }
    ]
  }
};