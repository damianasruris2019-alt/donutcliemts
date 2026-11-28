const clients = [
  {name:'LarpClient', file:'LarpClient 1.21.11.jar', kind:'utility', size:6439303, sha:'CD903D1702519924D710F496418D672CD5C4A4E8D472E9FDE5680D61CA84179E'},
  {name:'Dupe', file:'Dupe 1.21.11.jar', kind:'utility', size:6439297, sha:'DC61DAB803A054FBEFB9FD004FAAB094A1689AC8A46801BE295248B4C7BCAF3D'},
  {name:'KryptonClient', file:'KryptonClient1.21.11.jar', kind:'utility', size:6439305, sha:'BE7A79783601693887FE56242E313CABB44213823BDC6E730B622EC0690230DB'},
  {name:'67Client', file:'67Client 1.21.11.jar', kind:'utility', size:6439301, sha:'1144D76C5C6EA9D76EAE1B76EDD3A53304A3B9B5767BFA9913EFB651DEA6EB9C'},
  {name:'VapeV4', file:'VapeV4 1.21.11.jar', kind:'pvp', size:6439299, sha:'0A1AFF648DC94425C440DEA74E80D6AEE288DCDEC7A0E2797D22619CDC6EB7F2'},
  {name:'GoobaClient', file:'GoobaClient 1.21.11.jar', kind:'utility', size:6439304, sha:'E8F63DA62F7EA966D7AE6C73E691CC43756AD12F9C5B7CE70F8A5E284A3D1661'},
  {name:'CorzClient', file:'CorzClient 1.21.11.jar', kind:'pvp', size:6439303, sha:'662BD0DEC5E5049E449C8DE23359E72536B92BA89A106EB0FD4EBF3C6005CE36'}
];

const grid = document.querySelector('#client-grid');
const search = document.querySelector('#search');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-state');
let activeFilter = 'all';

function formatSize(bytes) { return `${(bytes / 1024 / 1024).toFixed(2)} MiB`; }
function render() {
  const term = search.value.trim().toLowerCase();
  const visible = clients.filter(client => (activeFilter === 'all' || client.kind === activeFilter) && `${client.name} ${client.file}`.toLowerCase().includes(term));
  count.textContent = visible.length;
  empty.hidden = visible.length > 0;
  grid.innerHTML = visible.map(client => `
    <article class="client-card glass">
      <div class="card-top"><div class="client-symbol">${client.name.slice(0,1)}</div><span class="category ${client.kind}">${client.kind}</span></div>
      <h3>${client.name}</h3><div class="filename">${client.file}</div>
      <div class="card-meta"><span class="meta-chip">Minecraft 1.21.11</span><span class="meta-chip">Free</span></div>
      <div class="integrity"><i></i> JAR integrity check failed · unverified</div>
      <div class="card-bottom"><span class="size-label">${formatSize(client.size)}</span><a class="download-link" href="downloads/${encodeURIComponent(client.file)}" download>Download <span>↓</span></a></div>
      <details class="hash-toggle"><summary>Show SHA-256</summary><code>${client.sha}</code></details>
    </article>`).join('');
}

search.addEventListener('input', render);
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  render();
}));
render();
