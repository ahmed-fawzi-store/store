const PRODUCTS = [
  {id:'p01', name:'قميص قطن كلاسيك أبيض', cat:'men', catLabel:'رجالي', source:'نمشي', price:129, img:'p01-shirt-white.jpg'},
  {id:'p02', name:'تيشيرت أسود قطن فاخر', cat:'men', catLabel:'رجالي', source:'نون', price:69, img:'p02-tshirt-black.jpg'},
  {id:'p03', name:'جينز أزرق سليم فيت', cat:'men', catLabel:'رجالي', source:'أمازون', price:159, img:'p03-jeans.jpg'},
  {id:'p04', name:'جاكيت جلد بني', cat:'men', catLabel:'رجالي', source:'علي إكسبريس', price:299, img:'p04-jacket.jpg'},
  {id:'p05', name:'فستان صيفي مزهر ميدي', cat:'women', catLabel:'نسائي', source:'شي إن', price:189, img:'p05-dress.jpg'},
  {id:'p06', name:'عباية سوداء بمطرزات ناعمة', cat:'women', catLabel:'نسائي', source:'نمشي', price:349, img:'p06-abaya.jpg'},
  {id:'p07', name:'بلوزة ساتان بلون شامبين', cat:'women', catLabel:'نسائي', source:'ستايلي', price:139, img:'p07-blouse.jpg'},
  {id:'p08', name:'حجاب شيفون روز هادئ', cat:'women', catLabel:'نسائي', source:'نون', price:59, img:'p08-hijab.jpg'},
  {id:'p09', name:'ساعة رجالية بسوار جلد', cat:'accessories', catLabel:'إكسسوارات', source:'أمازون', price:249, img:'p09-watch.jpg'},
  {id:'p10', name:'نظارة شمسية أفياتور ذهبية', cat:'accessories', catLabel:'إكسسوارات', source:'شي إن', price:89, img:'p10-sunglasses.jpg'},
  {id:'p11', name:'حقيبة يد نسائية بيج', cat:'accessories', catLabel:'إكسسوارات', source:'نمشي', price:219, img:'p11-handbag.jpg'},
  {id:'p12', name:'محفظة جلد طبيعي بني', cat:'accessories', catLabel:'إكسسوارات', source:'نون', price:99, img:'p12-wallet.jpg'},
  {id:'p13', name:'حذاء أوكسفورد جلد أسود', cat:'men', catLabel:'رجالي', source:'ستايلي', price:279, img:'p13-shoes.jpg'},
];

const grid = document.getElementById('productGrid');
const cartCountEl = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const backdrop = document.getElementById('drawerBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const toast = document.getElementById('toast');
let cart = {};

const fmt = n => n.toLocaleString('ar-SA') + ' ر.س';

function renderProducts(filter='all'){
  grid.innerHTML = '';
  PRODUCTS.filter(p => filter==='all' || p.cat===filter).forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.id = p.cat;
    card.innerHTML = `
      <div class="product-media"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
      <div class="product-body">
        <span class="product-source">من ${p.source}</span>
        <div class="product-name">${p.name}</div>
        <div class="product-cat">${p.catLabel}</div>
        <div class="product-foot">
          <div class="product-price">${fmt(p.price)}</div>
          <button class="add-btn" data-add="${p.id}">أضف للسلة</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

function renderCart(){
  const items = Object.values(cart);
  const count = items.reduce((s,i)=>s+i.qty,0);
  cartCountEl.textContent = count;
  if(!items.length){
    cartItemsEl.innerHTML = '<p class="cart-empty">السلة فارغة — أضف ما يعجبك ✨</p>';
  } else {
    cartItemsEl.innerHTML = '';
    items.forEach(i => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${i.p.img}" alt="${i.p.name}">
        <div class="cart-item-info">
          <div class="cart-item-name">${i.p.name}</div>
          <div class="cart-item-price">${fmt(i.p.price)}</div>
        </div>
        <div class="qty">
          <button data-dec="${i.p.id}">−</button><span>${i.qty}</span><button data-inc="${i.p.id}">+</button>
        </div>`;
      cartItemsEl.appendChild(row);
    });
  }
  const total = items.reduce((s,i)=>s+i.qty*i.p.price,0);
  cartTotalEl.textContent = fmt(total);
}

function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'), 1800);
}

document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  if(add){
    const p = PRODUCTS.find(x=>x.id===add.dataset.add);
    cart[p.id] = cart[p.id] || {p, qty:0};
    cart[p.id].qty++;
    renderCart();
    showToast('اتضاف للسلة: ' + p.name);
  }
  if(inc){ cart[inc.dataset.inc].qty++; renderCart(); }
  if(dec){
    const it = cart[dec.dataset.dec];
    it.qty--;
    if(it.qty<=0) delete cart[dec.dataset.dec];
    renderCart();
  }
});

document.getElementById('filters').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if(!chip) return;
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
  chip.classList.add('active');
  renderProducts(chip.dataset.filter);
});

const openCart = () => { cartDrawer.classList.add('open'); backdrop.classList.add('show'); cartDrawer.setAttribute('aria-hidden','false'); };
const closeCart = () => { cartDrawer.classList.remove('open'); backdrop.classList.remove('show'); cartDrawer.setAttribute('aria-hidden','true'); };
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
backdrop.addEventListener('click', closeCart);

document.getElementById('checkoutBtn').addEventListener('click', () => {
  showToast('نسخة معاينة — الطلب غير مفعّل حاليًا');
});

document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('mainNav').classList.toggle('open');
});
document.querySelectorAll('.main-nav a').forEach(a => a.addEventListener('click', () => {
  document.getElementById('mainNav').classList.remove('open');
}));

renderProducts();
renderCart();
