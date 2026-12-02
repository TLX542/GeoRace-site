/* ========================================
   GeoRace Landing Page — Scripts
   ======================================== */

// ---- i18n ----
const SUPPORTED_LANGS = ["en", "fr", "tr"];
const DEFAULT_LANG = "en";

const LANG_NAMES = {
  en: "English",
  fr: "Français",
};

const TRANSLATIONS = {
  en: {
    nav: {
      features: "Features",
      concept: "How it works",
      beta: "Beta",
      faq: "FAQ",
      community: "Community",
      joinBeta: "Join the beta",
    },
    hero: {
      eyebrow: "Racing, without appointments",
      title: "The same route.<br /><span class=\"accent\">Your own moment.</span>",
      subtitle:
        "With GeoRace, start a route, record your run and challenge another runner's ghost. No need to be available at the same time: everyone runs when they want.",
      cta: "Join the beta <span aria-hidden=\"true\">↗</span>",
      learn: "Learn about the concept <span aria-hidden=\"true\">→</span>",
      proof: "Asynchronous challenges, progress built run after run.",
      panel: {
        preview: "DUEL PREVIEW",
        validated: "RACE VALIDATED",
      },
      route: {
        label: "ROUTE",
        name: "The morning run",
        distance: "5.2 km <i></i> Loop",
      },
      ghost: {
        label: "Creator's ghost",
        sub: "Reference time",
        time: "24:18",
      },
      yours: {
        label: "Your run",
        sub: "Last attempt",
        time: "23:52",
      },
      gap: {
        label: "Gap vs ghost",
        value: "−00:26",
      },
      foot: "Activity checked before ranking",
      floating: "Your turn",
    },
    features: {
      kicker: "The GeoRace experience",
      title: "Competition, <span class=\"accent\">at your pace.</span>",
      intro: "Everything you need to turn a familiar route into a new challenge.",
      challenges: {
        index: "CHALLENGES",
        title: "Asynchronous duels",
        text:
          "Challenge another runner's time whenever you like. No time slot to find, no start to synchronize.",
      },
      reliability: {
        index: "RELIABILITY",
        title: "Verified races",
        text:
          "Activities go through checks before joining the competitive ranking, to preserve the fairness of challenges.",
      },
      progression: {
        index: "PROGRESSION",
        title: "A ranking that evolves",
        text:
          "Every result contributes to your ELO progression. Your performances take on meaning over the runs.",
      },
      routes: {
        index: "ROUTES",
        title: "Routes to share",
        text:
          "Create your own routes and let others discover your itineraries. Others can come measure themselves against your ghost.",
      },
    },
    how: {
      kicker: "Simple as a run",
      title: "One route. <span class=\"accent\">One challenge.</span> Your turn.",
      intro:
        "The principle is simple: you launch the challenge, you run at your own time, then you see where you stand.",
      steps: {
        prepare: {
          caption: "PREPARE",
          title: "Choose your route",
          text:
            "Create a trace or select a route shared by another member of the community.",
        },
        go: {
          caption: "GO FOR IT",
          title: "Run against the ghost",
          text:
            "Follow the route and try to beat the reference time, at your own pace.",
        },
        progress: {
          caption: "PROGRESS",
          title: "Compare your results",
          text:
            "Once your run is verified, discover your result and evolve your ranking.",
        },
      },
    },
    beta: {
      kicker: "Beta access",
      title: "Help us race <span class=\"accent\">differently.</span>",
      text:
        "GeoRace is getting ready to welcome its first testers. Sign up to follow the opening and discover the app as soon as access is available.",
      community: {
        label: "GEORACE COMMUNITY",
        status: "UNDER CONSTRUCTION",
        headline: "The first kilometers are run together.",
        text:
          "Connect with the team, share your feedback and take part in discussions around the beta.",
        find: "Find us on Discord",
        link: "Join the Discord <span aria-hidden=\"true\">↗</span>",
      },
      note: "You'll receive information about access and next steps.",
    },
    form: {
      labelEmail: "Your email address",
      placeholderEmail: "firstname@example.com",
      hpLabel: "Do not fill this field",
      submit: "Get news about GeoRace <span aria-hidden=\"true\">→</span>",
      note: `Your email address is only used to send you news about GeoRace and future beta plans.<br><br>You can unsubscribe at any time by emailing <a id="form-unsubscribe" class="form-link" aria-label="Unsubscribe from GeoRace news by email">georaceeip@gmail.com</a>.<br><br>A pre-filled unsubscribe message is ready to send.<br><br>The welcome email may land in your spam folder - mark it as not spam so you don't miss it.`,
    },
    faq: {
      kicker: "Frequently asked questions",
      title: "Before taking off.",
      intro: "Answers to the first questions about GeoRace and how it works.",
      q1: "What exactly is GeoRace?",
      a1:
        "GeoRace is an asynchronous running challenge app. You create or choose a route, then try to beat the time recorded by another runner, without having to run at the same time as them.",
      q2: "What's a ghost?",
      a2:
        "A ghost is a recorded run used as a reference. You can try to beat its time when you run the same route.",
      q3: "How are runs verified?",
      a3:
        "Activities go through checks before being counted in the competitive ranking. The goal is to limit inconsistent results and preserve fairness between runners.",
      q4: "Will the beta be free?",
      a4:
        "The terms of access to the beta will be communicated to people on the waitlist.",
      q5: "Where can I follow GeoRace's development?",
      a5:
        'You can find the team and other interested people on <a href="https://discord.gg/a49RzWNFn9" target="_blank" rel="noopener noreferrer">our Discord server</a>, as well as on Instagram, TikTok and X.',
    },
    footer: {
      tagline: "Asynchronous running challenges. At your pace, on your routes.",
      explore: "Explore",
      community: "Community",
      made: "Made for those who like to surpass themselves.",
    },
  },
  fr: {
    nav: {
      features: "Fonctionnalités",
      concept: "Le concept",
      beta: "La bêta",
      faq: "FAQ",
      community: "Communauté",
      joinBeta: "Découvrir la bêta",
    },
    hero: {
      eyebrow: "La course, sans contrainte de rendez-vous",
      title: "Le même parcours.<br /><span class=\"accent\">Ton propre moment.</span>",
      subtitle:
        "Avec GeoRace, lance un parcours, enregistre ta course et défie le ghost d'un autre coureur. Pas besoin d'être disponibles en même temps : chacun court quand il le souhaite.",
      cta: "Rejoindre la bêta <span aria-hidden=\"true\">↗</span>",
      learn: "Comprendre le concept <span aria-hidden=\"true\">→</span>",
      proof: "Des défis asynchrones, une progression qui se construit course après course.",
      panel: {
        preview: "APERÇU D'UN DUEL",
        validated: "COURSE VALIDÉE",
      },
      route: {
        label: "PARCOURS",
        name: "Les quais du matin",
        distance: "5,2 km <i></i> Boucle",
      },
      ghost: {
        label: "Ghost du créateur",
        sub: "Temps de référence",
        time: "24:18",
      },
      yours: {
        label: "Ta course",
        sub: "Dernière tentative",
        time: "23:52",
      },
      gap: {
        label: "Écart sur le ghost",
        value: "−00:26",
      },
      foot: "Activité contrôlée avant classement",
      floating: "À toi de jouer",
    },
    features: {
      kicker: "L'expérience GeoRace",
      title: "La compétition, <span class=\"accent\">à ton rythme.</span>",
      intro: "Tout ce qu'il faut pour transformer un parcours familier en nouveau défi.",
      challenges: {
        index: "DÉFIS",
        title: "Des duels asynchrones",
        text:
          "Affronte le temps d'un autre coureur quand tu en as envie. Pas de créneau à trouver, pas de départ à synchroniser.",
      },
      reliability: {
        index: "FIABILITÉ",
        title: "Des courses vérifiées",
        text:
          "Les activités passent par des contrôles avant d'intégrer le classement compétitif, pour préserver l'équité des défis.",
      },
      progression: {
        index: "PROGRESSION",
        title: "Un classement qui évolue",
        text:
          "Chaque résultat contribue à ta progression ELO. Tes performances prennent du sens au fil des courses.",
      },
      routes: {
        index: "PARCOURS",
        title: "Des tracés à partager",
        text:
          "Crée tes propres parcours et fais découvrir tes itinéraires. Les autres peuvent venir se mesurer à ton ghost.",
      },
    },
    how: {
      kicker: "Simple comme une sortie",
      title: "Un parcours. <span class=\"accent\">Un défi.</span> À toi de jouer.",
      intro:
        "Le principe est simple : tu lances le défi, tu cours à ton heure, puis tu vois où tu te situes.",
      steps: {
        prepare: {
          caption: "PRÉPARE",
          title: "Choisis ton parcours",
          text:
            "Crée un tracé ou sélectionne un parcours partagé par un autre membre de la communauté.",
        },
        go: {
          caption: "LANCE-TOI",
          title: "Cours contre le ghost",
          text:
            "Suis le parcours et tente de faire mieux que le temps de référence, à ton propre rythme.",
        },
        progress: {
          caption: "PROGRESSE",
          title: "Compare tes résultats",
          text:
            "Une fois ta course vérifiée, découvre ton résultat et fais évoluer ton classement.",
        },
      },
    },
    beta: {
      kicker: "Accès bêta",
      title: "Aide-nous à faire <span class=\"accent\">la course autrement.</span>",
      text:
        "GeoRace se prépare à accueillir ses premiers testeurs. Inscris-toi pour suivre l'ouverture et découvrir l'application dès que les accès seront disponibles.",
      community: {
        label: "LA COMMUNAUTÉ GEORACE",
        status: "EN CONSTRUCTION",
        headline: "Les premiers kilomètres se font ensemble.",
        text:
          "Échange avec l'équipe, partage tes retours et participe aux discussions autour de la bêta.",
        find: "Retrouve-nous sur Discord",
        link: "Rejoindre le Discord <span aria-hidden=\"true\">↗</span>",
      },
      note: "Tu recevras les informations concernant l'accès et les prochaines étapes.",
    },
    form: {
      labelEmail: "Ton adresse e-mail",
      placeholderEmail: "prenom@exemple.com",
      hpLabel: "Ne pas remplir ce champ",
      submit: "Recevoir les nouvelles de GeoRace <span aria-hidden=\"true\">→</span>",
      note: `Ton adresse e-mail est uniquement utilisée pour t'envoyer des nouvelles de GeoRace et des informations sur les futurs plans bêta.<br><br>Tu peux te désinscrire à tout moment en écrivant à <a id="form-unsubscribe" class="form-link" aria-label="Se désinscrire des nouvelles de GeoRace par e-mail">georaceeip@gmail.com</a>.<br><br>Un message pré-rempli est prêt à être envoyé.<br><br>L'email de bienvenue peut arriver dans vos spams - pensez à le marquer comme non indésirable pour ne pas le rater.`,
    },
    faq: {
      kicker: "Questions fréquentes",
      title: "Avant de prendre le départ.",
      intro: "Les réponses aux premières questions sur GeoRace et son fonctionnement.",
      q1: "GeoRace, c'est quoi exactement ?",
      a1:
        "GeoRace est une application de défis de course asynchrones. Tu crées ou choisis un parcours, puis tu essaies de battre le temps enregistré par un autre coureur, sans avoir à courir au même moment que lui.",
      q2: "Qu'est-ce qu'un ghost ?",
      a2:
        "Un ghost est une course enregistrée qui sert de référence. Tu peux tenter de faire mieux que son temps lorsque tu parcours le même tracé.",
      q3: "Comment les courses sont-elles vérifiées ?",
      a3:
        "Les activités sont soumises à des contrôles avant leur prise en compte dans le classement compétitif. L'objectif est de limiter les résultats incohérents et de préserver l'équité entre les coureurs.",
      q4: "La bêta sera-t-elle gratuite ?",
      a4:
        "Les modalités d'accès à la bêta seront communiquées aux personnes inscrites à la liste d'attente.",
      q5: "Où suivre le développement de GeoRace ?",
      a5:
        `Tu peux retrouver l'équipe et les autres personnes intéressées sur <a href="https://discord.gg/a49RzWNFn9" target="_blank" rel="noopener noreferrer">notre serveur Discord</a>, ainsi que sur Instagram, TikTok et X.`,
    },
    footer: {
      tagline: "Des défis de course asynchrones. À ton rythme, sur tes parcours.",
      explore: "Explorer",
      community: "Communauté",
      made: "Fait pour celles et ceux qui aiment se dépasser.",
    },
  },
};

const FORM_MESSAGES = {
  en: {
    success: "You're in!\nYou'll receive news about GeoRace and future beta plans.\nCheck your spam folder if you don't see the welcome email - mark it as not spam so you don't miss it.",
    invalid_email: "This email address doesn't look valid.",
    rate_limited: "Too many attempts. Try again in a few minutes.",
    generic: "An error occurred. Try again in a moment.",
  },
  fr: {
    success: "C'est noté !\nVous recevrez des nouvelles de GeoRace et des informations sur les futurs plans bêta.\nPensez à regarder dans vos spams si vous ne recevez pas l'email de bienvenue - marquez-le comme non indésirable pour ne pas le rater.",
    invalid_email: "Cette adresse e-mail ne semble pas valide.",
    rate_limited: "Trop de tentatives. Réessaie dans quelques minutes.",
    generic: "Une erreur est survenue. Réessaie dans un instant.",
  },
};

let currentLang = DEFAULT_LANG;

function getText(obj, path) {
  return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

function setText(el, key, lang) {
  const translations = TRANSLATIONS[lang];
  const htmlKey = key.endsWith("-html") ? key.slice(0, -5) : key;
  const value = getText(translations, htmlKey);
  if (value === undefined) return;

  if (el.dataset.i18nHtml) {
    el.innerHTML = value;
  } else {
    el.textContent = value;
  }
}

function applyLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) lang = DEFAULT_LANG;
  currentLang = lang;

  document.documentElement.lang = lang;
  localStorage.setItem("georace-lang", lang);

  const labelBtn = document.getElementById("lang-label");
  if (labelBtn) labelBtn.textContent = LANG_NAMES[lang];
  const mobileLabelBtn = document.getElementById("mobile-lang-label");
  if (mobileLabelBtn) mobileLabelBtn.textContent = LANG_NAMES[lang];

  document.querySelectorAll("[data-i18n], [data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18n || el.dataset.i18nHtml;
    setText(el, key, lang);
  });

  const submitBtn = document.getElementById("beta-submit");
  if (submitBtn) {
    submitBtn.innerHTML = getText(TRANSLATIONS[lang], "form.submit") || submitBtn.innerHTML;
  }

  const langList = document.getElementById("lang-list");
  const langBtn = document.getElementById("lang-btn");
  if (langList) langList.hidden = true;
  if (langBtn) langBtn.setAttribute("aria-expanded", "false");

  refreshUnsubscribeLink();
}

function initLanguage() {
  const stored = localStorage.getItem("georace-lang");
  let lang = SUPPORTED_LANGS.includes(stored) ? stored : null;
  if (!lang) {
    const navLang = (navigator.language || DEFAULT_LANG).toLowerCase().split("-")[0];
    lang = SUPPORTED_LANGS.includes(navLang) ? navLang : DEFAULT_LANG;
  }
  applyLanguage(lang);
}

function toggleLangMenu() {
  const langList = document.getElementById("lang-list");
  const langBtn = document.getElementById("lang-btn");
  const isHidden = langList.hidden;
  langList.hidden = !isHidden;
  langBtn.setAttribute("aria-expanded", String(!isHidden));
}

function toggleMobileLangMenu() {
  const langList = document.getElementById("mobile-lang-list");
  const langBtn = document.getElementById("mobile-lang-btn");
  if (!langList || !langBtn) return;
  const isHidden = langList.hidden;
  langList.hidden = !isHidden;
  langBtn.setAttribute("aria-expanded", String(!isHidden));
}

function selectLang(lang) {
  applyLanguage(lang);
  const dl = document.getElementById("lang-list");
  const db = document.getElementById("lang-btn");
  const ml = document.getElementById("mobile-lang-list");
  const mb = document.getElementById("mobile-lang-btn");
  if (dl) { dl.hidden = true; if (db) db.setAttribute("aria-expanded", "false"); }
  if (ml) { ml.hidden = true; if (mb) mb.setAttribute("aria-expanded", "false"); }
}

// ---- Navbar scroll effect ----
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ---- Mobile menu toggle ----
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  const spans = navToggle.querySelectorAll("span");
  if (isOpen) {
    spans[0].style.transform = "translate(0, 8px) rotate(45deg)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "translate(0, -8px) rotate(-45deg)";
  } else {
    spans[0].style.transform = "none";
    spans[1].style.opacity = "1";
    spans[2].style.transform = "none";
  }
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    const spans = navToggle.querySelectorAll("span");
    spans[0].style.transform = "none";
    spans[1].style.opacity = "1";
    spans[2].style.transform = "none";
  });
});

// ---- FAQ accordion ----
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    const answer = button.nextElementSibling;
    const toggle = button.querySelector(".faq-toggle");

    document.querySelectorAll(".faq-question").forEach((btn) => {
      btn.setAttribute("aria-expanded", "false");
      btn.nextElementSibling.hidden = true;
      const t = btn.querySelector(".faq-toggle");
      if (t) t.textContent = "+";
    });

    if (!isExpanded) {
      button.setAttribute("aria-expanded", "true");
      answer.hidden = false;
      toggle.textContent = "−";
    }
  });
});

// ---- Beta form submission ----
const SUBSCRIBE_ENDPOINT = "/api/subscribe";
const betaForm = document.getElementById("beta-form");
const formStatus = document.getElementById("form-status");

function setStatus(text, type) {
  formStatus.textContent = text;
  formStatus.classList.toggle("is-success", type === "success");
  formStatus.classList.toggle("is-error", type === "error");
}

betaForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const emailInput = document.getElementById("email");
  const honeypot = document.getElementById("website");
  const email = emailInput.value.trim();

  if (!email) return;

  const submitBtn = betaForm.querySelector('button[type="submit"]');
  const originalHTML = submitBtn.innerHTML;

  setStatus("", null);
  submitBtn.textContent = "";
  submitBtn.disabled = true;

  const restoreButton = () => {
    submitBtn.innerHTML = originalHTML;
    submitBtn.disabled = false;
    submitBtn.classList.add("btn-primary");
    submitBtn.classList.remove("btn-outline");
  };

  try {
    const response = await fetch(SUBSCRIBE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, website: honeypot ? honeypot.value : "" }),
    });

    let data = {};
    try { data = await response.json(); } catch { /* non-JSON response */ }

    if (response.ok && data.ok) {
      submitBtn.textContent = "Signed up!";
      submitBtn.classList.remove("btn-primary");
      submitBtn.classList.add("btn-outline");
      emailInput.value = "";
      setStatus(FORM_MESSAGES[currentLang].success, "success");
      setTimeout(restoreButton, 2500);
    } else {
      const key = response.status === 429 ? "rate_limited" : data.error === "invalid_email" ? "invalid_email" : "generic";
      setStatus(FORM_MESSAGES[currentLang][key], "error");
      restoreButton();
    }
  } catch {
    setStatus(FORM_MESSAGES[currentLang].generic, "error");
    restoreButton();
  }
});

// ---- Unsubscribe mailto (RGPD) ----
const UNSUBSCRIBE_TO = "georaceeip@gmail.com";
const UNSUBSCRIBE_SUBJECT = "Unsubscribe from GeoRace beta waitlist";
const UNSUBSCRIBE_BODY = "Please unsubscribe me from the GeoRace beta waitlist.";

function refreshUnsubscribeLink() {
  const unsubscribeLink = document.getElementById("form-unsubscribe");
  if (!unsubscribeLink) return;
  const emailInput = document.getElementById("email");
  const email =
    emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim())
      ? emailInput.value.trim()
      : "";
  const body = encodeURIComponent(UNSUBSCRIBE_BODY + (email ? "\n\nEmail: " + email : ""));
  unsubscribeLink.href =
    `mailto:${UNSUBSCRIBE_TO}?subject=${encodeURIComponent(UNSUBSCRIBE_SUBJECT)}&body=${body}`;
}

const emailInput = document.getElementById("email");
if (emailInput) emailInput.addEventListener("input", refreshUnsubscribeLink);
refreshUnsubscribeLink();

// ---- Smooth reveal animation on scroll ----
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.querySelectorAll(".feature-card, .step, .faq-item").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// ---- Language switcher wiring ----
document.addEventListener("DOMContentLoaded", () => {
  initLanguage();

  const langBtn = document.getElementById("lang-btn");
  const langList = document.getElementById("lang-list");
  const mobileLangBtn = document.getElementById("mobile-lang-btn");
  const mobileLangList = document.getElementById("mobile-lang-list");

  if (langBtn) langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleLangMenu();
  });

  if (langList) {
    langList.querySelectorAll("button[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => selectLang(btn.dataset.lang));
    });
  }

  if (mobileLangBtn) mobileLangBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMobileLangMenu();
  });

  if (mobileLangList) {
    mobileLangList.querySelectorAll("button[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => selectLang(btn.dataset.lang));
    });
  }

  document.addEventListener("click", (e) => {
    const langListEl = document.getElementById("lang-list");
    const langBtnEl = document.getElementById("lang-btn");
    const mobileLangListEl = document.getElementById("mobile-lang-list");
    const mobileLangBtnEl = document.getElementById("mobile-lang-btn");
    const closeDesktop = langListEl && langBtnEl && !langListEl.hidden && !langListEl.contains(e.target) && !langBtnEl.contains(e.target);
    const closeMobile = mobileLangListEl && mobileLangBtnEl && !mobileLangListEl.hidden && !mobileLangListEl.contains(e.target) && !mobileLangBtnEl.contains(e.target);
    if (closeDesktop) {
      langListEl.hidden = true;
      langBtnEl.setAttribute("aria-expanded", "false");
    }
    if (closeMobile) {
      mobileLangListEl.hidden = true;
      mobileLangBtnEl.setAttribute("aria-expanded", "false");
    }
  });
});
