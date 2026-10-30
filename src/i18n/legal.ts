import type { Lang } from "../config/types";

export const CONTACT_EMAIL = "ayed.moetez@gmail.com";
export const LEGAL_UPDATED: Record<Lang, string> = { ar: "30 أكتوبر 2026", fr: "30 octobre 2026" };

export interface Section {
  title: string;
  body: string[];
}

interface LegalTexts {
  terms: Section[];
  privacy: Section[];
  howItWorks: Section[];
}

const ar: LegalTexts = {
  howItWorks: [
    {
      title: "معدل المادة",
      body: [
        "كل مادة عندها فروضها ووزن كل فرض، كيما في بطاقة الأعداد. مثلاً في الرياضيات: (فرض مراقبة 1 + فرض مراقبة 2 + 2 × فرض تأليفي) ÷ 4.",
        "في العربية، الإنشاء ودراسة النص يتحسبو كل واحد وحدو، ومعدل المادة هو (الشفوي + دراسة النص + 2 × الإنشاء) ÷ 4.",
      ],
    },
    {
      title: "معدل الثلاثي",
      body: [
        "معدل الثلاثي = مجموع (معدل المادة × ضاربها) ÷ مجموع الضوارب.",
        "المادة المعفى منها، والتربية المسرحية كي تكون غير مُدرَّسة، ما تدخلش في الحساب لا هي لا ضاربها.",
        "الحساب يتعمل بالدقة الكاملة، والمعدلات تتعرض برقمين بعد الفاصل.",
      ],
    },
  ],
  terms: [
    {
      title: "القبول",
      body: ["باستعمالك لتطبيق Moyeni، توافق على الشروط هذي. كان ما توافقش عليها، ما تستعملش التطبيق."],
    },
    {
      title: "الخدمة",
      body: [
        "Moyeni أداة مجانية تحسب معدل الثلاثي حسب الضوارب المعمول بيها في المرحلة الإعدادية في تونس، انطلاقاً من الأعداد اللي تدخلها إنت.",
      ],
    },
    {
      title: "النتائج تقديرية",
      body: [
        "المعدل اللي يحسبو التطبيق تقديري. المعدل الرسمي هو اللي في بطاقة الأعداد اللي تعطيها المؤسسة التربوية.",
        "الضوارب وطرق الحساب ممكن تتبدّل من وزارة التربية. عليك تتثبّت من النتيجة قبل ما تعتمد عليها.",
      ],
    },
    {
      title: "حدود المسؤولية",
      body: [
        "التطبيق مقدّم «كما هو»، بلا أي ضمان. ما نتحمّلوش مسؤولية أي فرق مع المعدل الرسمي، ولا أي قرار مبني على النتائج، ولا ضياع الأعداد المحفوظة في جهازك.",
      ],
    },
    {
      title: "بياناتك",
      body: ["الأعداد تتحفظ في جهازك برك. التفاصيل في سياسة الخصوصية."],
    },
    {
      title: "الملكية",
      body: ["اسم Moyeni وشعارو وتصميمو محميين. ما يجوزش نسخهم ولا استعمالهم في منتوج آخر بلا إذن."],
    },
    {
      title: "تعديل الشروط",
      body: ["ممكن نبدّلو الشروط هذي. تاريخ آخر تحديث مكتوب في أعلى الصفحة، واستعمالك للتطبيق بعد التحديث يعني إنك موافق."],
    },
  ],
  privacy: [
    {
      title: "باختصار",
      body: ["Moyeni ما يجمع حتى معلومة شخصية، وما يبعث حتى حاجة من جهازك."],
    },
    {
      title: "شنوة يتحفظ في جهازك",
      body: [
        "الأعداد اللي تدخلها، واختياراتك (السنة، الثلاثي، اللغة) تتحفظ في ذاكرة التطبيق داخل جهازك برك، باش تلقاهم كي ترجع.",
        "البيانات هذي ما تتبعثش لحتى سيرفر، وما نجموش نشوفوها.",
      ],
    },
    {
      title: "شنوة ما فماش",
      body: [
        "ما فماش حساب ولا تسجيل، ما فماش إعلانات، وما فماش أدوات تتبّع ولا تحليل.",
        "التطبيق ما يطلب حتى إذن: لا كاميرا، لا موقع، لا جهات اتصال.",
        "التطبيق يخدم بلاش إنترنت.",
      ],
    },
    {
      title: "الأطفال",
      body: [
        "Moyeni موجّه للتلاميذ، بما فيهم اللي عمرهم أقل من 13 سنة. ما نجمعوش حتى معلومة من أي مستعمل، صغير ولا كبير.",
      ],
    },
    {
      title: "نسخة الموقع",
      body: [
        "كي تستعمل Moyeni من المتصفح، الأعداد تتحفظ في متصفحك برك. المستضيف متاع الموقع ممكن يسجّل معلومات تقنية عادية (كيما عنوان IP) كيف أي موقع.",
      ],
    },
    {
      title: "مسح بياناتك",
      body: [
        "تنجم تمسح أعداد أي ثلاثي من زر «مسح الثلاثي». باش تمسح كل شي: امسح بيانات التطبيق من إعدادات التلفون، ولا نحّي التطبيق.",
      ],
    },
    {
      title: "التغييرات",
      body: ["كان تتبدّل السياسة هذي، نبدّلو تاريخ آخر تحديث في أعلى الصفحة."],
    },
  ],
};

const fr: LegalTexts = {
  howItWorks: [
    {
      title: "Moyenne d'une matière",
      body: [
        "Chaque matière a ses devoirs et leur poids, comme sur le bulletin. Par exemple en mathématiques : (devoir de contrôle 1 + devoir de contrôle 2 + 2 × devoir de synthèse) ÷ 4.",
        "En arabe, la rédaction et l'étude de texte sont calculées séparément ; la moyenne de la matière est (oral + étude de texte + 2 × rédaction) ÷ 4.",
      ],
    },
    {
      title: "Moyenne du trimestre",
      body: [
        "Moyenne du trimestre = somme (moyenne de la matière × coefficient) ÷ somme des coefficients.",
        "Une matière dispensée, ou l'éducation théâtrale quand elle n'est pas enseignée, sort du calcul avec son coefficient.",
        "Le calcul se fait en précision complète ; les moyennes s'affichent avec deux décimales.",
      ],
    },
  ],
  terms: [
    {
      title: "Acceptation",
      body: ["En utilisant Moyeni, tu acceptes ces conditions. Si tu ne les acceptes pas, n'utilise pas l'application."],
    },
    {
      title: "Le service",
      body: [
        "Moyeni est un outil gratuit qui calcule la moyenne trimestrielle selon les coefficients du collège en Tunisie, à partir des notes que tu saisis.",
      ],
    },
    {
      title: "Résultats indicatifs",
      body: [
        "La moyenne calculée est indicative. La moyenne officielle est celle du bulletin remis par l'établissement.",
        "Les coefficients et les modes de calcul peuvent être modifiés par le ministère de l'Éducation. Vérifie le résultat avant de t'y fier.",
      ],
    },
    {
      title: "Limitation de responsabilité",
      body: [
        "L'application est fournie « telle quelle », sans aucune garantie. Nous ne sommes pas responsables d'un écart avec la moyenne officielle, d'une décision prise à partir des résultats, ni de la perte des notes enregistrées sur ton appareil.",
      ],
    },
    {
      title: "Tes données",
      body: ["Les notes restent sur ton appareil. Les détails sont dans la politique de confidentialité."],
    },
    {
      title: "Propriété",
      body: ["Le nom Moyeni, son logo et son design sont protégés. Ils ne peuvent pas être copiés ni réutilisés dans un autre produit sans autorisation."],
    },
    {
      title: "Modification des conditions",
      body: ["Ces conditions peuvent changer. La date de mise à jour figure en haut de la page ; utiliser l'application après une mise à jour vaut acceptation."],
    },
  ],
  privacy: [
    {
      title: "En bref",
      body: ["Moyeni ne collecte aucune donnée personnelle et n'envoie rien depuis ton appareil."],
    },
    {
      title: "Ce qui est enregistré sur ton appareil",
      body: [
        "Les notes que tu saisis et tes choix (année, trimestre, langue) sont enregistrés dans la mémoire de l'application, sur ton appareil uniquement, pour que tu les retrouves.",
        "Ces données ne sont envoyées à aucun serveur et nous ne pouvons pas les voir.",
      ],
    },
    {
      title: "Ce qu'il n'y a pas",
      body: [
        "Pas de compte ni d'inscription, pas de publicité, aucun outil de suivi ou d'analyse.",
        "L'application ne demande aucune autorisation : ni caméra, ni position, ni contacts.",
        "L'application fonctionne sans internet.",
      ],
    },
    {
      title: "Enfants",
      body: [
        "Moyeni s'adresse aux élèves, y compris ceux de moins de 13 ans. Nous ne collectons aucune donnée, quel que soit l'âge de l'utilisateur.",
      ],
    },
    {
      title: "Version web",
      body: [
        "Quand tu utilises Moyeni dans un navigateur, les notes restent dans ton navigateur. L'hébergeur du site peut enregistrer des informations techniques courantes (comme l'adresse IP), comme pour tout site.",
      ],
    },
    {
      title: "Effacer tes données",
      body: [
        "Tu peux effacer les notes d'un trimestre avec « Effacer le trimestre ». Pour tout effacer : vide les données de l'application dans les réglages du téléphone, ou désinstalle-la.",
      ],
    },
    {
      title: "Modifications",
      body: ["Si cette politique change, la date de mise à jour en haut de la page change aussi."],
    },
  ],
};

export const legal: Record<Lang, LegalTexts> = { ar, fr };
