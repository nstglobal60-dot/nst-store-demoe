const PRODUCTS = [
{id:1,name:'Wireless Headphones',price:32116810,category:'Electronics',img:'images/Wireless Headphones.webp'},
{id:2,name:'Smartphone X200',price:151628200,category:'Electronics',img:'images/Smartphone X200.webp'},
{id:3,name:'Laptop Pro 14"',price:94810130,category:'Computers',img:'images/Laptop Pro 14.webp'},
{id:4,name:'Running Shoes',price:18000,category:'Fashion',img:'images/Running Shoes 2.jpeg'},
{id:5,name:'Leather Wallet',price:4500,category:'Fashion',img:'images/Leather Wallet.jpeg'},
{id:6,name:'Coffee Maker',price:73500000,category:'Home',img:'images/Coffee Maker.jpeg'},
{id:7,name:'Blender Pro',price:74000000,category:'Home',img:'images/Blender Pro.jpeg'},
{id:8,name:'Desk Lamp',price:9500,category:'Home',img:'images/Desh Lamp.jpeg'},
{id:9,name:'Gaming Mouse',price:12500000,category:'Computers',img:'images/Gaming Mouse.jpeg'},
{id:10,name:'Office Chair',price:330000000,category:'Furniture',img:'images/Office Chair.webp'},
{id:11,name:'4K Monitor',price:571500, category:'Computers',img:'images/4K Monitor.webp'},
{id:12,name:'Scented Candles (Set)',price:24351,category:'Home',img:'images/Scented Candles (Set).jpeg'},
{id:13,name:'Backpack Explorer',price:15500000,category:'Fashion',img:'images/Backpack Explorer.webp'},
{id:14,name:'Fitness Band',price:144500,category:'Electronics',img:'images/Fitness Band.webp'},
{id:15,name:'Smartwatch S',price:165000,category:'Electronics',img:'images/Smartwatch S.webp'},
{id:16,name:'Cookware Set',price:21759900,category:'Home',img:'images/Cookware Set.jpeg'},
{id:17,name:'Sunglasses',price:8160000,category:'Fashion',img:'images/Sunglasses.webp'},
{id:18,name:'Portable Charger',price:75880,category:'Electronics',img:'images/Portable Charger.webp'},
{id:19,name:'Wireless Speaker',price:90000,category:'Electronics',img:'images/Wireless Speaker.webp'},
{id:20,name:'Bedside Rug',price:73990,category:'Home',img:'images/Bedside Rug.webp'},
];

let state = {
  products:[...PRODUCTS],
  cart:{} // reset on refresh
};

const productsEl = document.getElementById('products');
const cartPane = document.getElementById('cartPane');
const toggleCartBtn = document.getElementById('toggleCart');
const closeCartBtn = document.getElementById('closeCart');
const cartCountEl = document.getElementById('cartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const categorySelect = document.getElementById('categorySelect');

function initCategories(){
  const cats = Array.from(new Set(PRODUCTS.map(p=>p.category)));
  cats.forEach(c=>{
    const opt = document.createElement('option'); opt.value=c; opt.textContent=c; categorySelect.appendChild(opt);
  })
}

function renderProducts(list){
  productsEl.innerHTML='';
  list.forEach(p=>{
    const card=document.createElement('div'); card.className='card';
    card.innerHTML=`
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="price">₦${p.price.toLocaleString()}</div>
      <div class="actions">
        <button class="btn" data-id="${p.id}" data-action="view">View</button>
        <button class="btn primary" data-id="${p.id}" data-action="add">Add</button>
      </div>
    `;
    productsEl.appendChild(card);
  });
}

function renderCart(){
  cartItemsEl.innerHTML='';
  const ids=Object.keys(state.cart);
  if(ids.length===0){cartItemsEl.innerHTML='<div>Your cart is empty.</div>';}
  ids.forEach(id=>{
    const qty=state.cart[id]; const p=PRODUCTS.find(x=>x.id==id);
    const node=document.createElement('div'); node.className='cart-item';
    node.innerHTML=`
      <img src="${p.img}" alt="${p.name}">
      <div style="flex:1">
        <div>${p.name}</div>
        <div>₦${p.price.toLocaleString()} • Qty: ${qty}</div>
        <div>
          <button class="btn" data-action="dec" data-id="${id}">-</button>
          <button class="btn" data-action="inc" data-id="${id}">+</button>
          <button class="btn" data-action="remove" data-id="${id}">Remove</button>
        </div>
      </div>
    `;
    cartItemsEl.appendChild(node);
  });
  cartCountEl.textContent = ids.reduce((s,i)=>s+state.cart[i],0);
  cartSubtotalEl.textContent = ids.reduce((sum,id)=>{
    const p=PRODUCTS.find(x=>x.id==id); return sum + (p.price*state.cart[id]);
  },0).toLocaleString();
}

function addToCart(id,qty=1){id=String(id); state.cart[id]=(state.cart[id]||0)+qty; renderCart();}
function removeFromCart(id){delete state.cart[String(id)]; renderCart();}
function setQty(id,qty){if(qty<1) removeFromCart(id); else {state.cart[String(id)]=qty; renderCart();}}

productsEl.addEventListener('click',e=>{
  const btn=e.target.closest('button'); if(!btn) return;
  const action=btn.dataset.action,id=btn.dataset.id;
  if(action==='add') addToCart(id);
  if(action==='view') openProductModal(id);
});

cartItemsEl.addEventListener('click',e=>{
  const btn=e.target.closest('button'); if(!btn) return; const action=btn.dataset.action,id=btn.dataset.id;
  if(action==='inc') setQty(id,(state.cart[id]||0)+1);
  if(action==='dec') setQty(id,(state.cart[id]||0)-1);
  if(action==='remove') removeFromCart(id);
});

toggleCartBtn.addEventListener('click',()=>{cartPane.classList.add('open');});
closeCartBtn.addEventListener('click',()=>{cartPane.classList.remove('open');});

function openModal(html){modalBody.innerHTML=html;modal.classList.add('show');}
function closeModalFn(){modal.classList.remove('show');}
closeModal.addEventListener('click',closeModalFn);
modal.addEventListener('click',e=>{if(e.target===modal) closeModalFn();});

function openProductModal(id){
  const p=PRODUCTS.find(x=>x.id==id); if(!p) return;
  openModal(`
    <div style="display:flex;gap:1rem;flex-wrap:wrap">
      <img src="${p.img}" alt="${p.name}" style="max-width:320px;width:100%;border-radius:6px"/>
      <div style="flex:1">
        <h2>${p.name}</h2>
        <div>₦${p.price.toLocaleString()}</div>
        <p>Demo product description.</p>
        <div style="margin-top:12px">
          <button class="btn primary" id="modalAdd">Add to cart</button>
          <button class="btn" id="modalClose">Close</button>
        </div>
      </div>
    </div>
  `);
  document.getElementById('modalAdd').addEventListener('click',()=>{addToCart(p.id);closeModalFn();cartPane.classList.add('open');});
  document.getElementById('modalClose').addEventListener('click',closeModalFn);
}

checkoutBtn.addEventListener('click',()=>{
  const total=Object.keys(state.cart).reduce((sum,id)=>sum+PRODUCTS.find(x=>x.id==id).price*state.cart[id],0);
  if(total===0){alert('Cart empty.');return;}
  alert('Checkout simulated. Total ₦'+total.toLocaleString());
  state.cart={}; renderCart(); cartPane.classList.remove('open');
});

searchInput.addEventListener('input',applyFilters);
sortSelect.addEventListener('change',applyFilters);
categorySelect.addEventListener('change',applyFilters);

function applyFilters(){
  let list=PRODUCTS.filter(p=>p.name.toLowerCase().includes(searchInput.value.toLowerCase()));
  const cat=categorySelect.value; if(cat!=='all') list=list.filter(p=>p.category===cat);
  const s=sortSelect.value;
  if(s==='price-asc') list.sort((a,b)=>a.price-b.price);
  if(s==='price-desc') list.sort((a,b)=>b.price-a.price);
  if(s==='name-asc') list.sort((a,b)=>a.name.localeCompare(b.name));
  if(s==='name-desc') list.sort((a,b)=>b.name.localeCompare(a.name));
  renderProducts(list);
}

function renderProducts(list){
  productsEl.innerHTML = '';
  list.forEach((p, index) => {
    const card = document.createElement('div'); 
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="price">₦${p.price.toLocaleString()}</div>
      <div class="actions">
        <button class="btn" data-id="${p.id}" data-action="view">View</button>
        <button class="btn primary" data-id="${p.id}" data-action="add">Add</button>
      </div>
    `;
    productsEl.appendChild(card);

    // Animate with delay
    setTimeout(() => {
      card.classList.add('show');
    }, index * 100); // 100ms stagger per card
  });
}


// initialize
initCategories();
applyFilters();
renderCart();
