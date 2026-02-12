
export type Language = 'kz' | 'ru';

export interface TranslationSchema {
  hero: {
    title: string;
    subtitle: string;
    target: string;
    date: string;
    cta: string;
  };
  stats: {
    stages: string;
    participants: string;
    prizes: string;
  };
  marquee: string[];
  features: {
    title: string;
    logic: string;
    logicDesc: string;
    speed: string;
    speedDesc: string;
    team: string;
    teamDesc: string;
  };
  modal: {
    title: string;
    close: string;
    stage1: { title: string; desc: string };
    stage2: { title: string; desc: string };
    stage3: { title: string; desc: string };
    prize: { title: string; desc: string };
    tips: string;
  };
  details: {
    title: string;
    teamSize: string;
    teamSizeDesc: string;
    notification: string;
    notificationDesc: string;
    uniform: string;
    uniformDesc: string;
    contact: string;
    contactDesc: string;
  };
  aiAssistant: {
    title: string;
    placeholder: string;
    button: string;
    suggestion: string;
  };
  footer: string;
}

export const translations: Record<Language, TranslationSchema> = {
  kz: {
    hero: {
      title: "IQ AEC",
      subtitle: "Интеллектуалды дода",
      target: "Болашақ көшбасшылар мен дарынды студенттер үшін",
      date: "13 ақпан, 13:00",
      cta: "Қатысуға өтінім",
    },
    stats: {
      stages: "3 Кезең",
      participants: "Шектеусіз мүмкіндік",
      prizes: "Бағалы сыйлықтар",
    },
    marquee: ["ЛОГИКА", "БІЛІМ", "ЖЫЛДАМДЫҚ", "КОМАНДА", "ЖЕҢІС", "ИНТЕЛЛЕКТ", "IQ AEC"],
    features: {
      title: "Неге қатысу керек?",
      logic: "Логиканы дамыту",
      logicDesc: "Күрделі есептерді шешу арқылы сыни ойлауды шыңдаңыз.",
      speed: "Шешім қабылдау",
      speedDesc: "Миллисекундтар маңызды болатын блиц-турнирлер.",
      team: "Командалық рух",
      teamDesc: "Бірлесе жұмыс істеп, ортақ жеңіске бірге жету.",
    },
    modal: {
      title: "Ойын бағдарламасы",
      close: "Жабу",
      stage1: { title: "Логикалық кезең", desc: "Ең күрделі жұмбақтар мен логикалық тапсырмалар." },
      stage2: { title: "Блиц-турнир", desc: "Жылдамдық пен ұшқыр ойға арналған сұрақтар." },
      stage3: { title: "Финал", desc: "Үздіктердің текетіресі мен шешуші сәт." },
      prize: { title: "Басты жүлде", desc: "Жеңімпаздарға арналған кубок пен арнайы сыйлықтар!" },
      tips: "Кеңес: Командалық рух пен біркелкі киім сізге сенімділік береді!",
    },
    details: {
      title: "Ойын шарттары",
      teamSize: "3 қатысушы",
      teamSizeDesc: "Әр топ 3 бірінші курс студентінен құралуы қажет.",
      notification: "Хабарландыру",
      notificationDesc: "Топ атауы мен таныстырылымын бүгін кешке дейін хабарлаңыз.",
      uniform: "Киім үлгісі",
      uniformDesc: "Командалардың бірегейлігі үшін біркелкі киім қажет.",
      contact: "Байланыс",
      contactDesc: "Ұйымдастырушы: 8 778 570 48 59",
    },
    aiAssistant: {
      title: "AI Интеллект",
      placeholder: "Сұрақ қойыңыз...",
      button: "Жіберу",
      suggestion: "IQ AEC туралы сұраңыз немесе топ атын ойластырыңыз",
    },
    footer: "© 2025 IQ AEC. Интеллектуалды даму орталығы.",
  },
  ru: {
    hero: {
      title: "IQ AEC",
      subtitle: "Интеллектуальная битва",
      target: "Для будущих лидеров и талантливых студентов",
      date: "13 февраля, 13:00",
      cta: "Подать заявку",
    },
    stats: {
      stages: "3 Этапа",
      participants: "Безграничные возможности",
      prizes: "Ценные призы",
    },
    marquee: ["ЛОГИКА", "ЗНАНИЯ", "СКОРОСТЬ", "КОМАНДА", "ПОБЕДА", "ИНТЕЛЛЕКТ", "IQ AEC"],
    features: {
      title: "Почему стоит участвовать?",
      logic: "Развитие логики",
      logicDesc: "Оттачивайте критическое мышление, решая сложные задачи.",
      speed: "Скорость решений",
      speedDesc: "Блиц-турниры, где важна каждая миллисекунда.",
      team: "Командный дух",
      teamDesc: "Работайте сообща и достигайте общей победы вместе.",
    },
    modal: {
      title: "Программа игры",
      close: "Закрыть",
      stage1: { title: "Этап логики", desc: "Самые каверзные загадки и логические задачи." },
      stage2: { title: "Блиц-турнир", desc: "Вопросы на скорость и сообразительность." },
      stage3: { title: "Финал", desc: "Битва лучших и решающий момент." },
      prize: { title: "Главный приз", desc: "Кубок победителей и специальные призы!" },
      tips: "Совет: Командный дух и единая форма добавят вам уверенности!",
    },
    details: {
      title: "Условия участия",
      teamSize: "3 участника",
      teamSizeDesc: "Каждая команда должна состоять из 3 первокурсников.",
      notification: "Уведомление",
      notificationDesc: "Название команды и презентацию нужно сообщить до вечера.",
      uniform: "Дресс-код",
      uniformDesc: "Для уникальности команд форма одежды должна быть одинаковой.",
      contact: "Контакты",
      contactDesc: "Организатор: 8 778 570 48 59",
    },
    aiAssistant: {
      title: "AI Интеллект",
      placeholder: "Задайте вопрос...",
      button: "Отправить",
      suggestion: "Спросите об IQ AEC или придумайте название команды",
    },
    footer: "© 2025 IQ AEC. Центр интеллектуального развития.",
  }
};
