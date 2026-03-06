$(function () {
  const state = { data: null, activeCategory: 'Todos', testimonialIndex: 0 };

  function deepGet(obj, path) {
    return path.split('.').reduce((acc, part) => (acc ? acc[part] : ''), obj);
  }

  function deepSet(obj, path, value) {
    const parts = path.split('.');
    let ref = obj;
    for (let i = 0; i < parts.length - 1; i++) ref = ref[parts[i]];
    ref[parts[parts.length - 1]] = value;
  }

  function applyCms() {
    $('[data-cms]').each(function () {
      const key = $(this).data('cms');
      $(this).text(deepGet(state.data, key) || '');
    });
    $('#cms-hero.title').val(state.data.hero.title);
    $('#cms-hero.subtitle').val(state.data.hero.subtitle);
    $('#cms-about.text').val(state.data.about.text);
    $('#about-highlights').html(state.data.about.highlights.map((h) => `<li>${h}</li>`).join(''));
  }

  function renderServices() {
    $('#services-grid').html(
      state.data.services.map((s) => `<article class="card"><h4>${s.title}</h4><p>${s.description}</p></article>`).join('')
    );
  }

  function renderPortfolio() {
    const categories = ['Todos', ...new Set(state.data.portfolio.map((p) => p.category))];
    $('#portfolio-filters').html(
      categories
        .map((cat) => `<button class="filter-btn ${cat === state.activeCategory ? 'active' : ''}" data-category="${cat}">${cat}</button>`)
        .join('')
    );

    const filtered =
      state.activeCategory === 'Todos'
        ? state.data.portfolio
        : state.data.portfolio.filter((p) => p.category === state.activeCategory);

    $('#portfolio-grid').html(
      filtered
        .map(
          (i) => `<article class="item"><img loading="lazy" src="${i.image}" alt="${i.title}"/><strong>${i.title}</strong><span>${i.category}</span></article>`
        )
        .join('')
    );
  }

  function renderTestimonial() {
    const current = state.data.testimonials[state.testimonialIndex];
    $('#testimonial-text').text(`“${current.text}”`);
    $('#testimonial-name').text(current.name);
    $('#testimonial-location').text(current.location);
  }

  function hydrate() {
    applyCms();
    renderServices();
    renderPortfolio();
    renderTestimonial();
  }

  $.ajax({ url: 'data/content.json', method: 'GET', dataType: 'json' }).done((data) => {
    const saved = JSON.parse(localStorage.getItem('cmsData') || 'null');
    state.data = saved || data;
    hydrate();
  });

  $('#portfolio-filters').on('click', '.filter-btn', function () {
    state.activeCategory = $(this).data('category');
    renderPortfolio();
  });

  $('#prev-testimonial').on('click', function () {
    state.testimonialIndex = (state.testimonialIndex - 1 + state.data.testimonials.length) % state.data.testimonials.length;
    renderTestimonial();
  });

  $('#next-testimonial').on('click', function () {
    state.testimonialIndex = (state.testimonialIndex + 1) % state.data.testimonials.length;
    renderTestimonial();
  });

  $('#menu-toggle').on('click', function () {
    $('#menu').toggleClass('open');
  });

  $('#menu a').on('click', function () {
    $('#menu').removeClass('open');
  });

  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    const lead = Object.fromEntries(new FormData(this));
    const queue = JSON.parse(localStorage.getItem('leadQueue') || '[]');
    queue.push({ ...lead, createdAt: new Date().toISOString() });
    localStorage.setItem('leadQueue', JSON.stringify(queue));
    $('#form-feedback').text('Mensagem enviada com sucesso! Retornaremos via WhatsApp.');
    this.reset();
  });

  $('#cms-toggle').on('click', function () {
    $('#cms-panel').toggleClass('open');
  });

  $('#cms-save').on('click', function () {
    ['hero.title', 'hero.subtitle', 'about.text'].forEach((path) => deepSet(state.data, path, $(`#cms-${path}`).val()));
    localStorage.setItem('cmsData', JSON.stringify(state.data));
    applyCms();
  });

  $('#cms-reset').on('click', function () {
    localStorage.removeItem('cmsData');
    location.reload();
  });
});
