const clients = [
  {
    name: 'LarpClient', file: 'LarpClient 1.21.11.jar', kind: 'pvp',
    description: 'Combat-led listing with aim tools, AutoCrystal, movement options, player HUDs, and a configurable ClickGUI.'
  },
  {
    name: 'Dupe', file: 'Dupe 1.21.11.jar', kind: 'utility', logo: 'assets/logos/dupe.jpg',
    description: 'Item-duplication utility listing built around inventory desync and packet-sync claims. The reference catalog marks its method patched.'
  },
  {
    name: 'KryptonClient', file: 'KryptonClient 1.21.11.jar', kind: 'utility', logo: 'assets/logos/krypton.jpg',
    description: 'Base-finding profile with coordinate overlays, entity rendering, and chunk-activity logging.'
  },
  {
    name: '67Client', file: '67Client 1.21.11.jar', kind: 'utility', logo: 'assets/logos/67client.jpg',
    description: 'Chunk and base radar listing with coordinate tracking, radar logs, and chest or storage highlights.'
  },
  {
    name: 'VapeV4', file: 'VapeV4 1.21.11.jar', kind: 'pvp',
    description: 'PvP ghost-client profile centered on combat modules and fight overlays. Vape lists 1.21.11 support for its Fabric Vanilla build.'
  },
  {
    name: 'GoobaClient', file: 'GoobaClient 1.21.11.jar', kind: 'utility', logo: 'assets/logos/gooba.jpg',
    description: 'Base-finding radar profile with vault and chest highlights plus chunk-trail scanning.'
  },
  {
    name: 'CorzClient', file: 'CorzClient 1.21.11.jar', kind: 'pvp', logo: 'assets/logos/corz.jpg',
    description: 'Building and PvP listing with schematic projections, ghost-block placement guides, and combat overlays.'
  }
];

const grid = document.querySelector('#client-grid');
const search = document.querySelector('#search');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-state');
let activeFilter = 'all';
let renderFrame = 0;

function render() {
  const term = search.value.trim().toLowerCase();
  const visible = clients.filter(client =>
    (activeFilter === 'all' || client.kind === activeFilter) &&
    `${client.name} ${client.file} ${client.description}`.toLowerCase().includes(term)
  );

  count.textContent = visible.length;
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
  activeFilter = button.dataset.filter;
  scheduleRender();
}));

const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (pointerFine && !reduceMotion) {
  const ring = document.querySelector('.cursor-orbit');
  const aura = document.querySelector('.cursor-aura');
  document.body.classList.add('cursor-enabled');
  let x = innerWidth / 2, y = innerHeight / 2;
  let smoothX = x, smoothY = y;
  let visible = false;
  window.addEventListener('pointermove', event => {
    x = event.clientX; y = event.clientY; visible = true;
    ring.style.opacity = '1'; aura.style.opacity = '1';
  }, { passive: true });
  window.addEventListener('pointerleave', () => { visible = false; ring.style.opacity = '0'; aura.style.opacity = '0'; });
  document.addEventListener('pointerover', event => {
    document.body.classList.toggle('cursor-hover', Boolean(event.target.closest('a,button,summary,input')));
  });
  document.addEventListener('pointerdown', () => document.body.classList.add('cursor-down'));
  document.addEventListener('pointerup', () => document.body.classList.remove('cursor-down'));
  function followPointer() {
    smoothX += (x - smoothX) * .2;
    smoothY += (y - smoothY) * .2;
    ring.style.left = `${smoothX}px`; ring.style.top = `${smoothY}px`;
    aura.style.left = `${x}px`; aura.style.top = `${y}px`;
    requestAnimationFrame(followPointer);
  }
  followPointer();
}

render();
