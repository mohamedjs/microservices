// Micro Services portfolio: language (Arabic default), theme, services + work cards, filters, lightbox.
const T = {
  ar: {
    "nav.services": "خدماتنا", "nav.work": "أعمالنا", "nav.how": "بنشتغل إزاي", "nav.team": "الفريق", "nav.cta": "كلّمنا",
    "hero.badge": "فريق سوفت وير بخبرة أكتر من 10 سنين",
    "hero.title": "شغلك أونلاين، <em class=\"hl\">من الأول للآخر</em>، في مكان واحد.",
    "hero.lead": "بنبني مواقع ومتاجر ولوحات تحكم، بنأتمت شغلك بالذكاء الاصطناعي، وبنحل مشاكل الداتابيز والسيرفرات. من أول الفكرة لحد ما الموقع يبقى لايف ويستحمل الضغط.",
    "hero.cta": "كلّمنا على واتساب", "hero.work": "شوف شغلنا",
    "hero.note": "ابعت فكرتك في رسالة",
    "hero.plate": "كل خدمات شغلك الأونلاين في مكان واحد",
    "hero.sticky": "\"عايز موقع؟ متجر؟ بوت يرد على العملاء؟ ابعتلنا الفكرة وإحنا نقولك نبدأ منين.\"",
    "chip.web": "مواقع ومنصات", "chip.shop": "متاجر إلكترونية", "chip.ai": "أتمتة وAI", "chip.db": "استشارات داتابيز", "chip.host": "دومينات وسيرفرات", "chip.wa": "واتساب بيزنس",
    "stat.years": "سنين خبرة في صناعة السوفت وير", "stat.users": "مستخدم شهريًا على منصة سفر بنشتغل على هندستها", "stat.fast": "أسرع في نتايج البحث بعد إعادة تصميمه", "stat.gcc": "دول خليجية اشتغلنا لشركات اتصالات فيها",
    "svc.kick": "خدماتنا", "svc.title": "بنعمل إيه <em class=\"hl\">لشغلك</em>", "svc.sub": "اختار اللي محتاجه، أو احكيلنا المشكلة وإحنا نقترح الحل المناسب لميزانيتك.",
    "work.kick": "أعمالنا", "work.title": "شغل <em class=\"hl\">حقيقي</em>، شغال دلوقتي", "work.sub": "منتجات بنيناها من الصفر، ومعظمها ليه صفحة وفيديو تقدر تشوفهم بنفسك.",
    "work.ainote": "المنتجات الخاصة اتبنت بمساعدة الذكاء الاصطناعي، وإحنا مسؤولين عن المعمارية والقرارات والمراجعة والإطلاق.",
    "f.all": "الكل", "f.web": "مواقع ومنصات", "f.ai": "أتمتة وAI", "f.desk": "برامج ديسكتوب وموبايل",
    "view": "شوف المشروع", "beta": "نسخة تجريبية",
    "exp.kick": "خبرة الفريق", "exp.title": "اشتغلنا على أنظمة <em class=\"hl\">كبيرة</em> قبل كده",
    "exp.1.t": "منصة حجز سفر لأكتر من مليون مستخدم شهريًا",
    "exp.1.d": "بنقود الهندسة في منصة حجز طيران وفنادق للأفراد والشركات (B2C وB2B). شاركنا في تصميم البحث المتوازي عند كل الموردين فبقت النتايج أسرع بحوالي 4 مرات، وبنينا MCP server بيربط محرك الحجز بـ Claude وChatGPT.",
    "exp.2.t": "تطبيقات موبايل لأكتر من براند",
    "exp.2.d": "قُدنا تحديث تطبيقات React Native متعددة البراندات، منها براند سفر أوروبي، لـ React Native 0.85 وExpo SDK 56، مع build لكل براند بإعداداته.",
    "exp.3.t": "أنظمة اتصالات في الخليج",
    "exp.3.d": "بنينا باك إند منصات نغمات الانتظار لشركات اتصالات كبيرة في السعودية والإمارات والكويت، ونقلها من monolith لمعمارية طبقات نضيفة.",
    "how.kick": "بنشتغل إزاي", "how.title": "4 خطوات واضحة",
    "how.1.t": "بنسمعك", "how.1.d": "مكالمة أو رسايل على واتساب نفهم فيها شغلك والمشكلة بالظبط.",
    "how.2.t": "بنتفق كتابة", "how.2.d": "المطلوب، والمدة، والتكلفة، ومراحل التسليم. مفيش مفاجآت.",
    "how.3.t": "بنبني وبتشوف أول بأول", "how.3.d": "نسخة تجريبية تدخل عليها وتجرب بنفسك قبل التسليم.",
    "how.4.t": "بنسلّم وبنفضل معاك", "how.4.d": "نشر على السيرفر، شرح للاستخدام، ودعم بعد التسليم.",
    "team.kick": "الفريق", "team.title": "مين <em class=\"hl\">ورا</em> Micro Services",
    "team.d1": "فريق صغير من مهندسين سوفت وير بخبرة أكتر من 10 سنين في صناعة السوفت وير، شغالين على الباك إند والويب والموبايل والسيرفرات.",
    "team.l1": "اشتغلنا على منصة سفر بأكتر من مليون مستخدم في الشهر", "team.l2": "Laravel وPython وNext.js وReact Native وNode.js", "team.l3": "داتابيز وسيرفرات وDocker ونشر تلقائي", "team.l4": "ربط الأنظمة بالذكاء الاصطناعي وأتمتة الشغل",
    "faq.kick": "أسئلة", "faq.title": "أسئلة بتتسأل كتير",
    "faq.1.q": "بتشتغلوا مع شركات صغيرة ولا كبيرة بس؟", "faq.1.a": "مع الاتنين. من صفحة لمحل صغير لحد منصة كاملة بلوحة تحكم وتطبيق.",
    "faq.2.q": "التكلفة بكام؟", "faq.2.a": "على حسب المطلوب. ابعتلنا الفكرة على واتساب وهنرد عليك بعرض واضح ومراحل.",
    "faq.3.q": "عندي موقع شغال بس بطيء أو بيقع، تقدروا تساعدوا؟", "faq.3.a": "أيوه. بنراجع الداتابيز والاستعلامات والسيرفر ونقولك المشكلة فين قبل ما نغيّر أي حاجة.",
    "faq.4.q": "الكود والسيرفر بيبقوا ملكي؟", "faq.4.a": "أيوه. الكود والدومين والسيرفر باسمك، وبنسلّمك كل حاجة مع شرح.",
    "final.title": "احكيلنا عن شغلك", "final.sub": "رسالة واحدة على واتساب كفاية نبدأ بيها.",
    "foot": "Micro Services · كل خدمات شغلك الأونلاين في مكان واحد",
  },
  en: {
    "nav.services": "Services", "nav.work": "Work", "nav.how": "How we work", "nav.team": "Team", "nav.cta": "Talk to us",
    "hero.badge": "A software team with 10+ years of experience",
    "hero.title": "Your business online, <em class=\"hl\">end to end</em>, in one place.",
    "hero.lead": "We build websites, online stores and dashboards, automate your work with AI, and fix database and server problems. From the first idea until it is live and holds up under load.",
    "hero.cta": "Message us on WhatsApp", "hero.work": "See our work",
    "hero.note": "send your idea in one message",
    "hero.plate": "Every online service your business needs, in one place",
    "hero.sticky": "\"Need a website? A store? A bot that answers customers? Send us the idea and we'll tell you where to start.\"",
    "chip.web": "Websites & platforms", "chip.shop": "Online stores", "chip.ai": "Automation & AI", "chip.db": "Database consulting", "chip.host": "Domains & servers", "chip.wa": "WhatsApp Business",
    "stat.years": "years in software", "stat.users": "monthly users on a travel platform our team engineers", "stat.fast": "faster search results after the redesign", "stat.gcc": "Gulf countries we built telecom systems for",
    "svc.kick": "Services", "svc.title": "What we do <em class=\"hl\">for you</em>", "svc.sub": "Pick what you need, or tell us the problem and we'll suggest a fix that fits your budget.",
    "work.kick": "Work", "work.title": "<em class=\"hl\">Real</em> work, running today", "work.sub": "Products we built from scratch; most have a page and a video you can check yourself.",
    "work.ainote": "Our own products were built with AI assistance; we own the architecture, decisions, review and release.",
    "f.all": "All", "f.web": "Web & platforms", "f.ai": "Automation & AI", "f.desk": "Desktop & mobile",
    "view": "View project", "beta": "Beta",
    "exp.kick": "Team experience", "exp.title": "We have worked on <em class=\"hl\">big</em> systems",
    "exp.1.t": "A travel platform with 1M+ monthly users",
    "exp.1.d": "We lead engineering on a flight and hotel booking platform (B2C and B2B). We took part in designing concurrent supplier search, about 4× faster results, and built an MCP server connecting the booking engine to Claude and ChatGPT.",
    "exp.2.t": "Multi-brand mobile apps",
    "exp.2.d": "We led the modernization of multi-brand React Native apps, including a European travel brand, to React Native 0.85 and Expo SDK 56, with per-brand builds and configuration.",
    "exp.3.t": "Telecom systems in the Gulf",
    "exp.3.d": "We built the backend for Ringback Tone platforms at major telecom operators in KSA, UAE and Kuwait, moved from a monolith to a clean layered architecture.",
    "how.kick": "How we work", "how.title": "4 clear steps",
    "how.1.t": "We listen", "how.1.d": "A call or WhatsApp chat to understand your business and the exact problem.",
    "how.2.t": "We agree in writing", "how.2.d": "Scope, timeline, cost and milestones. No surprises.",
    "how.3.t": "We build, you watch", "how.3.d": "A test version you can open and try yourself before delivery.",
    "how.4.t": "We ship and stay", "how.4.d": "Deployment, a walkthrough, and support after delivery.",
    "team.kick": "Team", "team.title": "Who's <em class=\"hl\">behind</em> Micro Services",
    "team.d1": "A small team of software engineers with 10+ years in the software industry, working across backend, web, mobile and servers.",
    "team.l1": "Engineering on a travel platform with 1M+ monthly users", "team.l2": "Laravel, Python, Next.js, React Native and Node.js", "team.l3": "Databases, servers, Docker and automated deploys", "team.l4": "AI integrations and business automation",
    "faq.kick": "FAQ", "faq.title": "Common questions",
    "faq.1.q": "Do you work with small businesses?", "faq.1.a": "Yes, small and large: from one page for a shop to a full platform with a dashboard and an app.",
    "faq.2.q": "How much does it cost?", "faq.2.a": "It depends on the scope. Send us the idea on WhatsApp and we'll reply with a clear quote and milestones.",
    "faq.3.q": "My site works but it's slow or crashes. Can you help?", "faq.3.a": "Yes. We review the database, queries and server and tell you where the problem is before changing anything.",
    "faq.4.q": "Do I own the code and server?", "faq.4.a": "Yes. Code, domain and server are in your name, and we hand everything over with a walkthrough.",
    "final.title": "Tell us about your business", "final.sub": "One WhatsApp message is enough to start.",
    "foot": "Micro Services · every online service your business needs, in one place",
  },
};

const SERVICES = [
  { img: "land", ar: ["مواقع ومنصات ويب", "موقع شركة، منصة حجز، لوحة تحكم، أو SaaS كامل، بـ Laravel وNext.js وReact وNode.js وPython."], en: ["Websites & web platforms", "Company sites, booking platforms, dashboards or a full SaaS, with Laravel, Next.js, React, Node.js and Python."] },
  { img: "shop", ar: ["متاجر إلكترونية وCRM", "متجر بصفحات بيع جاهزة للإعلان، إدارة طلبات وعملاء، وربط بوابات دفع وشركات شحن."], en: ["Online stores & CRM", "A store with ad-ready sales pages, order and customer management, payment gateways and couriers."] },
  { img: "n8n", ar: ["أتمتة شغلك بـ n8n", "رد آلي على واتساب وماسنجر وتليجرام، وتسجيل الطلبات في Sheets أو Notion، وتذكير بالمواعيد."], en: ["Business automation with n8n", "Auto-replies on WhatsApp, Messenger and Telegram, orders logged to Sheets or Notion, reminders."] },
  { img: "mcp", ar: ["ربط نظامك بالذكاء الاصطناعي", "Claude أو ChatGPT أو Gemini يقرا من نظامك ويشتغل عليه بأمان، عن طريق MCP server أو API."], en: ["Connect your system to AI", "Let Claude, ChatGPT or Gemini read and act on your system safely, through an MCP server or the API."] },
  { img: "api", ar: ["استشارات داتابيز وأداء", "موقعك بطيء أو بيقع؟ بنراجع الاستعلامات والـ indexes والـ queues والكاش ونسرّعه."], en: ["Database & performance consulting", "Slow or crashing site? We review queries, indexes, queues and caching and speed it up."] },
  { img: "mob", ar: ["تطبيقات موبايل", "تطبيقات iOS وAndroid بـ React Native وExpo، أو تحديث تطبيقك الحالي لآخر إصدار."], en: ["Mobile apps", "iOS and Android apps with React Native and Expo, or upgrading your current app."] },
  { img: "lar", ar: ["دومينات وسيرفرات واستضافة", "نحجزلك الدومين، نجهز السيرفر، Docker وSSL وباك أب، ونشر تلقائي مع كل تحديث."], en: ["Domains, servers & hosting", "Domain registration, server setup, Docker, SSL, backups, and automatic deploys."] },
  { img: "agent", ar: ["واتساب بيزنس وQR", "ربط واتساب بيزنس بنظامك ورسايل تلقائية للعملاء، وأكواد QR للمنيو أو المنتجات أو صفحتك."], en: ["WhatsApp Business & QR", "WhatsApp Business connected to your system with automated messages, plus QR codes for menus, products or your page."] },
  { img: "review", ar: ["مراجعة تطبيقات مبنية بالـ AI", "عملت تطبيقك بأداة AI؟ بنراجع الأمان والداتابيز والاستضافة والتكلفة قبل ما تطلقه."], en: ["Review of AI-built apps", "Built your app with an AI tool? We review security, database, hosting and cost before you launch."] },
];

const WORK = [
  { cat: "web", name: "حلم · 7alm", img: ["7alm-admin-inbox", "7alm-admin-orders", "7alm-landing", "7alm-admin-dashboard"], url: "https://mohamedjs.github.io/7alm/", stack: "NestJS · Next.js · PostgreSQL · Kafka · Redis · Meta Graph API",
    ar: ["متجر + صندوق رسايل واحد للسوشيال", "منصة بيع عربية بتجمع ماسنجر وإنستجرام وواتساب وتعليقات البوستات في صندوق واحد، مع صفحة بيع لكل منتج ومتابعة الطلب لحد التسليم وحجز الشحن تلقائي."],
    en: ["Store + one inbox for social", "An Arabic-first commerce platform with Messenger, Instagram, WhatsApp and post comments in one inbox, a sales page per product, and orders tracked to delivery with automatic courier booking."] },
  { cat: "ai", name: "Automation Workflows", img: ["automation-cover", "automation-whatsapp"], url: "", stack: "n8n · Evolution API · OpenAI · Telegram · Meta Graph API · Notion",
    ar: ["وكلاء AI وأتمتة للبيزنس", "workflows على n8n بترد على رسايل وتعليقات فيسبوك وإنستجرام، وبتدير CRM على واتساب، وبتنظم المواعيد والمهام لوحدها."],
    en: ["AI agents & business automation", "n8n workflows that answer Facebook and Instagram messages and comments, run a WhatsApp CRM, and schedule meetings and tasks on their own."] },
  { cat: "ai", name: "Lura", img: ["lura-cover", "lura-dashboard-ar"], url: "https://mohamedjs.github.io/lura-landing/", stack: "Python · Gemini · Claude · ElevenLabs · MCP",
    ar: ["مساعد صوتي للكمبيوتر (مفتوح المصدر)", "تقول «لورا» وتتكلم بالمصري أو الإنجليزي، فترد بصوت وتنفذ: تفتح البرامج والمواقع، تدور على الملفات، وتشغّل أي MCP connector. على ويندوز وماك ولينكس."],
    en: ["Voice assistant for your computer (open source)", "Say \"Lura\" and talk in Egyptian Arabic or English; she answers out loud and acts: opens apps and sites, finds files, runs any MCP connector. Windows, macOS and Linux."] },
  { cat: "web", name: "MindSpace", img: ["mindspace-cover", "mindspace-claude-mcp"], url: "https://mohamedjs.github.io/mindspace/", stack: "TypeScript · Fastify · Next.js · PostgreSQL · Redis · MCP",
    ar: ["أفكارك تتحول لـ sticky notes", "اكتب أو اتكلم، والأفكار تتحول لملاحظات ومهام بمواعيد على Canvas وMind Map وCalendar، ومربوط بـ Claude عن طريق MCP server."],
    en: ["Your thoughts as sticky notes", "Type or talk, and ideas become notes and dated tasks on a Canvas, Mind Map and Calendar, connected to Claude through an MCP server."] },
  { cat: "desk", name: "Mic Clean", img: ["mic-clean-home", "mic-clean-tune"], url: "https://mohamedjs.github.io/mic-clean/", stack: "Electron · Node.js · PipeWire · RNNoise · GitHub Actions",
    ar: ["أي مايك يبقى صوته نضيف", "برنامج ديسكتوب بيشيل الدوشة من المايك ويدّي Zoom وMeet وOBS مايك افتراضي نضيف، على ويندوز وماك ولينكس."],
    en: ["Any mic, studio clean", "A desktop app that removes noise from your mic and gives Zoom, Meet and OBS a clean virtual mic, on Windows, macOS and Linux."] },
  { cat: "desk", name: "Webcamo", beta: true, img: ["webcamo-cover", "webcamo-dashboard"], url: "https://mohamedjs.github.io/mobile-webcam/", stack: "Swift · Kotlin · Expo · Node.js · ffmpeg · Electron",
    ar: ["الموبايل يبقى كاميرا ويب بالكابل", "نسخة تجريبية تحت التطوير: بتحوّل الموبايل لكاميرا ومايك 1080p لأي برنامج على الكمبيوتر بكابل USB، من غير Wi-Fi ولا حساب."],
    en: ["Your phone as a USB webcam", "A beta in development: turns your phone into a 1080p camera and mic for any desktop app over USB, no Wi-Fi, no account."] },
  { cat: "web", name: "Pro Chat", img: ["chat-2", "chat-4"], url: "", stack: "Laravel · Next.js · Node.js · WebRTC · Redis · MySQL · Docker",
    ar: ["شات لحظي بمكالمات صوت وفيديو", "رسايل لحظية، رسايل صوتية، مشاركة ملفات، ومكالمات فيديو وصوت بـ WebRTC، والمشروع كله على Docker."],
    en: ["Real-time chat with voice & video calls", "Live messaging, voice notes, file sharing and WebRTC video and voice calls, fully Dockerized."] },
];

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let lang = new URLSearchParams(location.search).get("lang") || store.get("lang") || "ar";
if (!T[lang]) lang = "ar";
let filter = "all";
const t = (k) => T[lang][k] ?? T.en[k] ?? k;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const tilt = (i) => ["-1.2deg", ".9deg", "-.6deg", "1.3deg", "-1deg", ".5deg"][i % 6];

function renderServices() {
  $("#svc-grid").innerHTML = SERVICES.map((s, i) => {
    const [h, d] = s[lang];
    return `<article class="card svc" style="--tilt:${tilt(i)}"><i class="tape top"></i>
      <img src="media/svc/${s.img}.webp" alt="" loading="lazy" width="1000" height="571">
      <h3>${esc(h)}</h3><p>${esc(d)}</p></article>`;
  }).join("");
}
function renderFilters() {
  $("#filters").innerHTML = ["all", "web", "ai", "desk"].map((f) =>
    `<button class="tab${f === filter ? " on" : ""}" aria-pressed="${f === filter}" data-f="${f}">${esc(t("f." + f))}</button>`).join("");
  $$("#filters .tab").forEach((b) => (b.onclick = () => { filter = b.dataset.f; renderFilters(); renderWork(); }));
}
function renderWork() {
  $("#work-grid").innerHTML = WORK.filter((w) => filter === "all" || w.cat === filter).map((w, i) => {
    const [h, d] = w[lang];
    const thumbs = w.img.map((im, j) => `<button class="thumb${j === 0 ? " on" : ""}" data-src="media/work/${im}.webp" aria-label="${j + 1}"><img src="media/work/${im}.webp" alt="" loading="lazy"></button>`).join("");
    return `<article class="card work" style="--tilt:${tilt(i + 2)}"><i class="tape tl"></i>
      <figure class="paper-frame shot"><img class="main" src="media/work/${w.img[0]}.webp" alt="${esc(w.name)}" loading="lazy"></figure>
      <div class="thumbs">${thumbs}</div>
      <p class="wname">${esc(w.name)}${w.beta ? ` <span class="badge">${esc(t("beta"))}</span>` : ""}</p>
      <h3>${esc(h)}</h3><p>${esc(d)}</p>
      <p class="stack">${esc(w.stack)}</p>
      ${w.url ? `<a class="btn sm" href="${w.url}" target="_blank" rel="noopener">${esc(t("view"))} ↗</a>` : ""}
    </article>`;
  }).join("");
  $$("#work-grid .work").forEach((card) => {
    const main = card.querySelector(".main");
    card.querySelectorAll(".thumb").forEach((b) => (b.onclick = () => {
      main.src = b.dataset.src; card.querySelectorAll(".thumb").forEach((x) => x.classList.toggle("on", x === b));
    }));
    main.onclick = () => { const lb = $("#lightbox"); lb.querySelector("img").src = main.src; lb.hidden = false; };
  });
}
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  $$("#lang button").forEach((b) => b.classList.toggle("on", b.dataset.value === lang));
  document.title = "Micro Services · " + t("hero.title").replace(/<[^>]+>/g, "");
  renderServices(); renderFilters(); renderWork();
  if (window.nbScan) { nbScan(); nbRefit(); }
}
function applyTheme() {
  const th = store.get("theme") || "auto";
  if (th === "auto") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = th;
}
document.addEventListener("DOMContentLoaded", () => {
  $$("[data-chips]").forEach((el) => (el.innerHTML = el.dataset.chips.split(",").map((c) => `<span class="chip">${esc(c)}</span>`).join("")));
  applyTheme(); applyLang();
  $$("#lang button").forEach((b) => (b.onclick = () => { lang = b.dataset.value; store.set("lang", lang); applyLang(); }));
  $("#theme").onclick = () => { const o = ["auto", "dark", "light"], n = store.get("theme") || "auto"; store.set("theme", o[(o.indexOf(n) + 1) % 3]); applyTheme(); };
  const lb = $("#lightbox"); lb.onclick = () => (lb.hidden = true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });
});
