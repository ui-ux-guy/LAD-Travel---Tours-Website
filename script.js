
/* ============ WEBSITE CONTENT ============ */

// Helpers
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// SERVICES
const SVC = [
 {
  k:'Airline booking',
  i:'✈️',
  d:'Domestic and international flights at fair fares.',
  l:[
   'Fare comparison across airlines',
   'Reservations and ticket issuance',
   'Rebooking and name corrections',
   'Baggage and seat add-ons'
  ],
  need:[
   'Traveler names exactly as in the passport',
   'Preferred route and dates',
   'Number of passengers',
   'Baggage needs'
  ],
  tip:'Tip: book as early as you can. Fares usually rise closer to the travel date.'
 },
 {
  k:'Visa assistance',
  i:'🛂',
  d:'Application guidance, document checking and appointments.',
  l:[
   'Requirement checklist for your passport',
   'Document review before submission',
   'Form filling and appointment help',
   'Flight and hotel reservations for applications'
  ],
  need:[
   'Valid passport',
   'Destination and travel dates',
   'Employment or business documents',
   'Bank and income documents'
  ],
  tip:'Tip: send your documents early so we can check them well before your appointment.'
 },
 {
  k:'Hotel booking',
  i:'🏨',
  d:'Stays that match your budget and itinerary.',
  l:[
   'Hotels, resorts and apartments',
   'Family and group rooms',
   'Best-rate search',
   'Confirmation vouchers'
  ],
  need:[
   'Destination and dates',
   'Number of guests and rooms',
   'Budget range',
   'Preferred area or amenities'
  ],
  tip:'Tip: tell us your budget up front so we can match the right stay.'
 },
 {
  k:'Ferry booking',
  i:'⛴️',
  d:'Sea travel across the islands.',
  l:[
   'Major ferry routes',
   'Schedule and fare checking',
   'Group and vehicle bookings'
  ],
  need:[
   'Route and travel date',
   'Number of passengers',
   'Vehicle details, if any',
   'Preferred accommodation class'
  ],
  tip:'Tip: ferry schedules can change with the weather, so confirm before you travel.'
 },
 {
  k:'Tour packages',
  i:'🌏',
  d:'Ready-made or custom itineraries.',
  l:[
   'Local and international tours',
   'Family, honeymoon and group trips',
   'Transfers, guides and activities'
  ],
  need:[
   'Destination ideas',
   'Travel dates',
   'Group size and ages',
   'Budget and interests'
  ],
  tip:'Tip: not sure where to go? Tell us your budget and who is traveling.'
 },
 {
  k:'Travel insurance',
  i:'🛡️',
  d:'Cover for medical costs, delays and lost baggage.',
  l:[
   'Required for Schengen visas',
   'Single-trip and multi-trip plans',
   'Medical and trip-cancellation cover'
  ],
  need:[
   'Traveler names and birth dates',
   'Trip dates and destination',
   'Passport details',
   'Any visa insurance requirements'
  ],
  tip:'Tip: arrange cover as soon as you book your trip.'
 }
];

// GENERAL VISA REQUIREMENTS
const GEN = {
 k:'General requirements',
 t:'Applies to most visa applications',
 l:[
  'Passport valid for at least 6 months, with blank pages',
  'Recent passport-size photos',
  'Completed application form',
  'Proof of funds (bank certificate, recent statements)',
  'Proof of work or business (employment certificate, ITR, business papers)',
  'Travel itinerary',
  'Flight and hotel reservations, where accepted',
  'Travel insurance, where required'
 ]
};

// VISA DESTINATIONS
const VISA = [
 {
  k:'Schengen',
  f:'🇪🇺',
  t:'Europe, up to 90 days',
  l:[
   'Passport valid 3+ months after return',
   'Completed application form and photos',
   'Round-trip flight reservation',
   'Hotel bookings or invitation letter',
   'Travel insurance (€30,000 cover)',
   'Bank certificate, ITR, employment or business papers'
  ]
 },
 {
  k:'Japan',
  f:'🇯🇵',
  t:'Tourist visa',
  l:[
   'Passport and photo',
   'Application form and itinerary',
   'Bank certificate and proof of income',
   'Employment or business documents',
   'Flight and hotel details'
  ]
 },
 {
  k:'Australia',
  f:'🇦🇺',
  t:'Visitor visa',
  l:[
   'Valid passport',
   'Online application',
   'Proof of funds and employment',
   'Travel history and itinerary',
   'Health and character documents if requested'
  ]
 },
 {
  k:'Canada',
  f:'🇨🇦',
  t:'Visitor visa',
  l:[
   'Valid passport and photos',
   'Online application and fee',
   'Proof of funds and ties to the Philippines',
   'Travel history and itinerary',
   'Biometrics appointment'
  ]
 },
 {
  k:'Other countries',
  f:'🌐',
  t:'And more',
  l:[
   'Tell us your destination',
   'We confirm current requirements',
   'We prepare and review your documents'
  ]
 }
];

// TOUR PACKAGES
const PK = [
 {
  n:'Japan Cherry Blossom',
  c:'Intl',
  d:'6D5N · Tokyo, Mt. Fuji, Kyoto',
  img:'images/packages/japan.jpg'
 },
 {
  n:'Greece Island Escape',
  c:'Intl',
  d:'7D6N · Athens and Santorini',
  img:'images/packages/santorini.jpg'
 },
 {
  n:'Europe Highlights',
  c:'Intl',
  d:'10D9N · Paris, Rome, Zurich',
  img:'images/packages/europe.jpg'
 },
 {
  n:'Hong Kong Family Fun',
  c:'Intl',
  d:'4D3N · Disneyland and city tour',
  img:'images/packages/hongkong.jpg'
 },
 {
  n:'Boracay Beach Break',
  c:'Domestic',
  d:'3D2N · Hotel, transfers, island hopping',
  img:'images/packages/boracay.jpg'
 },
 {
  n:'Cebu and Bohol',
  c:'Domestic',
  d:'4D3N · Beaches, tarsiers, Chocolate Hills',
  img:'images/packages/bohol.jpg'
 }
];

/* ============ SERVICE DROPDOWNS ============ */
const opts =
 SVC.map(s => `<option>${s.k}</option>`).join('') +
 '<option>Not sure yet</option>';

$('#q-s').innerHTML = opts;
$('#f-s').innerHTML = opts;

/* Prevent selecting a past travel month */
const thisMonth = new Date().toISOString().slice(0,7);

$('#q-w').min = thisMonth;
$('#f-w').min = thisMonth;

/* Footer year */
$('#yr').textContent = new Date().getFullYear();

/* ============ GO TO CONTACT FORM ============ */
const goForm = (s,d) => {
 location.hash = 'contact';

 if(s) $('#f-s').value = s;
 if(d) $('#f-d').value = d;
};

/* ============ HOME SERVICE CARDS ============ */
$('#svc-home').innerHTML = SVC.map((s,i) => `
 <a class="card" href="#services" data-svc="${i}">
  <h3>${s.k}</h3>
  <p>${s.d}</p>
 </a>
`).join('');

/* ============ TOUR PACKAGE CARD ============ */
const pkCard = p => `
 <a class="pkc" href="#contact" data-pk="${p.n}" style="--img:url('${p.img}')">
  <span class="tag">${p.c === 'Intl' ? 'International' : 'Domestic'}</span>
  <span class="pk-b">
   <b>${p.n}</b>
   <small>${p.d}</small>
  </span>
 </a>
`;

$('#pk-home').innerHTML = PK.slice(0,3).map(pkCard).join('');

/* ============ TOUR PACKAGE FILTER TABS ============ */
function tabs(el,items,cur,fn){
 el.innerHTML = items.map((t,i) => `
  <button
   type="button"
   aria-pressed="${i === cur}"
   class="${i === cur ? 'on' : ''}"
   data-i="${i}">
   ${t}
  </button>
 `).join('');

 el.onclick = e => {
  const b = e.target.closest('button');
  if(b) fn(+b.dataset.i);
 };
}

/* ============ SERVICES PAGE ============ */
function svc(i = 0,scroll){
 const s = SVC[i];

 $('#svc-list').innerHTML = SVC.map((x,j) => `
  <button
   type="button"
   class="sbox${j === i ? ' on' : ''}"
   data-ssel="${j}"
   aria-pressed="${j === i}">

   <span class="ico">${x.i}</span>

   <span>
    <b>${x.k}</b>
    <small>${x.d}</small>
   </span>

  </button>
 `).join('');

 $('#svc-panel').innerHTML = `
  <div class="ph">
   <span class="ico big">${s.i}</span>

   <div>
    <h2>${s.k}</h2>
    <p>${s.d}</p>
   </div>
  </div>

  <div class="two">

   <div>
    <h3>What's included</h3>
    <ul class="checks">
     ${s.l.map(x => `<li>${x}</li>`).join('')}
    </ul>
   </div>

   <div>
    <h3>What we need from you</h3>
    <ul class="checks">
     ${s.need.map(x => `<li>${x}</li>`).join('')}
    </ul>
   </div>

  </div>

  <p class="note">${s.tip}</p>

  <div class="row">
   <button class="btn" type="button" data-ask="${s.k}">
    Inquire about ${s.k.toLowerCase()}
   </button>

   <a class="btn alt" href="tel:+639691143020">
    Call +63 969 1143 020
   </a>
  </div>
 `;

 if(scroll && innerWidth <= 820){
  $('#svc-panel').scrollIntoView({
   behavior:'smooth',
   block:'start'
  });
 }
}

/* ============ VISA HELP PAGE ============ */
function visa(){
 const v = GEN;

 $('#visa-gen').innerHTML = '';

 $('#visa-panel').innerHTML = `
  <div class="visa-intro">
   <span class="visa-kicker">BEFORE YOU APPLY</span>
   <h2>General visa requirements</h2>
   <p>${v.t}. Prepare these commonly requested documents:</p>
  </div>

  <ul class="checks">
   ${v.l.map(x => `<li>${x}</li>`).join('')}
  </ul>

  <div class="row">
   <button class="btn" type="button" data-ask="Visa assistance">
    Start my visa application
   </button>
  </div>

  <p class="note">
   This is a general guide only. Requirements vary by destination and applicant,
   and may change. We confirm the current checklist for your case.
  </p>
 `;
}

/* ============ TOUR PACKAGES PAGE ============ */
function pk(c = 'All'){
 const L = ['All','International','Domestic'];

 tabs(
  $('#pk-tabs'),
  L,
  L.indexOf(c),
  i => pk(L[i])
 );

 $('#pk-grid').innerHTML = PK
  .filter(p => c === 'All' || (c === 'International') === (p.c === 'Intl'))
  .map(pkCard)
  .join('');
}

/* Build page content */
svc();
visa();
pk();

/* ============ BUTTON CLICKS ============ */
document.addEventListener('click',e => {

 const t = e.target.closest('[data-svc],[data-pk],[data-ask],[data-ssel]');

 if(!t) return;

 if(t.tagName === 'A') e.preventDefault();

 if(t.dataset.ssel !== undefined){
  svc(+t.dataset.ssel,true);
 }

 else if(t.dataset.vsel !== undefined){
  visa(+t.dataset.vsel);
 }

 else if(t.dataset.svc !== undefined){
  svc(+t.dataset.svc);
  location.hash = 'services';
 }

 else if(t.dataset.pk){
  goForm('Tour packages',t.dataset.pk);
 }

 else{
  goForm(t.dataset.ask,t.dataset.dest);
 }

});

/* ============ HOME QUICK QUOTE FORM ============ */
$('#quick').onsubmit = e => {
 e.preventDefault();

 goForm($('#q-s').value,$('#q-d').value);

 $('#f-w').value = $('#q-w').value;
};

/* ============ CONTACT INQUIRY FORM ============ */
let lastInquiry = '';

const copyInquiry = () => {
 return navigator.clipboard
  ? navigator.clipboard.writeText(lastInquiry)
  : Promise.reject();
};

$('#form').onsubmit = e => {
 e.preventDefault();

 lastInquiry = `
Name: ${$('#f-n').value}
Phone: ${$('#f-p').value}
Service: ${$('#f-s').value}
Destination: ${$('#f-d').value}
Travel month: ${$('#f-w').value}
Travelers: ${$('#f-t').value}

${$('#f-m').value}
`.trim();

 $('#mail').href =
  'mailto:lad.travel0208@gmail.com?subject=' +
  encodeURIComponent('Inquiry: ' + $('#f-s').value) +
  '&body=' +
  encodeURIComponent(lastInquiry);

 $('#copy-note').textContent = '';
 $('#ok').style.display = 'block';

 $('#ok').scrollIntoView({
  behavior:'smooth',
  block:'nearest'
 });
};

/* Messenger: copy the inquiry so the visitor can paste it into chat */
$('#msg-send').onclick = () => {
 copyInquiry()
  .then(() => {
   $('#copy-note').textContent = 'Inquiry copied. Paste it in the Messenger chat.';
  })
  .catch(() => {});
};

/* Copy inquiry button */
$('#copy').onclick = () => {
 copyInquiry()
  .then(() => {
   $('#copy-note').textContent = 'Inquiry copied.';
  })
  .catch(() => {
   $('#copy-note').textContent = 'Could not copy. Please select the text and copy it manually.';
  });
};

/* ============ PAGE NAVIGATION ============ */
const names = [
 'home',
 'services',
 'visa',
 'packages',
 'about',
 'contact'
];

const TITLES = {
 home:'LAD Travel & Tours – Travel & Visa Partner',
 services:'Services | LAD Travel & Tours',
 visa:'Visa Help | LAD Travel & Tours',
 packages:'Tour Packages | LAD Travel & Tours',
 about:'About | LAD Travel & Tours',
 contact:'Get a Free Quote | LAD Travel & Tours'
};

function route(){
 const h = location.hash.slice(1);
 const n = names.includes(h) ? h : 'home';

 $$('.view').forEach(v => {
  v.classList.toggle('on',v.id === 'v-' + n);
 });

 $$('nav a').forEach(a => {
  const on = a.getAttribute('href') === '#' + n;

  a.classList.toggle('on',on);

  if(on){
   a.setAttribute('aria-current','page');
  }else{
   a.removeAttribute('aria-current');
  }
 });

 document.title = TITLES[n];

 closeMenu();

 scrollTo({
  top:0,
  behavior:'instant'
 });
}

addEventListener('hashchange',route);

/* ============ MOBILE MENU ============ */
function closeMenu(){
 $('#nav').classList.remove('open');
 $('#menu').setAttribute('aria-expanded','false');
}

$('#menu').onclick = () => {
 const o = $('#nav').classList.toggle('open');
 $('#menu').setAttribute('aria-expanded',o);
};

document.addEventListener('click',e => {
 if(!e.target.closest('#nav,#menu')){
  closeMenu();
 }
});

document.addEventListener('keydown',e => {
 if(e.key === 'Escape'){
  closeMenu();
 }
});

/* ============ SCROLL EXTRAS ============ */
addEventListener('scroll',() => {
 $('header').classList.toggle('scrolled',scrollY > 8);
 $('#up').classList.toggle('show',scrollY > 500);
},{passive:true});

$('#up').onclick = () => {
 scrollTo({
  top:0,
  behavior:'smooth'
 });
};

/* ============ SKIP LINK ============ */
$('#skip').onclick = () => {
 $('#main').focus();
};

/* Show the correct page when the website first loads */
route();
