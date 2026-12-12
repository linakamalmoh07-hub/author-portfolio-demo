(function () {
  "use strict";

  const data = window.SITE_DATA;
  const page = document.body.dataset.page || "home";
  const app = document.getElementById("app");
  const savedLanguage = localStorage.getItem("portfolio-language");
  let language = savedLanguage === "en" ? "en" : "ar";
  let modalTrigger = null;
  const closeReadingModal = modal => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    const trigger = modalTrigger;
    modalTrigger = null;
    if (trigger && trigger.isConnected) trigger.focus();
  };
  document.addEventListener("keydown", event => {
    const modal = app.querySelector("#reading-modal");
    if (!modal || modal.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeReadingModal(modal);
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    if (!focusable.length) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });

  const copy = {
    ar: {
      nav: [["home", "الرئيسية", "index.html"], ["works", "الأعمال", "works.html"], ["articles", "مقالات ونصوص", "articles.html"], ["about", "عن الكاتب", "about.html"], ["contact", "تواصل", "contact.html"]],
      language: "English", homeEyebrow: "كلمات تعبر الحدود", homeTitle: "حكايات <em>تبقى</em><br>بعد أن تنتهي.", homeIntro: "أبحث في الكلمة وعلاقتها بالذاكرة والهوية، وأروي قصصاً تعبر الحدود.",
      explore: "تصفّح الأعمال", contact: "تواصل معي", latest: "أحدث المؤلفات", latestIntro: "كتب ونصوص تفتح نوافذ على حكايات جديدة.", viewAll: "عرض جميع الأعمال", viewAllArticles: "جميع المقالات", details: "تفاصيل العمل", featured: "عن الكاتب", featuredText: "أكتب عن الذاكرة بوصفها مكاناً نعود إليه، وعن اللغة باعتبارها جسراً بين التجارب الإنسانية.", learnMore: "اكتشف حكايتي", stats: [["+6", "مؤلفات منشورة"], ["3", "لغات مترجم إليها"], ["+12", "ندوة ومشاركة دولية"]], selectedEssays: "مختارات من المقالات",
      worksKicker: "المكتبة", worksTitle: "الأعمال والمؤلفات", worksIntro: "حكايات ورؤى تنتقل بين الرواية والقصة والترجمة.", filterAll: "الكل", filterNovel: "روايات", filterCollection: "مجموعات قصصية", filterTranslation: "ترجمات", filterEssays: "مقالات",
      articlesKicker: "دفتر الكتابة", articlesTitle: "مقالات ونصوص", articlesIntro: "تأملات في اللغة والذاكرة والكتابة.", read: "اقرأ المقال", close: "إغلاق", reading: "قراءة",
      aboutKicker: "السيرة", aboutTitle: "عن طارق", bioHeading: "حكاية مع الكلمات", awardsHeading: "جوائز وتقدير", timelineHeading: "محطات ولقاءات", bioMore: "منذ البدايات، وجدت في القراءة طريقة لفهم العالم، وفي الكتابة مساحة للسؤال عنه. أتنقل بين الرواية والقصة والترجمة، مؤمناً بأن الأدب يصنع صلات إنسانية تتجاوز الحدود. نُشرت أعمالي في دوريات أدبية عربية، وشاركت في لقاءات ومهرجانات ثقافية في المنطقة.",
      contactKicker: "لنبقَ على تواصل", contactTitle: "رسالة تبدأ حكاية", contactIntro: "للدعوات والحقوق والمقابلات الإعلامية، يسعدني أن أقرأ رسالتك.", name: "الاسم", email: "البريد الإلكتروني", request: "نوع الطلب", requestDefault: "اختر نوع الطلب", requests: ["ندوات ودعوات", "حقوق نشر وترجمة", "مقابلات إعلامية", "تواصل عام"], message: "الرسالة", messagePlaceholder: "اكتب رسالتك هنا…", send: "إرسال الرسالة", required: "يرجى تعبئة هذا الحقل.", tooLong: "تجاوز الحد الأقصى المسموح به.", emailInvalid: "أدخل بريداً إلكترونياً صالحاً.", success: "شكراً لرسالتك. هذا نموذج تجريبي، ولم تُرسل البيانات إلى خادم.", contactDetails: "قنوات التواصل", socialNote: "للتواصل المهني ومتابعة جديد الأعمال.", designed: "تصميم وتطوير: لينة أبو دية", footerNote: "الكلمات جسور إلى حكايات أخرى.", year: "جميع الحقوق محفوظة"
    },
    en: {
      nav: [["home", "Home", "index.html"], ["works", "Works", "works.html"], ["articles", "Articles", "articles.html"], ["about", "About", "about.html"], ["contact", "Contact", "contact.html"]],
      language: "العربية", homeEyebrow: "Words that cross borders", homeTitle: "Stories that <em>stay</em><br>long after they end.", homeIntro: "Exploring memory, language, and identity through literature.",
      explore: "Explore Works", contact: "Contact", latest: "Latest Works", latestIntro: "Books and words opening windows onto new stories.", viewAll: "View all works", viewAllArticles: "All articles", details: "Work details", featured: "About the Author", featuredText: "I write about memory as a place we return to, and language as a bridge between human experiences.", learnMore: "Discover my story", stats: [["+6", "Published works"], ["3", "Languages translated into"], ["+12", "Talks & international events"]], selectedEssays: "Selected Essays",
      worksKicker: "The Library", worksTitle: "Works & Books", worksIntro: "Stories and perspectives moving between fiction and translation.", filterAll: "All", filterNovel: "Novels", filterCollection: "Short Stories", filterTranslation: "Translations", filterEssays: "Essays",
      articlesKicker: "The Writing Desk", articlesTitle: "Articles & Prose", articlesIntro: "Reflections on language, memory, and the act of writing.", read: "Read article", close: "Close", reading: "Reading",
      aboutKicker: "Biography", aboutTitle: "About Tarek", bioHeading: "A life with words", awardsHeading: "Awards & Recognition", timelineHeading: "Events & Appearances", bioMore: "From the beginning, reading offered me a way to understand the world, while writing made space to question it. I move between novels, short stories, and translation, believing literature creates human connections beyond borders. My work has appeared in Arabic literary journals, and I have taken part in cultural conversations and festivals across the region.",
      contactKicker: "Get in touch", contactTitle: "Every story starts with a message", contactIntro: "For invitations, rights, and media enquiries, I would be glad to hear from you.", name: "Name", email: "Email address", request: "Enquiry type", requestDefault: "Choose an enquiry type", requests: ["Talks & invitations", "Publishing & translation rights", "Media interviews", "General enquiry"], message: "Message", messagePlaceholder: "Write your message here…", send: "Send message", required: "Please complete this field.", tooLong: "This field exceeds the maximum length.", emailInvalid: "Enter a valid email address.", success: "Thank you for your message. This is a demo form; no data was sent to a server.", contactDetails: "Connect", socialNote: "For professional enquiries and updates on new work.", designed: "Designed & Developed by Lina Abudayya", footerNote: "Words are bridges to other stories.", year: "All rights reserved"
    }
  };
  const t = () => copy[language];
  const pageDescriptions = {
    ar: {
      home: "الموقع الرسمي للكاتب والروائي والمترجم طارق المنصور. اكتشف أعماله ومقالاته وسيرته، أو تواصل معه.",
      works: "تعرّف إلى روايات ومجموعات قصصية وترجمات ونصوص طارق المنصور.",
      articles: "مقالات ونصوص أدبية عن اللغة والذاكرة والكتابة بقلم طارق المنصور.",
      about: "السيرة الذاتية والجوائز الأدبية والظهور الإعلامي للكاتب طارق المنصور.",
      contact: "للتواصل مع طارق المنصور بشأن الندوات وحقوق النشر والترجمة والمقابلات الإعلامية."
    },
    en: {
      home: "The official website of Tarek Al-Mansour, author, novelist, and translator. Explore his books, articles, and biography.",
      works: "Explore novels, short story collections, translations, and prose by Tarek Al-Mansour.",
      articles: "Literary articles and prose on language, memory, and writing by Tarek Al-Mansour.",
      about: "Read about the biography, literary awards, and appearances of author Tarek Al-Mansour.",
      contact: "Contact Tarek Al-Mansour about speaking invitations, publishing rights, translation, and media interviews."
    }
  };
  const text = value => value[language];
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const icon = name => {
    const paths = {
      arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
      email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
      linkedin: '<path d="M8 11v6M8 8v.01M12 17v-6h3v6M12 14a3 3 0 0 1 6 0v3"/><rect x="4" y="4" width="16" height="16" rx="3"/>',
      github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 15 3a13.4 13.4 0 0 0-7 0C5.5 1.2 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22"/>'
    };
    return `<svg class="${name === "arrow" ? "arrow-icon" : ""}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
  };
  const nav = () => `<header class="site-header"><div class="container header-inner"><a class="wordmark" href="index.html" aria-label="${escapeHtml(text(data.profile.name))}"><span><strong>${escapeHtml(text(data.profile.name))}</strong><small>${escapeHtml(text(data.profile.role))}</small></span></a><button class="menu-toggle" type="button" aria-label="${language === "ar" ? "فتح القائمة" : "Open menu"}" aria-expanded="false"><span></span><span></span></button><nav class="main-nav" aria-label="${language === "ar" ? "التنقل الرئيسي" : "Main navigation"}">${t().nav.map(([key, label, href]) => `<a href="${href}"${page === key ? ' class="active" aria-current="page"' : ""}>${label}</a>`).join("")}<button class="language-toggle" type="button" aria-label="${language === "ar" ? "Switch language to English" : "تغيير اللغة إلى العربية"}">${t().language}</button></nav></div></header>`;
  const footer = () => `<footer class="site-footer"><div class="container footer-main"><div class="footer-brand"><a class="wordmark footer-wordmark" href="index.html"><span><strong>${escapeHtml(text(data.profile.name))}</strong><small>${escapeHtml(text(data.profile.role))}</small></span></a><p>${t().footerNote}</p></div></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} ${escapeHtml(text(data.profile.name))}. ${t().year}.</span><div class="footer-credit"><span>${t().designed}</span><div class="credit-links"><a href="mailto:${escapeHtml(data.DESIGNER_EMAIL)}" aria-label="البريد الإلكتروني / Email" title="البريد الإلكتروني / Email">${icon("email")}</a><a href="${escapeHtml(data.DESIGNER_GITHUB_URL)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">${icon("github")}</a></div></div><a href="contact.html">${t().contact}${icon("arrow")}</a></div></footer>`;
  const pageHeading = (eyebrow, title, intro) => `<section class="page-heading"><div class="container"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="page-intro">${intro}</p></div></section>`;
  const workCard = work => `<article class="work-card" id="${work.id}" data-type="${work.type}"><div class="book-cover ${work.cover}"><span class="book-spine-shadow" aria-hidden="true"></span><span class="cover-title">${escapeHtml(text(work.title))}</span><span class="cover-author">${escapeHtml(text(data.profile.name))}</span><span class="cover-year">${work.year}</span></div><div class="work-info"><div class="work-meta"><span>${escapeHtml(text(work.genre))}</span><span>${work.year}</span></div><h3>${escapeHtml(text(work.title))}</h3><p>${escapeHtml(text(work.description))}</p><a class="text-link work-detail-link" href="works.html#${work.id}">${t().details}${icon("arrow")}</a></div></article>`;
  const homePage = () => `<main><section class="hero"><div class="container hero-inner"><div class="hero-copy"><p class="eyebrow">${t().homeEyebrow}</p><h1>${t().homeTitle}</h1><p class="hero-description">${t().homeIntro}</p><div class="hero-actions"><a class="button button-primary" href="works.html">${t().explore}${icon("arrow")}</a><a class="button button-quiet" href="contact.html">${t().contact}</a></div></div><div class="portrait-wrap"><div class="portrait-frame"><img class="portrait" src="images/author.jpg" fetchpriority="high" alt="${language === "ar" ? "صورة الكاتب طارق المنصور" : "Portrait of author Tarek Al-Mansour"}"></div></div></div></section><section class="stats-strip"><div class="container stats-inner">${t().stats.map(([value, label]) => `<div class="stat-item"><strong>${value}</strong><span>${label}</span></div>`).join("")}</div></section><section class="section latest-section"><div class="container"><div class="section-heading"><div><p class="eyebrow">${language === "ar" ? "من المكتبة" : "From the library"}</p><h2>${t().latest}</h2><p>${t().latestIntro}</p></div><a class="text-link" href="works.html">${t().viewAll}${icon("arrow")}</a></div><div class="works-grid home-works">${data.works.slice(0, 3).map(workCard).join("")}</div></div></section><section class="section selected-essays"><div class="container"><div class="section-heading"><div><p class="eyebrow">${language === "ar" ? "من دفتر الكتابة" : "From the writing desk"}</p><h2>${t().selectedEssays}</h2></div><a class="text-link" href="articles.html">${t().viewAllArticles}${icon("arrow")}</a></div><div class="essay-list">${data.articles.slice(0, 3).map((article, index) => `<a class="essay-row" href="articles.html#article-${index}"><span class="essay-date">${escapeHtml(text(article.date))}</span><span class="essay-title">${escapeHtml(text(article.title))}</span><span class="essay-reading">${escapeHtml(text(article.readTime))}</span>${icon("arrow")}</a>`).join("")}</div></div></section><section class="section about-strip"><div class="container about-strip-inner"><span class="large-quote">“</span><div><p class="eyebrow">${t().featured}</p><blockquote>${t().featuredText}</blockquote><a class="text-link" href="about.html">${t().learnMore}${icon("arrow")}</a></div></div></section></main>`;
  const worksPage = () => `<main>${pageHeading(t().worksKicker, t().worksTitle, t().worksIntro)}<section class="section works-page-section"><div class="container"><div class="filter-bar" role="group" aria-label="${language === "ar" ? "تصفية الأعمال" : "Filter works"}">${[["all", t().filterAll], ["novel", t().filterNovel], ["collection", t().filterCollection], ["translation", t().filterTranslation], ["essays", t().filterEssays]].map(([type, label], index) => `<button class="filter-button${index === 0 ? " selected" : ""}" type="button" data-filter="${type}" aria-pressed="${index === 0}">${label}</button>`).join("")}</div><div class="works-grid all-works">${data.works.map(workCard).join("")}</div></div></section></main>`;
  const articlesPage = () => `<main>${pageHeading(t().articlesKicker, t().articlesTitle, t().articlesIntro)}<section class="section articles-section"><div class="container article-grid">${data.articles.map((article, index) => `<article class="article-card" id="article-${index}"><div class="article-topline"><span>${escapeHtml(text(article.category))}</span><span>${escapeHtml(text(article.date))}</span></div><span class="article-number">0${index + 1}</span><h2>${escapeHtml(text(article.title))}</h2><p>${escapeHtml(text(article.excerpt))}</p><span class="article-reading">${escapeHtml(text(article.readTime))}</span><button class="text-link read-article" type="button" data-article="${index}">${t().read}${icon("arrow")}</button></article>`).join("")}</div></section><div class="modal-backdrop" id="reading-modal" hidden><section class="reading-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" type="button" aria-label="${t().close}">×</button><p class="eyebrow">${t().reading}</p><h2 id="modal-title"></h2><div class="modal-body"></div></section></div></main>`;
  const aboutPage = () => `<main>${pageHeading(t().aboutKicker, t().aboutTitle, escapeHtml(text(data.profile.bio)))}<section class="section biography-section"><div class="container biography-grid"><div class="bio-aside"><img class="bio-portrait" src="images/author.jpg" alt="${language === "ar" ? "صورة الكاتب طارق المنصور" : "Portrait of author Tarek Al-Mansour"}"><span class="bio-caption">${escapeHtml(text(data.profile.role))}</span></div><div class="bio-copy"><p class="eyebrow">${t().bioHeading}</p><h2>${escapeHtml(text(data.profile.name))}</h2><p class="bio-lead">${escapeHtml(text(data.profile.intro))}</p><p>${t().bioMore}</p></div></div></section><section class="section awards-section"><div class="container"><div class="section-heading"><div><p class="eyebrow">${language === "ar" ? "محطات مضيئة" : "Milestones"}</p><h2>${t().awardsHeading}</h2></div></div><div class="awards-list">${data.awards.map(award => `<article class="award-item"><span>${award.year}</span><h3>${escapeHtml(language === "ar" ? award.ar : award.en)}</h3><svg class="award-star" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 2 2.8 6.2L22 11l-6.2 2.8L12 20l-2.8-6.2L3 11l6.2-2.8L12 2Z"/></svg></article>`).join("")}</div></div></section><section class="section timeline-section"><div class="container"><div class="section-heading"><div><p class="eyebrow">${language === "ar" ? "على الطريق" : "Along the way"}</p><h2>${t().timelineHeading}</h2></div></div><ol class="timeline">${data.timeline.map(item => `<li><span class="timeline-year">${item.year}</span><span class="timeline-dot"></span><p>${escapeHtml(language === "ar" ? item.ar : item.en)}</p></li>`).join("")}</ol></div></section></main>`;
  const contactPage = () => `<main>${pageHeading(t().contactKicker, t().contactTitle, t().contactIntro)}<section class="section contact-section"><div class="container contact-grid"><div class="contact-form-wrap"><form id="contact-form" novalidate><div class="form-row"><label>${t().name}<input name="name" autocomplete="name" required minlength="2" maxlength="100" data-label="name"></label><label>${t().email}<input name="email" type="email" autocomplete="email" required maxlength="254" data-label="email"></label></div><label>${t().request}<select name="request" required data-label="request"><option value="">${t().requestDefault}</option>${t().requests.map((option, i) => `<option value="request-${i}">${option}</option>`).join("")}</select></label><label>${t().message}<textarea name="message" rows="6" required minlength="10" maxlength="5000" placeholder="${t().messagePlaceholder}" data-label="message"></textarea></label><button class="button button-primary" type="submit">${t().send}${icon("arrow")}</button><p id="form-status" role="status" aria-live="polite"></p></form></div><aside class="contact-aside"><p class="eyebrow">${t().contactDetails}</p><h2>${language === "ar" ? "كلمة منك،" : "A note from you,"}<br><em>${language === "ar" ? "وأنا أصغي." : "and I’m listening."}</em></h2><p>${t().socialNote}</p><div class="contact-links"><a href="${escapeHtml(data.LINKEDIN_URL)}" target="_blank" rel="noopener noreferrer">${icon("linkedin")}<span>LinkedIn</span>${icon("external")}</a><a href="${escapeHtml(data.GITHUB_URL)}" target="_blank" rel="noopener noreferrer">${icon("github")}<span>GitHub</span>${icon("external")}</a></div><div class="contact-note">${language === "ar" ? "سأعود إليك في أقرب وقت ممكن." : "I’ll be in touch as soon as I can."}</div></aside></div></section></main>`;

  const render = () => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = `${({ home: language === "ar" ? "الرئيسية" : "Home", works: t().worksTitle, articles: t().articlesTitle, about: t().aboutTitle, contact: t().contactTitle })[page]} | ${text(data.profile.name)}`;
    const description = pageDescriptions[language][page] || pageDescriptions[language].home;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = description;
    const content = { home: homePage, works: worksPage, articles: articlesPage, about: aboutPage, contact: contactPage }[page] || homePage;
    app.innerHTML = `${nav()}${content()}${footer()}`;
    bindInteractions();
  };
  const bindInteractions = () => {
    app.querySelector(".language-toggle").addEventListener("click", () => {
      language = language === "ar" ? "en" : "ar";
      localStorage.setItem("portfolio-language", language);
      render();
    });
    const menuButton = app.querySelector(".menu-toggle");
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      app.querySelector(".main-nav").classList.toggle("menu-open", open);
    });
    app.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
      app.querySelectorAll(".filter-button").forEach(item => {
        const selected = item === button;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      app.querySelectorAll(".work-card").forEach(card => {
        card.hidden = button.dataset.filter !== "all" && card.dataset.type !== button.dataset.filter;
      });
    }));
    const modal = app.querySelector("#reading-modal");
    if (modal) {
      const closeModal = () => closeReadingModal(modal);
      app.querySelectorAll(".read-article").forEach(button => button.addEventListener("click", () => {
        const article = data.articles[Number(button.dataset.article)];
        modalTrigger = button;
        modal.querySelector("#modal-title").textContent = text(article.title);
        modal.querySelector(".modal-body").innerHTML = article.body[language].map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join("");
        modal.hidden = false;
        document.body.classList.add("modal-open");
        modal.querySelector(".modal-close").focus();
      }));
      modal.querySelector(".modal-close").addEventListener("click", closeModal);
      modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
    }
    const form = app.querySelector("#contact-form");
    if (form) {
      const validateField = field => {
        field.setCustomValidity("");
        const exceedsMaxLength = field.maxLength >= 0 && field.value.length > field.maxLength;
        const belowMinLength = field.minLength >= 0 && field.value.length < field.minLength;
        let valid = field.validity.valid && !exceedsMaxLength && !belowMinLength;
        if (field.type === "email" && field.value) valid = valid && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
        const validationMessage = exceedsMaxLength ? t().tooLong : field.type === "email" ? t().emailInvalid : t().required;
        field.setCustomValidity(valid ? "" : validationMessage);
        field.setAttribute("aria-invalid", String(!valid));
        return valid;
      };
      form.querySelectorAll("input, select, textarea").forEach(field => {
        field.addEventListener("input", () => validateField(field));
        field.addEventListener("change", () => validateField(field));
      });
      form.addEventListener("submit", event => {
        event.preventDefault();
        const fields = Array.from(form.querySelectorAll("input, select, textarea"));
        const valid = fields.map(validateField).every(Boolean);
        const status = form.querySelector("#form-status");
        if (!valid) {
          form.reportValidity();
          status.textContent = "";
          return;
        }
        status.textContent = t().success;
        status.classList.add("success-message");
        form.reset();
        fields.forEach(field => {
          field.setAttribute("aria-invalid", "false");
          field.setCustomValidity("");
        });
      });
    }
  };
  render();
})();
