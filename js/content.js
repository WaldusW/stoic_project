/* ============================================================
   CONTENT DATA — All learning materials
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
            uk:'Сенека: "Ти живеш так, ніби маєш жити вічно... хоча життя вислизає."'} },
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
  { id:'meditations', era:'roman', author:'Marcus Aurelius', title:{en:'Meditations', uk:'Роздуми'},
    summary:{en:'Private notebooks of a Roman emperor — the most personal Stoic book ever written.',
             uk:'Приватні нотатки римського імператора — найособистіша стоїчна книга.'},
    detail:{en:'12 books of short reflections. Read slowly, a few passages a day, as a mirror for your own thoughts.',
            uk:'12 книг коротких роздумів. Читайте повільно, по кілька уривків на день, як дзеркало власних думок.'} },
  { id:'letters', era:'roman', author:'Seneca', title:{en:'Letters to Lucilius', uk:'Листи до Луцілія'},
    summary:{en:'124 letters on friendship, death, time, wealth and the good life.',
             uk:'124 листи про дружбу, смерть, час, багатство та добре життя.'},
    detail:{en:'The best entry point to Stoicism for modern readers. Each letter is a short, vivid lesson.',
            uk:'Найкращий вхід у стоїцизм для сучасного читача. Кожен лист — короткий яскравий урок.'} },
  { id:'discourses', era:'roman', author:'Epictetus', title:{en:'Discourses', uk:'Бесіди'},
    summary:{en:'Recorded lectures, full of dialogue and sharp reasoning.',
             uk:'Записані лекції, сповнені діалогу й гострої аргументації.'},
    detail:{en:'Four books survive. Demanding but the richest source of Epictetus\' teaching.',
            uk:'Збереглося чотири книги. Складні, але найбагатше джерело вчення Епіктета.'} },
  { id:'enchiridion', era:'roman', author:'Epictetus', title:{en:'Enchiridion (Handbook)', uk:'Енхірідіон (Посібник)'},
    summary:{en:'A tiny manual of practical rules for living.',
             uk:'Крихітний посібник практичних правил життя.'},
    detail:{en:'53 short sections. Perfect for memorization and daily review.',
            uk:'53 короткі розділи. Ідеальний для запам\'ятовування та щоденного повторення.'} },
  { id:'brevitate', era:'roman', author:'Seneca', title:{en:'On the Shortness of Life', uk:'Про короткість життя'},
    summary:{en:'A fierce essay against wasting time.',
             uk:'Палкий есе проти марнування часу.'},
    detail:{en:'Read in one sitting. A wake‑up call about how we spend our days.',
            uk:'Читається за один присід. Пробудження про те, як ми проводимо дні.'} },
  { id:'ira', era:'roman', author:'Seneca', title:{en:'On Anger', uk:'Про гнів'},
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
   TRAINING PLAN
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

/* ============================================================
   QUIZ BANKS
   ============================================================ */
const MODERN_QUIZ = [
  { era:'modern', q:{en:'You spend two hours doomscrolling outrage posts and feel exhausted and bitter. How would a Stoic view this?', uk:'Ви дві години гортаєте обурливі дописи і почуваєтеся виснаженим. Як би це розглянув стоїк?'},
    o:[{en:'The headline is an external impression; your prolonged outrage is an assent you chose.', uk:'Заголовок — зовнішнє враження; ваше тривале обурення — це згода, яку ви обрали.'},
       {en:'Social media companies control your emotions, so it is not your fault.', uk:'Соцмережі контролюють ваші емоції, тож це не ваша провина.'},
       {en:'Your reaction proves you care deeply about justice.', uk:'Ваша реакція доводить, що ви глибоко дбаєте про справедливість.'},
       {en:'The news is always biased, so you should ignore it completely.', uk:'Новини завжди упереджені, тому їх треба повністю ігнорувати.'}], c:0 }
];

const MASTERY_QUIZ = [
  { era:'roman', q:{en:'Which Stoic philosopher wrote the Meditations as private reflections while campaigning on the Roman frontier?', uk:'Який стоїчний філософ написав "Роздуми" як приватні роздуми під час походів на римському кордоні?'},
    o:[{en:'Marcus Aurelius', uk:'Марк Аврелій'},{en:'Seneca', uk:'Сенека'},{en:'Epictetus', uk:'Епіктет'},{en:'Zeno', uk:'Зенон'}], c:0 }
];
