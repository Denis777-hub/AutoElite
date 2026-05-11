'use strict';

/* ===== DATE VEHICULE ===== */
const vehicule = [
  {
    id: 1, marca: 'Porsche', model: 'Porsche 911 Turbo S', an: 2024, categorie: 'Sport',
    img: `<img style="width:300px;" src="porsche911.png" alt="porsche911">`,
    pretInchiriere: 350, pretVanzare: 285000,
    disponibilInchiriere: true, disponibilVanzare: false,
    putere: '650 CP', transmisie: 'Automată', combustibil: 'Benzină', km: 0,
    rating: 5.0, nrRecenzii: 48,
    descriere: 'Cel mai performant 911 produs vreodată. Cu motorul biturbo de 3.8L și 650 CP, accelerează de la 0 la 100 km/h în doar 2.7 secunde.',
    featured: true, nou: true
  },
  {
    id: 2, marca: 'BMW', model: 'BMW X7 M60i', an: 2024, categorie: 'SUV',
    img: `<img style="width:300px;" src="bmwx7.png" alt="BMWX7">`,
    pretInchiriere: 180, pretVanzare: 145000,
    disponibilInchiriere: true, disponibilVanzare: true,
    putere: '530 CP', transmisie: 'Automată', combustibil: 'Benzină', km: 12000,
    rating: 4.9, nrRecenzii: 32,
    descriere: 'SUV-ul de lux definitiv. Șapte locuri, confort de limuzină și performanță sportivă. Ideal pentru familii exigente sau călătorii de business.',
    featured: true, nou: false
  },
  {
    id: 3, marca: 'Mercedes-Benz', model: 'Mercedes EQS 580', an: 2023, categorie: 'Electric',
    img: `<img style="width:300px;" src="MercedesEQS.png" alt="MercedesEQS">`,
    pretInchiriere: 220, pretVanzare: 165000,
    disponibilInchiriere: true, disponibilVanzare: true,
    putere: '544 CP', transmisie: 'Automată', combustibil: 'Electric', km: 8500,
    rating: 4.8, nrRecenzii: 21,
    descriere: 'Viitorul mobilității premium. Autonomie de 780 km, interior Hyperscreen de 1.41m și silențiozitate incredibilă.',
    featured: true, nou: false
  },
  {
    id: 4, marca: 'Audi', model: 'Audi RS7 Sportback', an: 2024, categorie: 'Berlina',
    img: `<img style="width:300px;" src="rs7sportback.png" alt="RS7 Sportback">`,
    pretInchiriere: 210, pretVanzare: 128000,
    disponibilInchiriere: true, disponibilVanzare: true,
    putere: '600 CP', transmisie: 'Automată', combustibil: 'Benzină', km: 5200,
    rating: 4.9, nrRecenzii: 39,
    descriere: 'Combinația perfectă între sportivitate și practicitate. 600 CP te proiectează spre orizont.',
    featured: false, nou: true
  },
  {
    id: 5, marca: 'Range Rover', model: 'Range Rover Autobiography', an: 2023, categorie: 'SUV',
    img: `<img style="width:300px;" src="rangerover.png" alt="Range Rover">`,
    pretInchiriere: 280, pretVanzare: 195000,
    disponibilInchiriere: true, disponibilVanzare: false,
    putere: '530 CP', transmisie: 'Automată', combustibil: 'Benzină', km: 18000,
    rating: 4.7, nrRecenzii: 15,
    descriere: 'Regele SUV-urilor. Lux absolut, off-road legend și prezență dominantă.',
    featured: false, nou: false
  },
  {
    id: 6, marca: 'Ferrari', model: 'Ferrari Roma Spider', an: 2024, categorie: 'Sport',
    img: `<img style="width:300px;" src="ferrariromaspider.png" alt="Ferrari Roma Spider">`,
    pretInchiriere: 650, pretVanzare: 298000,
    disponibilInchiriere: true, disponibilVanzare: false,
    putere: '612 CP', transmisie: 'Automată', combustibil: 'Benzină', km: 0,
    rating: 5.0, nrRecenzii: 8,
    descriere: 'Frumosul italian cu capotă decapotabilă. Motor V8 de 3.9L biturbo, sunet inconfundabil.',
    featured: false, nou: true
  },
  {
    id: 7, marca: 'Tesla', model: 'Tesla Model S Plaid', an: 2024, categorie: 'Electric',
    img: `<img style="width:300px;" src="tesla.png" alt="Tesla Model S Plaid">`,
    pretInchiriere: 160, pretVanzare: 115000,
    disponibilInchiriere: true, disponibilVanzare: true,
    putere: '1020 CP', transmisie: 'Automată', combustibil: 'Electric', km: 3200,
    rating: 4.8, nrRecenzii: 44,
    descriere: 'Cea mai rapidă berlină din lume. 0-100 în 2.1 secunde cu Tri-Motor Plaid, autonomie de 637 km.',
    featured: false, nou: false
  },
  {
    id: 8, marca: 'Bentley', model: 'Bentley Continental GT', an: 2023, categorie: 'Berlina',
    img: `<img style="width:300px;" src="bentleycontinental.png" alt="Bentley Continental GT">`,
    pretInchiriere: 420, pretVanzare: 315000,
    disponibilInchiriere: true, disponibilVanzare: false,
    putere: '659 CP', transmisie: 'Automată', combustibil: 'Benzină', km: 22000,
    rating: 4.9, nrRecenzii: 11,
    descriere: 'Grand tourer-ul suprem. Motor W12 de 6.0L, finisaje artizanale.',
    featured: false, nou: false
  },
  {
    id: 9, marca: 'Lamborghini', model: 'Lamborghini Urus S', an: 2024, categorie: 'SUV',
    img: `<img style="width:300px;" src="lambourus.png" alt="Lamborghini Urus S">`,
    pretInchiriere: 490, pretVanzare: 268000,
    disponibilInchiriere: true, disponibilVanzare: false,
    putere: '666 CP', transmisie: 'Automată', combustibil: 'Benzină', km: 1200,
    rating: 5.0, nrRecenzii: 6,
    descriere: 'SUV-ul cu cel mai sportiv ADN. Performanțe de supercar și versatilitate de SUV.',
    featured: false, nou: true
  },
  {
    id: 10, marca: 'BMW', model: 'BMW M3 Competition', an: 2024, categorie: 'Berlina',
    img: `<img style="width:300px;" src="bmwm3.png" alt="BMW M3 Competition">`,
    pretInchiriere: 195, pretVanzare: 95000,
    disponibilInchiriere: true, disponibilVanzare: true,
    putere: '510 CP', transmisie: 'Manuală', combustibil: 'Benzină', km: 4800,
    rating: 4.8, nrRecenzii: 67,
    descriere: 'Berlina sport de referință. Motorul S58 de 3.0L la 510 CP, tracțiune integrală xDrive.',
    featured: false, nou: false
  },
  {
    id: 11, marca: 'Audi', model: 'Audi E-Tron GT', an: 2024, categorie: 'Electric',
    img: `<img style="width:300px;" src="audietron.png" alt="Audi E-Tron GT">`,
    pretInchiriere: 190, pretVanzare: 108000,
    disponibilInchiriere: true, disponibilVanzare: true,
    putere: '598 CP', transmisie: 'Automată', combustibil: 'Electric', km: 6700,
    rating: 4.7, nrRecenzii: 29,
    descriere: 'Eleganța electrică Audi. Design GT pur cu 598 CP, încarcare de 270 kW.',
    featured: false, nou: false
  },
  {
    id: 12, marca: 'Mercedes-AMG', model: 'Mercedes-AMG GT 63 S', an: 2023, categorie: 'Sport',
    img: `<img style="width:300px;" src="mercedesamggt63.png" alt="Mercedes-AMG GT 63 S">`,
    pretInchiriere: 320, pretVanzare: 210000,
    disponibilInchiriere: true, disponibilVanzare: true,
    putere: '639 CP', transmisie: 'Automată', combustibil: 'Benzină', km: 9400,
    rating: 4.9, nrRecenzii: 18,
    descriere: 'Gran turismo AMG în varianta sa supremă. Motor V8 Biturbo 4.0L, aerodinamică activă.',
    featured: false, nou: false
  }
];

/* ===== STARE GLOBALĂ ===== */
let cosArticole = JSON.parse(localStorage.getItem('autoEliteCos') || '[]');
let maxPretFiltru = 1000;
let viewCurentCatalog = 'grid';

/* ===== COȘ — funcții globale ===== */
function actualizeazaCosBadge() {
  document.querySelectorAll('#cosNumar').forEach(badge => {
    badge.textContent = cosArticole.length;
    badge.style.display = cosArticole.length > 0 ? 'flex' : 'none';
  });
}

function salveazaCos() {
  localStorage.setItem('autoEliteCos', JSON.stringify(cosArticole));
}

function adaugaInCos(idVehicul, tip = 'inchiriere') {
  const masina = vehicule.find(m => m.id === idVehicul);
  if (!masina) return;
  const exista = cosArticole.find(a => a.id === idVehicul && a.tip === tip);
  if (exista) { afiseazaToast(`${masina.model} este deja în coș!`, 'info'); return; }
  cosArticole.push({
    id: idVehicul, tip, model: masina.model, img: masina.img,
    pret: tip === 'inchiriere' ? masina.pretInchiriere : masina.pretVanzare,
    pretLabel: tip === 'inchiriere' ? `€${masina.pretInchiriere}/zi` : `€${masina.pretVanzare.toLocaleString('ro-RO')}`,
    tipLabel: tip === 'inchiriere' ? 'Închiriere' : 'Vânzare', an: masina.an
  });
  salveazaCos(); actualizeazaCosBadge();
  afiseazaToast(`${masina.model} adăugat în coș! 🎉`, 'succes');
}

/* ===== CARD MAȘINĂ ===== */
function creeazaCardMasina(masina, optiuni = {}) {
  const { afiseazaTip = true } = optiuni;
  const tipBadge = masina.disponibilVanzare && !masina.disponibilInchiriere ? 'Vânzare'
    : !masina.disponibilVanzare && masina.disponibilInchiriere ? 'Închiriere' : 'Închiriere/Vânzare';
  return `
    <div class="card-masina" onclick="window.location.href='produs.html?id=${masina.id}'">
      <div class="card-masina-imagine">
        <div class="card-masina-badges">
          ${afiseazaTip ? `<span class="badge badge-tip">${tipBadge}</span>` : ''}
          ${masina.nou ? '<span class="badge badge-nou">Nou</span>' : ''}
          <span class="badge badge-category">${masina.categorie}</span>
        </div>
        ${masina.img}
      </div>
      <div class="card-masina-info">
        <div class="card-masina-header">
          <div>
            <p class="card-masina-marca">${masina.marca}</p>
            <h3 class="card-masina-model">${masina.model}</h3>
          </div>
          <div class="card-masina-rating">
            <span class="rating-stea">★</span>
            <span>${masina.rating}</span>
            <span class="rating-nr">(${masina.nrRecenzii})</span>
          </div>
        </div>
        <div class="card-masina-specs">
          <span>⚡ ${masina.putere}</span>
          <span>📅 ${masina.an}</span>
          <span>⛽ ${masina.combustibil}</span>
        </div>
        <div class="card-masina-pret">
          ${masina.disponibilInchiriere ? `<div class="pret-inchiriere">€${masina.pretInchiriere}<span>/zi</span></div>` : ''}
          ${masina.disponibilVanzare ? `<div class="pret-vanzare">€${masina.pretVanzare.toLocaleString('ro-RO')}</div>` : ''}
        </div>
        <div class="card-masina-actiuni">
          ${masina.disponibilInchiriere
            ? `<button class="btn-primar btn-sm" onclick="event.stopPropagation();adaugaInCos(${masina.id},'inchiriere')">🔑 Rezervă</button>`
            : ''}
          ${masina.disponibilVanzare
            ? `<button class="btn-secundar btn-sm" onclick="event.stopPropagation();adaugaInCos(${masina.id},'vanzare')">🏷️ Cumpără</button>`
            : ''}
        </div>
      </div>
    </div>`;
}

/* ===== NAVBAR ===== */
function initNavigatie() {
  const navigatie = document.getElementById('navigatie');
  const btnHamburger = document.getElementById('btnHamburger');
  const navMeniu = document.getElementById('navMeniu');
  if (!navigatie) return;

  window.addEventListener('scroll', () => {
    navigatie.classList.toggle('scrollata', window.scrollY > 20);
  });

  btnHamburger?.addEventListener('click', () => navMeniu.classList.toggle('deschis'));
  document.addEventListener('click', (e) => {
    if (!navigatie.contains(e.target)) navMeniu?.classList.remove('deschis');
  });

  // Marchează linkul activ
  const pagCurenta = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-meniu a[data-pagina]').forEach(a => {
    a.classList.toggle('activ', a.dataset.pagina === pagCurenta.replace('.html',''));
  });

  actualizeazaCosBadge();
}

/* ===== MODAL ===== */
function afiseazaModal(html) {
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;
  document.getElementById('modalContinut').innerHTML = html;
  overlay.classList.remove('ascuns');
  document.body.style.overflow = 'hidden';
}
function inchideModal() {
  const overlay = document.getElementById('modalOverlay');
  if (overlay) { overlay.classList.add('ascuns'); document.body.style.overflow = ''; }
}

/* ===== TOAST ===== */
function afiseazaToast(mesaj, tip = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const iconite = { succes: '✅', eroare: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${tip}`;
  toast.innerHTML = `<span>${iconite[tip]||'ℹ️'}</span> ${mesaj}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.transition = 'all 0.3s ease';
    toast.style.transform = 'translateX(120%)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ===== FILTRE CATALOG ===== */
function actualizaSlider() {
  maxPretFiltru = parseInt(document.getElementById('sliderPret')?.value || 1000);
  document.getElementById('sliderValoare').textContent = `€${maxPretFiltru}`;
  aplicaFiltre();
}

function aplicaFiltre() {
  const grid = document.getElementById('gridCatalog');
  if (!grid) return;

  const categorieChecks = [...document.querySelectorAll('#filtreCategorie input:checked')].map(c => c.value);
  const inclInchiriere = document.getElementById('filtruInchiriere')?.checked ?? true;
  const inclVanzare = document.getElementById('filtruVanzare')?.checked ?? true;
  const sortare = document.getElementById('selectSortare')?.value || 'default';

  let lista = vehicule.filter(m => {
    const catOk = categorieChecks.includes('Toate') || categorieChecks.includes(m.categorie);
    const tipOk = (inclInchiriere && m.disponibilInchiriere) || (inclVanzare && m.disponibilVanzare);
    const pretOk = m.pretInchiriere <= maxPretFiltru;
    return catOk && tipOk && pretOk;
  });

  if (sortare === 'pret-asc') lista.sort((a,b) => a.pretInchiriere - b.pretInchiriere);
  else if (sortare === 'pret-desc') lista.sort((a,b) => b.pretInchiriere - a.pretInchiriere);
  else if (sortare === 'an-desc') lista.sort((a,b) => b.an - a.an);

  grid.innerHTML = lista.length
    ? lista.map(m => creeazaCardMasina(m)).join('')
    : '<p style="grid-column:1/-1;text-align:center;padding:40px;color:var(--culoare-text-ter)">Niciun vehicul găsit cu filtrele selectate.</p>';

  const nrEl = document.getElementById('catalogNrRezultate');
  if (nrEl) nrEl.textContent = `${lista.length} vehicule găsite`;
}

function resetFiltre() {
  document.querySelectorAll('#filtreCategorie input').forEach((cb, i) => cb.checked = i === 0);
  const fi = document.getElementById('filtruInchiriere');
  const fv = document.getElementById('filtruVanzare');
  if (fi) fi.checked = true;
  if (fv) fv.checked = true;
  const sl = document.getElementById('sliderPret');
  if (sl) { sl.value = 1000; maxPretFiltru = 1000; document.getElementById('sliderValoare').textContent = '€1000'; }
  const ss = document.getElementById('selectSortare');
  if (ss) ss.value = 'default';
  aplicaFiltre();
}

function filtreazaCatalog(categorie) {
  window.location.href = `catalog.html?cat=${encodeURIComponent(categorie)}`;
}

function schimbaView(tip) {
  viewCurentCatalog = tip;
  const grid = document.getElementById('gridCatalog');
  if (!grid) return;
  grid.classList.toggle('view-lista', tip === 'lista');
  document.getElementById('btnGrid')?.classList.toggle('activ', tip === 'grid');
  document.getElementById('btnLista')?.classList.toggle('activ', tip === 'lista');
}

/* ===== COS PAGE ===== */
function stergedinCos(idVehicul, tip) {
  cosArticole = cosArticole.filter(a => !(a.id === idVehicul && a.tip === tip));
  salveazaCos(); actualizeazaCosBadge(); afiseazaCos();
  afiseazaToast('Vehicul eliminat din coș', 'info');
}

function afiseazaCos() {
  const containerCos = document.getElementById('cosLayout');
  if (!containerCos) return;
  if (cosArticole.length === 0) {
    containerCos.innerHTML = `
      <div class="cos-gol">
        <div class="cos-gol-icon">🛒</div>
        <h2>Coșul este gol</h2>
        <p>Nu ai niciun vehicul selectat momentan</p>
        <a href="catalog.html" class="btn-primar">Explorează Catalogul</a>
      </div>`;
    return;
  }
  const totalPret = cosArticole.reduce((sum, a) => sum + a.pret, 0);
  const nrInchirieri = cosArticole.filter(a => a.tip === 'inchiriere').length;
  const nrVanzari = cosArticole.filter(a => a.tip === 'vanzare').length;
  containerCos.innerHTML = `
    <div class="cos-cu-produse">
      <div class="cos-articole">
        ${cosArticole.map(a => `
          <div class="cos-item">
            <div class="cos-item-imagine">${a.img}</div>
            <div class="cos-item-info">
              <h3>${a.model}</h3>
              <span class="cos-item-tip">${a.tipLabel}</span>
              <p class="cos-item-detalii">An: ${a.an}</p>
            </div>
            <div class="cos-item-actiuni">
              <span class="cos-item-pret">${a.pretLabel}</span>
              <button class="btn-sterge-item" onclick="stergedinCos(${a.id},'${a.tip}')" title="Elimină">✕</button>
            </div>
          </div>`).join('')}
      </div>
      <div class="cos-sumar">
        <h3>Sumar Comandă</h3>
        ${nrInchirieri > 0 ? `<div class="sumar-rand"><span>Închirieri (${nrInchirieri})</span><span>${nrInchirieri} vehicul${nrInchirieri!==1?'e':''}</span></div>` : ''}
        ${nrVanzari > 0 ? `<div class="sumar-rand"><span>Vânzări (${nrVanzari})</span><span>${nrVanzari} vehicul${nrVanzari!==1?'e':''}</span></div>` : ''}
        <div class="sumar-rand"><span>TVA inclus</span><span>✓</span></div>
        <div class="sumar-total"><span>Total</span><span>€${totalPret.toLocaleString('ro-RO')}</span></div>
        <button class="btn-primar btn-full" onclick="finalizeazaComanda()">Finalizează Comanda</button>
        <a href="catalog.html" class="btn-secundar btn-full" style="margin-top:10px;display:block;text-align:center;padding:12px">Continuă Cumpărăturile</a>
      </div>
    </div>`;
}

function finalizeazaComanda() {
  if (cosArticole.length === 0) return;
  afiseazaModal(`
    <div class="modal-icon">🎉</div>
    <h2>Comandă Trimisă!</h2>
    <p>Echipa AutoElite te va contacta în maximum <strong>2 ore</strong> pentru confirmarea detaliilor.</p>
    <p style="margin-top:12px;font-size:13px;color:var(--culoare-text-ter)">Număr comandă: <strong>#AE${Date.now().toString().slice(-6)}</strong></p>
    <button class="btn-primar" onclick="inchideModal();window.location.href='index.html'" style="margin-top:8px">Înapoi Acasă</button>`);
  cosArticole = []; salveazaCos(); actualizeazaCosBadge();
}

/* ===== FORMULARE ===== */
function calculeazaCostEstimat() {
  const dataStart = document.getElementById('rezDataStart')?.value;
  const dataEnd = document.getElementById('rezDataEnd')?.value;
  if (!dataStart || !dataEnd) return;
  const nrZile = Math.ceil((new Date(dataEnd) - new Date(dataStart)) / 86400000);
  if (nrZile <= 0) return;
  document.getElementById('costZile').textContent = `${nrZile} zile`;
  const pretBaza = 200 * nrZile;
  document.getElementById('costBaza').textContent = `€${pretBaza.toLocaleString('ro-RO')}`;
  let extra = 0;
  if (document.getElementById('extraSofer')?.checked) extra += 80 * nrZile;
  if (document.getElementById('extraGps')?.checked) extra += 10 * nrZile;
  if (document.getElementById('extraLivrare')?.checked) extra += 50;
  if (document.getElementById('extraAsigurare')?.checked) extra += 25 * nrZile;
  document.getElementById('costExtra').textContent = `€${extra.toLocaleString('ro-RO')}`;
  document.getElementById('costTotal').textContent = `€${(pretBaza + extra).toLocaleString('ro-RO')}`;
}

function trimiteRezervare(event) {
  event.preventDefault();
  const prenume = document.getElementById('rezPrenume')?.value;
  const dataStart = document.getElementById('rezDataStart')?.value;
  const dataEnd = document.getElementById('rezDataEnd')?.value;
  if (!dataStart || !dataEnd) { afiseazaToast('Selectează datele de închiriere', 'eroare'); return; }
  if (new Date(dataEnd) <= new Date(dataStart)) { afiseazaToast('Data returnare trebuie să fie după data preluării!', 'eroare'); return; }
  afiseazaModal(`
    <div class="modal-icon">✅</div>
    <h2>Rezervare Confirmată!</h2>
    <p>Mulțumim, <strong>${prenume}</strong>! Vei primi un email de confirmare în câteva minute.</p>
    <p style="margin-top:12px;font-size:13px;color:var(--culoare-text-ter)">Cod rezervare: <strong>RZ${Date.now().toString().slice(-8)}</strong></p>
    <button class="btn-primar" onclick="inchideModal()" style="margin-top:8px">Excelent!</button>`);
}

function trimiteOfertaVanzare(event) {
  event.preventDefault();
  const marca = document.getElementById('vandMarca')?.value;
  const model = document.getElementById('vandModel')?.value;
  afiseazaModal(`
    <div class="modal-icon">🚗</div>
    <h2>Evaluare Solicitată!</h2>
    <p>Am primit cererea pentru <strong>${marca} ${model}</strong>. Te contactăm în maxim <strong>24 de ore</strong>.</p>
    <button class="btn-primar" onclick="inchideModal()" style="margin-top:8px">Mulțumesc!</button>`);
}

function trimiteContact(event) {
  event.preventDefault();
  const prenume = document.getElementById('cntPrenume')?.value;
  afiseazaModal(`
    <div class="modal-icon">📬</div>
    <h2>Mesaj Trimis!</h2>
    <p>Mulțumim, <strong>${prenume}</strong>! Îți vom răspunde în mai puțin de 4 ore.</p>
    <button class="btn-primar" onclick="inchideModal()" style="margin-top:8px">Mulțumesc!</button>`);
}

function schimbaTabVanzare(tab, buton) {
  document.getElementById('tabCumpar').classList.toggle('ascuns', tab !== 'cumpar');
  document.getElementById('tabVand').classList.toggle('ascuns', tab !== 'vand');
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('activ'));
  buton.classList.add('activ');
}

/* ===== INIT COMUN ===== */
document.addEventListener('DOMContentLoaded', () => {
  initNavigatie();

  document.getElementById('modalOverlay')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) inchideModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') inchideModal(); });

  const azi = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(inp => inp.setAttribute('min', azi));
  document.getElementById('rezDataStart')?.addEventListener('change', calculeazaCostEstimat);
  document.getElementById('rezDataEnd')?.addEventListener('change', calculeazaCostEstimat);
  document.querySelectorAll('.checkboxuri-extra input').forEach(cb => cb.addEventListener('change', calculeazaCostEstimat));

  // Init badge
  const badge = document.getElementById('cosNumar');
  if (badge && cosArticole.length === 0) badge.style.display = 'none';
});
