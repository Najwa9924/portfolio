/* ==========================================================
   بيانات المشاريع — مصدر واحد لصفحات دراسات الحالة.
   كل نص يُكتب باللغتين: { ar: "...", en: "..." }.
   كل قسم اختياري: إذا كانت قيمته فارغة لا يُعرض في الصفحة.
   لإضافة مشروع جديد: أضيفي كائناً جديداً هنا ثم رابط
   project.html?p=<id> من بطاقة المشروع في index.html.
   ========================================================== */

(function () {
  const BASE = "assets/images/projects/dream-party/";
  const shot = (file, alt, caption) => ({
    src: BASE + file + ".webp",
    width: 576,
    height: 1280,
    alt,
    caption,
  });

  window.PROJECTS = {
    "dream-party": {
      id: "dream-party",
      title: "Dream Party",
      kind: { ar: "تطبيق إدارة الفعاليات", en: "Event management app" },
      tagline: { ar: "اجعل من حفلتك قصة لا تنسى", en: "Make your party a story to remember" },
      summary:
        { ar: "تطبيق موبايل لإدارة الفعاليات الشخصية: إضافة المناسبة، تصفح خدمات الفعاليات وحجزها، ومتابعة المناسبات والحجوزات في مكان واحد.", en: "A mobile app for managing personal events: add an event, browse and book event services, and follow your events and reservations in one place." },
      tags: ["Flutter", "Firebase", "UI/UX"],

      /* لقطات الواجهة الرئيسية (تظهر في الـ Hero والبطاقة) */
      heroShots: ["03-home", "05-services", "10-add-event-form"],
      uxShots: ["01-splash", "02-login", "03-home", "05-services", "10-add-event-form", "13-events-list"],

      shots: [
        { id: "01-splash", ...shot("01-splash", { ar: "شاشة البداية في تطبيق Dream Party مع الشعار وعبارة «اجعل من حفلتك قصة لا تنسى»", en: "Dream Party splash screen with the logo and an Arabic tagline" }, { ar: "شاشة البداية", en: "Splash screen" }) },
        { id: "02-login", ...shot("02-login", { ar: "شاشة تسجيل الدخول بحقلي البريد الإلكتروني وكلمة المرور", en: "Login screen with email and password fields" }, { ar: "تسجيل الدخول", en: "Login" }) },
        { id: "03-home", ...shot("03-home", { ar: "الشاشة الرئيسية: صورة ترحيبية وزر «أضف مناسبتك» وقائمة الخدمات (تصوير وديكور)", en: "Home screen with a welcome image, an add-event button and service categories (photography and decoration)" }, { ar: "الشاشة الرئيسية", en: "Home screen" }) },
        { id: "04-drawer", ...shot("04-drawer", { ar: "القائمة الجانبية التي تضم مناسباتي وحجوزاتي وتسجيل الدخول", en: "Side menu with My Events, My Bookings and Login" }, { ar: "القائمة الجانبية", en: "Side menu" }) },
        { id: "05-services", ...shot("05-services", { ar: "قائمة خدمات التصوير: بطاقة خدمة بصورة واسم وسعر وزر حجز", en: "Photography services list: a card with image, name, price and booking button" }, { ar: "عرض الخدمات", en: "Services" }) },
        { id: "06-bookings-empty", ...shot("06-bookings-empty", { ar: "شاشة الحجوزات فارغة مع رسالة «لا يوجد حجوزات حتى الآن» والكلفة الإجمالية صفر", en: "Empty bookings screen with a message and a total cost of zero" }, { ar: "الحجوزات — حالة فارغة", en: "Bookings — empty state" }) },
        { id: "07-bookings-item", ...shot("07-bookings-item", { ar: "شاشة الحجوزات وفيها خدمة محجوزة والكلفة الإجمالية وزر حفظ", en: "Bookings screen with one booked service, total cost and save button" }, { ar: "الحجوزات مع خدمة محجوزة", en: "Bookings with a service" }) },
        { id: "08-bookings-confirmed", ...shot("08-bookings-confirmed", { ar: "شاشة الحجوزات مع شريط تأكيد أخضر يحمل رسالة «مع تمنياتنا بحفلة مميزة»", en: "Bookings screen with a green confirmation banner" }, { ar: "رسالة تأكيد الحجز", en: "Booking confirmation" }) },
        { id: "09-events-empty", ...shot("09-events-empty", { ar: "شاشة مناسباتي فارغة مع رسالة «لا يوجد مناسبات مضافة حتى الآن»", en: "Empty My Events screen with a message" }, { ar: "مناسباتي — حالة فارغة", en: "My events — empty state" }) },
        { id: "10-add-event-form", ...shot("10-add-event-form", { ar: "نموذج إضافة مناسبة: نوع المناسبة والمكان وعدد المدعوين والتاريخ والوقت وزر حفظ", en: "Add event form: type, venue, number of guests, date, time and save button" }, { ar: "نموذج إضافة مناسبة", en: "Add event form" }) },
        { id: "11-add-event-typing", ...shot("11-add-event-typing", { ar: "شاشة إضافة مناسبة مع صورة تعريفية وحقل نوع المناسبة أثناء الكتابة", en: "Add event screen with an illustration while the event type is being typed" }, { ar: "إدخال بيانات المناسبة", en: "Entering event details" }) },
        { id: "12-date-picker", ...shot("12-date-picker", { ar: "منتقي التاريخ لاختيار موعد المناسبة", en: "Date picker for choosing the event date" }, { ar: "اختيار تاريخ المناسبة", en: "Choosing the date" }) },
        { id: "13-events-list", ...shot("13-events-list", { ar: "شاشة مناسباتي وفيها مناسبة «عيد ميلاد» مع اسم المكان", en: "My Events screen listing a birthday event with its venue" }, { ar: "قائمة المناسبات", en: "Events list" }) },
        { id: "14-delete-dialog", ...shot("14-delete-dialog", { ar: "نافذة تأكيد حذف المناسبة بخيارين: حذف أو رجوع", en: "Confirmation dialog for deleting an event, with delete and back options" }, { ar: "تأكيد حذف مناسبة", en: "Delete confirmation" }) },
      ],

      overview: [
        { ar: "Dream Party تطبيق موبايل مبني بـ Flutter يتيح للمستخدم إدارة فعالياته الشخصية بسهولة، مع نظام لحجز الخدمات وإلغائها.", en: "Dream Party is a Flutter mobile app that lets users manage their personal events easily, with booking and cancellation of services." },
        { ar: "يبدأ المستخدم بتسجيل الدخول، ثم يضيف مناسبته (النوع، المكان، عدد المدعوين، التاريخ والوقت)، ويتصفح خدمات الفعاليات مثل التصوير والديكور، ويحجز ما يحتاجه ويتابع كلفته الإجمالية.", en: "The user signs in, adds an event (type, venue, number of guests, date and time), browses services such as photography and decoration, books what is needed and follows the total cost." },
      ],

      problem:
        { ar: "تنظيم مناسبة يعني متابعة تفاصيلها (النوع والمكان والموعد وعدد المدعوين) وحجز عدة خدمات مثل التصوير والديكور، وغالباً ما تكون هذه الأمور موزعة في أكثر من مكان.", en: "Organising an event means tracking its details (type, venue, date and guests) and booking several services such as photography and decoration, which are often scattered across different places." },
      solution:
        { ar: "يجمع التطبيق هذه الخطوات في تجربة واحدة: نموذج مناسبة بسيط، وقائمة خدمات قابلة للحجز، وشاشتان للمتابعة (مناسباتي وحجوزاتي) مع كلفة إجمالية واضحة وتأكيد قبل الحذف.", en: "The app brings these steps together: a simple event form, a list of bookable services, and two tracking screens (My Events and My Bookings) with a clear total cost and a confirmation before deleting." },

      features: [
        { title: { ar: "إضافة مناسبة", en: "Add an event" }, text: { ar: "نموذج لإدخال نوع المناسبة واختيار المكان من قائمة وإدخال عدد المدعوين، مع منتقي للتاريخ وآخر للوقت.", en: "A form for the event type, a venue chosen from a list and the number of guests, with date and time pickers." } },
        { title: { ar: "عرض الخدمات وحجزها", en: "Browse and book services" }, text: { ar: "الشاشة الرئيسية تعرض فئات الخدمات (تصوير، ديكور)، وكل خدمة تظهر ببطاقة تضم الصورة والاسم والسعر وزر «حجز».", en: "The home screen shows service categories (photography, decoration). Each service has a card with image, name, price and a booking button." } },
        { title: { ar: "حجوزاتي والكلفة الإجمالية", en: "My bookings and total cost" }, text: { ar: "قائمة بالخدمات المحجوزة مع الكلفة الإجمالية وزر حفظ، ورسالة تأكيد بعد الحفظ.", en: "A list of booked services with the total cost, a save button and a confirmation message." } },
        { title: { ar: "مناسباتي", en: "My events" }, text: { ar: "قائمة بالمناسبات المضافة مع اسم المكان، وإمكانية حذف مناسبة بعد نافذة تأكيد.", en: "A list of added events with their venues. An event can be deleted after a confirmation dialog." } },
        { title: { ar: "تسجيل الدخول", en: "Login" }, text: { ar: "شاشة دخول بالبريد الإلكتروني وكلمة المرور، مع خيار إنشاء حساب جديد.", en: "Sign in with email and password, with an option to create a new account." } },
        { title: { ar: "تنقل عبر قائمة جانبية", en: "Side menu navigation" }, text: { ar: "قائمة جانبية تربط الشاشة الرئيسية بمناسباتي وحجوزاتي وتسجيل الدخول.", en: "A drawer linking the home screen to My Events, My Bookings and Login." } },
      ],

      role: {
        title: { ar: "مطورة تطبيق Flutter", en: "Flutter app developer" },
        items: [
          { ar: "تطوير تطبيق الموبايل باستخدام Flutter.", en: "Developed the mobile app with Flutter." },
          { ar: "تنفيذ الواجهات الظاهرة في لقطات الشاشة: شاشة البداية، الدخول، الرئيسية، الخدمات، الحجوزات، المناسبات ونموذج الإضافة.", en: "Implemented the screens shown here: splash, login, home, services, bookings, events and the add-event form." },
        ],
      },

      tech: ["Flutter", "Firebase", "UI/UX"],

      ux: [
        { title: { ar: "واجهة عربية من اليمين لليسار", en: "Arabic right-to-left interface" }, text: { ar: "جميع النصوص والتخطيطات مصممة بالعربية RTL، مع خط عربي مميز لعناوين الشاشات.", en: "All text and layouts are designed in Arabic (RTL), with a distinctive Arabic font for screen titles." } },
        { title: { ar: "هوية لونية هادئة", en: "Calm colour identity" }, text: { ar: "درجات البنفسجي والوردي الفاتح تنسجم مع شعار Dream Party وطابع المناسبات.", en: "Soft purple and pink shades match the Dream Party logo and the festive theme." } },
        { title: { ar: "حالات فارغة واضحة", en: "Clear empty states" }, text: { ar: "شاشتا المناسبات والحجوزات تعرضان رسالة مفهومة عند عدم وجود بيانات بدل ترك مساحة فارغة.", en: "The events and bookings screens show a helpful message when there is no data." } },
        { title: { ar: "تغذية راجعة للمستخدم", en: "User feedback" }, text: { ar: "نافذة تأكيد قبل الحذف، وشريط أخضر يؤكد حفظ الحجز.", en: "A confirmation dialog before deleting, and a green banner confirming a saved booking." } },
      ],

      /* لم تُزوَّد معلومات عن التحديات التقنية بعد — القسم يبقى مخفياً حتى تُضاف هنا. */
      challenges: [],
    },
  };
})();
