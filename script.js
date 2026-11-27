// SCENTORA - main script
const PRODUCTS = [
  {id:1,name:"Midnight Oud",brand:"SCENTORA",price:8499,old:9999,cat:"Oud",gender:"Unisex",vol:100,rating:4.8,desc:"A deep, mysterious oud with smoky amber and leather.",img:"https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",top:"Bergamot, Saffron",mid:"Oud, Rose",base:"Amber, Musk, Leather",best:true,new:true},
  {id:2,name:"Rose Élite",brand:"SCENTORA",price:5999,old:7499,cat:"Floral",gender:"Women",vol:50,rating:4.7,desc:"Elegant rose bouquet with soft musk and vanilla.",img:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600",top:"Pink Pepper, Bergamot",mid:"Rose, Jasmine",base:"Musk, Vanilla",best:true,new:false},
  {id:3,name:"Ocean Noir",brand:"AQUA",price:4499,old:0,cat:"Fresh",gender:"Men",vol:100,rating:4.5,desc:"Crisp marine notes with cedarwood and ambergris.",img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600",top:"Sea Salt, Lemon",mid:"Marine, Lavender",base:"Cedar, Ambergris",best:false,new:true},
  {id:4,name:"Golden Essence",brand:"LUXE",price:12999,old:15999,cat:"Oriental",gender:"Women",vol:100,rating:4.9,desc:"Rich golden amber with jasmine and sandalwood.",img:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",top:"Mandarin, Cardamom",mid:"Jasmine, Ylang",base:"Sandalwood, Amber",best:true,new:false},
  {id:5,name:"Velvet Bloom",brand:"SCENTORA",price:6499,old:0,cat:"Floral",gender:"Women",vol:50,rating:4.6,desc:"Soft floral velvet with peony and white musk.",img:"https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600",top:"Peony, Pear",mid:"Rose, Lily",base:"White Musk",best:false,new:true},
  {id:6,name:"Amber Royale",brand:"ROYAL",price:9999,old:11999,cat:"Amber",gender:"Unisex",vol:100,rating:4.7,desc:"Warm amber royalty with vanilla and tonka.",img:"https://images.unsplash.com/photo-1615634260167-c8cdede0511d?w=600",top:"Cinnamon, Orange",mid:"Amber, Jasmine",base:"Vanilla, Tonka",best:true,new:false},
  {id:7,name:"Noir Intense",brand:"NOIR",price:7499,old:8999,cat:"Woody",gender:"Men",vol:100,rating:4.8,desc:"Intense woody darkness with pepper and vetiver.",img:"https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600",top:"Black Pepper",mid:"Cedar, Vetiver",base:"Leather, Musk",best:false,new:false},
  {id:8,name:"Crystal Mist",brand:"AQUA",price:3999,old:0,cat:"Fresh",gender:"Women",vol:50,rating:4.4,desc:"Light airy mist of citrus and white flowers.",img:"https://images.unsplash.com/photo-1619994679872-980559346881?w=600",top:"Lemon, Mint",mid:"Lily, Freesia",base:"Musk",best:false,new:true},
  {id:9,name:"Royal Musk",brand:"ROYAL",price:8999,old:10999,cat:"Musk",gender:"Unisex",vol:100,rating:4.9,desc:"Clean royal musk with soft florals.",img:"https://images.unsplash.com/photo-1595425964071-2c1ecb10b52b?w=600",top:"Aldehydes",mid:"Rose, Iris",base:"Musk, Sandalwood",best:true,new:false},
  {id:10,name:"White Jasmine",brand:"SCENTORA",price:5499,old:6999,cat:"Floral",gender:"Women",vol:50,rating:4.6,desc:"Pure white jasmine with green tea.",img:"https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",top:"Green Tea",mid:"Jasmine, Tuberose",base:"Musk",best:false,new:false},
  {id:11,name:"Saffron Oud",brand:"LUXE",price:14999,old:17999,cat:"Oud",gender:"Men",vol:100,rating:4.9,desc:"Opulent saffron over dark oud.",img:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",top:"Saffron",mid:"Oud, Rose",base:"Amber, Musk",best:true,new:true},
  {id:12,name:"Citrus Dawn",brand:"AQUA",price:3499,old:0,cat:"Fresh",gender:"Unisex",vol:100,rating:4.3,desc:"Bright citrus morning freshness.",img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600",top:"Orange, Grapefruit",mid:"Neroli",base:"Cedar",best:false,new:true},
  {id:13,name:"Velour Night",brand:"NOIR",price:7999,old:9499,cat:"Woody",gender:"Men",vol:100,rating:4.7,desc:"Velvety woods for evening wear.",img:"https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600",top:"Cardamom",mid:"Cedar, Patchouli",base:"Vanilla, Musk",best:false,new:false},
  {id:14,name:"Blossom Dew",brand:"SCENTORA",price:4999,old:5999,cat:"Floral",gender:"Women",vol:50,rating:4.5,desc:"Dewy floral morning garden.",img:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600",top:"Dew, Pear",mid:"Peony, Rose",base:"Musk",best:false,new:true},
  {id:15,name:"Ember Gold",brand:"ROYAL",price:10999,old:12999,cat:"Amber",gender:"Unisex",vol:100,rating:4.8,desc:"Glowing ember amber warmth.",img:"https://images.unsplash.com/photo-1615634260167-c8cdede0511d?w=600",top:"Clove, Orange",mid:"Amber",base:"Benzoin, Musk",best:true,new:false},
  {id:16,name:"Silver Rain",brand:"AQUA",price:4299,old:0,cat:"Fresh",gender:"Men",vol:100,rating:4.4,desc:"Cool silver rain freshness.",img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600",top:"Mint, Lemon",mid:"Aquatic",base:"Musk",best:false,new:false},
  {id:17,name:"Jasmine Noir",brand:"NOIR",price:6999,old:8499,cat:"Floral",gender:"Women",vol:50,rating:4.6,desc:"Dark jasmine with tuberose.",img:"https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600",top:"Bergamot",mid:"Jasmine, Tuberose",base:"Patchouli",best:false,new:true},
  {id:18,name:"Oud Royale Gift Set",brand:"SCENTORA",price:19999,old:24999,cat:"Oud",gender:"Unisex",vol:150,rating:4.9,desc:"Luxury gift set with oud and amber.",img:"https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",top:"Saffron",mid:"Oud",base:"Amber",best:true,new:true},
  {id:19,name:"Musk & Rose Set",brand:"ROYAL",price:12499,old:14999,cat:"Musk",gender:"Women",vol:100,rating:4.7,desc:"Gift set of musk and rose.",img:"https://images.unsplash.com/photo-1595425964071-2c1ecb10b52b?w=600",top:"Rose",mid:"Musk",base:"Vanilla",best:false,new:false},
  {id:20,name:"Fresh Trio Set",brand:"AQUA",price:9999,old:12999,cat:"Fresh",gender:"Unisex",vol:150,rating:4.5,desc:"Three fresh fragrances gift set.",img:"https://images.unsplash.com/photo-1619994679872-980559346881?w=600",top:"Citrus",mid:"Aquatic",base:"Musk",best:false,new:true},
  {id:21,name:"Amber Wood",brand:"LUXE",price:8999,old:10499,cat:"Woody",gender:"Men",vol:100,rating:4.6,desc:"Amber and wood blend.",img:"https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600",top:"Clove",mid:"Cedar",base:"Amber",best:false,new:false},
  {id:22,name:"Pink Petals",brand:"SCENTORA",price:5299,old:0,cat:"Floral",gender:"Women",vol:50,rating:4.5,desc:"Delicate pink petals.",img:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600",top:"Peony",mid:"Rose",base:"Musk",best:false,new:true},
  {id:23,name:"Dark Oud",brand:"NOIR",price:13999,old:16999,cat:"Oud",gender:"Men",vol:100,rating:4.8,desc:"Dark intense oud.",img:"https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600",top:"Saffron",mid:"Oud",base:"Leather",best:true,new:false},
  {id:24,name:"Golden Musk",brand:"ROYAL",price:9499,old:11499,cat:"Musk",gender:"Unisex",vol:100,rating:4.7,desc:"Golden musk warmth.",img:"https://images.unsplash.com/photo-1595425964071-2c1ecb10b52b?w=600",top:"Aldehydes",mid:"Musk",base:"Sandalwood",best:false,new:true}
];

let cart = JSON.parse(localStorage.getItem('scentora_cart')||'[]');
let wishlist = JSON.parse(localStorage.getItem('scentora_wishlist')||'[]');
let couponApplied = false;

function saveCart(){ localStorage.setItem('scentora_cart',JSON.stringify(cart)); }
function saveWishlist(){ localStorage.setItem('scentora_wishlist',JSON.stringify(wishlist)); }

function toast(msg){ const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2200); }

function stars(r){ return '★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r)); }

function productCard(p){
  return `<div class="product-card">
    <img src="${p.img}" alt="${p.name}" onerror="this.src='https://picsum.photos/seed/${p.id}/400/400'">
    <div class="product-info">
      <div class="product-brand">${p.brand}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-rating">${stars(p.rating)} ${p.rating}</div>
      <div><span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>${p.old?`<span class="product-old">₹${p.old.toLocaleString('en-IN')}</span>`:''}</div>
      <div class="product-actions">
        <button onclick="addToCart(${p.id})">Add to Cart</button>
        <button class="wish" onclick="toggleWishlist(${p.id})">${wishlist.includes(p.id)?'♥':'♡'}</button>
        <button onclick="quickView(${p.id})">View</button>
      </div>
    </div>
  </div>`;
}

function renderGrids(){
  const newArrivals = PRODUCTS.filter(p=>p.new);
  const best = PRODUCTS.filter(p=>p.best);
  const men = PRODUCTS.filter(p=>p.gender==='Men');
  const women = PRODUCTS.filter(p=>p.gender==='Women');
  const unisex = PRODUCTS.filter(p=>p.gender==='Unisex');
  const oud = PRODUCTS.filter(p=>p.cat==='Oud');
  const gift = PRODUCTS.filter(p=>p.name.toLowerCase().includes('set'));
  document.getElementById('newArrivalsGrid').innerHTML = newArrivals.map(productCard).join('');
  document.getElementById('bestsellersGrid').innerHTML = best.map(productCard).join('');
  document.getElementById('menGrid').innerHTML = men.map(productCard).join('');
  document.getElementById('womenGrid').innerHTML = women.map(productCard).join('');
  document.getElementById('unisexGrid').innerHTML = unisex.map(productCard).join('');
  document.getElementById('oudGrid').innerHTML = oud.map(productCard).join('');
  document.getElementById('giftGrid').innerHTML = gift.map(productCard).join('');
}

function addToCart(id,qty=1){
  const item = cart.find(i=>i.id===id);
  if(item) item.qty += qty; else cart.push({id,qty});
  saveCart(); updateCartUI(); toast('Added to cart');
}
function removeFromCart(id){ cart = cart.filter(i=>i.id!==id); saveCart(); updateCartUI(); }
function changeQty(id,delta){
  const item = cart.find(i=>i.id===id); if(!item) return;
  item.qty += delta; if(item.qty<=0) removeFromCart(id); else { saveCart(); updateCartUI(); }
}

function updateCartUI(){
  const el = document.getElementById('cartItems');
  if(cart.length===0){ el.innerHTML='<p>Your cart is empty.</p>'; }
  else {
    el.innerHTML = cart.map(i=>{
      const p = PRODUCTS.find(x=>x.id===i.id);
      return `<div class="cart-item">
        <img src="${p.img}" alt="${p.name}" onerror="this.src='https://picsum.photos/seed/${p.id}/100/100'">
        <div class="cart-item-info">
          <strong>${p.name}</strong><br>₹${p.price.toLocaleString('en-IN')}
          <div class="qty-controls">
            <button onclick="changeQty(${p.id},-1)">-</button>
            <span>${i.qty}</span>
            <button onclick="changeQty(${p.id},1)">+</button>
            <span class="remove-btn" onclick="removeFromCart(${p.id})">Remove</span>
          </div>
        </div>
      </div>`;
    }).join('');
  }
  const count = cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartCount').textContent = count;
  let subtotal = cart.reduce((s,i)=>{const p=PRODUCTS.find(x=>x.id===i.id);return s+p.price*i.qty;},0);
  let discount = couponApplied ? Math.round(subtotal*0.1) : 0;
  document.getElementById('subtotal').textContent = '₹'+subtotal.toLocaleString('en-IN');
  document.getElementById('discount').textContent = '₹'+discount.toLocaleString('en-IN');
  document.getElementById('total').textContent = '₹'+(subtotal-discount).toLocaleString('en-IN');
}

function toggleWishlist(id){
  if(wishlist.includes(id)){ wishlist = wishlist.filter(x=>x!==id); toast('Removed from wishlist'); }
  else { wishlist.push(id); toast('Added to wishlist'); }
  saveWishlist(); updateWishlistUI(); renderGrids();
}
function updateWishlistUI(){
  document.getElementById('wishlistCount').textContent = wishlist.length;
  const el = document.getElementById('wishlistItems');
  if(wishlist.length===0){ el.innerHTML='<p>Your wishlist is empty.</p>'; return; }
  el.innerHTML = wishlist.map(id=>{
    const p = PRODUCTS.find(x=>x.id===id);
    return `<div class="cart-item">
      <img src="${p.img}" alt="${p.name}" onerror="this.src='https://picsum.photos/seed/${p.id}/100/100'">
      <div class="cart-item-info">
        <strong>${p.name}</strong><br>₹${p.price.toLocaleString('en-IN')}
        <div class="qty-controls"><button onclick="addToCart(${p.id})">Add to Cart</button><span class="remove-btn" onclick="toggleWishlist(${p.id})">Remove</span></div>
      </div>
    </div>`;
  }).join('');
}

function quickView(id){
  const p = PRODUCTS.find(x=>x.id===id);
  document.getElementById('modalBody').innerHTML = `
    <div>
      <img src="${p.img}" alt="${p.name}" onerror="this.src='https://picsum.photos/seed/${p.id}/400/400'">
      <div class="modal-gallery">
        <img src="${p.img}" alt="">
        <img src="${p.img}" alt="">
      </div>
    </div>
    <div>
      <h2>${p.name}</h2>
      <div class="product-brand">${p.brand}</div>
      <div class="product-rating">${stars(p.rating)} ${p.rating}</div>
      <div class="product-price" style="font-size:1.4rem;margin:12px 0">₹${p.price.toLocaleString('en-IN')}</div>
      <p>${p.desc}</p>
      <p style="margin-top:12px"><strong>Top:</strong> ${p.top}<br><strong>Middle:</strong> ${p.mid}<br><strong>Base:</strong> ${p.base}</p>
      <p style="margin-top:8px"><strong>Volume:</strong> ${p.vol} ml</p>
      <div style="margin-top:16px;display:flex;gap:8px">
        <button class="btn btn-gold" onclick="addToCart(${p.id})">Add to Cart</button>
        <button class="btn" onclick="toggleWishlist(${p.id})">Wishlist</button>
      </div>
    </div>`;
  document.getElementById('quickView').classList.add('open');
  document.getElementById('overlay').classList.add('open');
}

function applyFilters(){
  const brand = document.getElementById('filterBrand').value;
  const gender = document.getElementById('filterGender').value;
  const cat = document.getElementById('filterCategory').value;
  const price = document.getElementById('filterPrice').value;
  const sort = document.getElementById('sortSelect').value;
  const search = document.getElementById('searchInput').value.toLowerCase();
  let list = PRODUCTS.filter(p=>{
    if(brand && p.brand!==brand) return false;
    if(gender && p.gender!==gender) return false;
    if(cat && p.cat!==cat) return false;
    if(price){
      const [a,b]=price.split('-');
      if(b==='+'? !(p.price>=parseInt(a)): !(p.price>=parseInt(a)&&p.price<=parseInt(b))) return false;
    }
    if(search && !(p.name.toLowerCase().includes(search)||p.brand.toLowerCase().includes(search)||p.cat.toLowerCase().includes(search))) return false;
    return true;
  });
  if(sort==='price-asc') list.sort((a,b)=>a.price-b.price);
  if(sort==='price-desc') list.sort((a,b)=>b.price-a.price);
  if(sort==='popularity') list.sort((a,b)=>b.rating-a.rating);
  // render into a shop grid? We'll create dynamic section
  let shopSection = document.getElementById('shopGrid');
  if(!shopSection){
    const s = document.createElement('section'); s.className='section'; s.id='shop';
    s.innerHTML = '<div class="container"><h2 class="section-title">Shop</h2><div class="grid products-grid" id="shopGrid"></div></div>';
    document.querySelector('main').prepend(s);
  }
  document.getElementById('shopGrid').innerHTML = list.map(productCard).join('');
  if(search||brand||gender||cat||price||sort){
    document.getElementById('shop').scrollIntoView({behavior:'smooth'});
  }
}

function populateFilters(){
  const brands = [...new Set(PRODUCTS.map(p=>p.brand))];
  const cats = [...new Set(PRODUCTS.map(p=>p.cat))];
  const bSel = document.getElementById('filterBrand');
  const cSel = document.getElementById('filterCategory');
  brands.forEach(b=>{const o=document.createElement('option');o.value=b;o.textContent=b;bSel.appendChild(o);});
  cats.forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;cSel.appendChild(o);});
}

// Event listeners
document.getElementById('navToggle').addEventListener('click',()=>document.getElementById('navLinks').classList.toggle('open'));
document.getElementById('searchBtn').addEventListener('click',()=>document.getElementById('searchBar').classList.toggle('open'));
document.getElementById('searchClose').addEventListener('click',()=>{document.getElementById('searchBar').classList.remove('open');document.getElementById('searchInput').value='';applyFilters();});
document.getElementById('searchInput').addEventListener('input',applyFilters);
['filterBrand','filterGender','filterCategory','filterPrice','sortSelect'].forEach(id=>document.getElementById(id).addEventListener('change',applyFilters));
document.getElementById('clearFilters').addEventListener('click',()=>{
  ['filterBrand','filterGender','filterCategory','filterPrice','sortSelect'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('searchInput').value='';
  applyFilters();
});
document.getElementById('cartBtn').addEventListener('click',()=>{document.getElementById('cartSidebar').classList.add('open');document.getElementById('overlay').classList.add('open');});
document.getElementById('closeCart').addEventListener('click',closeSidebars);
document.getElementById('wishlistBtn').addEventListener('click',()=>{document.getElementById('wishlistSidebar').classList.add('open');document.getElementById('overlay').classList.add('open');});
document.getElementById('closeWishlist').addEventListener('click',closeSidebars);
function closeSidebars(){ document.querySelectorAll('.sidebar').forEach(s=>s.classList.remove('open')); document.getElementById('overlay').classList.remove('open'); }
document.getElementById('overlay').addEventListener('click',()=>{closeSidebars();document.getElementById('quickView').classList.remove('open');});
document.getElementById('closeModal').addEventListener('click',()=>{document.getElementById('quickView').classList.remove('open');document.getElementById('overlay').classList.remove('open');});
document.getElementById('applyCoupon').addEventListener('click',()=>{
  const code = document.getElementById('couponInput').value.trim().toUpperCase();
  if(code==='SCENT10'){ couponApplied=true; toast('Coupon applied'); } else { couponApplied=false; toast('Invalid coupon'); }
  updateCartUI();
});
document.getElementById('checkoutBtn').addEventListener('click',()=>toast('Checkout coming soon'));
document.getElementById('newsletterForm').addEventListener('submit',e=>{e.preventDefault();toast('Subscribed successfully');e.target.reset();});
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();toast('Message sent');e.target.reset();});

// init
populateFilters();
renderGrids();
updateCartUI();
updateWishlistUI();
// smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}}));
