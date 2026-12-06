const track = document.querySelector('.gallery');
const slides = [...track.querySelectorAll('.project-slide')];
const categories = [...document.querySelectorAll('[data-category-target]')];
const previous = document.querySelector('.previous');
const next = document.querySelector('.next');
const count = document.getElementById('gallery-count');
const progress = document.getElementById('gallery-progress');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (min, max, value) => Math.min(max, Math.max(min, value));
let activeIndex = -1;
let plannedIndex = null;
let renderFrame = 0;
let shiftTimer = 0;

function slideCenter(slide) {
  return slide.offsetLeft + slide.offsetWidth / 2;
}

function updateGallery() {
  renderFrame = 0;
  const center = track.scrollLeft + track.clientWidth / 2;
  let closest = Infinity;
  let index = 0;
  slides.forEach((slide, i) => {
    const offset = (slideCenter(slide) - center) / slide.offsetWidth;
    const distance = Math.abs(offset);
    if (distance < closest) {
      closest = distance;
      index = i;
    }
    const strength = 1 - Math.min(1, distance);
    const card = slide.firstElementChild;
    card.style.setProperty('--scale', reduceMotion.matches ? 1 : .88 + .24 * strength);
    card.style.setProperty('--tilt', reduceMotion.matches ? '0deg' : clamp(-8, 8, offset * -8) + 'deg');
    card.style.setProperty('--opacity', .76 + .24 * strength);
    card.style.setProperty('--glow', 5 + 15 * strength + '%');
  });
  if (index === activeIndex) return;
  activeIndex = index;
  categories.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.categoryTarget === slides[index].dataset.category));
  });
  previous.disabled = index === 0;
  next.disabled = index === slides.length - 1;
  count.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
  progress.value = index + 1;
}

function scheduleGalleryUpdate() {
  if (!renderFrame) renderFrame = requestAnimationFrame(updateGallery);
}

function showSlide(index, behavior = reduceMotion.matches ? 'instant' : 'smooth') {
  index = clamp(0, slides.length - 1, index);
  clearShiftScroll();
  const left = slideCenter(slides[index]) - track.clientWidth / 2;
  plannedIndex = Math.abs(left - track.scrollLeft) > 2 ? index : null;
  track.scrollTo({ left, behavior });
}

function step(direction) {
  showSlide((plannedIndex ?? activeIndex) + direction);
}

categories.forEach(button => {
  button.addEventListener('click', () => {
    showSlide(slides.findIndex(slide => slide.dataset.category === button.dataset.categoryTarget));
  });
});
previous.addEventListener('click', () => step(-1));
next.addEventListener('click', () => step(1));
track.addEventListener('scroll', scheduleGalleryUpdate, { passive: true });
track.addEventListener('scrollend', () => { plannedIndex = null; });
function clearShiftScroll() {
  clearTimeout(shiftTimer);
  shiftTimer = 0;
  track.classList.remove('is-shift-scrolling');
}

track.addEventListener('wheel', event => {
  plannedIndex = null;
  if (!event.shiftKey || event.ctrlKey) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientWidth : 1;
  const delta = (event.deltaX || event.deltaY) * unit;
  const left = clamp(0, track.scrollWidth - track.clientWidth, track.scrollLeft + delta);
  if (Math.abs(left - track.scrollLeft) < .5) return;
  event.preventDefault();
  track.classList.add('is-shift-scrolling');
  track.scrollLeft = left;
  clearTimeout(shiftTimer);
  shiftTimer = setTimeout(() => {
    updateGallery();
    showSlide(activeIndex);
  }, 115);
}, { passive: false });
track.addEventListener('keydown', event => {
  if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  step(event.key === 'ArrowLeft' ? -1 : 1);
});
track.addEventListener('focusin', event => {
  const index = slides.findIndex(slide => slide.contains(event.target));
  if (index >= 0 && index !== activeIndex) showSlide(index, 'instant');
});
new ResizeObserver(scheduleGalleryUpdate).observe(track);
reduceMotion.addEventListener('change', scheduleGalleryUpdate);
updateGallery();

// Touch and trackpads use native scroll. Mouse dragging only starts after a horizontal gesture.
let drag = null;
let suppressClick = false;
track.addEventListener('pointerdown', event => {
  plannedIndex = null;
  suppressClick = false;
  if (event.pointerType !== 'mouse' || event.button !== 0 ||
      event.target.closest('button, a, input')) return;
  clearShiftScroll();
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: track.scrollLeft, moved: false };
});
track.addEventListener('dragstart', event => event.preventDefault());
window.addEventListener('pointermove', event => {
  if (!drag || event.pointerId !== drag.id) return;
  const delta = event.clientX - drag.x;
  if (!drag.moved) {
    if (Math.abs(event.clientY - drag.y) > 12 && Math.abs(event.clientY - drag.y) > Math.abs(delta)) {
      drag = null;
      return;
    }
    if (Math.abs(delta) < 7) return;
    drag.moved = true;
    track.setPointerCapture(event.pointerId);
    track.classList.add('is-dragging');
  }
  track.scrollLeft = drag.left - delta;
});
function endDrag(event) {
  if (!drag || event.pointerId !== drag.id) return;
  if (drag.moved) {
    suppressClick = true;
    updateGallery();
    track.classList.remove('is-dragging');
    showSlide(activeIndex);
  }
  drag = null;
}
window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);
track.addEventListener('click', event => {
  if (!suppressClick) return;
  suppressClick = false;
  event.preventDefault();
  event.stopPropagation();
}, true);

// Add verified project links here. Cards without URLs keep their local project details.
const projectLinks = {
  netflix: { repo: 'https://github.com/chakri140507/frontend_netflix_clone' },
  placement: { repo: 'https://github.com/chakri140507/fullstck_project' }
};
const dialog = document.getElementById('project-preview');
const dialogLinks = dialog.querySelector('.dialog-links');
function openProject(card, repoOnly = false) {
  const title = card.querySelector('h3').textContent;
  const links = projectLinks[card.classList[1]] ?? {};
  const target = repoOnly ? links.repo : links.demo;
  if (target) {
    window.open(target, '_blank', 'noopener,noreferrer');
    return;
  }
  dialog.querySelector('h2').textContent = title;
  const image = dialog.querySelector('img');
  const source = card.querySelector('img');
  image.src = source.src;
  image.alt = source.alt;
  dialog.querySelector('.dialog-description').textContent = card.querySelector('.project-copy p').textContent;
  dialogLinks.replaceChildren();
  const notes = [];
  if (!links.demo) notes.push('Live demo or prototype URL requires configuration.');
  if (!links.repo) notes.push('Repository URL requires configuration.');
  dialogLinks.append(notes.join(' ') + ' ');
  const external = document.createElement('a');
  external.href = links.repo ?? 'https://github.com/chakri140507';
  external.textContent = links.repo ? 'Open repository' : 'Visit GitHub profile';
  dialogLinks.append(external);
  dialog.showModal();
}
track.addEventListener('click', event => {
  const button = event.target.closest('[data-project], [data-repo]');
  if (button) openProject(button.closest('.project-card'), button.hasAttribute('data-repo'));
});

const sharedPortrait = document.getElementById('profile-photo');
const homeDock = document.querySelector('#home .portrait-dock');
const aboutDock = document.querySelector('#about .portrait-dock');
const flight = document.querySelector('.identity-flight');
const flightDock = flight.querySelector('.flight-dock');
const identity = document.getElementById('about');

function dockPortrait(dock) {
  if (sharedPortrait.parentNode !== dock) dock.append(sharedPortrait);
  flight.classList.toggle('is-active', dock === flightDock);
}

function staticPortrait() {
  let frame = 0;
  function update() {
    frame = 0;
    const home = homeDock.getBoundingClientRect();
    dockPortrait(home.bottom > 0 && identity.getBoundingClientRect().top > innerHeight * .12
      ? homeDock : aboutDock);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}

function initMotion(gsap, ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add({
    all: 'all',
    cinematic: '(min-width: 760px) and (min-height: 510px) and (prefers-reduced-motion: no-preference)'
  }, ({ conditions }) => {
    if (!conditions.cinematic) return staticPortrait();

    const slots = [...document.querySelectorAll('.scene-slot')];
    const scenes = slots.map(slot => slot.firstElementChild);
    const select = selectors => [...document.querySelectorAll(selectors)];
    const homeContent = select('.topbar, .hero-copy, .hero-visual figcaption, .scroll-cue');
    const identityFrame = select('.identity-card-frame');
    const identityName = select('.identity-visual figcaption');
    const aboutTitle = select('.about-title');
    const aboutPanels = select('.bento-panel');
    const aboutContent = [...identityFrame, ...identityName, ...aboutTitle, ...aboutPanels];
    const skillHeading = select('.skills-head');
    const modules = select('#skills .skill');
    const circuits = select('.neural-lines, .projection, .platform');
    const brain = select('.brain-rig');
    const brainCenter = document.querySelector('.chamber-core');
    const projectHeading = select('.project-head, .gallery-controls');
    const projectGallery = select('.gallery-shell');

    const contactText = select('.contact-copy > :not(.globe), .contact-links');
    const globe = select('.globe');
    const form = select('.contact-form');
    const touched = new Set();
    const distances = [.53, .57, .50, .50];
    const smooth = (start, end, value) => {
      const x = clamp(0, 1, (value - start) / (end - start));
      return x * x * (3 - 2 * x);
    };
    const mix = (a, b, t) => a + (b - a) * t;
    const top = slot => slot.getBoundingClientRect().top + window.scrollY;
    let active = -1;
    let framing;
    let renderer;
    let viewportHeight = 0;
    let viewportWidth = 0;
    let refreshFrame = 0;

    document.documentElement.classList.add('cinematic-scenes');

    function resetContents() {
      for (const element of touched) {
        element.style.removeProperty('transform');
        element.style.removeProperty('opacity');
      }
      touched.clear();
    }

    function release() {
      if (active === -1) return;
      scenes.slice(active, active + 2).forEach(scene => {
        scene.classList.remove('is-staged');
        scene.style.removeProperty('--stage-top');
        scene.style.removeProperty('--stage-order');
        scene.style.removeProperty('opacity');
        scene.style.removeProperty('pointer-events');
        scene.inert = false;
      });
      resetContents();
      active = -1;
    }

    function hold(index, refresh = false) {
      if (active === index && !refresh) return;
      if (active !== index) {
        release();
        active = index;
      }
      scenes[index].style.setProperty('--stage-top', (viewportHeight - slots[index].offsetHeight) + 'px');
      scenes[index + 1].style.setProperty('--stage-top', '0px');
      scenes[index].style.setProperty('--stage-order', '2');
      scenes[index + 1].style.setProperty('--stage-order', '3');
      scenes[index].classList.add('is-staged');
      scenes[index + 1].classList.add('is-staged');
      if (index < 2) {
        const core = brainCenter.getBoundingClientRect();
        framing = {
          from: box(index === 0 ? homeDock : aboutDock),
          to: index === 0 ? box(aboutDock) : null,
          brainY: core.top + core.height * .40
        };
        flight.style.width = flight.style.height = framing.from.size + 'px';
      }
    }

    function measure() {
      viewportHeight = window.innerHeight;
      viewportWidth = document.documentElement.clientWidth;
      document.documentElement.style.setProperty('--stage-width', viewportWidth + 'px');
      scenes.forEach((scene, i) => {
        slots[i].style.setProperty('--scene-height', scene.offsetHeight + 'px');
        // Overlap the layout space while the active camera owns both scene surfaces.
        if (i < distances.length) {
          const overlap = viewportHeight - Math.round(viewportHeight * distances[i]);
          slots[i].style.setProperty('--scene-overlap', -overlap + 'px');
        }
      });
      if (active !== -1) hold(active, true);
    }
    measure();

    function paint(elements, opacity, y = 0, scale = 1, depth = 0, tilt = 0, x = 0) {
      for (const element of elements) {
        touched.add(element);
        element.style.opacity = opacity;
        element.style.transform = 'perspective(1000px) translate3d(' + x + 'px,' + y + 'px,' + depth +
          'px) rotateX(' + tilt + 'deg) rotateY(var(--module-y, 0deg)) scale(' + scale + ')';
      }
    }

    function box(dock) {
      const rect = dock.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, size: rect.width };
    }

    function movePortrait(index, p) {
      const { from } = framing;
      const focalY = viewportHeight * .48;
      const to = framing.to ??
        { x: viewportWidth / 2, y: focalY, size: Math.min(viewportHeight * 1.17, from.size * 2.12) };
      const t = smooth(index === 0 ? .06 : .13, index === 0 ? .83 : .57, p);
      const size = mix(from.size, to.size, t) * (index === 0 ? 1 + Math.sin(Math.PI * t) * .06 : 1);
      const y = mix(from.y, to.y, t) - (index === 0 ? Math.sin(Math.PI * t) * viewportHeight * .052 : 0);
      const opacity = index === 0 ? 1 : 1 - smooth(.33, .62, p);
      if (opacity > 0) dockPortrait(flightDock);
      else dockPortrait(aboutDock);
      sharedPortrait.style.visibility = opacity > 0 ? 'visible' : 'hidden';
      flight.style.opacity = opacity;
      flight.style.transform = 'translate3d(' + (mix(from.x, to.x, t) - from.size / 2) + 'px,' +
        (y - from.size / 2) + 'px,0) scale(' + size / from.size + ')';
    }

    const sequences = [
      p => {
        const exit = smooth(0, .38, p);
        const enter = smooth(.43, .84, p);
        paint(homeContent, 1 - exit, -14 * exit);
        paint(identityFrame, smooth(.22, .77, p));
        paint(identityName, enter, 9 * (1 - enter));
        paint(aboutTitle, enter, 12 * (1 - enter));
        aboutPanels.forEach((panel, index) => {
          const reveal = smooth(.46 + index * .025, .85 + index * .03, p);
          paint([panel], reveal, 13 * (1 - reveal));
        });
        movePortrait(0, p);
      },
      p => {
        const exit = smooth(.04, .36, p);
        const zoom = smooth(.48, .98, p);
        const reveal = smooth(.45, .79, p);
        const rise = smooth(.57, .91, p);
        const focalY = viewportHeight * .48;
        paint(aboutContent, 1 - exit, -15 * exit);
        movePortrait(1, p);
        paint(brain, reveal, (focalY - framing.brainY) * (1 - zoom), mix(1.29, 1, zoom));
        paint(circuits, rise, 12 * (1 - rise), mix(.94, 1, rise));
        modules.forEach((module, i) => {
          const appear = smooth(.65 + i * .025, .95 + i * .015, p);
          paint([module], appear, 12 * (1 - appear));
        });
        const heading = smooth(.72, .97, p);
        paint(skillHeading, heading, 10 * (1 - heading));
      },
      p => {
        const dim = smooth(.08, .53, p);
        const enter = smooth(.43, .98, p);
        paint([...skillHeading, ...modules], 1 - dim, -9 * dim);
        paint(circuits, 1 - smooth(0, .44, p));
        paint(brain, 1 - smooth(.27, .73, p), -6 * dim, 1, -110 * dim);
        paint(projectHeading, enter, 18 * (1 - enter));
        paint(projectGallery, enter);
      },
      p => {
        const exit = smooth(.12, .68, p);
        const arrive = smooth(.19, .74, p);
        const details = smooth(.54, .98, p);
        paint(projectHeading, 1 - smooth(.02, .43, p), -10 * exit);
        paint(projectGallery, 1 - exit, 0, 1, 0, 0, 90 * exit);
        paint(globe, arrive, 15 * (1 - arrive), mix(1.06, 1, arrive), 0, 0, -22 * (1 - arrive));
        paint([...contactText, ...form], details, 19 * (1 - details));
      }
    ];

    function settlePortrait(scroll) {
      dockPortrait(scroll < top(slots[1]) - 1 ? homeDock : aboutDock);
      sharedPortrait.style.removeProperty('visibility');
    }

    function renderVisibleScenes(lastVisible) {
      scenes.forEach((scene, index) => {
        scene.classList.toggle('is-awaiting-handoff', index > lastVisible);
      });
    }

    function render() {
      if (!renderer) return;
      const scroll = renderer.scroll();
      const index = handoffs.findIndex(({ trigger }) => scroll > trigger.start + 1 && scroll < trigger.end - 1);
      if (index === -1) {
        release();
        const visible = slots.findLastIndex(slot => top(slot) <= scroll + 1);
        renderVisibleScenes(Math.max(0, visible));
        settlePortrait(scroll);
        return;
      }

      const { trigger, clock } = handoffs[index];
      const raw = (scroll - trigger.start) / (trigger.end - trigger.start);
      // Reconcile the eased playhead with the native page at both edges of the hold.
      const blend = smooth(0, .12, Math.min(raw, 1 - raw));
      const p = mix(raw, clamp(raw - .09, raw + .09, clock.position), blend);
      renderVisibleScenes(index + 1);
      hold(index);
      const outgoing = scenes[index];
      const incoming = scenes[index + 1];
      incoming.style.opacity = smooth(.15, .92, p);
      outgoing.inert = raw > (index === 3 ? .56 : .1);
      incoming.inert = raw < (index === 2 ? .60 : .91);
      outgoing.style.pointerEvents = outgoing.inert ? 'none' : 'auto';
      incoming.style.pointerEvents = incoming.inert ? 'none' : 'auto';
      if (index >= 2) settlePortrait(scroll);
      sequences[index](p);
    }

    const handoffs = sequences.map((_, index) => {
      const clock = { position: 0 };
      const timeline = gsap.timeline({ onUpdate: render });
      timeline.to(clock, { position: 1, duration: 1, ease: 'none' });
      const trigger = ScrollTrigger.create({
        id: slots[index].id + '-to-' + slots[index + 1].id,
        start: () => top(slots[index + 1]) - Math.round(viewportHeight * distances[index]),
        end: () => top(slots[index + 1]),
        animation: timeline,
        scrub: .27
      });
      return { trigger, clock };
    });

    renderer = ScrollTrigger.create({
      id: 'scene-handoffs', start: 0, end: 'max', onUpdate: render, onRefresh: render
    });

    function requestRefresh() {
      if (!refreshFrame) refreshFrame = requestAnimationFrame(() => {
        refreshFrame = 0;
        ScrollTrigger.refresh();
      });
    }

    ScrollTrigger.addEventListener('refreshInit', measure);
    const observer = new ResizeObserver(() => {
      if (scenes.some((scene, i) => scene.offsetHeight !== slots[i].offsetHeight)) requestRefresh();
    });
    scenes.forEach(scene => observer.observe(scene));
    const images = [...document.querySelectorAll('main img')].filter(image => !image.complete);
    images.forEach(image => image.addEventListener('load', requestRefresh, { once: true }));
    requestRefresh();

    return () => {
      cancelAnimationFrame(refreshFrame);
      observer.disconnect();
      images.forEach(image => image.removeEventListener('load', requestRefresh));
      ScrollTrigger.removeEventListener('refreshInit', measure);
      document.documentElement.classList.remove('cinematic-scenes');
      document.documentElement.style.removeProperty('--stage-width');
      release();
      slots.forEach(slot => {
        slot.style.removeProperty('--scene-height');
        slot.style.removeProperty('--scene-overlap');
      });
      scenes.forEach(scene => scene.classList.remove('is-awaiting-handoff'));
      settlePortrait(window.scrollY);
    };
  });
}
if (window.gsap && window.ScrollTrigger) initMotion(window.gsap, window.ScrollTrigger);
else staticPortrait();
