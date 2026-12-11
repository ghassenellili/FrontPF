/**
 * Pirate Fish Aquaculture — Hanchia-Style Animated Experience Engine
 * - Fullscreen Hero Slider with Ken Burns & progress bars
 * - Underwater Ocean Bubbles Canvas animation
 * - Scroll-triggered Reveal animations & Animated Counters
 * - Interactive Product Filter, Caliber Picker & B2B Cart Drawer
 * - Lightbox Gallery & 4-Language Switcher (FR / EN / IT / AR)
 */

const CALIBER_SIM_DATA = {
  '200-300g': {
    segment: 'Portion Légère • Restauration & Détail',
    box6: '20 à 30 poissons / caisse 6 kg',
    box10: '33 à 50 poissons / caisse 10 kg'
  },
  '300-400g': {
    segment: 'Standard Portion • Restauration, GMS & Export',
    box6: '15 à 20 poissons / caisse 6 kg',
    box10: '25 à 33 poissons / caisse 10 kg'
  },
  '400-600g': {
    segment: 'Calibre Gastronomique • Export Méditerranée',
    box6: '10 à 15 poissons / caisse 6 kg',
    box10: '16 à 25 poissons / caisse 10 kg'
  },
  '600-800g': {
    segment: 'Haute Restauration & Filetage Premium',
    box6: '8 à 10 poissons / caisse 6 kg',
    box10: '12 à 16 poissons / caisse 10 kg'
  },
  '800-1000g': {
    segment: 'Pièce Prestige • Hôtellerie 5* & Croûte de Sel',
    box6: '6 à 7 poissons / caisse 6 kg',
    box10: '10 à 12 poissons / caisse 10 kg'
  },
  '1000g+': {
    segment: 'Calibre Royal (+1 kg) • Étoilés & Importateurs',
    box6: '4 à 6 poissons / caisse 6 kg',
    box10: '7 à 10 poissons / caisse 10 kg'
  }
};

const I18N = {
  fr: {
    'nav.subtitle': 'AQUACULTURE OFFSHORE • TUNISIE',
    'nav.home': 'Accueil',
    'nav.story': 'Historique & Ferme',
    'nav.products': 'Nos Produits',
    'nav.quality': 'Aquaculture & Qualité',
    'nav.export': 'We Export Fresh',
    'nav.gallery': 'Galerie',
    'nav.contact': 'Contact & Devis',
    'nav.orderBox': 'Panier Devis',
    'nav.cta': 'Commander / Export',
    'slide1.kicker': 'PIRATE FISH AQUACULTURE • TÉBOULBA, TUNISIE',
    'slide1.title': 'L’Excellence de l’Aquaculture au-delà des Horizons de la Méditerranée',
    'slide1.desc':
      'Au large de Téboulba (Zone Fadhline), nos 45 hectares de cages flottantes en mer ouverte bénéficient de courants marins continus et modérés, offrant une oxygénation naturelle 24h/24 et une qualité de chair incomparable.',
    'slide2.kicker': 'WE EXPORT FRESH • LOGISTIQUE 7J/7',
    'slide2.title': 'Des Délices Méditerranéens Fraîchement Livrés à Travers le Monde',
    'slide2.desc':
      'Loup de mer (Dicentrarchus labrax) et Daurade royale (Sparus aurata) : pêchés à l’aube, triés par calibre dans notre complexe frigorifique et expédiés le jour même vers nos clients en Tunisie et à l’international.',
    'slide3.kicker': 'TRAÇABILITÉ & CONTRÔLE ZOO-SANITAIRE',
    'slide3.title': '35 Ans de Savoir-Faire Maritime & Une Maîtrise Sanitaire Absolue',
    'story.tag': 'NOTRE HISTOIRE & SITE D’ÉLEVAGE',
    'story.title': 'Née de la Passion de la Mer, Élevée au Large de Téboulba',
    'products.tag': 'GAMME MÉDITERRANÉENNE & BOUTIQUE B2B',
    'products.title': 'Nos Produits de la Mer Fraîchement Pêchés',
    'quality.tag': 'AQUACULTURE DURABLE & EXIGENCES ZOO-SANITAIRES',
    'quality.title': 'Un Cycle d’Élevage Rigoureusement Contrôlé 365 Jours/An',
    'export.tag': 'WE EXPORT FRESH • LOGISTIQUE 7J/7',
    'export.title': 'Pêché, Préparé et Expédié le Jour Même en Tunisie & à l’International',
    'contact.tag': 'SERVICE COMMERCIAL & EXPORT B2B',
    'contact.title': 'Contactez Pirate Fish Aquaculture ou Demandez un Devis'
  },
  en: {
    'nav.subtitle': 'OFFSHORE AQUACULTURE • TUNISIA',
    'nav.home': 'Home',
    'nav.story': 'History & Farm',
    'nav.products': 'Our Products',
    'nav.quality': 'Quality & Biosecurity',
    'nav.export': 'We Export Fresh',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact & Quote',
    'nav.orderBox': 'Quote Basket',
    'nav.cta': 'Order / Export',
    'slide1.kicker': 'PIRATE FISH AQUACULTURE • TÉBOULBA, TUNISIA',
    'slide1.title': 'Aquaculture Excellence Beyond the Horizons of the Mediterranean',
    'slide1.desc':
      'Off the coast of Téboulba (Zone Fadhline), our 45 hectares of open-sea floating cages benefit from continuous moderate marine currents, delivering 24/7 natural oxygenation and unmatched flesh firmness.',
    'slide2.kicker': 'WE EXPORT FRESH • 7/7 LOGISTICS',
    'slide2.title': 'Mediterranean Delicacies Freshly Delivered Across the World',
    'slide2.desc':
      'European Seabass (Dicentrarchus labrax) and Gilthead Seabream (Sparus aurata): harvested at dawn, graded in our cold-chain complex, and shipped the very same day to domestic and international buyers.',
    'slide3.kicker': 'TRACEABILITY & ZOO-SANITARY CONTROL',
    'slide3.title': '35 Years of Maritime Expertise & Total Sanitary Mastery',
    'story.tag': 'OUR HERITAGE & OFFSHORE FARM',
    'story.title': 'Born from Maritime Passion, Raised Off the Coast of Téboulba',
    'products.tag': 'MEDITERRANEAN RANGE & B2B STOREFRONT',
    'products.title': 'Our Freshly Harvested Mediterranean Seafood',
    'quality.tag': 'SUSTAINABLE AQUACULTURE & BIOSECURITY',
    'quality.title': 'A Strictly Monitored Open-Sea Cycle 365 Days a Year',
    'export.tag': 'WE EXPORT FRESH • 7/7 LOGISTICS',
    'export.title': 'Harvested, Packed and Dispatched the Same Day Locally & Globally',
    'contact.tag': 'COMMERCIAL & B2B EXPORT DESK',
    'contact.title': 'Contact Pirate Fish Aquaculture or Request a Quotation'
  },
  it: {
    'nav.subtitle': 'ACQUACOLTURA OFFSHORE • TUNISIA',
    'nav.home': 'Home',
    'nav.story': 'Storia & Allevamento',
    'nav.products': 'I Nostri Prodotti',
    'nav.quality': 'Qualità & Ambiente',
    'nav.export': 'We Export Fresh',
    'nav.gallery': 'Galleria',
    'nav.contact': 'Contatti & Preventivo',
    'nav.orderBox': 'Carrello B2B',
    'nav.cta': 'Ordina / Export',
    'slide1.kicker': 'PIRATE FISH AQUACULTURE • TÉBOULBA, TUNISIA',
    'slide1.title': 'L’Eccellenza dell’Acquacoltura Oltre gli Orizzonti del Mediterraneo',
    'slide1.desc':
      'Al largo di Téboulba (Zona Fadhline), i nostri 45 ettari di gabbie galleggianti in mare aperto beneficiano di correnti continue e moderate (2.500 tonnellate/anno).',
    'slide2.kicker': 'WE EXPORT FRESH • LOGISTICA 7G/7',
    'slide2.title': 'Delizie del Mediterraneo Consegnate Fresche in Tutto il Mondo',
    'slide2.desc':
      'Branzino / Spigola (Dicentrarchus labrax) e Orata (Sparus aurata) pescati, selezionati per calibro e spediti lo stesso giorno.',
    'slide3.kicker': 'TRACCIABILITÀ & CONTROLLO ZOO-SANITARIO',
    'slide3.title': '35 Anni di Esperienza Marittima & Sicurezza Sanitaria Totale',
    'story.tag': 'LA NOSTRA STORIA & ALLEVAMENTO OFFSHORE',
    'story.title': 'Nata dalla Passione per il Mare, Allevata al Largo di Téboulba',
    'products.tag': 'GAMMA MEDITERRANEA & CATALOGO B2B',
    'products.title': 'Branzino e Orata Freschi di Giornata',
    'quality.tag': 'ACQUACOLTURA SOSTENIBILE & QUALITÀ',
    'quality.title': 'Un Ciclo Produttivo Controllato 365 Giorni l’Anno',
    'export.tag': 'WE EXPORT FRESH • LOGISTICA 7G/7',
    'export.title': 'Pescato, Confezionato e Spedito in Giornata in Tunisia & all’Estero',
    'contact.tag': 'UFFICIO COMMERCIALE & EXPORT',
    'contact.title': 'Contatta Pirate Fish Aquaculture o Richiedi un Preventivo'
  },
  ar: {
    'nav.subtitle': 'تربية الأحياء المائية بالبحر المفتوح • تونس',
    'nav.home': 'الرئيسية',
    'nav.story': 'تاريخنا والمزرعة',
    'nav.products': 'منتجاتنا البحرية',
    'nav.quality': 'الجودة والرقابة الصحية',
    'nav.export': 'التصدير والتوزيع 7/7',
    'nav.gallery': 'معرض الصور',
    'nav.contact': 'اتصل بنا / طلب سعر',
    'nav.orderBox': 'سلة الطلبية',
    'nav.cta': 'اطلب الآن / تصدير',
    'slide1.kicker': 'PIRATE FISH AQUACULTURE • طبلبة، المنستير',
    'slide1.title': 'التميّز في تربية الأحياء المائية وراء آفاق البحر الأبيض المتوسط',
    'slide1.desc':
      'في عرض بحر طبلبة (منطقة فاضلين)، تمتد مزرعتنا البحرية على مساحة 45 هكتاراً في مياه ذات تيارات مستمرة ومعتدلة بطاقة إنتاجية تبلغ 2500 طن سنوياً.',
    'slide2.kicker': 'WE EXPORT FRESH • توزيع 7/7 أيام',
    'slide2.title': 'أجود أسماك القاروص والورقة الملكية طازجة إلى كافة أنحاء العالم',
    'slide2.desc':
      'يُصطاد السمك ويُفرز في مركبنا التبريدي حسب الأحجام المطلوبة ويُسلّم في نفس اليوم لتجار الجملة والمطاعم والتصدير.',
    'slide3.kicker': 'تتبع دقيق ورقابة صحية يومية',
    'slide3.title': 'أكثر من 35 عاماً من الخبرة البحرية والجودة المعتمدة',
    'story.tag': 'تاريخنا وموقعنا البحري',
    'story.title': 'خبرة بحرية منذ 1990 وريادة في الأقفاص العائمة منذ 2010',
    'products.tag': 'منتجات البحر المتوسط وفضاء الطلبات',
    'products.title': 'منتجاتنا الطازجة من القاروص والورقة الملكية',
    'quality.tag': 'تربية مستدامة ورقابة صحية صارمة',
    'quality.title': 'متابعة يومية دقيقة من المفرخة (3-5 غ) إلى التسليم',
    'export.tag': 'WE EXPORT FRESH • لوجستيك 7/7',
    'export.title': 'صيد وفرز وتعليب وتسليم في نفس اليوم بتونس والخارج',
    'contact.tag': 'مصلحة المبيعات والتصدير B2B',
    'contact.title': 'تواصل مع Pirate Fish Aquaculture أو اطلب عرض سعر'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader dismiss
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader?.classList.add('hidden'), 450);
  });
  setTimeout(() => preloader?.classList.add('hidden'), 1200);

  // Set current year
  const yearSpan = document.getElementById('yearSpan');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // 2. Scroll Progress & Sticky Navbar
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
    }
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollTop > 40);
    }
  });

  // Mobile Menu & Bootstrap Dropdown Filter Triggers
  document.querySelectorAll('[data-filter-trigger]').forEach((item) => {
    item.addEventListener('click', () => {
      const targetFilter = item.getAttribute('data-filter-trigger');
      const filterBtn = document.querySelector(`.pf-btn[data-filter="${targetFilter}"]`);
      if (filterBtn) filterBtn.click();
    });
  });

  // ScrollSpy for Bootstrap Pro Navbar links
  const navLinks = document.querySelectorAll('.pro-nav-link');
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 180;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  });

  // 3. Fullscreen Hero Slider with Auto-Play
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.s-dot');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  let currentSlide = 0;
  let slideTimer = null;

  function goToSlide(index) {
    slides.forEach((s) => s.classList.remove('active'));
    dots.forEach((d) => d.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide]?.classList.add('active');
    dots[currentSlide]?.classList.add('active');
  }

  function startAutoSlide() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6500);
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.go, 10));
      startAutoSlide();
    });
  });

  prevBtn?.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    startAutoSlide();
  });

  nextBtn?.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    startAutoSlide();
  });

  startAutoSlide();

  // 4. Underwater Ocean Bubbles Canvas Animation
  const canvas = document.getElementById('oceanCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let bubbles = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    }

    function initBubbles() {
      bubbles = Array.from({ length: 28 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3.2 + 1,
        speedY: Math.random() * 0.55 + 0.2,
        drift: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.45 + 0.15
      }));
    }

    function drawBubbles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      bubbles.forEach((b) => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha + 0.15})`;
        ctx.fill();
        b.y -= b.speedY;
        b.x += b.drift;
        if (b.y < -10) {
          b.y = canvas.height + 10;
          b.x = Math.random() * canvas.width;
        }
      });
      requestAnimationFrame(drawBubbles);
    }

    resizeCanvas();
    initBubbles();
    drawBubbles();
    window.addEventListener('resize', resizeCanvas);
  }

  // 5. Scroll Reveal & Animated Counters (IntersectionObserver)
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.14 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const counterEls = document.querySelectorAll('.counter-num');
  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10) || 0;
        const duration = 1600;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current.toLocaleString('fr-FR');
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = target.toLocaleString('fr-FR');
          }
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );
  counterEls.forEach((el) => counterObserver.observe(el));

  // 6. Story Tabs
  const storyTabs = document.querySelectorAll('.st-tab');
  storyTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      storyTabs.forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.story-tab-content').forEach((c) => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`st-${tab.dataset.st}`)?.classList.add('active');
    });
  });

  // 7. Product Filter Tabs
  const pfBtns = document.querySelectorAll('.pf-btn');
  const prodCards = document.querySelectorAll('.prod-card');
  pfBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      pfBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      prodCards.forEach((card) => {
        const cats = card.dataset.category || '';
        const show = filter === 'all' || cats.includes(filter);
        card.style.display = show ? 'flex' : 'none';
      });
    });
  });

  // Caliber pill selection inside product cards
  document.querySelectorAll('.cal-pills').forEach((group) => {
    group.querySelectorAll('.cal-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        group.querySelectorAll('.cal-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });
  });

  // Caliber Simulator Bar
  const csTabs = document.querySelectorAll('.cs-tab');
  const csSegment = document.getElementById('csSegment');
  const csBox6 = document.getElementById('csBox6');
  const csBox10 = document.getElementById('csBox10');

  csTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      csTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const data = CALIBER_SIM_DATA[tab.dataset.cal];
      if (data && csSegment && csBox6 && csBox10) {
        csSegment.textContent = data.segment;
        csBox6.textContent = data.box6;
        csBox10.textContent = data.box10;
      }
    });
  });

  // 8. Interactive B2B Order Basket Drawer
  let cartItems = [
    { name: 'Loup de Mer Entier', caliber: '300-400g', box: 'Caisse PSE 6 kg' }
  ];

  const orderDrawer = document.getElementById('orderDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const openDrawerBtn = document.getElementById('openDrawerBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const drawerItemsList = document.getElementById('drawerItemsList');
  const cartCountBadge = document.getElementById('cartCountBadge');
  const applyCartToFormBtn = document.getElementById('applyCartToFormBtn');

  function openDrawer() {
    orderDrawer?.classList.add('open');
    if (drawerBackdrop) drawerBackdrop.hidden = false;
  }

  function closeDrawer() {
    orderDrawer?.classList.remove('open');
    if (drawerBackdrop) drawerBackdrop.hidden = true;
  }

  function renderCart() {
    if (cartCountBadge) cartCountBadge.textContent = String(cartItems.length);
    if (!drawerItemsList) return;
    if (cartItems.length === 0) {
      drawerItemsList.innerHTML = `<p style="color:#94a3b8;font-size:0.9rem;">Votre panier de cotation est vide. Cliquez sur "Ajouter au Panier Devis" sur nos produits.</p>`;
      return;
    }
    drawerItemsList.innerHTML = cartItems
      .map(
        (item, idx) => `
        <div class="drawer-item">
          <div>
            <strong>${item.name}</strong>
            <span>Calibre ${item.caliber} • ${item.box}</span>
          </div>
          <button type="button" class="drawer-remove" data-rm="${idx}" aria-label="Retirer">✕</button>
        </div>
      `
      )
      .join('');

    drawerItemsList.querySelectorAll('.drawer-remove').forEach((btn) => {
      btn.addEventListener('click', () => {
        cartItems.splice(parseInt(btn.dataset.rm, 10), 1);
        renderCart();
      });
    });
  }

  openDrawerBtn?.addEventListener('click', openDrawer);
  closeDrawerBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);

  document.querySelectorAll('.btn-add-order').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name || 'Poisson Pirate Fish';
      const ref = btn.dataset.prodRef;
      const activePill = document.querySelector(`.cal-pills[data-prod-id="${ref}"] .cal-pill.active`);
      const caliber = activePill ? activePill.dataset.cal : '300-400g';
      cartItems.push({ name, caliber, box: 'Caisse PSE 6 kg / 10 kg' });
      renderCart();
      openDrawer();
    });
  });

  applyCartToFormBtn?.addEventListener('click', () => {
    const fNotes = document.getElementById('fNotes');
    if (fNotes && cartItems.length > 0) {
      fNotes.value =
        'Sélection Panier B2B :\n' +
        cartItems.map((i) => `- ${i.name} (Calibre ${i.caliber})`).join('\n');
    }
    closeDrawer();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  });

  renderCart();

  // 9. Gallery Lightbox
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.dataset.lightbox;
      const cap = item.dataset.caption || '';
      if (lightboxModal && lightboxImg && src) {
        lightboxImg.src = src;
        if (lightboxCaption) lightboxCaption.textContent = cap;
        lightboxModal.hidden = false;
      }
    });
  });

  lightboxClose?.addEventListener('click', () => {
    if (lightboxModal) lightboxModal.hidden = true;
  });
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.hidden = true;
  });

  // 10. B2B Quote Form Live Calculator
  const fSpecies = document.getElementById('fSpecies');
  const fCaliber = document.getElementById('fCaliber');
  const fBox = document.getElementById('fBox');
  const fVolume = document.getElementById('fVolume');
  const fsCalculatedText = document.getElementById('fsCalculatedText');

  function updateFormSummary() {
    if (!fSpecies || !fCaliber || !fBox || !fVolume || !fsCalculatedText) return;
    const vol = Math.max(50, parseInt(fVolume.value, 10) || 500);
    const boxKg = fBox.value.includes('10') ? 10 : 6;
    const boxes = Math.ceil(vol / boxKg);
    fsCalculatedText.textContent = `${fSpecies.value} • Calibre ${fCaliber.value} • ${vol.toLocaleString('fr-FR')} kg (~${boxes} caisses de ${boxKg} kg)`;
  }

  [fSpecies, fCaliber, fBox, fVolume].forEach((el) => {
    el?.addEventListener('change', updateFormSummary);
    el?.addEventListener('input', updateFormSummary);
  });
  updateFormSummary();

  const b2bForm = document.getElementById('b2bForm');
  const copyOrderBtn = document.getElementById('copyOrderBtn');
  const formStatusMsg = document.getElementById('formStatusMsg');

  function formatOrderSummary() {
    const company = document.getElementById('fCompany')?.value || '';
    const profile = document.getElementById('fProfile')?.value || '';
    const name = document.getElementById('fName')?.value || '';
    const email = document.getElementById('fEmail')?.value || '';
    const phone = document.getElementById('fPhone')?.value || '';
    const dest = document.getElementById('fDestination')?.value || '';
    const freq = document.getElementById('fFreq')?.value || '';
    const notes = document.getElementById('fNotes')?.value || '';

    return [
      'DEMANDE DE COTATION B2B — PIRATE FISH AQUACULTURE',
      `Société : ${company} (${profile})`,
      `Contact : ${name} | Email : ${email} | Tél : ${phone}`,
      `Configuration : ${fsCalculatedText?.textContent || ''}`,
      `Destination : ${dest} | Fréquence : ${freq}`,
      `Détails : ${notes}`
    ].join('\n');
  }

  b2bForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!b2bForm.checkValidity()) {
      b2bForm.reportValidity();
      return;
    }

    const payload = {
      company: document.getElementById('fCompany')?.value || '',
      profile: document.getElementById('fProfile')?.value || '',
      name: document.getElementById('fName')?.value || '',
      email: document.getElementById('fEmail')?.value || '',
      phone: document.getElementById('fPhone')?.value || '',
      species: fSpecies?.value || '',
      caliber: fCaliber?.value || '',
      box: fBox?.value || '',
      volume: fVolume?.value || '500',
      destination: document.getElementById('fDestination')?.value || '',
      frequency: document.getElementById('fFreq')?.value || '',
      notes: document.getElementById('fNotes')?.value || '',
      summary: fsCalculatedText?.textContent || ''
    };

    const submitBtn = b2bForm.querySelector('button[type="submit"]');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Envoi en cours vers contact@piratefish.com.tn...</span>`;
    }

    if (formStatusMsg) {
      formStatusMsg.hidden = false;
      formStatusMsg.innerHTML = `⏳ Transmission automatique de votre demande à <strong>contact@piratefish.com.tn</strong>...`;
    }

    let sentDirectly = false;

    // 1. Try native PHP backend first (when hosted on piratefish.com.tn cPanel/PHP server)
    if (window.location.protocol.startsWith('http')) {
      try {
        const phpRes = await fetch('send-mail.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        if (phpRes.ok) {
          const phpData = await phpRes.json();
          if (phpData && phpData.success) {
            sentDirectly = true;
          }
        }
      } catch {
        // Fallback to FormSubmit AJAX below
      }
    }

    // 2. Try FormSubmit.co AJAX endpoint for direct browser-to-email delivery
    if (!sentDirectly) {
      try {
        const fsRes = await fetch('https://formsubmit.co/ajax/contact@piratefish.com.tn', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            _subject: `Nouvelle Demande de Devis B2B — ${payload.company} (${payload.species})`,
            _template: 'table',
            _replyto: payload.email,
            Societe: payload.company,
            Activite: payload.profile,
            Contact: payload.name,
            Email: payload.email,
            Telephone: payload.phone,
            Produit: payload.species,
            Calibre: payload.caliber,
            Conditionnement: payload.box,
            Quantite_kg: payload.volume,
            Estimation_Caisses: payload.summary,
            Destination: payload.destination,
            Frequence: payload.frequency,
            Details_Commande: payload.notes || 'Aucune remarque supplémentaire'
          })
        });
        if (fsRes.ok) {
          sentDirectly = true;
        }
      } catch {
        sentDirectly = false;
      }
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
    }

    const summary = formatOrderSummary();
    const subject = encodeURIComponent(`Demande de Cotation B2B — ${payload.company} — Pirate Fish Aquaculture`);
    const mailtoHref = `mailto:contact@piratefish.com.tn?subject=${subject}&body=${encodeURIComponent(summary)}`;

    if (sentDirectly) {
      if (formStatusMsg) {
        formStatusMsg.hidden = false;
        formStatusMsg.innerHTML = `
          <strong>✓ Votre demande de devis a été envoyée avec succès à <code>contact@piratefish.com.tn</code> !</strong><br/>
          Notre service commercial vous répondra dans les plus brefs délais.
          <div style="margin-top:8px;font-size:0.84rem;">
            <a href="${mailtoHref}" style="color:#0c578f;text-decoration:underline;font-weight:700;">
              📩 Cliquez ici si vous souhaitez aussi conserver une copie dans votre messagerie (Outlook / Gmail)
            </a>
          </div>
        `;
      }
      b2bForm.reset();
      updateFormSummary();
    } else {
      // Fallback if offline: open default email client
      window.location.href = mailtoHref;
      if (formStatusMsg) {
        formStatusMsg.hidden = false;
        formStatusMsg.innerHTML = `
          <strong>✓ Demande prête !</strong> Votre application de messagerie s'ouvre avec le devis pré-rempli pour <code>contact@piratefish.com.tn</code>.
        `;
      }
    }
  });

  copyOrderBtn?.addEventListener('click', async () => {
    const summary = formatOrderSummary();
    try {
      await navigator.clipboard.writeText(summary);
      if (formStatusMsg) {
        formStatusMsg.hidden = false;
        formStatusMsg.textContent = '✓ Récapitulatif copié dans le presse-papiers !';
      }
    } catch {
      if (formStatusMsg) {
        formStatusMsg.hidden = false;
        formStatusMsg.textContent = summary;
      }
    }
  });

  // 11. Multilingual Engine (FR / EN / IT / AR)
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      langBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const lang = btn.dataset.lang;
      const dict = I18N[lang] || I18N.fr;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
      });
    });
  });
});
