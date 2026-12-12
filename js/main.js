/* Evan Ariel Cohen — site script */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------------- English dictionary (French is the HTML) ---------------- */
  const EN = {
    'brand.sub': 'Attorney at Law',
    'nav.firm': 'The firm',
    'nav.areas': 'Expertise',
    'nav.fees': 'Legal fees',
    'nav.process': 'Process',
    'nav.reviews': 'Reviews',
    'nav.contact': 'Contact',
    'nav.call': 'Call us',
    'hero.eyebrow': 'Attorney at the Marseille Bar',
    'hero.title': 'Defending your rights<br><em>with rigour</em><br>and commitment.',
    'hero.lead': 'Evan Ariel Cohen advises you and defends you before the French courts, with careful attention and a clear, honest strategy, both in French and in English.',
    'hero.cta': 'Book an appointment',
    'hero.cta2': 'View the legal fees',
    'card.consult': 'Consultation incl.&nbsp;VAT',
    'card.address': 'Office',
    'card.phone': 'Phone',
    'card.langs': 'Languages',
    'card.langsv': 'French, English',
    'card.cta': 'Call back in 1 working day&nbsp;→',
    'tax.in': 'incl.&nbsp;VAT',
    'tax.ex': 'excl.&nbsp;VAT',
    'v1.t': 'Availability',
    'v1.p': 'A single point of contact, from first meeting to the end of your case.',
    'v2.t': 'Confidentiality',
    'v2.p': 'Everything you tell us is protected by legal professional privilege.',
    'v3.t': 'Transparency',
    'v3.p': 'Fees that are stated in advance and set out in a written agreement.',
    'v4.t': 'Bilingual',
    'v4.p': 'Advice, meetings and follow-up of your case, in French or in English.',
    'about.eyebrow': 'The firm',
    'about.title': 'A lawyer by your side,<br><em>at every step.</em>',
    'about.p1': 'Located in the heart of Marseille, on rue Saint Suffren, in the 6<sup>th</sup> district, the firm advises and defends individuals and businesses.',
    'about.p2': 'Every case is handled personally by Evan Ariel Cohen: a precise analysis of your situation, a clear explanation of your options and their risks, then a determined defence of your interests, in negotiation or before the judge.',
    'about.quote': '“Understand your situation, tell you the truth about your chances and obtain the best result possible for you.”',
    'areas.eyebrow': 'Areas of expertise',
    'areas.title': 'Advice and defence<br><em>tailored to you.</em>',
    'a1.t': 'Criminal law',
    'a1.p': 'Police custody, voluntary interviews, immediate trials, assistance to victims, defence before the criminal courts.',
    'a2.t': 'Family law',
    'a2.p': 'Divorce, separation, parental authority, residence of the children, child support and compensatory allowance.',
    'a3.t': 'Employment law',
    'a3.p': 'Dismissal, termination by mutual agreement, harassment, unpaid overtime, employment tribunal.',
    'a4.t': 'Property and leases',
    'a4.p': 'Residential and commercial leases, unpaid rent, eviction, co-ownership disputes and construction disputes.',
    'a5.t': 'Contracts and civil law',
    'a5.p': 'Drafting and review of contracts, recovery of unpaid debts, civil liability claims and all consumer disputes.',
    'a6.t': 'International clients',
    'a6.p': 'Support in English for expatriates, foreign nationals and companies who have to deal with French law.',
    'fees.eyebrow': 'Legal fees',
    'fees.title': 'Clear legal fees,<br><em>stated in advance.</em>',
    'fees.intro': 'As required by French law, every engagement is covered by a written fee agreement, signed before work begins. The amount depends on the complexity of the case and the time required.',
    'f1.l': 'Consultation',
    'f1.ht': '100&nbsp;€ excl. VAT, about 1&nbsp;hour',
    'f1.d': 'At the office, by phone or video call. Review of your situation and first advice.',
    'f2.l': 'Hourly rate',
    'f2.ht': '240&nbsp;€ incl. VAT per hour',
    'f2.d': 'Billing based on time spent, with a detailed statement of the work done.',
    'f3.l': 'Fixed fee',
    'f3.p': 'By quote',
    'f3.ht': 'amount set in advance',
    'f3.d': 'For procedures whose scope can be foreseen: one overall and final price.',
    'f4.l': 'Success fee',
    'f4.p': 'In addition',
    'f4.ht': 'if agreed in writing',
    'f4.d': 'A percentage of the result obtained, always on top of a fixed fee.',
    'fn1': 'VAT at the rate of 20%. Expenses (bailiff, expert reports, travel, statutory hearing fees) are charged in addition, with supporting receipts.',
    'fn2': 'Depending on your income, you may be entitled to legal aid (aide juridictionnelle). Your insurance policy may also include legal expenses cover, which pays for all or part of the fees.',
    'fn3': 'In the event of a dispute over fees, you can refer the matter free of charge to the consumer mediator for the legal profession (see legal notice).',
    'proc.eyebrow': 'Process',
    'proc.title': 'Your case,<br><em>step by step.</em>',
    's1.t': 'First contact',
    's1.p': 'By phone, <span class="nb">e-mail</span> or online form. You are called back in one working day.',
    's2.t': 'Consultation',
    's2.p': 'Review of your documents, legal analysis and presentation of the options.',
    's3.t': 'Fee agreement',
    's3.p': 'The work and its cost are set out in writing before anything begins.',
    's4.t': 'Case follow-up',
    's4.p': 'You are informed of every development, until the end of proceedings.',
    'rev.eyebrow': 'Google reviews',
    'rev.title': 'Trusted<br><em>by his clients.</em>',
    'rev.n': '5.0',
    'rev.rate': '5.0 (77)',
    'rev.count': '77 Google reviews, all with 5 stars',
    'rev.read': 'Read the reviews',
    'rev.write': 'Leave a review',
    'rev.themes': 'What clients mention',
    'rt1': 'Professionalism',
    'rt2': 'Listening',
    'rt3': 'Availability',
    'rt4': 'Efficiency',
    'rt5': 'Competence',
    'rt6': 'Responsiveness',
    'rev.quote': '“Clear and honest, he gets straight to the point.”',
    'rev.cite': 'Josselin D., Google review (translated)',
    'rev.note': 'Number of Google reviews that mention each quality. Figures taken on 12 December 2026; every review can be read on Google.',
    'contact.eyebrow': 'Contact',
    'contact.title': 'Let\'s talk about<br><em>your situation.</em>',
    'c.addr': 'Address',
    'c.tel': 'Phone',
    'c.hours': 'Opening hours',
    'c.hoursv': 'Mon to Fri, 9:30&nbsp;am to 7&nbsp;pm<br>by appointment',
    'c.route': 'Directions&nbsp;→',
    'form.title': 'Appointment request',
    'form.name': 'Full name',
    'form.phone': 'Phone',
    'form.subject': 'Area of law',
    'form.msg': 'Your message',
    'form.other': 'Other',
    'form.consent': 'I agree that my data will be used only to handle my request. It will never be passed on to any third party.',
    'form.send': 'Send the request',
    'form.note': 'Please do not send any sensitive information before our first exchange.',
    'f.office': 'Office',
    'f.info': 'Information',
    'f.legal': 'Legal notice',
    'f.privacy': 'Privacy policy',
    'f.rights': '© 2026 Evan Ariel Cohen, attorney at the Marseille Bar. All rights reserved.',
    'f.disclaimer': 'General information only, which does not constitute legal advice.',
    'legal.html': `<h2>Legal notice</h2>
      <h3>Publisher</h3><p>Evan Ariel Cohen, Attorney at Law (Avocat), member of the Marseille Bar<br>Office: 69 rue Saint Suffren, 13006 Marseille, France<br>Phone: +33 6 35 53 48 14<br>E-mail: evanarielcohen.pro@gmail.com<br>SIRET: <mark>[to be completed]</mark><br>EU VAT no.: <mark>[to be completed]</mark><br>Publication director: Evan Ariel Cohen</p>
      <h3>Regulated profession</h3><p>Professional title: Avocat (France). Bar: Barreau de Marseille, Maison de l'Avocat, 51 rue Grignan, 13006 Marseille.<br>Professional rules: Law no.&nbsp;71-1130 of 31 December 1971, Decree no.&nbsp;91-1197 of 27 November 1991, Decree no.&nbsp;2023-552 of 30 June 2023 (code of ethics for lawyers), National Internal Rules (RIN), available at www.cnb.avocat.fr.</p>
      <h3>Professional indemnity insurance</h3><p>Taken out through the Marseille Bar with <mark>[insurer to be completed]</mark>, territorial coverage: France.</p>
      <h3>Fees</h3><p>Fees are freely agreed with the client and set out in a written fee agreement (article 10 of Law no.&nbsp;71-1130 of 31 December 1971).</p>
      <h3>Consumer mediation</h3><p>Pursuant to articles L.612-1 et seq. of the French Consumer Code, in the event of a fee dispute and after a prior written complaint, consumer clients may refer the matter free of charge to the Consumer Mediator for the legal profession, Conseil national des barreaux, 180 boulevard Haussmann, 75008 Paris (mediateur-consommation-avocat.fr).</p>
      <h3>Hosting</h3><p><mark>[host name, address and phone to be completed]</mark></p>
      <h3>Intellectual property</h3><p>The logo, texts and all elements of this site are protected. Any reproduction without permission is prohibited.</p>`,
    'privacy.html': `<h2>Privacy policy</h2>
      <p>The data controller is Evan Ariel Cohen, 69 rue Saint Suffren, 13006 Marseille, France.</p>
      <h3>Data collected</h3><p>Only the data you choose to send (name, phone, <span class="nb">e-mail</span>, message) is used, solely to answer your request and, where applicable, to handle your case. It is covered by professional secrecy.</p>
      <h3>Retention</h3><p>Requests that do not lead to an engagement are deleted within 3 years; client files are kept for the applicable legal period.</p>
      <h3>Your rights</h3><p>Under the GDPR you have the right of access, rectification, erasure, restriction and objection, by writing to evanarielcohen.pro@gmail.com. You may also contact the CNIL (www.cnil.fr).</p>
      <h3>Audience measurement</h3><p>This site uses no cookies. Three anonymous monthly counters (number of people, visits and time spent) tell us how much it is used. They are kept by the Abacus service (abacus.jasoncameron.dev); as with any request on the Internet, your IP address is visible to it, but we do not receive it. Your browser only remembers your language, your current visit and the month of your last visit.</p>
      <label class="optout"><input type="checkbox" id="statsOptOut"> Do not count my visits</label>`
  };
  const UI = {
    fr: { skip: 'Passer', sent: 'Votre messagerie va s\'ouvrir avec la demande pré-remplie. Merci !', invalid: 'Merci de remplir les champs requis et d\'accepter le traitement des données.', title: 'Maître Evan Ariel Cohen — Avocat au Barreau de Marseille', mail: 'Demande de rendez-vous', close: 'Fermer' },
    en: { skip: 'Skip', sent: 'Your e-mail app will open with the request pre-filled. Thank you!', invalid: 'Please fill in the required fields and accept the data notice.', title: 'Evan Ariel Cohen — Attorney at Law, Marseille', mail: 'Appointment request', close: 'Close' }
  };

  /* ---------------- i18n ---------------- */
  // Every text holds both languages in the same grid cell and only one is visible, so the box
  // always has the size of the longer one and nothing moves when the language changes.
  const FR = {};
  const i18nEls = $$('[data-i18n]');
  i18nEls.forEach(el => {
    const k = el.dataset.i18n; if (!(k in FR)) FR[k] = el.innerHTML;
    if (el.matches('option, .modal__body') || EN[k] == null) return;
    const box = document.createElement('span'); box.className = 'i18n';
    for (const [l, d] of [['fr', FR], ['en', EN]]) { const s = document.createElement('span'); s.lang = l; s.innerHTML = d[k]; box.append(s); }
    el.replaceChildren(box);
  });
  let lang = 'fr';
  function setLang(l) {
    lang = l === 'en' ? 'en' : 'fr';
    const dict = lang === 'en' ? EN : FR;
    i18nEls.forEach(el => { if (el.querySelector(':scope > .i18n')) return; const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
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

})();
