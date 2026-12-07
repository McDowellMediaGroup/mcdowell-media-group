/* MMG Virtual Concierge — local, rule-based chat assistant.
   No external service calls. Knowledge comes from concierge-knowledge.json
   (fetched locally); a compact fallback below covers file:// or fetch failure. */
(function () {
  'use strict';

  var FALLBACK_KB = {
    assistantName: 'MMG Virtual Concierge',
    assistantSubtitle: 'Automated business assistant',
    greeting: "Hi, I'm the MMG Virtual Concierge, an automated business assistant for McDowell Media Group. I can explain our services, answer common questions, and help you find the right service or start a quote request. What would you like to know?",
    fallback: "I don't have an answer for that yet. I'm an automated assistant with answers about our services, quotes, and how to reach us. You can ask about a service, or reach a real person by calling 903.277.8582, emailing mcdowellmediahq@gmail.com, or using the quote request form on this page.",
    quickReplies: ['What services do you offer?', 'Tell me about Google Ads', 'How do I get a quote?', 'Do you work outside Texarkana?', 'Do you offer monthly support?'],
    intents: [
      { id: 'google-ads', keywords: ['google ads', 'google ad', 'adwords', 'ppc', 'advertising', 'ads', 'eastex'], answer: "Google Ads management covers complete campaign setup and management, strategic keyword research, local and regional audience targeting, professional ad copy, advertising budget optimization, conversion and performance tracking, and ongoing campaign monitoring and adjustments, with transparent performance reporting. Our active Google Ads case study is EasTex Services, a chimney sweep business. We manage their campaigns, keyword research, geographic targeting, ad copy, budget optimization, campaign troubleshooting, and ongoing performance monitoring. Kody says, \"I do not miss the mark.\"", chips: ['How do I get a quote?', 'What services do you offer?'], quoteLabel: 'Request a quote for Google Ads', quoteService: 'Google Ads management' },
      { id: 'website', keywords: ['website', 'web site', 'web design', 'webpage', 'site'], answer: 'A custom website is designed and built for your business, with your services, photos, and contact details, plus a quote request form so customers can reach you. Every site is tested on phones and computers before it goes live. We also offer ongoing monthly support after launch.', chips: ['How do I get a quote?', 'Do you offer monthly support?'], quoteLabel: 'Request a quote for a website', quoteService: 'Custom website' },
      { id: 'monthly', keywords: ['monthly', 'monthly support', 'month to month', 'ongoing', 'retainer', 'every month'], answer: 'Yes, ongoing monthly support is available. We work with businesses month to month on marketing and business support, not just one-off projects. Tell us what you need in the quote form and Kody will follow up.', chips: ['How do I get a quote?'], quoteLabel: 'Go to the quote form', quoteService: null },
      { id: 'timeline', keywords: ['how long does', 'how long will', 'how long to', 'how long does it take', 'take to build', 'how long to build', 'timeline', 'turnaround', 'build time'], answer: 'Timelines depend on the project and what is involved, so we give you a clear timeline with your quote. The best next step is the quote request form on this page. Kody reviews each request and follows up with a clear price and next steps. There is no obligation.', chips: ['How do I get a quote?'], quoteLabel: 'Go to the quote form', quoteService: null },
      { id: 'pricing', keywords: ['cost', 'costs', 'price', 'prices', 'pricing', 'how much', 'charge', 'fee', 'rates'], answer: 'Pricing depends on the project, so we give a clear price after learning what you need. The best next step is the quote request form on this page. Kody reviews each request and follows up with a clear price. There is no obligation.', chips: ['How do I get a quote?'], quoteLabel: 'Go to the quote form', quoteService: null },
      { id: 'quote', keywords: ['quote', 'get started', 'start', 'request', 'how do i', 'sign up', 'get a quote'], answer: 'To get a quote, fill out the quote request form on this page with your name, email, and a little about your project. Kody reviews each request herself and follows up with a clear price. There is no obligation. You can also call or text 903.277.8582 or email mcdowellmediahq@gmail.com.', chips: ['What services do you offer?'], quoteLabel: 'Go to the quote form', quoteService: null },
      { id: 'area', keywords: ['texarkana', 'located', 'location', 'where are you', 'service area', 'outside texarkana', 'remote', 'arkansas', 'oklahoma', 'louisiana', 'nationwide', 'do you travel', 'work with'], answer: 'We are proudly serving Texarkana and businesses nationwide. We work with clients remotely across Arkansas, Texas, Oklahoma, and Louisiana, as well as across the country. Wherever you are, you can reach us by phone, email, or the quote form on this page.', chips: ['How do I get a quote?'], quoteLabel: null, quoteService: null },
      { id: 'contact', keywords: ['contact', 'phone', 'call', 'email', 'reach you', 'talk to', 'speak to', 'number', 'get in touch'], answer: 'You can reach us by phone at 903.277.8582, by email at mcdowellmediahq@gmail.com, or through the quote request form on this page. Kody reviews each request herself.', chips: ['How do I get a quote?'], quoteLabel: 'Go to the quote form', quoteService: null },
      { id: 'services', keywords: ['service', 'services', 'offer', 'offers', 'offering', 'what do you do', 'do you do', 'help with'], answer: 'We offer ten services: custom websites, electronic press kits, logo design and brand identity, print and marketing design, digital products and business tools, digital marketing and brand strategy, technology training, digital business support, workflow automation, and Google Ads management. We also offer ongoing monthly support. Ask me about any one of them and I can explain what it includes.', chips: ['Tell me about Google Ads', 'How do I get a quote?'], quoteLabel: 'Go to the quote form', quoteService: null }
,
      { id: 'portfolio', keywords: ['portfolio', 'work', 'projects', 'examples', 'past work', 'recent work', 'show me your work', 'what have you done', 'client work', 'previous work', 'eastex'], answer: 'Here are eight recent projects. Permanently Yours Amy, a website and brochure for a permanent cosmetics business, at permanentlyyoursamy.com. Big Texas Radio, a website for an independent Texas radio station, at big-texas-radio.com. Hells Half Acre, an electronic press kit for a musical act, at mcdowellmediagroup.github.io/HellsHalfAcre-EPK. Sadie Lee, a website and electronic press kit for a Texas country artist, at sadieleemusic.com. Big Spring, a band website for a West Texas country rock band, at mcdowellmediagroup.github.io/TheBandBigSpring. Gel Elegance, a website for a beauty and nail studio, at gelelegancenailstudio.com. Mary Clare, a website, electronic press kit, and branding for a Texas country artist, at themaryclaremusic.com. EasTex Services, an active Google Ads management project for a chimney sweep business, at eastexservices.com. You can see them all in the portfolio section of this page.', chips: ['How do I get a quote?', 'What services do you offer?'], quoteLabel: 'Go to the quote form', quoteService: null },
      { id: 'team', keywords: ['team', 'leadership', 'kailey', 'kody', 'who runs', 'who works here', 'who is on the team', 'meet the team', 'about the team', 'who is kody', 'who is kailey', 'who is the founder', 'founder', 'staff', 'people'], answer: 'McDowell Media Group is led by Kody McDowell, Founder and CEO, and Kailey McDowell, Creative Director and Brand Designer. Kody leads the business strategy, digital marketing, advertising, website development, client relationships and agency operations. Kailey leads the visual identity and artistic direction, specializing in original logo design, brand identity, digital artwork and creative visual assets.', chips: ['How do I get a quote?', 'What services do you offer?'], quoteLabel: null, quoteService: null }
    ]
  };

  var KB = null;
  var kbPromise = null;
  var root, btn, panel, bodyEl, chipsEl, formEl, inputEl;
  var panelOpen = false;
  var formInView = false;
  var heroCtaInView = false;
  var greeted = false;

  function loadKB() {
    if (kbPromise) return kbPromise;
    kbPromise = fetch('concierge-knowledge.json')
      .then(function (res) { if (!res.ok) throw new Error('kb load failed'); return res.json(); })
      .catch(function () { return FALLBACK_KB; })
      .then(function (kb) { KB = kb; return kb; });
    return kbPromise;
  }

  function normalize(s) {
    return (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function matchIntent(text) {
    var norm = ' ' + normalize(text) + ' ';
    var tokens = {};
    norm.trim().split(' ').forEach(function (t) { if (t) tokens[t] = true; });
    var best = null, bestScore = 0;
    KB.intents.forEach(function (intent) {
      var score = 0;
      (intent.keywords || []).forEach(function (kw) {
        var k = normalize(kw);
        if (!k) return;
        if (k.indexOf(' ') !== -1) { if (norm.indexOf(' ' + k + ' ') !== -1) score += 2; }
        else if (tokens[k]) { score += 1; }
      });
      if (score > bestScore) { bestScore = score; best = intent; }
    });
    return bestScore > 0 ? best : null;
  }

  function linkify(container, text) {
    // Split on phone (903.277.8582 / 903-277-8582) and email, turning them into links.
    var re = /(903[.\- ]277[.\- ]8582|mcdowellmediahq@gmail\.com)/g;
    var last = 0, m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) container.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = document.createElement('a');
      if (m[0].indexOf('@') !== -1) { a.href = 'mailto:' + m[0]; }
      else { a.href = 'tel:+19032778582'; }
      a.textContent = m[0];
      container.appendChild(a);
      last = m.index + m[0].length;
    }
    if (last < text.length) container.appendChild(document.createTextNode(text.slice(last)));
  }

  function addMessage(text, who, intent) {
    var div = document.createElement('div');
    div.className = 'mmg-cg-msg ' + who;
    if (who === 'bot') {
      linkify(div, text);
      if (intent && intent.quoteLabel) {
        var wrap = document.createElement('span');
        wrap.className = 'mmg-cg-act';
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'mmg-cg-act-btn';
        b.textContent = intent.quoteLabel;
        b.setAttribute('data-service', intent.quoteService || '');
        b.addEventListener('click', function () { goToQuote(intent.quoteService); });
        wrap.appendChild(b);
        div.appendChild(wrap);
      }
    } else {
      div.textContent = text;
    }
    bodyEl.appendChild(div);
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }

  function renderChips(labels) {
    chipsEl.innerHTML = '';
    (labels || []).forEach(function (label) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'mmg-cg-chip';
      chip.textContent = label;
      chip.addEventListener('click', function () { sendUserMessage(label); });
      chipsEl.appendChild(chip);
    });
  }

  function handleUser(text) {
    var intent = matchIntent(text);
    if (intent) {
      addMessage(intent.answer, 'bot', intent);
      renderChips(intent.chips && intent.chips.length ? intent.chips : KB.quickReplies);
    } else {
      addMessage(KB.fallback, 'bot', null);
      renderChips(KB.quickReplies);
    }
  }

  function sendUserMessage(text) {
    var t = (text || '').trim();
    if (!t) return;
    addMessage(t, 'user', null);
    kbPromise.then(function () { handleUser(t); });
  }

  function updateLauncher() {
    // Keep the launcher from covering the quote form submit button, and from
    // covering the hero buttons on narrow screens (where the hero buttons
    // span nearly the full width). On desktop the launcher sits in the page
    // margin, clear of the hero buttons, so only the form rule applies.
    var narrow = window.innerWidth <= 760;
    var hide = (formInView || (heroCtaInView && narrow)) && !panelOpen;
    btn.classList.toggle('mmg-cg-hidden', hide);
  }

  function openPanel() {
    panelOpen = true;
    panel.classList.add('open');
    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    updateLauncher();
    kbPromise.then(function () {
      if (!greeted) {
        greeted = true;
        addMessage(KB.greeting, 'bot', null);
        renderChips(KB.quickReplies);
      }
    });
    if (window.matchMedia && window.matchMedia('(pointer:fine)').matches) {
      setTimeout(function () { inputEl.focus({ preventScroll: true }); }, 150);
    }
  }

  function closePanel() {
    panelOpen = false;
    panel.classList.remove('open');
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    updateLauncher();
    btn.focus({ preventScroll: true });
  }

  function goToQuote(service) {
    closePanel();
    var sel = document.getElementById('q-need');
    if (service && sel) {
      var ok = false;
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].text === service || sel.options[i].value === service) {
          sel.value = sel.options[i].value;
          ok = true;
          break;
        }
      }
      if (!ok) sel.value = service;
    }
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    form.classList.add('mmg-cg-highlight');
    setTimeout(function () { form.classList.remove('mmg-cg-highlight'); }, 2600);
    if (window.matchMedia && window.matchMedia('(pointer:fine)').matches) {
      setTimeout(function () {
        var name = document.getElementById('q-name');
        if (name) name.focus({ preventScroll: true });
      }, 650);
    }
  }

  function init() {
    root = document.getElementById('mmg-concierge');
    if (!root) return;
    btn = document.getElementById('mmg-cg-btn');
    panel = document.getElementById('mmg-cg-panel');
    bodyEl = document.getElementById('mmg-cg-body');
    chipsEl = document.getElementById('mmg-cg-chips');
    formEl = document.getElementById('mmg-cg-form');
    inputEl = document.getElementById('mmg-cg-text');

    loadKB();

    btn.addEventListener('click', function () {
      if (panelOpen) closePanel(); else openPanel();
    });
    document.getElementById('mmg-cg-close').addEventListener('click', closePanel);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panelOpen) closePanel();
    });
    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = inputEl.value;
      inputEl.value = '';
      sendUserMessage(v);
      inputEl.focus({ preventScroll: true });
    });

    // Keep the launcher from covering the quote form submit button:
    // hide it while the contact form is on screen.
    var quoteForm = document.getElementById('contact-form');
    if (quoteForm && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        formInView = !!(entries[0] && entries[0].isIntersecting);
        updateLauncher();
      }, { threshold: 0.05 });
      io.observe(quoteForm);
    }

    // Keep the launcher from covering the hero buttons on narrow screens.
    var heroCta = document.querySelector('.hero .cta');
    if (heroCta && 'IntersectionObserver' in window) {
      var ioCta = new IntersectionObserver(function (entries) {
        heroCtaInView = !!(entries[0] && entries[0].isIntersecting);
        updateLauncher();
      }, { threshold: 0.05 });
      ioCta.observe(heroCta);
    }
    window.addEventListener('resize', updateLauncher);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
