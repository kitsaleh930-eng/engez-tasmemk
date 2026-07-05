// ==========================================================
// خدمات "انجز تصميمك" — مقسّمة لمجموعتين: مطبوعات / رقمي وفيديو
// عدّل الاسم، السعر، الوصف براحتك. الأيقونات موجودة في script.js داخل ICONS
// ==========================================================

const SERVICES = [
  // ---------- مطبوعات ----------
  { id: "s1", group: "print", icon: "card", name: "كروت شخصية", nameEn: "Business Cards",
    desc: "تصميم كارت شخصي مميز جاهز للطباعة بمقاسات قياسية.",
    startPrice: 60, waMessage: "عايز أطلب تصميم كارت شخصي", images: [] },

  { id: "s2", group: "print", icon: "menu", name: "منيو مميز", nameEn: "Menu Design",
    desc: "تصميم منيو لمحلك أو مطعمك بشكل يجذب العميل ويسهّل عليه الاختيار.",
    startPrice: 150, waMessage: "عايز أطلب تصميم منيو", images: [] },

  { id: "s3", group: "print", icon: "box", name: "عبوات", nameEn: "Packaging",
    desc: "تصميم عبوة منتج جاهزة للطباعة على العلبة أو الملصق.",
    startPrice: 150, waMessage: "عايز أطلب تصميم عبوة منتج", images: [] },

  { id: "s4", group: "print", icon: "identity", name: "هوية بصرية", nameEn: "Brand Identity",
    desc: "نظام هوية كامل: ألوان، خطوط، وقواعد استخدام تناسب مشروعك.",
    startPrice: 300, waMessage: "عايز أطلب هوية بصرية كاملة", images: [] },

  { id: "s5", group: "print", icon: "logo", name: "لوجو", nameEn: "Logo",
    desc: "لوجو مميز يعبّر عن مشروعك ويفضل في ذهن العميل.",
    startPrice: 250, waMessage: "عايز أطلب تصميم لوجو", images: [] },

  { id: "s6", group: "print", icon: "book", name: "قصص أطفال جاهزة للطباعة", nameEn: "Children's Story Illustration",
    desc: "رسوم وتلوين كامل لقصة أطفال، جاهزة للطباعة أو النشر الرقمي.",
    startPrice: 400, waMessage: "عايز أطلب رسومات لقصة أطفال", images: [] },

  { id: "s7", group: "print", icon: "notebook", name: "كتاب مذكرات وأبحاث علمية", nameEn: "Notebooks & Research Formatting",
    desc: "تنسيق كامل لبحث أو مذكرات حسب أصول الجامعة، بالفهرس والمراجع.",
    startPrice: 100, waMessage: "عايز أطلب تنسيق بحث علمي", images: [] },

  { id: "s8", group: "print", icon: "presentation", name: "برزنتيشن", nameEn: "Presentation Design",
    desc: "تصميم عرض تقديمي مرتب واحترافي لمشروعك أو دراستك.",
    startPrice: 120, waMessage: "عايز أطلب تصميم برزنتيشن", images: [] },

  // ---------- رقمي وفيديو ----------
  { id: "s9", group: "digital", icon: "social", name: "بوستات سوشيال ميديا", nameEn: "Social Media Posts",
    desc: "تصميم بوستات متناسقة لصفحتك على فيسبوك وإنستجرام.",
    startPrice: 50, waMessage: "عايز أطلب بوستات سوشيال ميديا", images: [] },

  { id: "s10", group: "digital", icon: "photo", name: "تعديل صور", nameEn: "Photo Editing",
    desc: "تحسين وتعديل الصور، إزالة خلفيات، وتلوين احترافي.",
    startPrice: 40, waMessage: "عايز أطلب تعديل صور", images: [] },

  { id: "s11", group: "digital", icon: "video", name: "مونتاج فيديو", nameEn: "Video Editing",
    desc: "مونتاج فيديوهات ريلز/يوتيوب/مناسبات بموسيقى وانتقالات مناسبة.",
    startPrice: 120, waMessage: "عايز أطلب مونتاج فيديو", images: [] },

  { id: "s12", group: "digital", icon: "ai", name: "تصميم فيديو ذكاء اصطناعي", nameEn: "AI Video Design",
    desc: "فيديوهات مولّدة أو معدّلة بالذكاء الاصطناعي لمحتوى مميز وسريع.",
    startPrice: 180, waMessage: "عايز أطلب فيديو ذكاء اصطناعي", images: [] },
];

const GROUPS = {
  print:   { label: "تصميم مطبوع",       labelEn: "Print Design" },
  digital: { label: "تصميم رقمي وفيديو", labelEn: "Digital & Video" },
};
