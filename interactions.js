(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(pointer: fine)');
  const enablePointerMotion = () => finePointer.matches && !reduced.matches;
  const canMove = element => enablePointerMotion() && !element.closest('.is-staged, [inert]');

  function pointerPosition(event, element) {
    const rect = element.getBoundingClientRect();
    return [
      Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1)),
      Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1))
    ];
  }

  document.querySelectorAll('[data-portrait-depth]').forEach(figure => {
    const scene = figure.closest('.scene');
    figure.addEventListener('pointermove', event => {
      if (!canMove(figure)) return;
      const [x, y] = pointerPosition(event, figure);
      figure.style.setProperty('--portrait-x', -y * 5 + 'deg');
      figure.style.setProperty('--portrait-y', x * 5 + 'deg');
    });
    function resetPortrait() {
      figure.style.removeProperty('--portrait-x');
      figure.style.removeProperty('--portrait-y');
    }
    figure.addEventListener('pointerleave', resetPortrait);
    reduced.addEventListener('change', resetPortrait);

    scene.addEventListener('pointermove', event => {
      if (!canMove(scene)) return;
      const [x, y] = pointerPosition(event, scene);
      scene.style.setProperty('--parallax-x', x * 5 + '%');
      scene.style.setProperty('--parallax-y', y * 4 + '%');
      scene.style.setProperty('--field-x', x * 9 + 'px');
      scene.style.setProperty('--field-y', y * 7 + 'px');
    });
    function resetParallax() {
      for (const name of ['--parallax-x', '--parallax-y', '--field-x', '--field-y']) scene.style.removeProperty(name);
    }
    scene.addEventListener('pointerleave', resetParallax);
    reduced.addEventListener('change', resetParallax);
  });

  document.querySelectorAll('#about [data-about-tilt]').forEach(panel => {
    panel.addEventListener('pointermove', event => {
      if (!canMove(panel) || event.pointerType === 'touch') return;
      const [x, y] = pointerPosition(event, panel);
      panel.style.setProperty('--dashboard-x', -y * 3 + 'deg');
      panel.style.setProperty('--dashboard-y', x * 4 + 'deg');
      panel.style.setProperty('--panel-lift', '-3px');
      panel.style.setProperty('--light-x', 50 + x * 45 + '%');
      panel.style.setProperty('--light-y', 50 + y * 45 + '%');
    });
    function resetPanel() {
      for (const property of ['--dashboard-x', '--dashboard-y', '--panel-lift', '--light-x', '--light-y']) {
        panel.style.removeProperty(property);
      }
    }
    panel.addEventListener('pointerleave', resetPanel);
    reduced.addEventListener('change', resetPanel);
  });

  document.querySelectorAll('[data-magnetic]').forEach(button => {
    button.addEventListener('pointermove', event => {
      if (!canMove(button)) return;
      const [x, y] = pointerPosition(event, button);
      button.style.setProperty('--magnet-x', x * 5 + 'px');
      button.style.setProperty('--magnet-y', y * 4 + 'px');
    });
    function resetButton() {
      button.style.removeProperty('--magnet-x');
      button.style.removeProperty('--magnet-y');
    }
    button.addEventListener('pointerleave', resetButton);
    reduced.addEventListener('change', resetButton);
  });

  const notes = [
    'Python for general-purpose scripting. Java for object-oriented programming.',
    'Figma for interface design. Canva for visual layouts.',
    'HTML for structure, CSS for styling, and JavaScript for interactions.',
    'MySQL for relational data and SQL queries.'
  ];
  const routes = [...document.querySelectorAll('.neural-route')];
  document.querySelectorAll('#skills .skill').forEach((module, index) => {
    const note = document.createElement('p');
    note.className = 'skill-tech-note';
    note.id = 'technology-note-' + index;
    note.textContent = notes[index];
    module.append(note);
    module.tabIndex = 0;
    module.setAttribute('aria-describedby', note.id);
    const route = routes[index];
    function update() {
      const active = module.matches(':hover, :focus-within');
      route.classList.toggle('is-linked', active);
      module.classList.toggle('is-linked', active);
    }
    ['pointerenter', 'pointerleave', 'focus', 'blur'].forEach(type => module.addEventListener(type, update));
  });

  const ambient = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('skipped-motion', !entry.isIntersecting));
  });
  document.querySelectorAll('.hero, .about, .skills').forEach(section => ambient.observe(section));

  const form = document.getElementById('contact-form');
  const result = document.getElementById('contact-status');
  const fields = ['name', 'email', 'subject', 'message'].map(name => form.elements.namedItem(name));
  const requiredMessages = {
    name: 'Enter your full name.',
    email: 'Enter your email address.',
    subject: 'Enter a subject.',
    message: 'Enter a message.'
  };
  form.noValidate = true;

  function validate(field) {
    let message = '';
    if (!field.value.trim()) message = requiredMessages[field.name];
    else if (field.name === 'email' && field.validity.typeMismatch) message = 'Enter a valid email address.';
    const error = document.getElementById(field.name + '-error');
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    error.hidden = !message;
    error.textContent = message;
    return !message;
  }

  for (const field of fields) {
    field.addEventListener('blur', () => {
      if (field.value || field.hasAttribute('aria-invalid')) validate(field);
    });
    field.addEventListener('input', () => {
      result.textContent = '';
      if (field.hasAttribute('aria-invalid')) validate(field);
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.filter(field => !validate(field));
    if (invalid.length) {
      result.textContent = 'Check the highlighted fields.';
      invalid[0].focus();
      return;
    }
    const data = new FormData(form);
    const name = data.get('name').trim();
    const body = data.get('message').trim() + '\r\n\r\n' + name + '\r\n' + data.get('email').trim();
    const subject = data.get('subject').trim();
    result.textContent = 'If the draft doesn’t open, copy the email address and send your message from your email app.';
    window.location.href = form.action + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

  const copy = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  copy.addEventListener('click', async () => {
    const recipient = form.action.replace(/^mailto:/, '');
    try {
      await navigator.clipboard.writeText(recipient);
      copyStatus.textContent = 'Email address copied.';
    } catch {
      copyStatus.textContent = 'Could not copy automatically. Select the address in the Email card to copy it.';
    }
  });
})();
