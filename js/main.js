/* Portafolio · Christian Lesmo */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function icon(name) {
    return '<svg class="ic" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* =====================================================
     DATOS
     ===================================================== */
  var PROJECTS = [
    {
      id: 'tigo', icon: 'swap', cats: ['pagos', 'banca'],
      title: 'Integración con billetera Tigo',
      meta: 'ITTI · 2023 – Actualidad',
      short: 'Interoperabilidad entre el Core bancario Ueno y la billetera Tigo Money, con soluciones como Tigo Desborde y conciliación de saldos y movimientos.',
      lead: 'Servicios de interoperabilidad que conectan el Core bancario Ueno con la billetera digital Tigo Money, permitiendo operar entre ambas plataformas con control y trazabilidad.',
      points: [
        'Desarrollo e integración de servicios de interoperabilidad entre el Core bancario Ueno y Tigo Money.',
        'Soluciones vinculadas como Tigo Desborde y servicios de Tigo Cash.',
        'Procesos y reportes de conciliación de saldos, movimientos y cuentas de billeteras Tigo Money.',
        'Seguimiento y control de las operaciones entre ambas plataformas.',
        'Servicios de consulta de movimientos expuestos como APIs REST y microservicios.',
        'Desarrollo con Java y GeneXus, mensajería con AWS SQS y persistencia en PostgreSQL, sobre infraestructura AWS.'
      ],
      flow: ['Core bancario Ueno', 'APIs REST / Microservicios', 'Tigo Money', 'Conciliación y reportes'],
      tags: ['Java', 'GeneXus', 'AWS', 'SQS', 'PostgreSQL']
    },
    {
      id: 'activities', icon: 'card', cats: ['banca', 'cloud'],
      title: 'API Activities: movimientos bancarios',
      meta: 'ITTI · 2023 – Actualidad',
      short: 'API que muestra los movimientos de cuentas de ahorro, tarjetas, cuentas corrientes y cambios de divisas, con caché, circuit breaker y consultas optimizadas.',
      lead: 'API de consulta de movimientos bancarios (activities) para múltiples productos, pensada para responder rápido y mantenerse estable bajo carga.',
      points: [
        'Expone los movimientos de cuentas de ahorro, tarjetas, cuentas corrientes y operaciones de cambio de divisas.',
        'Desarrollo con Kotlin y Java, desplegado en AWS.',
        'Redis como caché para reducir la latencia y la carga sobre la base de datos.',
        'Circuit breaker para aislar fallos de dependencias y proteger la disponibilidad del servicio.',
        'Mejoras en las consultas sobre Oracle: índices y optimización de queries, entre otras técnicas.'
      ],
      flow: ['Cuentas · Tarjetas · Divisas', 'API Activities (Kotlin / Java)', 'Redis cache + Circuit breaker', 'Oracle'],
      tags: ['Kotlin', 'Java', 'Oracle', 'AWS', 'Redis', 'Circuit breaker', 'Índices y tuning de queries']
    },
    {
      id: 'ips', icon: 'users', cats: ['pagos', 'banca'],
      title: 'Pago de haberes jubilatorios IPS',
      meta: 'ITTI · 2023 – Actualidad',
      short: 'Participación en proyectos de pagos jubilatorios del IPS sobre plataformas bancarias y servicios financieros.',
      lead: 'Participación en el desarrollo de procesos de pago de haberes jubilatorios del Instituto de Previsión Social (IPS), un servicio de alto impacto social que requiere precisión y confiabilidad.',
      points: [
        'Participación en proyectos de pagos jubilatorios del IPS.',
        'Procesos de pagos y conciliación financiera sobre plataformas bancarias.',
        'Diseño y desarrollo de APIs REST y microservicios para procesos financieros.',
        'Despliegue con pipelines CI/CD (GitHub Actions) en entornos AWS.',
        'Desarrollo con Java y Kafka, almacenamiento en AWS S3 y base de datos Db2.'
      ],
      flow: ['IPS', 'Plataforma bancaria', 'Procesamiento de pagos', 'Conciliación'],
      tags: ['Java', 'Kafka', 'AWS', 'S3', 'CI/CD', 'GitHub Actions', 'Db2']
    },
    {
      id: 'spi', icon: 'zap', cats: ['pagos', 'banca'],
      title: 'Integración con SPI del BCP',
      meta: 'Visión Banco · 2015 – 2023',
      short: 'Desarrollo e integración de transferencias bancarias mediante el Sistema de Pagos Instantáneos (SPI) del Banco Central del Paraguay.',
      lead: 'Integración de la plataforma bancaria con el sistema SPI del BCP para habilitar transferencias bancarias interbancarias.',
      points: [
        'Participación en el desarrollo e integración de transferencias bancarias mediante el sistema SPI.',
        'Desarrollo con Java y Kafka sobre el core bancario (GeneXus y Db2).',
        'Firma digital de los mensajes XML de la integración (pacs.008, pacs.002, camt.010, entre otros).',
        'Observabilidad y análisis de logs con Kibana y Elasticsearch.',
        'Análisis de requerimientos, documentación técnica y diseño de la solución.'
      ],
      flow: ['Canales del banco', 'Core bancario', 'Integración SPI', 'BCP'],
      tags: ['Java', 'Kafka', 'Firma Digital', 'XML pacs / camt', 'Kibana', 'Db2', 'GeneXus']
    },
    {
      id: 'mobile', icon: 'phone-app', cats: ['mobile', 'banca'],
      title: 'Aplicación Móvil de Visión Banco',
      meta: 'Visión Banco · 2015 – 2023',
      short: 'Desarrollo y mantenimiento de Visión Mobile: transferencias y descarga de extractos para los clientes del banco.',
      lead: 'Evolución y mantenimiento de la aplicación Visión Mobile, el canal móvil del banco para operaciones de sus clientes.',
      points: [
        'Desarrollo y mantenimiento de funcionalidades de Visión Mobile.',
        'Transferencias bancarias desde la app.',
        'Descarga de extractos.',
        'Servicios backend con Java y desarrollo Android con Kotlin.',
        'Observabilidad con Kibana y Elasticsearch.'
      ],
      flow: ['App Visión Mobile', 'APIs del banco', 'Core bancario'],
      tags: ['Java', 'Kotlin', 'Android']
    },
    {
      id: 'mt940', icon: 'file', cats: ['banca', 'pagos'],
      title: 'Extractos Bancarios MT940',
      meta: 'ITTI · 2023 – Actualidad',
      short: 'Procesamiento de extractos bancarios MT940, con firma digital de cada extracto y envío por mensajería SWIFT.',
      lead: 'Procesamiento de extractos bancarios en formato estándar MT940: se firman digitalmente y se envían por mensajería SWIFT, además de servicios para consultar movimientos de cuentas.',
      points: [
        'Procesamiento de extractos bancarios MT940.',
        'Servicios de consulta de movimientos.',
        'Reportes y procesos de conciliación de saldos y movimientos.',
        'Diseño de APIs REST y microservicios para servicios financieros.',
        'Firma digital de los extractos antes de enviarlos.',
        'Envío de los extractos firmados por mensajería SWIFT.',
        'Integración con Apache Camel y desarrollo en Java.',
        'Seguridad aplicando OWASP.'
      ],
      flow: ['Extracto MT940', 'Procesamiento', 'Firma digital', 'Envío por mensajería SWIFT'],
      tags: ['SWIFT', 'Mensajería', 'Java', 'Apache Camel', 'Firma Digital', 'OWASP']
    },
    {
      id: 'cloud', icon: 'cloud', cats: ['cloud'],
      title: 'Modernización y migración a cloud AWS',
      meta: 'ITTI · 2023 – Actualidad',
      short: 'De GeneXus y AS/400 a Java, Spring Boot, PostgreSQL y Oracle, con CI/CD y despliegues en AWS con Docker y Kubernetes.',
      lead: 'Modernización de sistemas legacy: migración de aplicaciones, datos y despliegues hacia una arquitectura de microservicios en la nube.',
      points: [
        'Análisis, diseño y migración de aplicaciones GeneXus hacia Java y Spring Boot.',
        'Migración de estructuras y procesos de datos de IBM AS/400 hacia PostgreSQL y Oracle.',
        'Pipelines CI/CD con GitHub Actions.',
        'Despliegues en AWS (S3, SQS) mediante Docker y Kubernetes, con nullplatform.',
        'Seguridad de las aplicaciones con Checkmarx y calidad del código con SonarQube.',
        'Liderazgo técnico y acompañamiento del equipo.'
      ],
      flow: ['GeneXus / AS400', 'Java + Spring Boot', 'PostgreSQL / Oracle', 'Docker + Kubernetes en AWS'],
      tags: ['AWS', 'S3', 'SQS', 'PostgreSQL', 'nullplatform', 'CI/CD', 'GitHub Actions', 'Docker', 'Checkmarx', 'SonarQube']
    },
    {
      id: 'owasp', icon: 'shield', cats: ['seguridad'],
      title: 'Seguridad de las aplicaciones aplicando OWASP',
      meta: 'Visión Banco e ITTI · Práctica continua',
      short: 'APIs y aplicaciones financieras diseñadas con OWASP Top 10: autenticación, autorización y desarrollo seguro, respaldado por formación específica.',
      lead: 'La seguridad es parte del diseño: aplico las recomendaciones de OWASP Top 10 en el desarrollo de APIs REST y microservicios financieros.',
      points: [
        'Desarrollo de APIs y microservicios aplicando el OWASP Top 10.',
        'Autenticación y autorización con JWT y OAuth sobre Spring.',
        'Formación: Desarrollo Seguro de APIs basado en OWASP Top Ten (ISG Api, 2022).',
        'Formación: Seguridad en tu API REST con Spring Boot (OpenWebinars, 2021).',
        'Formación: Autenticación, autorización y aspectos de seguridad en aplicaciones web (Educación IT, 2021).'
      ],
      flow: ['Diseño seguro', 'Autenticación y autorización', 'Validación y control de acceso', 'Observabilidad'],
      tags: ['OWASP Top 10', 'Spring Security', 'JWT', 'OAuth']
    }
  ];

  // [nombre, detalle, esDeUsoFrecuente]
  var STACK = {
    'Backend y APIs': [
      ['Java', 'Spring Framework / Spring Boot', 1], ['Kotlin', 'Backend y Android', 1],
      ['Microservicios', 'Diseño de APIs REST', 1], ['Apache Camel', 'Integración'],
      ['JavaScript', 'Node.js · Express']
    ],
    'Seguridad y calidad': [
      ['Top OWASP', 'Desarrollo seguro', 1], ['Checkmarx', 'Seguridad de aplicaciones'],
      ['SonarQube', 'Calidad de código'], ['Firma Digital', 'Mensajes XML y extractos MT940']
    ],
    'Datos y mensajería': [
      ['Oracle', 'SQL y optimización de queries', 1], ['PostgreSQL', 'SQL', 1], ['Redis', 'Caché', 1],
      ['Apache Kafka', 'Mensajería / eventos', 1], ['Db2', 'SQL'], ['SQL Server', 'SQL'],
      ['Microsoft Excel', 'Análisis y reportes'], ['AWS SQS', 'Colas de mensajes'],
      ['SWIFT', 'Mensajería financiera (MT940)'], ['SQL y NoSQL', 'Diseño de bases de datos']
    ],
    'Cloud y DevOps': [
      ['AWS', 'Amazon Web Services', 1], ['Docker', 'Contenedores', 1], ['Kubernetes', 'Orquestación', 1],
      ['GitHub Actions', 'CI/CD', 1], ['AWS S3', 'Almacenamiento'], ['nullplatform', 'Plataforma de entrega'],
      ['Terraform', 'Infraestructura como código']
    ],
    'Observabilidad': [
      ['Kibana', 'Análisis de logs'], ['Elasticsearch', 'Búsqueda y logs'], ['New Relic', 'Monitoreo']
    ],
    'Mobile': [
      ['Android', 'Kotlin'], ['Flutter', 'Multiplataforma'], ['Swift', 'iOS']
    ],
    'Legacy y core': [
      ['GeneXus', 'Migración a Java'], ['AS/400', 'Migración a PostgreSQL / Oracle']
    ]
  };

  var CERTS = [
    ['Fundamentos de IA Generativa en AWS', 'AWS entrena Latam', 'Oct 2026', 'cloud'],
    ['Automatización de Pruebas UI WEB con Playwright', 'Whalemate', 'Nov 2025', 'calidad'],
    ['Taller de Infraestructura como Código con Terraform', 'Códigofacilito', 'Oct 2024', 'cloud'],
    ['Flutter Intermedio: Diseños profesionales y animaciones', 'Udemy', 'Oct 2024', 'mobile'],
    ['Scrum Foundation Professional Certificate (SFPC)', 'Certiprof', 'Sep 2024', 'gestion'],
    ['Digital Transformation with Google Cloud', 'Google Cloud', 'Ago 2024', 'cloud'],
    ['AWS Cloud Practitioner Essentials', 'AWS Training', 'Mar 2024', 'cloud'],
    ['Flutter: Riverpod providers con anotaciones', 'Devtalles', 'Mar 2024', 'mobile'],
    ['Flutter - Móvil: De cero a experto', 'Udemy', 'Mar 2024', 'mobile'],
    ['Desarrollo Seguro de APIs basado en el OWASP Top Ten 2019', 'ISG Api', 'May 2022', 'seguridad'],
    ['Seguridad en tu API REST con Spring Boot', 'OpenWebinars', 'Oct 2021', 'seguridad'],
    ['Autenticación, autorización y aspectos de seguridad en aplicaciones web', 'Educación IT', 'May 2021', 'seguridad'],
    ['Data Analysis using Python', 'IBM Developer Skills Network', 'May 2021', 'datos'],
    ['Python for Data Science', 'IBM Developer Skills Network', 'May 2021', 'datos'],
    ['Foundations of Project Management', 'Google', 'May 2021', 'gestion'],
    ['Project Initiation: Starting a Successful Project', 'Google', 'May 2021', 'gestion'],
    ['Initiating and Planning Projects', 'Universidad de California en Irvine', 'May 2021', 'gestion'],
    ['Participación en Cisco Live Cancún', 'Cisco Systems, Inc', 'Oct 2019', 'eventos'],
    ['Curso de Desarrollo de Apps Móviles', 'Google Activate', 'Nov 2018', 'mobile'],
    ['Disertante en el 1er Workshop Paraguayo de Interacción Universidad-Industria-Gobierno', 'Parque Tecnológico ITAIPU', 'Mar 2018', 'eventos']
  ];
  var CERT_CATS = {
    all: 'Todas', cloud: 'Cloud', seguridad: 'Seguridad', mobile: 'Mobile',
    calidad: 'Calidad', datos: 'Datos', gestion: 'Gestión', eventos: 'Eventos'
  };

  /* =====================================================
     TEMA
     ===================================================== */
  var root = document.documentElement;
  $('#themeToggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#2d343c' : '#f6f8f9');
    drawNetColors();
  });

  /* =====================================================
     NAVEGACIÓN
     ===================================================== */
  var nav = $('#nav'), burger = $('#burger'), navLinks = $('#navLinks');
  function closeMenu() {
    navLinks.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menú');
  }
  burger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  $$('a', navLinks).forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  var sections = $$('main section[id]');
  var links = $$('a[href^="#"]', navLinks);
  var progress = $('#progress'), toTop = $('#toTop');

  function onScroll() {
    var y = window.scrollY;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    nav.classList.toggle('is-scrolled', y > 8);
    toTop.classList.toggle('is-visible', y > 600);

    var current = '';
    var mark = y + window.innerHeight * 0.35;
    sections.forEach(function (s) { if (s.offsetTop <= mark) current = s.id; });
    links.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + current);
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
  onScroll();

  /* =====================================================
     TEXTO ANIMADO
     ===================================================== */
  var typedEl = $('#typed');
  var roles = [
    'Software Engineer Senior',
    'Integraciones financieras y de pagos',
    'Java · Spring Boot · Microservicios',
    'Modernización y cloud AWS',
    'Docente universitario'
  ];
  if (reduceMotion) {
    typedEl.textContent = roles[0];
  } else {
    var ri = 0, ci = 0, deleting = false;
    (function tick() {
      var word = roles[ri];
      ci += deleting ? -1 : 1;
      typedEl.textContent = word.slice(0, ci);
      var delay = deleting ? 28 : 65;
      if (!deleting && ci === word.length) { deleting = true; delay = 1700; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 350; }
      setTimeout(tick, delay);
    })();
  }

  /* =====================================================
     REVEAL + CONTADORES
     ===================================================== */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduceMotion) { el.textContent = target; return; }
    var start = null, dur = 1400;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Ajusta el contador de certificaciones al total real
  var projCounter = $('#stats .stat:nth-child(2) [data-count]');
  if (projCounter) projCounter.setAttribute('data-count', PROJECTS.length);
  var certCounter = $('#stats .stat:nth-child(3) [data-count]');
  if (certCounter) certCounter.setAttribute('data-count', CERTS.length);

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      $$('[data-count]', en.target).forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;

  function observe(el) {
    if (io) io.observe(el); else { el.classList.add('is-in'); $$('[data-count]', el).forEach(countUp); }
  }
  $$('.reveal').forEach(function (el, i) { el.style.setProperty('--d', ((i % 4) * 0.07) + 's'); observe(el); });
  var statsEl = $('#stats'); if (statsEl) observe(statsEl);

  /* =====================================================
     PROYECTOS
     ===================================================== */
  var projectsEl = $('#projects');
  function renderProjects(filter) {
    var list = PROJECTS.filter(function (p) { return filter === 'all' || p.cats.indexOf(filter) !== -1; });
    projectsEl.innerHTML = list.map(function (p, i) {
      return '<button type="button" class="project" data-id="' + p.id + '" style="animation-delay:' + (i * 60) + 'ms" aria-haspopup="dialog">' +
        '<div class="project__top"><span class="project__icon">' + icon(p.icon) + '</span><span class="project__num">' + String(PROJECTS.indexOf(p) + 1).padStart(2, '0') + '</span></div>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p class="project__meta">' + esc(p.meta) + '</p>' +
        '<p class="project__desc">' + esc(p.short) + '</p>' +
        '<div class="project__tags">' + p.tags.slice(0, 6).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<span class="project__more">Ver detalle ' + icon('arrow-ur') + '</span>' +
        '</button>';
    }).join('');
  }
  renderProjects('all');

  $('#projectFilters').addEventListener('click', function (e) {
    var b = e.target.closest('.filter'); if (!b) return;
    $$('.filter', this).forEach(function (x) { x.classList.toggle('is-active', x === b); });
    renderProjects(b.getAttribute('data-filter'));
  });

  // Brillo que sigue el cursor
  projectsEl.addEventListener('pointermove', function (e) {
    var card = e.target.closest('.project'); if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* ---------- Modal ---------- */
  var modal = $('#modal'), modalBody = $('#modalBody'), lastFocus = null;
  function openProject(id) {
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    lastFocus = document.activeElement;
    modalBody.innerHTML =
      '<button type="button" class="icon-btn modal__close" aria-label="Cerrar">' + icon('x') + '</button>' +
      '<div class="modal__head"><span class="project__icon">' + icon(p.icon) + '</span><div><h3 id="mTitle">' + esc(p.title) + '</h3><p class="modal__meta">' + esc(p.meta) + '</p></div></div>' +
      '<p class="modal__lead">' + esc(p.lead) + '</p>' +
      '<h4>Flujo de la solución</h4>' +
      '<div class="flow">' + p.flow.map(function (n, i) {
        return (i ? '<span class="flow__arrow" aria-hidden="true">' + icon('arrow') + '</span>' : '') + '<span class="flow__node">' + esc(n) + '</span>';
      }).join('') + '</div>' +
      '<h4>Alcance y aportes</h4>' +
      '<ul class="checks">' + p.points.map(function (t) { return '<li>' + icon('check') + '<span>' + esc(t) + '</span></li>'; }).join('') + '</ul>' +
      '<h4>Tecnologías</h4>' +
      '<div class="tags project__tags">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>';
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open');
  }
  modal.addEventListener('close', function () {
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });
  modal.addEventListener('click', function (e) {
    if (e.target === modal || e.target.closest('.modal__close')) closeModal();
  });
  projectsEl.addEventListener('click', function (e) {
    var card = e.target.closest('.project'); if (card) openProject(card.getAttribute('data-id'));
  });

  /* =====================================================
     STACK (tabs)
     ===================================================== */
  var tabsEl = $('#stackTabs'), gridEl = $('#stackGrid');
  var stackKeys = ['Todo'].concat(Object.keys(STACK));
  tabsEl.innerHTML = stackKeys.map(function (k, i) {
    return '<button type="button" role="tab" class="tab' + (i === 0 ? ' is-active' : '') + '" aria-selected="' + (i === 0) + '" data-k="' + esc(k) + '">' + esc(k) + '</button>';
  }).join('');
  var stackMore = $('#stackMore'), stackTab = 'Todo', stackExpanded = false;
  function renderStack() {
    var all = [];
    var keys = stackTab === 'Todo' ? Object.keys(STACK) : [stackTab];
    keys.forEach(function (key) { STACK[key].forEach(function (t) { all.push(t); }); });

    var items = all, canToggle = false;
    if (stackTab === 'Todo') {
      var top = all.filter(function (t) { return t[2]; });
      var rest = all.filter(function (t) { return !t[2]; });
      items = stackExpanded ? top.concat(rest) : top;
      canToggle = rest.length > 0;
    }
    gridEl.innerHTML = items.map(function (t, i) {
      return '<div class="tech" style="animation-delay:' + (i * 35) + 'ms"><i></i><div>' + esc(t[0]) + '<small>' + esc(t[1]) + '</small></div></div>';
    }).join('');
    stackMore.parentNode.style.display = canToggle ? '' : 'none';
    stackMore.textContent = stackExpanded ? 'Ver menos' : 'Ver más (' + (all.length - items.length) + ')';
    stackMore.setAttribute('aria-expanded', String(stackExpanded));
  }
  renderStack();
  tabsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.tab'); if (!b) return;
    $$('.tab', tabsEl).forEach(function (x) {
      var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on));
    });
    stackTab = b.getAttribute('data-k');
    stackExpanded = false;
    renderStack();
  });
  stackMore.addEventListener('click', function () { stackExpanded = !stackExpanded; renderStack(); });

  /* =====================================================
     CERTIFICACIONES
     ===================================================== */
  var certsEl = $('#certs'), certFilters = $('#certFilters'), certMore = $('#certMore');
  var certFilter = 'all', certExpanded = false, LIMIT = 9;
  certFilters.innerHTML = Object.keys(CERT_CATS).map(function (k) {
    return '<button type="button" class="filter' + (k === 'all' ? ' is-active' : '') + '" data-c="' + k + '">' + CERT_CATS[k] + '</button>';
  }).join('');
  function renderCerts() {
    var list = CERTS.filter(function (c) { return certFilter === 'all' || c[3] === certFilter; });
    var shown = certExpanded ? list : list.slice(0, LIMIT);
    certsEl.innerHTML = shown.map(function (c, i) {
      return '<article class="cert" style="animation-delay:' + (i * 40) + 'ms">' + icon('award') +
        '<div><h3>' + esc(c[0]) + '</h3><p>' + esc(c[1]) + '</p><time>' + esc(c[2]) + '</time></div></article>';
    }).join('');
    var more = list.length > LIMIT;
    certMore.parentNode.style.display = more ? '' : 'none';
    certMore.textContent = certExpanded ? 'Ver menos' : 'Ver todas (' + list.length + ')';
  }
  renderCerts();
  certFilters.addEventListener('click', function (e) {
    var b = e.target.closest('.filter'); if (!b) return;
    $$('.filter', certFilters).forEach(function (x) { x.classList.toggle('is-active', x === b); });
    certFilter = b.getAttribute('data-c');
    renderCerts();
  });
  certMore.addEventListener('click', function () { certExpanded = !certExpanded; renderCerts(); });

  /* =====================================================
     FORMULARIO (Netlify Forms)
     ===================================================== */
  var form = $('#contactForm'), status = $('#formStatus'), formBtn = $('#formBtn');
  function validate() {
    var ok = true;
    $$('.field', form).forEach(function (f) {
      var input = $('input, textarea', f), v = input.value.trim(), bad = !v;
      if (input.type === 'email') bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      f.classList.toggle('is-invalid', bad);
      if (bad) ok = false;
    });
    return ok;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form__status'; status.textContent = '';
    if (!validate()) return;
    formBtn.disabled = true;
    var body = new URLSearchParams(new FormData(form)).toString();
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        form.reset();
        status.className = 'form__status ok';
        status.textContent = '¡Gracias! Tu mensaje fue enviado. Te responderé pronto.';
      })
      .catch(function () {
        status.className = 'form__status err';
        status.innerHTML = 'No se pudo enviar el mensaje. Escríbeme a <a href="mailto:christian.lesmo93@gmail.com"><u>christian.lesmo93@gmail.com</u></a>.';
      })
      .then(function () { formBtn.disabled = false; });
  });
  $$('input, textarea', form).forEach(function (i) {
    i.addEventListener('input', function () { i.closest('.field').classList.remove('is-invalid'); });
  });

  $('#year').textContent = new Date().getFullYear();

  /* =====================================================
     RED DE PARTÍCULAS (hero)
     ===================================================== */
  var canvas = $('#net'), ctx = canvas.getContext('2d');
  var dots = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var colorDot = '20,194,255', colorLine = '20,194,255', mouse = { x: -999, y: -999 };
  var heroVisible = true;

  function drawNetColors() {
    var light = root.getAttribute('data-theme') === 'light';
    colorDot = light ? '0,145,196' : '20,194,255';
    colorLine = colorDot;
  }
  drawNetColors();

  function sizeCanvas() {
    var r = canvas.parentNode.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.max(24, Math.min(80, Math.floor(W * H / 20000)));
    dots = [];
    for (var i = 0; i < n; i++) {
      dots.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8 });
    }
  }
  function frame() {
    if (heroVisible) {
      ctx.clearRect(0, 0, W, H);
      var maxD = 130;
      for (var i = 0; i < dots.length; i++) {
        var a = dots[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        var mdx = a.x - mouse.x, mdy = a.y - mouse.y, md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < 110 && md > 0) { a.x += mdx / md * .8; a.y += mdy / md * .8; }
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.2832);
        ctx.fillStyle = 'rgba(' + colorDot + ',.75)'; ctx.fill();
        for (var j = i + 1; j < dots.length; j++) {
          var b = dots[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxD) {
            ctx.strokeStyle = 'rgba(' + colorLine + ',' + (0.2 * (1 - d / maxD)) + ')';
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
    }
    requestAnimationFrame(frame);
  }
  if (!reduceMotion) {
    sizeCanvas();
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(sizeCanvas, 150); });
    $('#inicio').addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    $('#inicio').addEventListener('pointerleave', function () { mouse.x = mouse.y = -999; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; }).observe($('#inicio'));
    }
    requestAnimationFrame(frame);
  }
})();
