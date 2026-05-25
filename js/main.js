// Loving Homes - main JS

(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* STORAGE KEYS */
  const THEME_KEY = "lh_theme";
  const LANG_KEY  = "lh_lang";

  /* THEME */
  const getTheme = () => (localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark");

  function setTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, t);
    document.documentElement.setAttribute("data-theme", t);
  }

  // Apply before the loader hides
  setTheme(getTheme());

  function wireThemeToggles() {
    $$("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setTheme(getTheme() === "dark" ? "light" : "dark");
      });
    });
  }

  document.addEventListener("mousemove", e=>{
    document.body.style.setProperty("--x", e.clientX + "px")
    document.body.style.setProperty("--y", e.clientY + "px")
  })

  
  /* i18n DICTIONARY */
  const SUPPORTED = ["en", "zh", "ar"];

  const DICT = {
    en: {
      // Global UI
      "ui.theme": "Theme",
      "ui.requestInfo": "Request Info",
      "ui.skip": "Skip to content",
      "ui.loadingTitle": "Loading Loving Homes…",
      "ui.loadingSub": "Preparing a safe, calm experience for your dog.",

      "brand.name": "Loving Homes",
      "brand.tagline": "Dog Hotel • Hong Kong",

      "nav.home": "Home",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.packages": "Packages",
      "nav.facilities": "Facilities",
      "nav.gallery": "Gallery",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "nav.privacy": "Privacy",

      "home.kicker": "Modern dog care • trusted routine • real updates",
      "home.h1": "Premium dog boarding with spa, play, and peace of mind.",
      "home.lead": "Loving Homes is a dog hotel in Hong Kong built for comfort and safety: underfloor heating/cooling rooms, grooming spa, secure outdoor fields, “to & from” pickup, daily photo updates, and 24/7 veterinary access.",

      "home.cta.packages": "Explore Packages",
      "home.cta.facilities": "See Facilities",
      "home.cta.about": "Learn About Us",

      "home.badge.vet": "✔ 24/7 Vet Access",
      "home.badge.groom": "✔ Grooming & Spa",
      "home.badge.fields": "✔ Secure Outdoor Fields",
      "home.badge.updates": "✔ Daily Photos/Updates",

      "home.kpi.premium.title": "walks/activities daily (Premium)",
      "home.kpi.premium.desc": "High-energy routine for active dogs with structured care.",

      "home.kpi.tv.title": "in heated/cooled rooms",
      "home.kpi.tv.desc": "Comfort-first rooms designed for calm, restful stays.",

      "home.kpi.pickup.title": "to & from location",
      "home.kpi.pickup.desc": "Less stress for owners and pets with scheduled transport.",

      "home.quick.title": "Quick Start",
      "home.quick.sub": "New customer? Here’s how to get the right package fast.",
      "home.quick.step1": "Pick a package (Premium / Classic / Day).",
      "home.quick.step2": "Tell us your dog’s needs (diet, meds, temperament).",
      "home.quick.step3": "Request a custom plan for long stays or special needs.",
      "home.quick.step4": "We confirm availability + pickup time.",
      "home.quick.cta": "Contact to Arrange",
      "home.quick.tip": "Tip: For custom long-stay packages, contact us early to tailor routines and rewards.",

      "home.offer.title": "What we offer",
      "home.offer.sub": "Everything is designed around safety, routine, and clear communication with owners.",
      "home.offer.card1.title": "Grooming Spa",
      "home.offer.card1.desc": "Full grooming and cleaning sessions to keep your dog fresh and comfortable.",
      "home.offer.card2.title": "Care & Monitoring",
      "home.offer.card2.desc": "Pet monitoring, indoor play barn, and calm relaxation zones for different temperaments.",
      "home.offer.card3.title": "Outdoor Experiences",
      "home.offer.card3.desc": "Secure outdoor fields, forest walks, agility track, and safe play routines.",

      "footer.pitch": "Premium boarding, grooming, outdoor play, and updates you can trust.",
      "footer.rights": "© 2025–2026 Loving Homes. All rights reserved.",

      // About page
      "about.kicker": "Who we are",
      "about.h1": "Comfort-driven boarding with transparent care.",
      "about.sub": "Loving Homes exists for owners who want a clear routine and real updates. Our approach is simple: safe environments, structured activities, and communication you can trust.",

      "about.principles.title": "Our principles",
      "about.principles.p1": "<strong>Safety first:</strong> secure outdoor areas, controlled indoor play spaces.",
      "about.principles.p2": "<strong>Comfort always:</strong> rooms with underfloor heating/cooling and TV.",
      "about.principles.p3": "<strong>Routine matters:</strong> predictable walks/activities based on package.",
      "about.principles.p4": "<strong>Owner peace of mind:</strong> daily photos/updates and clear reporting.",

      "about.diff.title": "What makes us different",
      "about.diff.p1": "Many places claim “premium,” but fail on consistency. We focus on measurable routine: walks/activities per day, monitored play, and condition-based care planning.",
      "about.diff.p2": "For long stays or dogs with additional requirements, we build customized packages—by contact only.",

      "about.expect.title": "Owner expectations (set clearly)",
      "about.expect.sub": "Good websites reduce confusion. We publish what clients usually need to know:",
      "about.expect.c1.title": "What you bring",
      "about.expect.c1.desc": "Food instructions, meds schedule, and any agreed rewards.",
      "about.expect.c2.title": "What we send",
      "about.expect.c2.desc": "Daily updates/photos and notes on appetite, mood, and activities.",
      "about.expect.c3.title": "When to request custom",
      "about.expect.c3.desc": "Long stays, special diet/medical needs, or unique activity requirements.",

      "about.cta.packages": "See Packages",
      "about.cta.question": "Ask a Question",
      "about.footerPitch": "Safety, comfort, and daily updates.",
      
      // Services page
      "services.kicker": "Services",
      "services.h1": "Everything your dog needs—organized and safe.",
      "services.sub": "The goal is simple: reduce owner anxiety by making services clear, structured, and easy to request.",

      "services.c1.title": "Grooming Spa",
      "services.c1.desc": "Grooming and cleaning sessions. (Included in Classic; add-on available.)",
      "services.c2.title": "To & From Transport",
      "services.c2.desc": "Pickup and drop-off service to reduce stress and improve logistics.",
      "services.c3.title": "24/7 Veterinary Access",
      "services.c3.desc": "Veterinary services are available around the clock (as needed).",
      "services.c4.title": "Pet Monitoring",
      "services.c4.desc": "Care monitoring to support safety, routine, and wellbeing.",
      "services.c5.title": "Forest Walks",
      "services.c5.desc": "Outdoor walking experiences for mental stimulation and exercise.",
      "services.c6.title": "Private Lawn Space",
      "services.c6.desc": "Dedicated grass area (included in Premium; available via custom plans).",
      "services.c7.title": "Indoor Play Barn",
      "services.c7.desc": "Safe indoor play space for bad weather or controlled play sessions.",
      "services.c8.title": "Relaxation Zone",
      "services.c8.desc": "Calm area for dogs that need lower stimulation and rest.",
      "services.c9.title": "Daily Updates",
      "services.c9.desc": "Photos/updates on a daily basis (Premium includes daily update package).",

      "services.guide.title": "Service guidance (help & advice)",
      "services.guide.sub": "This page exists to help customers choose correctly—not to overwhelm them.",

      "services.guide.premium.title": "Choose Premium if:",
      "services.guide.premium.li1": "Your dog needs higher activity and frequent walks.",
      "services.guide.premium.li2": "You want daily photos/updates and agreed rewards.",
      "services.guide.premium.li3": "You prefer private lawn access.",

      "services.guide.classic.title": "Choose Classic if:",
      "services.guide.classic.li1": "You want a balanced routine (3 walks/activities daily).",
      "services.guide.classic.li2": "You want grooming/cleaning included.",
      "services.guide.classic.li3": "Your dog benefits from indoor play barn + relaxation.",

      "services.note": "For long stays or dogs with additional requirements: <strong>custom packages</strong> are available by contact only.",

      "services.cta.compare": "Compare Packages",
      "services.cta.custom": "Contact for Custom Plan",

      "services.footerPitch": "Clear services, structured routines.",

      // Packages page
      "packages.kicker": "Packages",
      "packages.h1": "Choose the right routine for your dog.",
      "packages.sub": "Our packages are designed around daily activity frequency, comfort, and owner updates.",

      "packages.compare.title": "Package comparison",
      "packages.table.aria": "Packages comparison table",
      "packages.table.th1": "Package",
      "packages.table.th2": "Included",
      "packages.table.th3": "Best for",

      "packages.premium.name": "Premium",
      "packages.premium.i1": "4 walks / 4 activities per day",
      "packages.premium.i2": "Private lawn space",
      "packages.premium.i3": "Daily updates / photos",
      "packages.premium.i4": "Rewards (as agreed with owner)",
      "packages.premium.best": "Active dogs and owners who want daily updates & premium routine.",

      "packages.classic.name": "Classic",
      "packages.classic.i1": "3 walks / 3 activities per day",
      "packages.classic.i2": "Indoor play barn",
      "packages.classic.i3": "Relaxation area",
      "packages.classic.i4": "Grooming & cleaning session",
      "packages.classic.best": "Balanced routine with comfort + grooming included.",

      "packages.day.name": "Day",
      "packages.day.i1": "2 walks per day",
      "packages.day.i2": "Outdoor play area",
      "packages.day.i3": "Agility track",
      "packages.day.i4": "Digging pit (sand)",
      "packages.day.best": "Day stays and lighter routine with structured play.",

      "packages.note": "<strong>Custom packages:</strong> Available for long stays or dogs with additional requirements. Please contact us to arrange a tailored plan.",

      "packages.cta.booking": "Request a Booking / Custom Plan",
      "packages.cta.faq": "Read FAQ",

      "packages.hl.premium.title": "Premium (highlight)",
      "packages.hl.premium.desc": "Most requested for owners who want “visibility”: daily photo updates + agreed rewards, plus private lawn and high activity frequency.",

      "packages.hl.classic.title": "Classic (balanced)",
      "packages.hl.classic.desc": "A stable routine that suits many dogs: play barn + relaxation zone + grooming/cleaning session.",

      "packages.hl.day.title": "Day (structured play)",
      "packages.hl.day.desc": "Ideal for daytime boarding: agility, safe outdoor play, and walk routine.",

      "packages.footerPitch": "Packages built around routine.",

      // Facilities page
      "facilities.kicker": "Facilities",
      "facilities.h1": "Designed for comfort, safety, and controlled play.",
      "facilities.sub": "Owners don’t just buy “a room.” They buy trust. Facilities should prove capability.",

      "facilities.c1.title": "Comfort Rooms",
      "facilities.c1.desc": "Rooms with underfloor heating/cooling and TV to support calm stays.",

      "facilities.c2.title": "Grooming Spa",
      "facilities.c2.desc": "Dedicated grooming and cleaning area for scheduled sessions.",

      "facilities.c3.title": "Secure Outdoor Fields",
      "facilities.c3.desc": "Safe outdoor grazing/play spaces for supervised movement.",

      "facilities.c4.title": "Indoor Play Barn",
      "facilities.c4.desc": "Indoor play option for controlled sessions and bad weather days.",

      "facilities.c5.title": "Relaxation Zone",
      "facilities.c5.desc": "Lower stimulation space for dogs that need rest and quiet routines.",

      "facilities.c6.title": "Agility + Dig Pit",
      "facilities.c6.desc": "Agility track and sand digging pit (Day package highlight).",

      "facilities.safety.title": "Safety & wellbeing",
      "facilities.safety.li1": "Supervised activity routines based on package frequency.",
      "facilities.safety.li2": "24/7 veterinary services available when needed.",
      "facilities.safety.li3": "Monitoring and structured play environments.",
      "facilities.safety.li4": "Transport service reduces stressful drop-offs for some dogs.",

      "facilities.media.title": "Add your media",
      "facilities.media.sub": "Replace these placeholders with your own images/videos:",
      "facilities.media.li1": "Add images to <code>assets/images/</code>",
      "facilities.media.li2": "Example: <code>&lt;img src=\"assets/images/room.jpg\" alt=\"Underfloor heated dog room\"&gt;</code>",
      "facilities.media.li3": "Add videos to <code>assets/videos/</code> and embed using <code>&lt;video controls&gt;</code>",
      "facilities.media.cta": "Go to Gallery Page",

      "facilities.cta.availability": "Ask About Availability",
      "facilities.cta.packages": "See Packages",

      "facilities.footerPitch": "Facilities that support routine and safety.",

      // Gallery page
      "gallery.kicker": "Gallery",
      "gallery.h1": "Photos and videos.",
      "gallery.sub": "This page is a simple gallery template. Replace these samples with your real photos and videos.",

      "gallery.c1.title": "Comfort rooms",
      "gallery.c1.desc": "Photo: underfloor heating/cooling room image.",
      "gallery.c1.alt": "Dog room.",

      "gallery.c2.title": "Grooming spa",
      "gallery.c2.desc": "Photo: grooming station photo.",
      "gallery.c2.alt": "Grooming spa.",

      "gallery.c3.title": "Outdoor fields",
      "gallery.c3.desc": "Photo: safe outdoor play area photo.",
      "gallery.c3.alt": "Outdoor play field.",

      "gallery.video.title": "Video of our place",
      "gallery.video.sub": "A short tour video builds trust and matches real business needs.",
      "gallery.video.fallback": "Your browser does not support the video tag.",

      "gallery.access.title": "Accessibility note",
      "gallery.access.li1": "Use meaningful <strong>alt text</strong> for each image.",
      "gallery.access.li2": "Add captions or transcript summaries for videos if possible.",
      "gallery.access.li3": "Keep file sizes reasonable for faster loading.",
      "gallery.access.cta": "Need help choosing media?",

      "gallery.footerPitch": "Show, don’t just tell.",

      // FAQ page
      "faq.kicker": "FAQ",
      "faq.h1": "Questions owners ask before booking.",
      "faq.sub": "A high-quality website answers doubts early. If something isn’t covered, contact us.",
      "faq.regionLabel": "Frequently asked questions",

      "faq.q1.title": "What’s the difference between Premium and Classic?",
      "faq.q1.tag": "Routine + updates",
      "faq.q1.answer": "Premium includes 4 walks/activities daily, private lawn space, daily photos/updates, and agreed rewards. Classic includes 3 walks/activities, indoor play barn, relaxation area, plus grooming/cleaning session.",

      "faq.q2.title": "Do you offer custom packages?",
      "faq.q2.tag": "Long stays / special needs",
      "faq.q2.answer": "Yes. Custom packages are available for long stays or dogs with additional requirements. Please contact us so we can tailor routine, comfort, and any special instructions.",

      "faq.q3.title": "Do you provide pickup and drop-off?",
      "faq.q3.tag": "Transport",
      "faq.q3.answer": "Yes. We offer “to & from location” transport. Scheduling depends on availability and location.",

      "faq.q4.title": "Do you have veterinary support?",
      "faq.q4.tag": "24/7 access",
      "faq.q4.answer": "Veterinary services are available 24/7 as needed. Share medication and health notes in advance.",

      "faq.q5.title": "How do daily updates work?",
      "faq.q5.tag": "Photos / notes",
      "faq.q5.answer": "Premium includes daily photos/updates by default. For other packages, updates can be arranged depending on plan.",

      "faq.cta.question": "Ask a Question",
      "faq.cta.packages": "See Packages",
      "faq.footerPitch": "Answers that reduce booking friction.",

      // Contact page
      "contact.kicker": "Contact",
      "contact.h1": "Request information or a custom plan.",
      "contact.sub": "Use this form to ask about availability, transport, grooming, or custom packages for long stays/special needs. (Demo form—connect it to email/server later.)",

      "contact.form.title": "Contact form",
      "contact.form.aria": "Contact form",
      "contact.form.nameLabel": "Full name ",
      "contact.form.emailLabel": "Email ",
      "contact.form.packageLabel": "Interested package ",
      "contact.form.messageLabel": "Message ",
      "contact.form.messagePlaceholder": "Tell us your dog’s needs: diet, meds, temperament, preferred activities, dates…",
      "contact.form.submit": "Submit",
      "contact.form.help": "Required fields are marked by *.",

      "contact.direct.title": "Direct contact (placeholders)",
      "contact.direct.sub": "Replace these with real business contact details.",
      "contact.direct.phone": "Phone:",
      "contact.direct.email": "Email:",
      "contact.direct.location": "Location:",
      "contact.direct.hours": "Hours:",
      "contact.direct.customTitle": "Custom packages:",
      "contact.direct.customNote": "For long stays or extra requirements, contact us early so we can tailor routines and rewards properly.",

      "contact.footerPitch": "Make the next step simple for customers.",

      // Privacy page
      "privacy.kicker": "Privacy",
      "privacy.h1": "Privacy policy",
      "privacy.sub": "For your assignment, this page shows good practice. Replace with a real policy if required by your center.",

      "privacy.collect.title": "What we collect",
      "privacy.collect.i1": "Contact details you submit (name, email, message).",
      "privacy.collect.i2": "Dog care instructions you provide (diet, medications, preferences).",
      "privacy.collect.i3": "Basic analytics (optional) to improve site performance.",

      "privacy.use.title": "How we use it",
      "privacy.use.i1": "Respond to enquiries and arrange bookings/custom packages.",
      "privacy.use.i2": "Improve service and communication.",
      "privacy.use.i3": "Maintain safety notes relevant to care (when provided by owner).",

      "privacy.choices.title": "Your choices",
      "privacy.choices.i1": "You can request deletion of submitted data (business policy required).",
      "privacy.choices.i2": "You can choose the level of updates/photos you want (based on package).",

      "privacy.cta.questions": "Privacy Questions",
      "privacy.cta.backHome": "Back Home",
      "privacy.footerPitch": "Respect user data and be explicit."
    },

    // Traditional Chinese (generic)
    zh: {
      "ui.theme": "主題",
      "ui.requestInfo": "索取資訊",
      "ui.skip": "跳至內容",
      "ui.loadingTitle": "正在載入 Loving Homes…",
      "ui.loadingSub": "為你的狗狗準備安全、舒適的體驗。",

      "brand.name": "Loving Homes",
      "brand.tagline": "狗狗酒店 • 香港",

      "nav.home": "首頁",
      "nav.about": "關於我們",
      "nav.services": "服務",
      "nav.packages": "方案",
      "nav.facilities": "設施",
      "nav.gallery": "相簿",
      "nav.faq": "常見問題",
      "nav.contact": "聯絡我們",
      "nav.privacy": "私隱政策",

      "home.kicker": "現代照護 • 穩定日程 • 每日更新",
      "home.h1": "高級寄宿體驗：美容、玩樂與安心。",
      "home.lead": "Loving Homes 位於香港，專注舒適與安全：地暖/地冷房間、美容梳洗、戶外安全草地、接送服務、每日相片更新，以及 24/7 獸醫支援。",

      "home.cta.packages": "查看方案",
      "home.cta.facilities": "查看設施",
      "home.cta.about": "了解我們",

      "home.badge.vet": "✔ 24/7 獸醫支援",
      "home.badge.groom": "✔ 美容與護理",
      "home.badge.fields": "✔ 戶外安全草地",
      "home.badge.updates": "✔ 每日相片/更新",

      "home.kpi.premium.title": "每日散步/活動（尊享）",
      "home.kpi.premium.desc": "適合精力充沛的狗狗，提供有規律的高活動量日程。",

      "home.kpi.tv.title": "地暖/地冷房間 + 電視",
      "home.kpi.tv.desc": "以舒適為先的房間設計，讓狗狗更放鬆、更安心。",

      "home.kpi.pickup.title": "上門接送服務",
      "home.kpi.pickup.desc": "按時接送，減少主人與狗狗的壓力。",

      "home.quick.title": "快速開始",
      "home.quick.sub": "首次使用？用這幾步快速選到合適方案。",
      "home.quick.step1": "選擇方案（尊享 / 經典 / 日間）。",
      "home.quick.step2": "告訴我們狗狗需求（飲食、用藥、性格）。",
      "home.quick.step3": "長期住宿或特殊需求可客製方案。",
      "home.quick.step4": "我們確認名額與接送時間。",
      "home.quick.cta": "聯絡安排",
      "home.quick.tip": "提示：長住客製方案建議提早聯絡，以便安排日程與獎勵。",

      "home.offer.title": "我們提供什麼",
      "home.offer.sub": "以安全、規律與清晰溝通為核心設計每個細節。",
      "home.offer.card1.title": "美容護理",
      "home.offer.card1.desc": "完整梳洗與清潔，保持清爽舒適。",
      "home.offer.card2.title": "照護與監測",
      "home.offer.card2.desc": "寵物監測、室內遊戲區與安靜休息區，適應不同性格。",
      "home.offer.card3.title": "戶外體驗",
      "home.offer.card3.desc": "戶外安全草地、森林散步、敏捷跑道與安全玩樂安排。",

      "footer.pitch": "高級寄宿、美容、戶外玩樂，以及你可以信賴的每日更新。",
      "footer.rights": "© 2025–2026 Loving Homes. 保留所有權利。",

      // About page
      "about.kicker": "我們是誰",
      "about.h1": "以舒適為本的寄宿服務，配合透明照護。",
      "about.sub": "Loving Homes 為希望有清晰日程與真實更新的主人而設。我們的方法很簡單：安全環境、有結構的活動安排，以及你可以信賴的溝通。",

      "about.principles.title": "我們的原則",
      "about.principles.p1": "<strong>安全優先：</strong> 戶外區域安全封閉，室內遊戲空間受控管理。",
      "about.principles.p2": "<strong>舒適至上：</strong> 房間設有地暖/地冷及電視。",
      "about.principles.p3": "<strong>規律很重要：</strong> 按方案提供可預期的散步/活動安排。",
      "about.principles.p4": "<strong>主人更安心：</strong> 每日相片/更新與清晰紀錄回報。",

      "about.diff.title": "我們有何不同",
      "about.diff.p1": "不少地方都說自己「高級」，但往往缺乏一致性。我們重視可量化的規律：每日散步/活動次數、受監測的玩樂，以及按狀況制定照護計劃。",
      "about.diff.p2": "如屬長住或狗狗有額外需要，我們會以聯絡方式為你度身訂造方案。",

      "about.expect.title": "主人預期（清晰說明）",
      "about.expect.sub": "好的網站能減少誤會。我們公開客戶最常需要知道的資訊：",
      "about.expect.c1.title": "你需要準備",
      "about.expect.c1.desc": "飲食指引、用藥時間表，以及任何已同意的獎勵/零食。",
      "about.expect.c2.title": "我們會提供",
      "about.expect.c2.desc": "每日更新/相片，以及食慾、情緒與活動紀錄。",
      "about.expect.c3.title": "何時需要客製",
      "about.expect.c3.desc": "長期住宿、特殊飲食/醫療需求，或獨特的活動安排。",

      "about.cta.packages": "查看方案",
      "about.cta.question": "立即提問",
      "about.footerPitch": "安全、舒適，以及每日更新。",

      // Services page
      "services.kicker": "服務",
      "services.h1": "狗狗所需一切—有系統且安全。",
      "services.sub": "目標很簡單：把服務講清楚、結構化，讓主人更安心、也更容易提出需求。",

      "services.c1.title": "美容護理",
      "services.c1.desc": "梳洗與清潔服務。（經典方案包含；亦可加購。）",
      "services.c2.title": "接送服務（來回）",
      "services.c2.desc": "上門接送，減少壓力並改善安排。",
      "services.c3.title": "24/7 獸醫支援",
      "services.c3.desc": "需要時可提供全天候獸醫支援。",
      "services.c4.title": "寵物監測",
      "services.c4.desc": "監測與照護，支援安全、規律與健康。",
      "services.c5.title": "森林散步",
      "services.c5.desc": "戶外散步，提供精神刺激與運動量。",
      "services.c6.title": "私人草地空間",
      "services.c6.desc": "專屬草地（尊享方案包含；亦可透過客製方案安排）。",
      "services.c7.title": "室內遊戲區",
      "services.c7.desc": "天氣不佳或需要受控玩樂時的安全室內空間。",
      "services.c8.title": "放鬆休息區",
      "services.c8.desc": "為需要低刺激與休息的狗狗提供安靜空間。",
      "services.c9.title": "每日更新",
      "services.c9.desc": "每日相片/更新（尊享方案包含每日更新安排）。",

      "services.guide.title": "服務指引（幫助與建議）",
      "services.guide.sub": "此頁面旨在幫助客戶正確選擇—而非讓你感到負擔。",

      "services.guide.premium.title": "選擇尊享方案如果：",
      "services.guide.premium.li1": "你的狗狗需要較高活動量與較頻密散步。",
      "services.guide.premium.li2": "你希望每日相片/更新與已同意的獎勵安排。",
      "services.guide.premium.li3": "你偏好使用私人草地。",

      "services.guide.classic.title": "選擇經典方案如果：",
      "services.guide.classic.li1": "你想要均衡日程（每日 3 次散步/活動）。",
      "services.guide.classic.li2": "你希望包含梳洗/清潔服務。",
      "services.guide.classic.li3": "你的狗狗適合室內玩樂 + 放鬆休息。",

      "services.note": "如屬長住或狗狗有額外需要：可透過聯絡安排 <strong>客製方案</strong>。",

      "services.cta.compare": "比較方案",
      "services.cta.custom": "聯絡安排客製方案",

      "services.footerPitch": "服務清晰、日程有規律。",

      // Packages page
      "packages.kicker": "套餐",
      "packages.h1": "为你的狗狗选择合适的日程。",
      "packages.sub": "套餐围绕每日活动频率、舒适度与主人更新来设计。",

      "packages.compare.title": "套餐对比",
      "packages.table.aria": "套餐对比表",
      "packages.table.th1": "套餐",
      "packages.table.th2": "包含内容",
      "packages.table.th3": "适合对象",

      "packages.premium.name": "尊享",
      "packages.premium.i1": "每天 4 次散步 / 4 次活动",
      "packages.premium.i2": "私人草地空间",
      "packages.premium.i3": "每日更新 / 照片",
      "packages.premium.i4": "奖励（与主人约定）",
      "packages.premium.best": "适合活跃犬只，以及希望每日更新与更高标准日程的主人。",

      "packages.classic.name": "经典",
      "packages.classic.i1": "每天 3 次散步 / 3 次活动",
      "packages.classic.i2": "室内玩乐区",
      "packages.classic.i3": "放松休息区",
      "packages.classic.i4": "一次洗护与清洁",
      "packages.classic.best": "均衡日程，舒适度高，并包含洗护清洁。",

      "packages.day.name": "日间",
      "packages.day.i1": "每天 2 次散步",
      "packages.day.i2": "户外玩乐区",
      "packages.day.i3": "敏捷跑道",
      "packages.day.i4": "挖掘沙坑",
      "packages.day.best": "适合日间托管与较轻量、但结构化的玩乐日程。",

      "packages.note": "<strong>定制套餐：</strong>适用于长住或狗狗有额外需求。请联系我们安排专属计划。",

      "packages.cta.booking": "申请预订 / 定制套餐",
      "packages.cta.faq": "阅读常见问题",

      "packages.hl.premium.title": "尊享（重点）",
      "packages.hl.premium.desc": "最受欢迎：每日照片更新 + 约定奖励，加上私人草地与更高活动频率，让主人更有“可见度”。",

      "packages.hl.classic.title": "经典（均衡）",
      "packages.hl.classic.desc": "稳定日程适合多数狗狗：室内玩乐区 + 放松区 + 一次洗护清洁。",

      "packages.hl.day.title": "日间（结构化玩乐）",
      "packages.hl.day.desc": "适合日间托管：敏捷、安全户外玩乐与散步日程。",

      "packages.footerPitch": "围绕规律打造的套餐。",

      // Facilities page
      "facilities.kicker": "设施",
      "facilities.h1": "为舒适、安全与可控玩乐而设计。",
      "facilities.sub": "主人买的不只是“房间”，而是信任；设施应当证明能力。",

      "facilities.c1.title": "舒适房间",
      "facilities.c1.desc": "地暖/地冷房间配电视，帮助狗狗安稳休息。",

      "facilities.c2.title": "洗护美容区",
      "facilities.c2.desc": "独立洗护与清洁区域，便于安排定期护理。",

      "facilities.c3.title": "户外安全活动区",
      "facilities.c3.desc": "在监督下进行户外玩乐/活动，安全移动。",

      "facilities.c4.title": "室内玩乐区",
      "facilities.c4.desc": "天气不好或需要控制时段时，可在室内玩乐。",

      "facilities.c5.title": "放松休息区",
      "facilities.c5.desc": "低刺激空间，适合需要安静与休息的狗狗。",

      "facilities.c6.title": "敏捷 + 挖掘沙坑",
      "facilities.c6.desc": "敏捷跑道与挖掘沙坑（日间套餐亮点）。",

      "facilities.safety.title": "安全与健康",
      "facilities.safety.li1": "按套餐频率安排有监督的活动日程。",
      "facilities.safety.li2": "需要时可提供 24/7 兽医支持。",
      "facilities.safety.li3": "监测与结构化玩乐环境。",
      "facilities.safety.li4": "接送服务可减少部分狗狗的压力。",

      "facilities.media.title": "添加你的媒体",
      "facilities.media.sub": "把这些示例替换为你的图片/视频：",
      "facilities.media.li1": "把图片放到 <code>assets/images/</code>",
      "facilities.media.li2": "示例：<code>&lt;img src=\"assets/images/room.jpg\" alt=\"地暖狗狗房\"&gt;</code>",
      "facilities.media.li3": "把视频放到 <code>assets/videos/</code>，并用 <code>&lt;video controls&gt;</code> 嵌入",
      "facilities.media.cta": "前往相册页面",

      "facilities.cta.availability": "咨询可用性",
      "facilities.cta.packages": "查看套餐",

      "facilities.footerPitch": "支持规律与安全的设施。",

      // Gallery page
      "gallery.kicker": "相册",
      "gallery.h1": "照片与视频。",
      "gallery.sub": "这是一个简单的相册模板。请把示例替换为你的真实照片与视频。",

      "gallery.c1.title": "舒适房间",
      "gallery.c1.desc": "照片：地暖/地冷房间示例。",
      "gallery.c1.alt": "狗狗房间。",

      "gallery.c2.title": "洗护美容",
      "gallery.c2.desc": "照片：洗护美容区域示例。",
      "gallery.c2.alt": "洗护美容区。",

      "gallery.c3.title": "户外区域",
      "gallery.c3.desc": "照片：安全户外玩乐区示例。",
      "gallery.c3.alt": "户外玩乐区。",

      "gallery.video.title": "场地视频",
      "gallery.video.sub": "简短的导览视频能提升信任，更符合真实商业需求。",
      "gallery.video.fallback": "您的浏览器不支持播放视频。",

      "gallery.access.title": "无障碍提示",
      "gallery.access.li1": "为每张图片添加有意义的 <strong>alt 文本</strong>。",
      "gallery.access.li2": "如有可能，为视频添加字幕或文字摘要。",
      "gallery.access.li3": "控制文件大小，以加快加载速度。",
      "gallery.access.cta": "需要帮助选择媒体吗？",

      "gallery.footerPitch": "用内容说话。",

      // FAQ page
      "faq.kicker": "常见问题",
      "faq.h1": "主人在预订前常问的问题。",
      "faq.sub": "好的网站会提前解答疑虑。如未涵盖你的问题，请联系我们。",
      "faq.regionLabel": "常见问题",

      "faq.q1.title": "尊享（Premium）和经典（Classic）有什么区别？",
      "faq.q1.tag": "日程 + 更新",
      "faq.q1.answer": "尊享包含每日 4 次散步/活动、私人草地、每日照片/更新，以及（与主人协商的）奖励。经典包含每日 3 次散步/活动、室内玩乐区、放松区，并包含一次洗护/清洁。",

      "faq.q2.title": "提供定制套餐吗？",
      "faq.q2.tag": "长住 / 特殊需求",
      "faq.q2.answer": "提供。长住或有额外需求的狗狗可安排定制套餐。请联系我们，以便定制日程、舒适安排与特殊指示。",

      "faq.q3.title": "提供接送服务吗？",
      "faq.q3.tag": "交通",
      "faq.q3.answer": "提供。我们提供“上门接送”服务。具体时间取决于可用性与地点。",

      "faq.q4.title": "有兽医支持吗？",
      "faq.q4.tag": "24/7",
      "faq.q4.answer": "如有需要，可提供 24/7 兽医支持。请提前提供用药与健康信息。",

      "faq.q5.title": "每日更新如何进行？",
      "faq.q5.tag": "照片 / 记录",
      "faq.q5.answer": "尊享套餐默认包含每日照片/更新。其他套餐可根据计划安排更新。",

      "faq.cta.question": "提问",
      "faq.cta.packages": "查看套餐",
      "faq.footerPitch": "用答案减少预订阻力。",

      // Contact page
      "contact.kicker": "联系我们",
      "contact.h1": "咨询信息或定制方案。",
      "contact.sub": "使用此表单咨询名额、接送、洗护美容，或长住/特殊需求的定制套餐。（演示表单—后续可接入邮件/服务器。）",

      "contact.form.title": "联系表单",
      "contact.form.aria": "联系表单",
      "contact.form.nameLabel": "姓名 ",
      "contact.form.emailLabel": "邮箱 ",
      "contact.form.packageLabel": "意向套餐 ",
      "contact.form.messageLabel": "留言 ",
      "contact.form.messagePlaceholder": "请说明狗狗需求：饮食、用药、性格、偏好活动、日期…",
      "contact.form.submit": "提交",
      "contact.form.help": "必填项用 * 标记。",

      "contact.direct.title": "直接联系（示例）",
      "contact.direct.sub": "请将这些内容替换为真实的商业联系方式。",
      "contact.direct.phone": "电话：",
      "contact.direct.email": "邮箱：",
      "contact.direct.location": "地点：",
      "contact.direct.hours": "营业时间：",
      "contact.direct.customTitle": "定制套餐：",
      "contact.direct.customNote": "如需长住或额外要求，建议尽早联系，以便安排日程与奖励。",

      "contact.footerPitch": "让客户更容易迈出下一步。",

      // Privacy page
      "privacy.kicker": "隐私",
      "privacy.h1": "隐私政策",
      "privacy.sub": "此页面为作业示例，展示良好实践。如中心要求，请替换为正式隐私政策。",

      "privacy.collect.title": "我们收集什么",
      "privacy.collect.i1": "你提交的联系方式（姓名、邮箱、留言）。",
      "privacy.collect.i2": "你提供的狗狗照护说明（饮食、用药、偏好）。",
      "privacy.collect.i3": "基础分析数据（可选）用于提升网站性能。",

      "privacy.use.title": "我们如何使用",
      "privacy.use.i1": "回复咨询并安排预订/定制套餐。",
      "privacy.use.i2": "改进服务与沟通。",
      "privacy.use.i3": "维护与照护相关的安全备注（由主人提供时）。",

      "privacy.choices.title": "你的选择",
      "privacy.choices.i1": "你可以请求删除已提交数据（需有业务政策）。",
      "privacy.choices.i2": "你可以选择更新/照片的频率与程度（取决于套餐）。",

      "privacy.cta.questions": "隐私问题咨询",
      "privacy.cta.backHome": "返回首页",
      "privacy.footerPitch": "尊重用户数据，并清晰说明。"
    },


    ar: {
      "ui.theme": "الوضع",
      "ui.requestInfo": "اطلب معلومات",
      "ui.skip": "تخطي إلى المحتوى",
      "ui.loadingTitle": "جارٍ تحميل Loving Homes…",
      "ui.loadingSub": "نجهّز تجربة آمنة وهادئة لكلبك.",

      "brand.name": "Loving Homes",
      "brand.tagline": "فندق كلاب • هونغ كونغ",

      "nav.home": "الرئيسية",
      "nav.about": "من نحن",
      "nav.services": "الخدمات",
      "nav.packages": "الباقات",
      "nav.facilities": "المرافق",
      "nav.gallery": "المعرض",
      "nav.faq": "الأسئلة",
      "nav.contact": "تواصل معنا",
      "nav.privacy": "الخصوصية",

      "home.kicker": "رعاية حديثة • روتين موثوق • تحديثات يومية",
      "home.h1": "إقامة فاخرة للكلاب مع سبا وأنشطة وراحة بال.",
      "home.lead": "Loving Homes فندق كلاب في هونغ كونغ مصمم للراحة والأمان: غرف بتدفئة/تبريد أرضي، سبا حلاقة وتنظيف، مراعي خارجية آمنة، خدمة توصيل من وإلى المكان، تحديثات وصور يومية، وخدمات بيطرية متاحة 24/7.",

      "home.cta.packages": "استعرض الباقات",
      "home.cta.facilities": "شاهد المرافق",
      "home.cta.about": "اعرف المزيد",

      "home.badge.vet": "✔ طبيب بيطري 24/7",
      "home.badge.groom": "✔ حلاقة وتنظيف (سبا)",
      "home.badge.fields": "✔ مراعي خارجية آمنة",
      "home.badge.updates": "✔ صور/تحديثات يومية",

      "home.kpi.premium.title": "مشي/أنشطة يومية (المميزة)",
      "home.kpi.premium.desc": "روتين عالي النشاط للكلاب النشيطة مع رعاية منظمة.",

      "home.kpi.tv.title": "داخل غرف بتدفئة/تبريد + تلفزيون",
      "home.kpi.tv.desc": "غرف مريحة تساعد على الهدوء والنوم العميق.",

      "home.kpi.pickup.title": "توصيل من وإلى المكان",
      "home.kpi.pickup.desc": "راحة أكبر للمالك والحيوان الأليف مع نقل مجدول.",

      "home.quick.title": "بداية سريعة",
      "home.quick.sub": "عميل جديد؟ هذه الخطوات تساعدك تختار الباقة بسرعة.",
      "home.quick.step1": "اختر الباقة (المميزة / الكلاسيكية / اليوم).",
      "home.quick.step2": "أخبرنا باحتياجات كلبك (الطعام، الأدوية، المزاج).",
      "home.quick.step3": "اطلب باقة مخصصة للإقامات الطويلة أو المتطلبات الخاصة.",
      "home.quick.step4": "نؤكد التوفر + وقت التوصيل.",
      "home.quick.cta": "تواصل للترتيب",
      "home.quick.tip": "نصيحة: للباقات المخصصة طويلة الإقامة تواصل مبكرًا لترتيب الروتين والمكافآت.",

      "home.offer.title": "ماذا نقدم",
      "home.offer.sub": "كل شيء مصمم حول الأمان والروتين والتواصل الواضح مع المالكين.",
      "home.offer.card1.title": "سبا الحلاقة والتنظيف",
      "home.offer.card1.desc": "جلسات حلاقة وتنظيف كاملة للحفاظ على كلبك نظيفًا ومرتاحًا.",
      "home.offer.card2.title": "الرعاية والمراقبة",
      "home.offer.card2.desc": "مراقبة الحيوانات الأليفة، حظيرة لعب داخلية، ومناطق هادئة للاسترخاء.",
      "home.offer.card3.title": "تجارب خارجية",
      "home.offer.card3.desc": "مراعي خارجية آمنة، تمشية في الغابات، مسار رشاقة، وروتين لعب آمن.",

      "footer.pitch": "إقامة فاخرة، سبا، لعب خارجي، وتحديثات تثق بها.",
      "footer.rights": "© 2025–2026 Loving Homes. جميع الحقوق محفوظة.",

      // About page
      "about.kicker": "من نحن",
      "about.h1": "إقامة مريحة مع رعاية شفافة وواضحة.",
      "about.sub": "Loving Homes موجود لمن يريد روتينًا واضحًا وتحديثات حقيقية. طريقتنا بسيطة: بيئات آمنة، أنشطة منظمة، وتواصل يمكنك الوثوق به.",

      "about.principles.title": "مبادئنا",
      "about.principles.p1": "<strong>الأمان أولًا:</strong> مناطق خارجية آمنة ومساحات لعب داخلية مُراقبة.",
      "about.principles.p2": "<strong>الراحة دائمًا:</strong> غرف بتدفئة/تبريد أرضي وتلفزيون.",
      "about.principles.p3": "<strong>الروتين مهم:</strong> مشي/أنشطة متوقعة حسب الباقة.",
      "about.principles.p4": "<strong>راحة بال للمالك:</strong> صور/تحديثات يومية وتقارير واضحة.",

      "about.diff.title": "ما الذي يميزنا",
      "about.diff.p1": "كثيرون يدّعون “فاخر”، لكنهم يفشلون في الاستمرارية. نحن نركز على روتين قابل للقياس: عدد المشي/الأنشطة يوميًا، لعب مُراقب، وخطة رعاية حسب الحالة.",
      "about.diff.p2": "للإقامات الطويلة أو الكلاب ذات المتطلبات الإضافية، ننشئ باقات مخصصة—بالتواصل فقط.",

      "about.expect.title": "توقعات المالك (بوضوح)",
      "about.expect.sub": "المواقع الجيدة تقلل الالتباس. ننشر ما يحتاج العملاء معرفته عادةً:",

      "about.expect.c1.title": "ماذا تُحضر",
      "about.expect.c1.desc": "تعليمات الطعام، جدول الأدوية، وأي مكافآت متفق عليها.",
      "about.expect.c2.title": "ماذا نرسل",
      "about.expect.c2.desc": "تحديثات/صور يومية وملاحظات عن الشهية والمزاج والأنشطة.",
      "about.expect.c3.title": "متى تطلب باقة مخصصة",
      "about.expect.c3.desc": "إقامات طويلة، حمية/احتياجات طبية خاصة، أو متطلبات نشاط مميزة.",

      "about.cta.packages": "شاهد الباقات",
      "about.cta.question": "اسأل سؤالًا",
      "about.footerPitch": "أمان، راحة، وتحديثات يومية.",

      // Services page
      "services.kicker": "الخدمات",
      "services.h1": "كل ما يحتاجه كلبك—منظّم وآمن.",
      "services.sub": "الهدف بسيط: تقليل قلق المالك عبر توضيح الخدمات بشكل منظم وسهل الطلب.",

      "services.c1.title": "سبا الحلاقة والتنظيف",
      "services.c1.desc": "جلسات حلاقة وتنظيف. (مشمولة في الكلاسيكية؛ ويمكن إضافتها كخيار إضافي.)",
      "services.c2.title": "توصيل من وإلى المكان",
      "services.c2.desc": "خدمة استلام وتوصيل لتقليل الضغط وتحسين الترتيبات.",
      "services.c3.title": "طبيب بيطري 24/7",
      "services.c3.desc": "خدمات بيطرية متاحة على مدار الساعة (عند الحاجة).",
      "services.c4.title": "مراقبة ورعاية",
      "services.c4.desc": "متابعة لحالة الكلب لدعم الأمان والروتين والرفاه.",
      "services.c5.title": "تمشية في الغابات",
      "services.c5.desc": "تمشية خارجية لتحفيز ذهني وتمرين جسدي.",
      "services.c6.title": "مساحة عشب خاصة",
      "services.c6.desc": "مساحة عشب مخصصة (مشمولة في المميزة؛ ومتاحة عبر خطط مخصصة).",
      "services.c7.title": "منطقة لعب داخلية",
      "services.c7.desc": "لعب داخلي آمن لأوقات الطقس السيئ أو اللعب المُراقَب.",
      "services.c8.title": "منطقة استرخاء",
      "services.c8.desc": "مساحة هادئة للكلاب التي تحتاج تحفيزًا أقل وراحة أكبر.",
      "services.c9.title": "تحديثات يومية",
      "services.c9.desc": "صور/تحديثات يومية (المميزة تشمل باقة تحديث يومي).",

      "services.guide.title": "إرشادات اختيار الخدمة",
      "services.guide.sub": "هذه الصفحة لمساعدة العملاء على الاختيار الصحيح—بدون إرباك.",

      "services.guide.premium.title": "اختر المميزة إذا:",
      "services.guide.premium.li1": "كان كلبك يحتاج نشاطًا أعلى وتمشيات أكثر.",
      "services.guide.premium.li2": "كنت تريد صور/تحديثات يومية ومكافآت متفق عليها.",
      "services.guide.premium.li3": "كنت تفضّل وصولًا لمساحة عشب خاصة.",

      "services.guide.classic.title": "اختر الكلاسيكية إذا:",
      "services.guide.classic.li1": "كنت تريد روتينًا متوازنًا (3 تمشيات/أنشطة يوميًا).",
      "services.guide.classic.li2": "كنت تريد الحلاقة/التنظيف ضمن الباقة.",
      "services.guide.classic.li3": "كان كلبك يستفيد من اللعب الداخلي + الاسترخاء.",

      "services.note": "للإقامات الطويلة أو الكلاب ذات المتطلبات الإضافية: تتوفر <strong>باقات مخصصة</strong> عبر التواصل فقط.",

      "services.cta.compare": "قارن الباقات",
      "services.cta.custom": "تواصل لخطة مخصصة",

      "services.footerPitch": "خدمات واضحة وروتين منظّم.",

      // Packages page
      "packages.kicker": "الباقات",
      "packages.h1": "اختر الروتين المناسب لكلبك.",
      "packages.sub": "باقاتنا مبنية على عدد الأنشطة اليومية، الراحة، وتحديثات المالك.",

      "packages.compare.title": "مقارنة الباقات",
      "packages.table.aria": "جدول مقارنة الباقات",
      "packages.table.th1": "الباقة",
      "packages.table.th2": "المشمول",
      "packages.table.th3": "الأفضل لـ",

      "packages.premium.name": "المميزة",
      "packages.premium.i1": "4 تمشيات / 4 أنشطة يوميًا",
      "packages.premium.i2": "مساحة عشب خاصة",
      "packages.premium.i3": "تحديثات / صور يومية",
      "packages.premium.i4": "مكافآت (حسب اتفاق مع المالك)",
      "packages.premium.best": "للـكلاب النشيطة ولمن يريد تحديثات يومية وروتينًا مميزًا.",

      "packages.classic.name": "الكلاسيكية",
      "packages.classic.i1": "3 تمشيات / 3 أنشطة يوميًا",
      "packages.classic.i2": "منطقة لعب داخلية",
      "packages.classic.i3": "منطقة استرخاء",
      "packages.classic.i4": "جلسة حلاقة وتنظيف",
      "packages.classic.best": "روتين متوازن مع راحة + حلاقة/تنظيف ضمن الباقة.",

      "packages.day.name": "اليوم",
      "packages.day.i1": "تمشيتان يوميًا",
      "packages.day.i2": "منطقة لعب خارجية",
      "packages.day.i3": "مسار رشاقة",
      "packages.day.i4": "حفرة حفر (رمل)",
      "packages.day.best": "للإقامات النهارية وروتين أخف مع لعب منظّم.",

      "packages.note": "<strong>باقات مخصصة:</strong> متاحة للإقامات الطويلة أو للكلاب ذات المتطلبات الإضافية. تواصل معنا لترتيب خطة مناسبة.",

      "packages.cta.booking": "اطلب حجزًا / خطة مخصصة",
      "packages.cta.faq": "اقرأ الأسئلة الشائعة",

      "packages.hl.premium.title": "المميزة (الأكثر طلبًا)",
      "packages.hl.premium.desc": "الأكثر طلبًا لمن يريد “وضوحًا”: صور/تحديثات يومية + مكافآت متفق عليها، مع عشب خاص وتكرار نشاط أعلى.",

      "packages.hl.classic.title": "الكلاسيكية (متوازنة)",
      "packages.hl.classic.desc": "روتين ثابت يناسب كثيرًا من الكلاب: لعب داخلي + منطقة استرخاء + جلسة حلاقة/تنظيف.",

      "packages.hl.day.title": "اليوم (لعب منظّم)",
      "packages.hl.day.desc": "مناسبة للنهار: رشاقة، لعب خارجي آمن، وروتين تمشية.",

      "packages.footerPitch": "باقات مبنية حول الروتين.",

      // Facilities page
      "facilities.kicker": "المرافق",
      "facilities.h1": "مصممة للراحة والأمان ولعبٍ منظّم.",
      "facilities.sub": "المالكون لا يشترون “غرفة” فقط؛ بل يشترون الثقة. المرافق يجب أن تُثبت الجاهزية.",

      "facilities.c1.title": "غرف مريحة",
      "facilities.c1.desc": "غرف بتدفئة/تبريد أرضي وتلفزيون لدعم الإقامة الهادئة.",

      "facilities.c2.title": "سبا الحلاقة والتنظيف",
      "facilities.c2.desc": "منطقة مخصصة للحلاقة والتنظيف لجلسات مجدولة.",

      "facilities.c3.title": "مراعٍ خارجية آمنة",
      "facilities.c3.desc": "مساحات خارجية آمنة للرعي/اللعب تحت إشراف.",

      "facilities.c4.title": "منطقة لعب داخلية",
      "facilities.c4.desc": "خيار لعب داخلي للجلسات المنضبطة وأيام الطقس السيّئ.",

      "facilities.c5.title": "منطقة استرخاء",
      "facilities.c5.desc": "مساحة منخفضة التحفيز للكلاب التي تحتاج هدوءًا وراحة.",

      "facilities.c6.title": "رشاقة + حفرة حفر",
      "facilities.c6.desc": "مسار رشاقة وحفرة حفر رملية (ميزة باقة اليوم).",

      "facilities.safety.title": "السلامة والرفاه",
      "facilities.safety.li1": "روتين أنشطة تحت إشراف حسب تكرار الباقة.",
      "facilities.safety.li2": "خدمات بيطرية متاحة 24/7 عند الحاجة.",
      "facilities.safety.li3": "مراقبة وبيئات لعب منظمة.",
      "facilities.safety.li4": "خدمة النقل تقلّل توتر التوصيل لبعض الكلاب.",

      "facilities.media.title": "أضف الوسائط الخاصة بك",
      "facilities.media.sub": "استبدل هذه الأمثلة بصورك/فيديوهاتك:",
      "facilities.media.li1": "أضف الصور إلى <code>assets/images/</code>",
      "facilities.media.li2": "مثال: <code>&lt;img src=\"assets/images/room.jpg\" alt=\"غرفة كلب بتدفئة أرضية\"&gt;</code>",
      "facilities.media.li3": "أضف الفيديوهات إلى <code>assets/videos/</code> وادمجها باستخدام <code>&lt;video controls&gt;</code>",
      "facilities.media.cta": "اذهب إلى صفحة المعرض",

      "facilities.cta.availability": "اسأل عن التوفر",
      "facilities.cta.packages": "شاهد الباقات",

      "facilities.footerPitch": "مرافق تدعم الروتين والسلامة.",

      // Gallery page
      "gallery.kicker": "المعرض",
      "gallery.h1": "صور وفيديوهات.",
      "gallery.sub": "هذه الصفحة قالب معرض بسيط. استبدل هذه الأمثلة بصورك وفيديوهاتك الحقيقية.",

      "gallery.c1.title": "غرف مريحة",
      "gallery.c1.desc": "صورة: غرفة بتدفئة/تبريد أرضي.",
      "gallery.c1.alt": "غرفة كلب.",

      "gallery.c2.title": "سبا الحلاقة والتنظيف",
      "gallery.c2.desc": "صورة: محطة حلاقة/تنظيف.",
      "gallery.c2.alt": "سبا الحلاقة.",

      "gallery.c3.title": "مراعٍ خارجية",
      "gallery.c3.desc": "صورة: مساحة لعب خارجية آمنة.",
      "gallery.c3.alt": "ساحة لعب خارجية.",

      "gallery.video.title": "فيديو لمكاننا",
      "gallery.video.sub": "فيديو جولة قصير يزيد الثقة ويعكس احتياجات العمل الحقيقية.",
      "gallery.video.fallback": "متصفحك لا يدعم تشغيل الفيديو.",

      "gallery.access.title": "ملاحظة حول الوصول",
      "gallery.access.li1": "استخدم <strong>نصًا بديلًا (alt)</strong> واضحًا لكل صورة.",
      "gallery.access.li2": "أضف تسميات أو ملخص نصي للفيديو عند الإمكان.",
      "gallery.access.li3": "حافظ على أحجام الملفات معقولة لتحميل أسرع.",
      "gallery.access.cta": "تحتاج مساعدة لاختيار الوسائط؟",

      "gallery.footerPitch": "اعرض… لا تكتفِ بالكلام.",

      // FAQ page
      "faq.kicker": "الأسئلة الشائعة",
      "faq.h1": "أسئلة يطرحها المالك قبل الحجز.",
      "faq.sub": "الموقع الجيد يجيب عن الشكوك مبكرًا. إذا لم تجد إجابة، تواصل معنا.",
      "faq.regionLabel": "الأسئلة الشائعة",

      "faq.q1.title": "ما الفرق بين الباقة المميزة والكلاسيكية؟",
      "faq.q1.tag": "الروتين + التحديثات",
      "faq.q1.answer": "الباقة المميزة تشمل 4 مرات مشي/أنشطة يوميًا، مساحة عشب خاصة، صور/تحديثات يومية، ومكافآت متفق عليها. الباقة الكلاسيكية تشمل 3 مرات مشي/أنشطة، صالة لعب داخلية، منطقة استرخاء، إضافة إلى جلسة حلاقة/تنظيف.",

      "faq.q2.title": "هل توفرون باقات مخصصة؟",
      "faq.q2.tag": "إقامات طويلة / احتياجات خاصة",
      "faq.q2.answer": "نعم. تتوفر باقات مخصصة للإقامات الطويلة أو للكلاب ذات المتطلبات الإضافية. تواصل معنا لنصمم الروتين والراحة وأي تعليمات خاصة.",

      "faq.q3.title": "هل لديكم خدمة التوصيل والاستلام؟",
      "faq.q3.tag": "النقل",
      "faq.q3.answer": "نعم. نوفر خدمة نقل من وإلى الموقع. يعتمد الجدول على التوفر والموقع.",

      "faq.q4.title": "هل يتوفر دعم بيطري؟",
      "faq.q4.tag": "متاح 24/7",
      "faq.q4.answer": "الخدمات البيطرية متاحة على مدار 24/7 عند الحاجة. يرجى مشاركة تفاصيل الأدوية والملاحظات الصحية مسبقًا.",

      "faq.q5.title": "كيف تعمل التحديثات اليومية؟",
      "faq.q5.tag": "صور / ملاحظات",
      "faq.q5.answer": "الباقة المميزة تشمل صورًا/تحديثات يومية تلقائيًا. للباقات الأخرى يمكن ترتيب التحديثات حسب الخطة.",

      "faq.cta.question": "اسأل سؤالًا",
      "faq.cta.packages": "شاهد الباقات",
      "faq.footerPitch": "إجابات تقلل تردد الحجز.",

      // Contact page
      "contact.kicker": "تواصل معنا",
      "contact.h1": "اطلب معلومات أو خطة مخصصة.",
      "contact.sub": "استخدم هذا النموذج للاستفسار عن التوفر، النقل، السبا/الحلاقة، أو الباقات المخصصة للإقامات الطويلة/الاحتياجات الخاصة. (نموذج تجريبي—اربطه لاحقًا بالبريد/الخادم.)",

      "contact.form.title": "نموذج التواصل",
      "contact.form.aria": "نموذج التواصل",
      "contact.form.nameLabel": "الاسم الكامل ",
      "contact.form.emailLabel": "البريد الإلكتروني ",
      "contact.form.packageLabel": "الباقة المطلوبة ",
      "contact.form.messageLabel": "الرسالة ",
      "contact.form.messagePlaceholder": "اذكر احتياجات كلبك: الطعام، الأدوية، المزاج، الأنشطة المفضلة، التواريخ…",
      "contact.form.submit": "إرسال",
      "contact.form.help": "الحقول المطلوبة مميزة بعلامة *.",

      "contact.direct.title": "تواصل مباشر (بيانات تجريبية)",
      "contact.direct.sub": "استبدل هذه البيانات بمعلومات التواصل الحقيقية للنشاط.",
      "contact.direct.phone": "الهاتف:",
      "contact.direct.email": "البريد:",
      "contact.direct.location": "الموقع:",
      "contact.direct.hours": "ساعات العمل:",
      "contact.direct.customTitle": "باقات مخصصة:",
      "contact.direct.customNote": "للإقامات الطويلة أو المتطلبات الإضافية، تواصل مبكرًا لنرتّب الروتين والمكافآت بشكل مناسب.",

      "contact.footerPitch": "خلّي الخطوة التالية سهلة على العملاء.",

      // Privacy page
      "privacy.kicker": "الخصوصية",
      "privacy.h1": "سياسة الخصوصية",
      "privacy.sub": "لأغراض الواجب، هذه الصفحة مثال على الممارسة الجيدة. استبدلها بسياسة حقيقية إذا كان ذلك مطلوبًا من المركز.",

      "privacy.collect.title": "ما الذي نجمعه",
      "privacy.collect.i1": "بيانات التواصل التي ترسلها (الاسم، البريد الإلكتروني، الرسالة).",
      "privacy.collect.i2": "تعليمات رعاية الكلب التي تقدمها (الحمية، الأدوية، التفضيلات).",
      "privacy.collect.i3": "تحليلات بسيطة (اختيارية) لتحسين أداء الموقع.",

      "privacy.use.title": "كيف نستخدم البيانات",
      "privacy.use.i1": "الرد على الاستفسارات وترتيب الحجوزات/الباقات المخصصة.",
      "privacy.use.i2": "تحسين الخدمة والتواصل.",
      "privacy.use.i3": "تسجيل ملاحظات سلامة مرتبطة بالرعاية (عند تزويدنا بها من المالك).",

      "privacy.choices.title": "خياراتك",
      "privacy.choices.i1": "يمكنك طلب حذف البيانات المُرسلة (بحسب سياسة العمل).",
      "privacy.choices.i2": "يمكنك اختيار مستوى التحديثات/الصور الذي تريده (حسب الباقة).",

      "privacy.cta.questions": "أسئلة الخصوصية",
      "privacy.cta.backHome": "العودة للرئيسية",
      "privacy.footerPitch": "احترم بيانات المستخدم وكن واضحًا."
    },
  };

  const getLang = () => {
    const l = localStorage.getItem(LANG_KEY);
    return SUPPORTED.includes(l) ? l : "en";
  };
  
  const contextMenu = document.getElementById("contextMenu");

    if (contextMenu) {
      let lastRightClickTarget = null;

      function closeContextMenu() {
        contextMenu.classList.remove("show");
        contextMenu.setAttribute("aria-hidden", "true");
      }

      document.addEventListener("contextmenu", function (e) {
        e.preventDefault();
        lastRightClickTarget = e.target;

        const menuWidth = contextMenu.offsetWidth || 420;
        const menuHeight = contextMenu.offsetHeight || 420;

        let x = e.clientX;
        let y = e.clientY;

        if (x + menuWidth > window.innerWidth - 8) x = window.innerWidth - menuWidth - 8;
        if (y + menuHeight > window.innerHeight - 8) y = window.innerHeight - menuHeight - 8;

        contextMenu.style.left = `${x}px`;
        contextMenu.style.top = `${y}px`;
        contextMenu.classList.add("show");
        contextMenu.setAttribute("aria-hidden", "false");
      });

      document.addEventListener("click", closeContextMenu);
      document.addEventListener("scroll", closeContextMenu);

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeContextMenu();
      });

      contextMenu.addEventListener("click", async function (e) {
        const button = e.target.closest(".context-item");
        if (!button || button.classList.contains("disabled")) return;

        const action = button.dataset.action;

        switch (action) {
          case "back":
            history.back();
            break;
          case "reload":
            location.reload();
            break;
          case "fullscreen":
            if (!document.fullscreenElement) {
              document.documentElement.requestFullscreen().catch(() => {});
            } else {
              document.exitFullscreen().catch(() => {});
            }
            break;
          case "copy-link":
            try {
              await navigator.clipboard.writeText(location.href);
            } catch (err) {
              console.log("Copy failed");
            }
            break;
          case "print":
          case "save":
            window.print();
            break;
          case "bookmark":
            alert("Use Ctrl + D (or Cmd + D on Mac) to bookmark this page.");
            break;
          case "close-menu":
            break;
        }

        closeContextMenu();
      });
    }

  function applyTranslations(lang) {
    const dict = DICT[lang] || DICT.en;

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = dict[key] ?? DICT.en[key];
      if (typeof val === "string") el.textContent = val;
    });

    $$("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = dict[key] ?? DICT.en[key];
      if (typeof val === "string") el.innerHTML = val;
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = dict[key] ?? DICT.en[key];
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    $$("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      const val = dict[key] ?? DICT.en[key];
      if (typeof val === "string") el.setAttribute("title", val);
    });

    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const val = dict[key] ?? DICT.en[key];
      if (typeof val === "string") el.setAttribute("aria-label", val);
    });
  }

  function setLang(lang) {
    const l = SUPPORTED.includes(lang) ? lang : "en";
    localStorage.setItem(LANG_KEY, l);

    document.documentElement.lang = l === "ar" ? "ar" : "en";
    document.documentElement.dir  = l === "ar" ? "rtl" : "ltr";

    applyTranslations(l);

    // Sync any selects on the page
    $$("[data-lang-select]").forEach((sel) => {
      if (sel.value !== l) sel.value = l;
    });
  }

  function wireLangSelects() {
    $$("[data-lang-select]").forEach((sel) => {
      sel.addEventListener("change", (e) => setLang(e.target.value));
    });
  }

  // Apply language on every page load
  setLang(getLang());

  /* =========================
     PAGE LOADER
     ========================= */
  (() => {
    const loader = $("#pageLoader");
    if (!loader) return;

    const hide = () => {
      loader.classList.add("is-hidden");
      setTimeout(() => loader.remove(), 350);
    };

    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide, { once: true });
  })();

  /* =========================
     MOBILE MENU
     ========================= */
  (() => {
    const menuBtn = $("#menuBtn");
    const mobilePanel = $("#mobilePanel");
    if (!menuBtn || !mobilePanel) return;

    menuBtn.addEventListener("click", () => {
      const open = mobilePanel.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      if (open) {
        const firstLink = $("a", mobilePanel);
        firstLink && firstLink.focus();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobilePanel.classList.contains("open")) {
        mobilePanel.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  })();

  /* =========================
     FAQ ACCORDION
     ========================= */
  (() => {
    $$(".acc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const panelId = btn.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;

        $$(".acc-btn").forEach((b) => b.setAttribute("aria-expanded", "false"));
        $$(".acc-panel").forEach((p) => (p.style.display = "none"));

        if (!expanded && panel) {
          btn.setAttribute("aria-expanded", "true");
          panel.style.display = "block";
        }
      });
    });
  })();

  /* =========================
     FORM VALIDATION (DEMO)
     ========================= */
  (() => {
    const forms = $$("form[data-validate='true']");
    forms.forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();

        const okBox = form.querySelector(".alert.ok");
        const badBox = form.querySelector(".alert.bad");
        if (okBox) okBox.style.display = "none";
        if (badBox) badBox.style.display = "none";

        const required = $$("[data-required='true']", form);
        let valid = true;

        required.forEach((el) => {
          const value = (el.value || "").trim();
          const type = (el.getAttribute("type") || "").toLowerCase();

          el.style.borderColor = "";

          if (!value) {
            valid = false;
            el.style.borderColor = "rgba(255,90,122,.55)";
            return;
          }

          if (type === "email") {
            const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            if (!emailOk) {
              valid = false;
              el.style.borderColor = "rgba(255,90,122,.55)";
            }
          }
        });

        if (!valid) {
          if (badBox) {
            badBox.style.display = "block";
            badBox.textContent =
              "Please check the highlighted fields. Make sure required fields are filled correctly.";
          }
          return;
        }

        if (okBox) {
          okBox.style.display = "block";
          okBox.textContent =
            "Submitted successfully (demo). In a real project, this would be sent to your server/email system.";
        }

        form.reset();
      });
    });
  })();

  /* =========================
     ARIA-CURRENT
     ========================= */
  (() => {
    const path = window.location.pathname.split("/").pop() || "index.html";
    $$("a[data-nav]").forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (href.endsWith(path)) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  })();

  // Wire controls after DOM exists
  wireThemeToggles();
  wireLangSelects();
})();