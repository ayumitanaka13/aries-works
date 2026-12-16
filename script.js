const header = document.querySelector("[data-header]");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const languageToggle = document.querySelector(".language-toggle");
const languageOptions = document.querySelectorAll(".language-option");

const translations = {
  en: {
    documentTitle: "Aries Works | Software Studio",
    navLabel: "Main navigation",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
    switchLabel: "Switch to Japanese",
    heroDescription: "Ideas to real, usable products.<br />We design and develop websites and apps.",
    explore: 'Explore our work <span aria-hidden="true">↗</span>',
    aboutLead: "We build<br />for the <em>next.</em>",
    aboutCopy:
      "Aries Works is a software studio covering strategy, design, development, and operations. We understand business challenges and create simple, useful digital experiences.",
    service1: "Website development",
    service2: "Web application",
    service3: "Digital product design",
    worksTitle: "Selected <em>products</em>",
    comingSoon: "Coming soon",
    comingSoonCopy: "We are preparing a selection of our work.",
    contactTitle: "Let's create<br /><em>something new.</em>",
  },
  ja: {
    documentTitle: "Aries Works | Software Studio",
    navLabel: "メインナビゲーション",
    menuOpenLabel: "メニューを開く",
    menuCloseLabel: "メニューを閉じる",
    switchLabel: "英語に切り替える",
    heroDescription: "アイデアを、使われるプロダクトへ。<br />Webサイトとアプリを設計・開発します。",
    explore: 'Explore our work <span aria-hidden="true">↗</span>',
    aboutLead: "次の未来を、<br /><em>つくる。</em>",
    aboutCopy:
      "Aries Worksは、企画からデザイン、開発、運用までを一貫して担うソフトウェア会社です。ビジネスの課題を理解し、シンプルで使いやすいデジタル体験をつくります。",
    service1: "Webサイト開発",
    service2: "Webアプリケーション",
    service3: "デジタルプロダクトデザイン",
    worksTitle: "選ばれた<em>プロダクト</em>",
    comingSoon: "近日公開",
    comingSoonCopy: "プロジェクトの一部を準備しています。",
    contactTitle: "新しいものを、<br /><em>一緒につくる。</em>",
  },
};

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("open", !isOpen);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
    const language = document.documentElement.lang;
    menuButton.querySelector(".sr-only").textContent = translations[language].menuOpenLabel;
  });
});

const setLanguage = (language) => {
  const text = translations[language];
  document.documentElement.lang = language;
  document.title = text.documentTitle;
  nav.setAttribute("aria-label", text.navLabel);
  languageToggle.setAttribute("aria-label", text.switchLabel);
  menuButton.querySelector(".sr-only").textContent =
    menuButton.getAttribute("aria-expanded") === "true" ? text.menuCloseLabel : text.menuOpenLabel;

  languageOptions.forEach((option) => {
    option.classList.toggle("active", option.dataset.language === language);
  });

  document.querySelector(".hero-description").innerHTML = text.heroDescription;
  document.querySelector(".text-link").innerHTML = text.explore;
  document.querySelector("#about-title").innerHTML = text.aboutLead;
  document.querySelector(".about-copy > p").textContent = text.aboutCopy;

  const services = document.querySelectorAll(".services li");
  [text.service1, text.service2, text.service3].forEach((service, index) => {
    const number = services[index].querySelector("span").outerHTML;
    services[index].innerHTML = `${number} ${service}`;
  });

  document.querySelector("#works-title").innerHTML = text.worksTitle;
  document.querySelector("[data-coming-soon]").textContent = text.comingSoon;
  document.querySelector("[data-coming-soon-copy]").textContent = text.comingSoonCopy;
  document.querySelector("#contact-title").innerHTML = text.contactTitle;
  localStorage.setItem("aries-language", language);
};

languageToggle.addEventListener("click", () => {
  const nextLanguage =
    document.documentElement.lang === "en" ? "ja" : "en";
  setLanguage(nextLanguage);
});

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  const language = document.documentElement.lang;
  menuButton.querySelector(".sr-only").textContent =
    isOpen ? translations[language].menuOpenLabel : translations[language].menuCloseLabel;
});

const savedLanguage = localStorage.getItem("aries-language");
setLanguage(savedLanguage === "ja" ? "ja" : "en");

document.querySelectorAll(".section-heading, .about-layout, .coming-soon, .contact-layout").forEach((element) => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const heroVisual = document.querySelector(".hero-visual");
const heroArt = document.querySelector(".hero-art");

if (window.matchMedia("(pointer: fine)").matches) {
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroArt.style.transform = `rotate(${-8 + x * 5}deg) translate(${x * 10}px, ${y * 10}px)`;
  });

  heroVisual.addEventListener("pointerleave", () => {
    heroArt.style.transform = "rotate(-8deg)";
  });
}
