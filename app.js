const clients = [
  {
    name: 'LarpClient', file: 'LarpClient 1.21.11.jar', kind: 'pvp',
    description: 'Combat-led listing with aim tools, AutoCrystal, movement options, player HUDs, and a configurable ClickGUI.',
    tags: ['PvP combat', 'Aim tools', 'Player HUD']
  },
  {
    name: 'Dupe', file: 'Dupe 1.21.11.jar', kind: 'utility', logo: 'assets/logos/dupe.jpg',
    description: 'Item-duplication utility listing built around inventory desync and packet-sync claims. The reference catalog marks its method patched.',
    tags: ['Duplication', 'Packet sync', 'Patched listing']
  },
  {
    name: 'KryptonClient', file: 'KryptonClient 1.21.11.jar', kind: 'utility', logo: 'assets/logos/krypton.jpg',
    description: 'Base-finding profile with coordinate overlays, entity rendering, and chunk-activity logging.',
    tags: ['Basefinding', 'Coordinates', 'Chunk logs']
  },
  {
    name: '67Client', file: '67Client 1.21.11.jar', kind: 'utility', logo: 'assets/logos/67client.jpg',
    description: 'Chunk and base radar listing with coordinate tracking, radar logs, and chest or storage highlights.',
    tags: ['Chunk radar', 'Basefinding', 'Storage highlights']
  },
  {
    name: 'VapeV4', file: 'VapeV4 1.21.11.jar', kind: 'pvp',
    description: 'PvP ghost-client profile centered on combat modules and fight overlays. Vape lists 1.21.11 support for its Fabric Vanilla build.',
    tags: ['PvP', 'Combat HUD', 'Fabric listing']
  },
  {
    name: 'GoobaClient', file: 'GoobaClient 1.21.11.jar', kind: 'utility', logo: 'assets/logos/gooba.jpg',
    description: 'Base-finding radar profile with vault and chest highlights plus chunk-trail scanning.',
    tags: ['Basefinding', 'Vault radar', 'Chunk trails']
  },
  {
    name: 'CorzClient', file: 'CorzClient 1.21.11.jar', kind: 'pvp', logo: 'assets/logos/corz.jpg',
    description: 'Building and PvP listing with schematic projections, ghost-block placement guides, and combat overlays.',
    tags: ['Schematics', 'Building guide', 'PvP combat']
  }
];

const grid = document.querySelector('#client-grid');
const search = document.querySelector('#search');
const count = document.querySelector('#result-count');
const countLabel = document.querySelector('#result-label');
const empty = document.querySelector('#empty-state');
let activeFilter = 'all';
let renderFrame = 0;

function render() {
  const term = search.value.trim().toLowerCase();
  const visible = clients.filter(client =>
    (activeFilter === 'all' || client.kind === activeFilter) &&
    `${client.name} ${client.file} ${client.description} ${client.tags.join(' ')}`.toLowerCase().includes(term)
  );

  count.textContent = visible.length;
  countLabel.textContent = visible.length === 1 ? 'CLIENT' : 'CLIENTS';
  empty.hidden = visible.length > 0;
  grid.innerHTML = visible.map((client, index) => `
    <article class="client-card glass" style="--card-index:${index}">
      <div class="card-top">
        ${client.logo
          ? `<img class="client-logo" src="${client.logo}" alt="${client.name} logo" loading="lazy" decoding="async">`
          : `<div class="client-symbol" aria-hidden="true">${client.name.slice(0, 1)}</div>`}
        <span class="category ${client.kind}">${client.kind}</span>
      </div>
      <h3>${client.name}</h3>
      <div class="filename">${client.file}</div>
      <p class="client-description">${client.description}</p>
      <div class="feature-tags" aria-label="Listing features">${client.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
      <div class="card-bottom"><span class="client-version">MC 1.21.11 <i></i> FREE</span>
        <a class="download-link" href="downloads/${encodeURIComponent(client.file)}" download aria-label="Download ${client.name}">Download <span>↓</span></a>
      </div>
    </article>`).join('');
}

function scheduleRender() {
  cancelAnimationFrame(renderFrame);
  renderFrame = requestAnimationFrame(render);
}

search.addEventListener('input', scheduleRender);
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  document.querySelectorAll('.filter').forEach(filter => {
    filter.setAttribute('aria-pressed', String(filter === button));
  });
  activeFilter = button.dataset.filter;
  scheduleRender();
}));

grid.addEventListener('pointermove', event => {
  const card = event.target.closest('.client-card');
  if (!card) return;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
  card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
}, { passive: true });

const navLinks = [...document.querySelectorAll('.topbar nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    const active = entries.filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!active) return;
    navLinks.forEach(link => {
      const selected = link.getAttribute('href') === `#${active.target.id}`;
      link.classList.toggle('nav-active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-20% 0px -58% 0px', threshold: [0, .15, .35, .6] });
  sections.forEach(section => sectionObserver.observe(section));
}

const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (pointerFine && !reduceMotion) {
  const ring = document.querySelector('.cursor-orbit');
  const aura = document.querySelector('.cursor-aura');
  document.body.classList.add('cursor-enabled');
  let x = innerWidth / 2, y = innerHeight / 2;
  let smoothX = x, smoothY = y;
  let animationFrame = 0;
  const followPointer = () => {
    animationFrame = 0;
    smoothX += (x - smoothX) * .24;
    smoothY += (y - smoothY) * .24;
    ring.style.left = `${smoothX}px`; ring.style.top = `${smoothY}px`;
    if (Math.abs(x - smoothX) > .35 || Math.abs(y - smoothY) > .35) {
      animationFrame = requestAnimationFrame(followPointer);
    }
  };
  window.addEventListener('pointermove', event => {
    x = event.clientX; y = event.clientY;
    ring.style.opacity = '1'; aura.style.opacity = '1';
    aura.style.left = `${x}px`; aura.style.top = `${y}px`;
    if (!animationFrame) animationFrame = requestAnimationFrame(followPointer);
  }, { passive: true });
  window.addEventListener('pointerleave', () => {
    ring.style.opacity = '0'; aura.style.opacity = '0';
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  });
  document.addEventListener('pointerover', event => {
    const target = event.target instanceof Element ? event.target : null;
    document.body.classList.toggle('cursor-hover', Boolean(target?.closest('a,button,summary,input')));
  });
  document.addEventListener('pointerdown', () => document.body.classList.add('cursor-down'));
  document.addEventListener('pointerup', () => document.body.classList.remove('cursor-down'));
}

render();

const shareButton = document.querySelector('#share-button');
const copyButton = document.querySelector('#copy-link-button');
const shareStatus = document.querySelector('#share-status');
const shareUrl = () => `${window.location.origin}${window.location.pathname}`;

async function copyShareLink() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(shareUrl());
    } else {
      const field = document.createElement('textarea');
      field.value = shareUrl();
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      if (!copied) throw new Error('Clipboard unavailable');
    }
    shareStatus.textContent = 'Link copied. Send it to your crew!';
  } catch {
    shareStatus.textContent = 'Copy the site address from your browser bar to share it.';
  }
}

shareButton?.addEventListener('click', async () => {
  if (!navigator.share) return copyShareLink();
  try {
    await navigator.share({ title: 'DonutCracks', text: 'Check out the DonutCracks client roster.', url: shareUrl() });
    shareStatus.textContent = 'Thanks for sharing DonutCracks!';
  } catch (error) {
    if (error.name !== 'AbortError') await copyShareLink();
  }
});
copyButton?.addEventListener('click', copyShareLink);
