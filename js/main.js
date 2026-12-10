/* Evan Ariel Cohen — site script */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------------- English dictionary (French is the HTML) ---------------- */
  const EN = {
    'brand.sub': 'Attorney at Law',
    'video.sound': 'Sound on', 'video.caption': 'The office · 35 rue Grignan, Marseille',
    'brand.sub2': 'Member of the Marseille Bar',
    'nav.firm': 'The firm', 'nav.areas': 'Practice areas', 'nav.fees': 'Fees', 'nav.process': 'How it works', 'nav.contact': 'Contact', 'nav.call': 'Call',
    'hero.eyebrow': 'Attorney at Law — Marseille Bar',
    'hero.title': 'Defending your rights <em>with rigour</em> and commitment.',
    'hero.lead': 'Evan Ariel Cohen advises, assists and represents you before the courts, with careful listening and a clear strategy — in French and in English.',
    'hero.cta': 'Book an appointment', 'hero.cta2': 'See the fees',
    'card.consult': 'First consultation', 'card.address': 'Office', 'card.phone': 'Phone', 'card.langs': 'Languages', 'card.langsv': 'Français · English',
    'card.cta': 'Call-back within 1 business day →',
    'v1.t': 'Availability', 'v1.p': 'Fast answers and a single point of contact from the first meeting to the end of your case.',
    'v2.t': 'Confidentiality', 'v2.p': 'Everything you share is protected by attorney–client privilege.',
    'v3.t': 'Transparency', 'v3.p': 'Fees stated in advance and set out in a written fee agreement.',
    'v4.t': 'Bilingual', 'v4.p': 'Advice and representation in French and in English.',
    'about.eyebrow': 'The firm',
    'about.title': 'A lawyer by your side, <em>every step of the way.</em>',
    'about.p1': 'Located in the heart of Marseille, on rue Grignan, a short walk from the courthouse, the office of Evan Ariel Cohen assists individuals and businesses, in advisory work as well as litigation.',
    'about.p2': 'Every case is handled personally by Mr Cohen: a precise analysis of your situation, a clear explanation of your options and their risks, then a determined defence of your interests — through negotiation or before the judge.',
    'about.quote': '“Understand your situation, tell you the truth about your chances, and fight for the best possible outcome.”',
    'areas.eyebrow': 'Practice areas', 'areas.title': 'Advice and defence, <em>tailored to you.</em>',
    'a1.t': 'Criminal law', 'a1.p': 'Police custody, voluntary interviews, immediate trial, assistance to victims, defence before the criminal courts.',
    'a2.t': 'Family law', 'a2.p': 'Divorce, separation, parental authority, child residence, child support, compensatory allowance.',
    'a3.t': 'Employment law', 'a3.p': 'Dismissal, mutual termination, harassment, unpaid overtime, proceedings before the employment tribunal.',
    'a4.t': 'Property & leases', 'a4.p': 'Residential and commercial leases, unpaid rent, eviction, co-ownership and construction disputes.',
    'a5.t': 'Civil & contract law', 'a5.p': 'Drafting and reviewing contracts, debt recovery, civil liability, consumer disputes.',
    'a6.t': 'International clients', 'a6.p': 'English-language support for expatriates, foreign nationals and international companies dealing with French law.',
    'fees.eyebrow': 'Fees', 'fees.title': 'Clear fees, <em>stated in advance.</em>',
    'fees.intro': 'As required by French law, every engagement is governed by a written fee agreement signed before any work begins. The amount reflects the complexity of the matter, the time required and your circumstances.',
    'f1.l': 'Consultation', 'f1.ht': 'i.e. €100 excl. VAT · about 1 hour', 'f1.d': 'At the office, by phone or by video call. Review of your situation and initial advice.',
    'f2.l': 'Hourly rate', 'f2.ht': 'i.e. €240 incl. VAT per hour', 'f2.d': 'Billed on time spent, with a detailed statement of the work carried out.',
    'f3.l': 'Fixed fee', 'f3.p': 'On quotation', 'f3.ht': 'amount agreed in advance', 'f3.d': 'For matters whose scope can be foreseen: one global, final price — no surprises.',
    'f4.l': 'Success fee', 'f4.p': 'As a supplement', 'f4.ht': 'only if agreed in writing', 'f4.d': 'A percentage of the result obtained may be added to a fixed fee. It can never be the sole form of payment.',
    'fn1': 'Prices are shown excluding VAT (HT) and including VAT (TTC) at 20%. Expenses (bailiffs, experts, travel, court fees) are charged separately, with receipts.',
    'fn2': 'Depending on your income you may be eligible for legal aid (aide juridictionnelle); your insurance policy may also include legal-expenses cover for all or part of the fees. Ask about it when you first get in touch.',
    'fn3': 'In the event of a fee dispute, you may refer the matter free of charge to the Consumer Mediator for the legal profession (see legal notice).',
    'proc.eyebrow': 'How it works', 'proc.title': 'How <em>your case</em> proceeds.',
    's1.t': 'Getting in touch', 's1.p': 'By phone, e-mail or the form. You will be called back within one business day.',
    's2.t': 'Consultation', 's2.p': 'Review of your documents, legal analysis and presentation of the available options.',
    's3.t': 'Fee agreement', 's3.p': 'The scope of the engagement and its cost are set out in writing before any work begins.',
    's4.t': 'Case follow-up', 's4.p': 'You are kept informed of every development until the case is concluded.',
    'contact.eyebrow': 'Contact', 'contact.title': "Let's talk about <em>your situation.</em>",
    'c.addr': 'Address', 'c.tel': 'Phone', 'c.hours': 'Office hours', 'c.hoursv': 'Monday to Friday, 9 am – 7 pm<br>by appointment', 'c.route': 'Directions →',
    'form.title': 'Appointment request', 'form.name': 'Full name', 'form.phone': 'Phone', 'form.subject': 'Area of law', 'form.other': 'Other', 'form.msg': 'Your message',
    'form.consent': 'I agree that my data will be used solely to handle my request. No data is shared with third parties.',
    'form.send': 'Send request', 'form.note': 'Please do not send sensitive information before our first exchange.',
    'f.office': 'Office', 'f.info': 'Information', 'f.legal': 'Legal notice', 'f.privacy': 'Privacy policy',
    'f.rights': 'Member of the Marseille Bar. All rights reserved.',
    'f.disclaimer': 'The information on this site is general and does not constitute legal advice.',
    'legal.html': `<h2>Legal notice</h2>
      <h3>Publisher</h3><p>Evan Ariel Cohen, Attorney at Law (Avocat), member of the Marseille Bar<br>Office: 35 rue Grignan, 13006 Marseille, France<br>Phone: +33 6 35 53 48 14 — E-mail: evanarielcohen.pro@gmail.com<br>SIRET: <mark>[to be completed]</mark> — EU VAT no.: <mark>[to be completed]</mark><br>Publication director: Evan Ariel Cohen</p>
      <h3>Regulated profession</h3><p>Professional title: Avocat (France). Bar: Barreau de Marseille, Maison de l'Avocat, 51 rue Grignan, 13006 Marseille.<br>Professional rules: Law no. 71-1130 of 31 December 1971, Decree no. 91-1197 of 27 November 1991, Decree no. 2023-552 of 30 June 2023 (code of ethics for lawyers), National Internal Rules (RIN), available at www.cnb.avocat.fr.</p>
      <h3>Professional indemnity insurance</h3><p>Taken out through the Marseille Bar with <mark>[insurer to be completed]</mark>, territorial coverage: France.</p>
      <h3>Fees</h3><p>Fees are freely agreed with the client and set out in a written fee agreement (article 10 of Law no. 71-1130 of 31 December 1971).</p>
      <h3>Consumer mediation</h3><p>Pursuant to articles L.612-1 et seq. of the French Consumer Code, in the event of a fee dispute and after a prior written complaint, consumer clients may refer the matter free of charge to the Consumer Mediator for the legal profession, Conseil national des barreaux, 180 boulevard Haussmann, 75008 Paris — mediateur-consommation-avocat.fr.</p>
      <h3>Hosting</h3><p><mark>[host name, address and phone — to be completed]</mark></p>
      <h3>Intellectual property</h3><p>The logo, texts and all elements of this site are protected. Any reproduction without permission is prohibited.</p>`,
    'privacy.html': `<h2>Privacy policy</h2>
      <p>The data controller is Evan Ariel Cohen, 35 rue Grignan, 13006 Marseille, France.</p>
      <h3>Data collected</h3><p>Only the data you choose to send (name, phone, e-mail, message) is used, solely to answer your request and, where applicable, to handle your case. It is covered by professional secrecy.</p>
      <h3>Retention</h3><p>Requests that do not lead to an engagement are deleted within 3 years; client files are kept for the applicable legal period.</p>
      <h3>Your rights</h3><p>Under the GDPR you have the right of access, rectification, erasure, restriction and objection, by writing to evanarielcohen.pro@gmail.com. You may also contact the CNIL (www.cnil.fr).</p>
      <h3>Cookies</h3><p>This site uses no advertising cookies or analytics. Only your language preference is stored in your browser.</p>`
  };
  const UI = {
    fr: { skip: 'Passer', sent: 'Votre messagerie va s\'ouvrir avec la demande pré-remplie. Merci !', invalid: 'Merci de remplir les champs requis et d\'accepter le traitement des données.', title: 'Maître Evan Ariel Cohen — Avocat au Barreau de Marseille', mail: 'Demande de rendez-vous', close: 'Fermer', soundOn: 'Activer le son', soundOff: 'Couper le son' },
    en: { skip: 'Skip', sent: 'Your e-mail app will open with the request pre-filled. Thank you!', invalid: 'Please fill in the required fields and accept the data notice.', title: 'Evan Ariel Cohen — Attorney at Law, Marseille', mail: 'Appointment request', close: 'Close', soundOn: 'Sound on', soundOff: 'Sound off' }
  };

  /* ---------------- i18n ---------------- */
  const FR = {};
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (!(k in FR)) FR[k] = el.innerHTML; });
  let lang = 'fr';
  function setLang(l) {
    lang = l === 'en' ? 'en' : 'fr';
    const dict = lang === 'en' ? EN : FR;
    $$('[data-i18n]').forEach(el => { const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    document.documentElement.lang = lang;
    document.title = UI[lang].title;
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $$('.modal__close').forEach(b => b.setAttribute('aria-label', UI[lang].close));
    const skip = $('#introSkip'); if (skip) skip.firstChild.nodeValue = UI[lang].skip + ' ';
    try { localStorage.setItem('eac-lang', lang); } catch (e) {}
    document.dispatchEvent(new Event('eac-lang'));
    const u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u);
  }
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('eac-lang'); } catch (e) {}
  // French is the default; English only when chosen (button or ?lang=en)
  const initial = (q === 'en' || q === 'fr') ? q : (saved === 'en' ? 'en' : 'fr');
  if (initial !== 'fr') setLang(initial);
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------------- Intro ---------------- */
  const intro = $('#intro');
  let introDone = false;
  function endIntro() {
    if (introDone) return; introDone = true;
    intro.classList.add('out');
    document.body.classList.remove('is-intro');
    setTimeout(startReveals, 350);
    setTimeout(() => intro.classList.add('gone'), 1300);
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(location.search);
  if (params.has('nointro')) { intro.classList.add('gone'); document.body.classList.remove('is-intro'); introDone = true; }
  else {
    const start = () => {
      intro.classList.add('play');
      setTimeout(endIntro, reduce ? 600 : 3900);
    };
    // wait for the fonts so the name never flashes in a fallback face
    // wait for fonts and the logo images (max 1.5 s) so nothing pops in half-loaded
    const decode = src => { const i = new Image(); i.src = src; return i.decode ? i.decode().catch(() => {}) : Promise.resolve(); };
    Promise.race([
      Promise.all([document.fonts ? document.fonts.ready : null, decode('assets/logo/eac-mark-ivory.png'), decode('assets/logo/eac-name-light.png')]),
      new Promise(r => setTimeout(r, 1500))
    ]).then(start);
    $('#introSkip').addEventListener('click', endIntro);
    intro.addEventListener('dblclick', endIntro);
    addEventListener('keydown', e => { if (e.key === 'Escape') endIntro(); });
  }

  /* ---------------- Reveal on scroll ---------------- */
  function startReveals() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
        el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 90 + 'ms';
        el.classList.add('in'); io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(e => io.observe(e));
  }
  if (introDone) startReveals();

  /* ---------------- Header / menu ---------------- */
  const header = $('.header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
  }));

  /* ---------------- Legal dialogs ---------------- */
  $$('[data-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $('#' + a.dataset.open).showModal(); }));
  $$('.modal').forEach(m => {
    $('.modal__close', m).addEventListener('click', () => m.close());
    m.addEventListener('click', e => { if (e.target === m) m.close(); });
  });

  /* ---------------- Contact form (opens the visitor's e-mail app) ---------------- */
  const form = $('#contactForm'), status = $('#formStatus');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', form).forEach(f => {
      const bad = f.type === 'checkbox' ? !f.checked : !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle('invalid', bad); if (bad) ok = false;
    });
    if (!ok) { status.textContent = UI[lang].invalid; return; }
    const d = Object.fromEntries(new FormData(form));
    const body = `${d.message}\n\n—\n${d.name}\n${d.phone}\n${d.email}\n${d.subject}`;
    location.href = `mailto:evanarielcohen.pro@gmail.com?subject=${encodeURIComponent(UI[lang].mail + ' — ' + d.subject + ' — ' + d.name)}&body=${encodeURIComponent(body)}`;
    status.textContent = UI[lang].sent;
  });

  /* ---------------- Office video (plays only while visible) ---------------- */
  const video = $('#cabinetVideo'), soundBtn = $('#videoSound');
  if (video) {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { const p = video.play(); if (p) p.catch(() => {}); } else video.pause();
      }), { threshold: 0.35 }).observe(video);
    }
    const label = () => { const on = !video.muted; soundBtn.setAttribute('aria-pressed', String(on)); soundBtn.classList.toggle('on', on); $('[data-i18n]', soundBtn).textContent = (on ? UI[lang].soundOff : UI[lang].soundOn); };
    soundBtn.addEventListener('click', () => { video.muted = !video.muted; if (video.paused) video.play().catch(() => {}); label(); });
    // skip the clip's own logo opening (the site intro already shows it): start on the address card and loop from there
    const START = 6.5;
    video.addEventListener('loadedmetadata', () => { if (video.currentTime < START) video.currentTime = START; });
    video.addEventListener('ended', () => { video.currentTime = START; video.play().catch(() => {}); });
    video.addEventListener('click', () => { if (video.paused) video.play().catch(() => {}); else video.pause(); });
    document.addEventListener('eac-lang', label);
  }

  $('#year').textContent = new Date().getFullYear();
})();
