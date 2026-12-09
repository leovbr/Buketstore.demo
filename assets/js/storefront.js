(() => {
const KEY={products:"buketstore_products",cart:"buketstore_cart",settings:"buketstore_brand_settings",reviews:"buketstore_testimonials",orders:"buketstore_orders",homeBouquets:"buketstore_homepage_bouquets"};
const seed=[{"id":"p-1794308831306","name":"Blush in Bloom","category":"Romantic","price":285000,"stock":50,"image":"assets/buket1.webp","description":"Hadirkan kehangatan melalui rangkaian mawar pink pilihan yang dibalut wrapping pink lembut. Dipadukan dengan baby's breath untuk menciptakan kesan manis, anggun, dan romantis. Pilihan sempurna untuk mengungkapkan rasa sayang kepada seseorang yang istimewa.","featured":true},{"id":"p-1794308878562","name":"Ivory Elegance","category":"Wedding","price":325000,"stock":50,"image":"assets/buket2.webp","description":"Keindahan sederhana dalam balutan elegan. Rangkaian mawar putih dan baby's breath menghadirkan nuansa suci, tulus, dan berkelas. Cocok untuk pernikahan, momen spesial, maupun ungkapan kasih yang penuh makna.","featured":false},{"id":"p-1794308937108","name":"Midnight Romance","category":"Romantic","price":350000,"stock":50,"image":"assets/buket3.webp","description":"Rangkaian mawar merah yang memancarkan pesona cinta yang mendalam. Dibungkus dengan wrapping hitam elegan dan sentuhan pita merah, buket ini menciptakan kesan berani, eksklusif, dan penuh karakter. Sempurna untuk menyatakan cinta.","featured":false},{"id":"p-1794308975590","name":"Lavender Dream","category":"Birthday","price":375000,"stock":50,"image":"assets/buket4.webp","description":"Perpaduan bunga bernuansa pastel yang lembut dan memikat. Mawar pink, hydrangea, serta bunga-bunga pilihan dirangkai dalam balutan lavender yang menawan. Hadiah istimewa untuk ulang tahun dan momen bahagia yang ingin dikenang.","featured":false},{"id":"p-1794309024217","name":"Golden Sunshine","category":"Birthday","price":275000,"stock":50,"image":"assets/buket5.webp","description":"Pancarkan kebahagiaan melalui bunga matahari berwarna kuning cerah yang dipadukan dengan dedaunan segar. Dibungkus dengan nuansa beige dan cokelat hangat, buket ini membawa pesan semangat, kebahagiaan, dan harapan baik untuk orang tersayang.","featured":false},{"id":"p-1794309065208","name":"Burgundy Love","category":"Romantic","price":375000,"stock":50,"image":"assets/buket6.webp","description":"Perpaduan mawar merah dan pink dalam satu rangkaian yang memikat. Sentuhan wrapping burgundy memberikan kesan mewah dan eksklusif, sementara kombinasi warnanya melambangkan cinta, kelembutan, dan kehangatan. Pilihan sempurna untuk anniversary maupun kejutan romantis.","featured":false}];
const read=(k,f)=>{try{const x=JSON.parse(localStorage.getItem(k));return x??f}catch{return f}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const money=n=>"Rp "+Number(n||0).toLocaleString("id-ID");
let products=read(KEY.products,seed),settings=read(KEY.settings,{brandName:"Maison Fleur",tagline:"FLOWERS & LITTLE MOMENTS",whatsapp:"6285823538473",email:"hello@yourflorist.com",address:"Alamat toko dapat diatur melalui admin.",hours:"Setiap hari · 09.00–20.00"});
if(!Array.isArray(products)||products.length===0){products=seed;write(KEY.products,products)}
settings.whatsapp="6285823538473";
const savedReviews=localStorage.getItem(KEY.reviews);let cart=read(KEY.cart,[]),reviews=savedReviews===null?null:read(KEY.reviews,[]);
function migrateProductImages(){const map={"rose-blush":"assets/buket1.webp","velvet-rose":"assets/buket2.webp","sunday-darling":"assets/buket3.webp","classic-white":"assets/buket4.webp","soft-dream":"assets/buket5.webp","garden-love":"assets/buket6.webp"};let changed=false;products=products.map(p=>{if(map[p.id]&&String(p.image||"").includes("images.unsplash.com")){changed=true;return {...p,image:map[p.id]}}return p});if(changed)write(KEY.products,products)}
migrateProductImages();
const normalizedProducts=products.map(p=>({...p,category:String(p.category||"").trim()}));
if(normalizedProducts.some((p,i)=>p.category!==products[i].category)){products=normalizedProducts;write(KEY.products,products)}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const image=(p)=>esc(p.image||"");
function applyStoreTheme(){
const defaults={background:"#FFFFFF",accent:"#B89A7A",text:"#252421",button:"#2D2B28"};
const t={...defaults,...(settings.theme||{})};
const valid=v=>/^#[0-9a-fA-F]{6}$/.test(String(v||""));
Object.keys(defaults).forEach(k=>{if(!valid(t[k]))t[k]=defaults[k]});
let style=document.querySelector("#store-theme-settings");
if(!style){style=document.createElement("style");style.id="store-theme-settings";document.head.append(style)}
const bg=t.background,accent=t.accent,txt=t.text,btn=t.button;
style.textContent=':root{--paper:'+bg+';--ivory:'+bg+';--plum:'+txt+';--burgundy:'+accent+';--rose:'+accent+';--muted:'+txt+';--line:'+accent+'33;--blush:'+accent+'22}body{background:'+bg+'!important;color:'+txt+'!important}.announcement{background:'+btn+'!important;color:'+bg+'!important}.site-header{background:'+bg+'f5!important;border-bottom-color:'+accent+'33!important}.brand-mark,.brand strong,.main-nav a:hover,.main-nav a.active,.eyebrow,.hero h1 em,.hero-note,.text-link,.product-meta>strong,.product-meta button,.detail-price,.button-outline{color:'+accent+'!important}.brand small,.hero-description,.image-caption,.section-description,.muted,.page-description{color:'+txt+'!important;opacity:.72}.hero,.featured-section,.testimonial-placeholder,.empty-state,.quote-section,.page-section-soft{background:'+bg+'!important}.button-dark,.hero-stamp,.floating-cart{background:'+btn+'!important;color:'+bg+'!important}.button-dark:hover,.button-outline:hover{background:'+accent+'!important;color:'+bg+'!important}.button-outline{border-color:'+accent+'!important}.text-link{border-bottom-color:'+accent+'66!important}.product-label{background:'+bg+'!important;color:'+accent+'!important;border:1px solid '+accent+'55!important}.cart-count,.floating-cart-count{background:'+accent+'!important;color:'+bg+'!important}.site-footer{background:'+btn+'!important;color:'+bg+'!important}.site-footer a,.site-footer p,.site-footer span,.site-footer h4{color:'+bg+'!important}.stars,.product-rating-stars{color:'+accent+'!important}.product-card,.contact-card,.review-card,.testimonial-card,.cart-summary,.checkout-summary{border-color:'+accent+'33!important}input,textarea,select,.shop-filters input,.shop-filters select,.checkout-fields input,.checkout-fields select,.checkout-fields textarea,.testimonial-toolbar select{border-color:'+accent+'44!important;color:'+txt+'!important;background:'+bg+'!important}input:focus,textarea:focus,select:focus{outline-color:'+accent+'!important;box-shadow:0 0 0 3px '+accent+'22!important}select option{background:'+bg+'!important;color:'+txt+'!important}';
}
function applyPetalSettings(){
const p=settings.petals||{enabled:true,color:"#E88EAE",density:"normal",speed:"normal",size:"normal"};
const validColor=v=>/^#[0-9a-fA-F]{6}$/.test(v)?v:"#E88EAE";
let style=document.querySelector("#store-petal-settings");
if(!style){style=document.createElement("style");style.id="store-petal-settings";document.head.append(style)}
if(p.enabled===false){style.textContent="body::before,body::after{display:none!important}";return}
const color=validColor(p.color),density={light:.2,normal:.48,heavy:.72}[p.density]||.48;
const speed={slow:1.35,normal:1,fast:.7}[p.speed]||1;
const size={small:.78,normal:1,large:1.28}[p.size]||1;
const svg1='<svg xmlns="http://www.w3.org/2000/svg" width="230" height="270" viewBox="0 0 230 270"><g fill="'+color+'"><ellipse cx="38" cy="35" rx="5" ry="11" transform="rotate(-38 38 35)" opacity=".8"/><ellipse cx="148" cy="118" rx="4" ry="10" transform="rotate(32 148 118)" opacity=".72"/><ellipse cx="82" cy="220" rx="5" ry="12" transform="rotate(58 82 220)" opacity=".65"/></g></svg>';
const svg2='<svg xmlns="http://www.w3.org/2000/svg" width="310" height="350" viewBox="0 0 310 350"><g fill="'+color+'"><path d="M220 54c-12-13-5-23 3-19 9 4 8 14-3 19zm0 0c13-12 5-22-3-18-8 4-7 14 3 18z" opacity=".75"/><path d="M65 175c-10-11-4-19 3-16 7 3 6 12-3 16zm0 0c11-10 4-18-3-15-7 3-6 12 3 15z" opacity=".65"/><ellipse cx="265" cy="275" rx="4" ry="10" transform="rotate(-48 265 275)" opacity=".7"/></g></svg>';
const u1='url("data:image/svg+xml,'+encodeURIComponent(svg1)+'")',u2='url("data:image/svg+xml,'+encodeURIComponent(svg2)+'")';
style.textContent='body::before{display:block!important;opacity:'+density+'!important;background-image:'+u1+'!important;background-size:'+(230*size)+'px '+(270*size)+'px!important;animation-duration:'+(24*speed)+'s!important}body::after{display:block!important;opacity:'+(density*.58)+'!important;background-image:'+u2+'!important;background-size:'+(310*size)+'px '+(350*size)+'px!important;animation-duration:'+(36*speed)+'s!important}';
}
function updateHeader(){document.querySelectorAll("[data-brand-name]").forEach(n=>n.textContent=settings.brandName);document.querySelectorAll("[data-brand-tagline]").forEach(n=>n.textContent=settings.tagline);document.querySelectorAll("[data-store-email]").forEach(n=>n.textContent=settings.email);document.querySelectorAll("[data-store-address]").forEach(n=>n.textContent=settings.address);document.querySelectorAll("[data-store-hours]").forEach(n=>n.textContent=settings.hours);document.querySelectorAll("[data-year]").forEach(n=>n.textContent=new Date().getFullYear());document.querySelectorAll("[data-cart-count]").forEach(n=>n.textContent=cart.reduce((s,i)=>s+i.quantity,0));document.querySelectorAll("[data-whatsapp-link],[data-contact-whatsapp]").forEach(n=>{const num=String(settings.whatsapp||"").replace(/\D/g,"");n.href=num?"https://wa.me/"+num:"contact.html";if(num){n.target="_blank";n.rel="noopener"}})}
function productRating(p){const actual=Array.isArray(reviews)?reviews.filter(r=>r.approved===true&&String(r.productId||"")===String(p.id)):[];if(actual.length){const avg=actual.reduce((sum,r)=>sum+Number(r.rating||0),0)/actual.length;return {average:avg.toFixed(1),count:actual.length,demo:false}}if(settings.ratingMode==="production")return null;const i=Math.max(0,products.findIndex(x=>x.id===p.id)),samples=[{average:"4.9",count:18},{average:"5.0",count:12},{average:"4.8",count:9},{average:"4.9",count:15},{average:"4.8",count:11},{average:"5.0",count:14}];return {...samples[i%samples.length],demo:true}}function ratingMarkup(p,overlay=false){const r=productRating(p);if(!r)return "";return '<span class="product-rating'+(overlay?' product-rating-overlay':'')+'"><span class="product-rating-stars" aria-label="Rating '+r.average+' dari 5">★★★★★</span><span>'+r.average+' ('+r.count+')</span>'+(r.demo?'<small>DEMO</small>':'')+'</span>'}function productCard(p){return '<article class="product-card'+(p.featured?' is-special':'')+'"><a class="product-image" style="background-image:url(&quot;'+image(p)+'&quot;)" href="product.html?id='+encodeURIComponent(p.id)+'">'+(p.featured?'<span class="product-label">SPECIAL</span>':'')+'</a><div class="product-meta"><div><h3><a href="product.html?id='+encodeURIComponent(p.id)+'">'+esc(p.name)+'</a></h3><p>'+esc(p.category)+'</p>'+ratingMarkup(p)+'<strong>'+money(p.price)+'</strong></div><button type="button" data-add="'+esc(p.id)+'">+ Add</button></div></article>'}
function add(id,qty=1){const p=products.find(x=>x.id===id);if(!p||p.stock<1)return alert("Produk sedang habis.");const item=cart.find(x=>x.id===id);if(item)item.quantity=Math.min(p.stock,item.quantity+qty);else cart.push({id,quantity:Math.min(p.stock,qty)});write(KEY.cart,cart);updateHeader();alert("Produk ditambahkan ke keranjang.")}
function bindAdd(){document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>add(b.dataset.add)))}
function renderShop(){const root=document.querySelector("#shop-products");if(!root)return;const search=document.querySelector("#shop-search"),cat=document.querySelector("#category-filter"),sort=document.querySelector("#sort-filter");if(!search||!cat||!sort)return;[...new Set(products.map(p=>String(p.category||"").trim()).filter(Boolean))].sort().forEach(c=>cat.add(new Option(c,c)));const requestedCategory=new URLSearchParams(location.search).get("category");if(requestedCategory&&[...cat.options].some(o=>o.value.toLowerCase()===requestedCategory.toLowerCase()))cat.value=[...cat.options].find(o=>o.value.toLowerCase()===requestedCategory.toLowerCase()).value;function draw(){const query=search.value.trim().toLowerCase(),category=String(cat.value||"").trim().toLowerCase();let list=products.filter(p=>(String(p.name||"")+" "+String(p.description||"")).toLowerCase().includes(query)&&(!category||String(p.category||"").trim().toLowerCase()===category));if(sort.value==="low")list.sort((a,b)=>Number(a.price||0)-Number(b.price||0));if(sort.value==="high")list.sort((a,b)=>Number(b.price||0)-Number(a.price||0));root.innerHTML=list.length?list.map(productCard).join(""):'<div class="empty-state">Belum ada produk yang cocok.</div>';document.querySelector("#product-result-count").textContent=list.length+" pilihan bunga";bindAdd()}search.addEventListener("input",draw);cat.addEventListener("change",draw);sort.addEventListener("change",draw);draw()}
function renderHomeCategories(){
 const root=document.querySelector("#home-categories");if(!root)return;
 const key="buketstore_homepage_occasion_items";
 const defaults=Array.from({length:10},(_,i)=>{const p=products[i%Math.max(products.length,1)];return {title:p?.name||"Flower bouquet",productId:p?.id||"",image:p?.image||"",category:p?.category||"Romantic"}});
 const saved=read(key,defaults);
 const items=Array.from({length:10},(_,i)=>({...defaults[i],...(saved[i]||{})}));
 const card=(item,i)=>'<a class="occasion-card" href="shop.html?category='+encodeURIComponent(item.category||"")+'" aria-label="'+esc(item.title)+' — '+esc(item.category)+'"><img src="'+esc(item.image||"")+'" alt="'+esc(item.title)+'" loading="lazy"><span class="occasion-card-index">'+String(i+1).padStart(2,"0")+' / '+esc(String(item.category||"").toUpperCase())+'</span><strong>'+esc(item.title)+'</strong><i>Explore ↗</i></a>';
 root.classList.add("has-occasion-rails");
 root.innerHTML='<div class="occasion-rails">'+[0,1].map(row=>'<div class="occasion-rail" aria-label="Bouquet occasions row '+(row+1)+'">'+items.slice(row*5,row*5+5).map((item,i)=>card(item,row*5+i)).join("")+'</div>').join("")+'</div>';
}
function renderHomeProducts(){
 const root=document.querySelector('#home-products');if(!root)return;
 const seen=new Set(),list=[...products].filter(p=>p&&p.id&&!seen.has(String(p.id))&&seen.add(String(p.id)));
 if(!list.length){root.innerHTML='<div class="empty-state">Koleksi buket akan segera hadir.</div>';return}
 const cardsPerRow=9;
 const makeRow=(offset,index)=>{
  const items=Array.from({length:cardsPerRow},(_,i)=>list[(offset+i)%list.length]);
  const cards=items.map(productCard).join('');
  const duplicate=items.map(productCard).join('').replace(/<a /g,'<a tabindex="-1" ').replace(/<button /g,'<button tabindex="-1" ');
  return '<div class="featured-marquee-row" aria-label="Baris produk unggulan '+(index+1)+'"><div class="featured-marquee-track"><div class="featured-marquee-group">'+cards+'</div><div class="featured-marquee-group" aria-hidden="true">'+duplicate+'</div></div></div>';
 };
 root.classList.add('featured-marquee');
 root.innerHTML=makeRow(0,0)+makeRow(Math.floor(list.length/2),1);
 bindAdd();
 initFeaturedMarquee(root);
}
function initFeaturedMarquee(root){
 root.querySelectorAll(".featured-marquee-row").forEach(row=>{
  if(row.dataset.marqueeReady==="1")return;
  const track=row.querySelector(".featured-marquee-track");
  const first=track?.querySelector(".featured-marquee-group");
  if(!track||!first)return;
  row.dataset.marqueeReady="1";
  const loopWidth=first.getBoundingClientRect().width;
  if(!loopWidth)return;
  row.scrollLeft=loopWidth;
  let paused=false,last=0,frame=0,resumeTimer=0;
  const pause=()=>{paused=true;clearTimeout(resumeTimer)};
  const resume=()=>{clearTimeout(resumeTimer);resumeTimer=setTimeout(()=>{paused=false;last=0},1300)};
  row.addEventListener("touchstart",pause,{passive:true});
  row.addEventListener("touchend",resume,{passive:true});
  row.addEventListener("touchcancel",resume,{passive:true});
  row.addEventListener("pointerdown",pause);
  row.addEventListener("pointerup",resume);
  row.addEventListener("pointercancel",resume);
  row.addEventListener("wheel",()=>{pause();resume()},{passive:true});
  const tick=now=>{
   if(!document.hidden&&!paused){
    if(last){const delta=Math.min((now-last)/1000,.05);row.scrollLeft-=22*delta}
    if(row.scrollLeft<=1)row.scrollLeft=loopWidth;
   }
   last=now;
   frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
  row.addEventListener("DOMNodeRemoved",()=>cancelAnimationFrame(frame),{once:true});
 });
}
function renderProduct(){const root=document.querySelector("#product-detail");if(!root)return;const p=products.find(x=>x.id===new URLSearchParams(location.search).get("id"))||products[0];if(!p){root.innerHTML="Produk belum tersedia.";return}root.innerHTML='<div class="detail-media"><img class="detail-photo" src="'+image(p)+'" alt="'+esc(p.name)+'">'+ratingMarkup(p,true)+'</div><div class="detail-copy"><p class="eyebrow">'+esc(p.category)+'</p><h2>'+esc(p.name)+'</h2><p class="detail-price">'+money(p.price)+'</p><p class="detail-description">'+esc(p.description)+'</p><p class="muted">Stok tersedia: '+p.stock+'</p><div class="detail-actions"><input class="quantity-input" id="detail-qty" type="number" min="1" max="'+p.stock+'" value="1"><button class="button button-dark" id="detail-add">Add to bag ↗</button></div></div>';document.querySelector("#detail-add").onclick=()=>add(p.id,Math.max(1,Number(document.querySelector("#detail-qty").value)||1))}
function getCart(){return cart.map(i=>({...i,product:products.find(p=>p.id===i.id)})).filter(i=>i.product)}
function renderCart(){const root=document.querySelector("#cart-items");if(!root)return;const items=getCart();if(!items.length){root.innerHTML='<div class="empty-state"><h2>Keranjangmu masih menunggu.</h2><p>Belum ada bunga di keranjangmu.</p><a class="button button-dark" href="shop.html">Jelajahi koleksi</a></div>'}else root.innerHTML=items.map(i=>'<div class="cart-row"><img src="'+image(i.product)+'" alt=""><div><h3>'+esc(i.product.name)+'</h3><p>'+money(i.product.price)+'</p><input type="number" min="1" max="'+i.product.stock+'" value="'+i.quantity+'" data-qty="'+esc(i.id)+'"><br><button class="remove-item" data-remove="'+esc(i.id)+'">Hapus</button></div><strong>'+money(i.product.price*i.quantity)+'</strong></div>').join("");const total=items.reduce((s,i)=>s+i.product.price*i.quantity,0);document.querySelector("#cart-subtotal").textContent=money(total);root.querySelectorAll("[data-qty]").forEach(el=>el.onchange=()=>{const item=cart.find(i=>i.id===el.dataset.qty);item.quantity=Math.max(1,Math.min(Number(el.max),Number(el.value)||1));write(KEY.cart,cart);renderCart();updateHeader()});root.querySelectorAll("[data-remove]").forEach(el=>el.onclick=()=>{cart=cart.filter(i=>i.id!==el.dataset.remove);write(KEY.cart,cart);renderCart();updateHeader()})}
function renderCheckout(){const form=document.querySelector("#checkout-form");if(!form)return;const items=getCart();const summary=document.querySelector("#checkout-summary");const total=items.reduce((s,i)=>s+i.product.price*i.quantity,0);summary.innerHTML=items.length?items.map(i=>'<div class="checkout-summary-item"><span>'+esc(i.product.name)+' × '+i.quantity+'</span><strong>'+money(i.product.price*i.quantity)+'</strong></div>').join(""):'<p class="muted">Keranjang masih kosong.</p>';document.querySelector("#checkout-subtotal").textContent=money(total);form.onsubmit=e=>{e.preventDefault();if(!items.length)return alert("Keranjang masih kosong.");if(!settings.whatsapp)return alert("Nomor WhatsApp toko belum diatur. Hubungi admin toko.");const data=Object.fromEntries(new FormData(form));if(!data.delivery_date)return alert("Pilih tanggal pengiriman terlebih dahulu.");const order={id:"BK"+Date.now().toString().slice(-9),createdAt:new Date().toISOString(),customer:data,items:items.map(i=>({id:i.id,name:i.product.name,price:i.product.price,quantity:i.quantity})),subtotal:total,status:"Menunggu konfirmasi WhatsApp"};const orders=read(KEY.orders,[]);orders.unshift(order);write(KEY.orders,orders);const lines=["Halo, saya ingin memesan buket bunga.","","Nomor pesanan: "+order.id,"Nama: "+data.name,"WhatsApp: "+data.phone,"Alamat: "+data.address,"Tanggal pengiriman: "+data.delivery_date,"","Pesanan:",...order.items.map(i=>"- "+i.name+" × "+i.quantity+" — "+money(i.price*i.quantity)),"","Subtotal produk: "+money(total),"Catatan: "+(data.note||"-"),"","Mohon konfirmasi ongkir dan total pembayaran. Terima kasih!"];cart=[];write(KEY.cart,cart);updateHeader();location.href="https://wa.me/"+String(settings.whatsapp).replace(/\D/g,"")+"?text="+encodeURIComponent(lines.join("\n"))}}
function initThemedDatePicker(){
const input=document.querySelector('#checkout-form [name="delivery_date"]');if(!input||input.dataset.themedPicker)return;
input.dataset.themedPicker="1";input.type="text";input.readOnly=true;input.placeholder="Pilih tanggal pengiriman";input.setAttribute("aria-haspopup","dialog");
const wrap=document.createElement("div");wrap.className="mf-date-picker-wrap";input.parentNode.insertBefore(wrap,input);wrap.appendChild(input);
const overlay=document.createElement("div");overlay.className="mf-date-overlay";overlay.innerHTML='<section class="mf-date-dialog" role="dialog" aria-modal="true" aria-label="Pilih tanggal pengiriman"><header class="mf-date-head"><div><small>PENGIRIMAN</small><h2>Pilih tanggal</h2><p class="mf-date-selected">Belum ada tanggal dipilih</p></div><button type="button" class="mf-date-close" aria-label="Tutup">×</button></header><div class="mf-date-month"><button type="button" data-date-prev aria-label="Bulan sebelumnya">‹</button><strong></strong><button type="button" data-date-next aria-label="Bulan berikutnya">›</button></div><div class="mf-date-week"><span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span></div><div class="mf-date-grid"></div><footer><button type="button" class="mf-date-cancel">Batal</button><button type="button" class="mf-date-confirm" disabled>Pilih tanggal</button></footer></section>';
document.body.appendChild(overlay);
const monthLabel=overlay.querySelector(".mf-date-month strong"),grid=overlay.querySelector(".mf-date-grid"),selectedLabel=overlay.querySelector(".mf-date-selected"),confirm=overlay.querySelector(".mf-date-confirm");
const today=new Date();today.setHours(0,0,0,0);let view=new Date(today.getFullYear(),today.getMonth(),1),chosen=input.value?new Date(input.value+"T00:00:00"):null;
const fmt=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const pretty=d=>d.toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
function draw(){monthLabel.textContent=view.toLocaleDateString("id-ID",{month:"long",year:"numeric"});grid.innerHTML="";const offset=(new Date(view.getFullYear(),view.getMonth(),1).getDay()+6)%7;const count=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();for(let i=0;i<offset;i++){const blank=document.createElement("span");blank.className="mf-date-empty";grid.appendChild(blank)}for(let day=1;day<=count;day++){const date=new Date(view.getFullYear(),view.getMonth(),day);const b=document.createElement("button");b.type="button";b.className="mf-date-day";b.textContent=day;b.disabled=date<today;b.setAttribute("aria-label",pretty(date));if(date.getTime()===today.getTime())b.classList.add("is-today");if(chosen&&fmt(date)===fmt(chosen))b.classList.add("is-selected");b.onclick=()=>{chosen=date;selectedLabel.textContent=pretty(date);confirm.disabled=false;draw()};grid.appendChild(b)}}
function open(){if(input.value&&!chosen){chosen=new Date(input.value+"T00:00:00")}selectedLabel.textContent=chosen?pretty(chosen):"Belum ada tanggal dipilih";confirm.disabled=!chosen;draw();overlay.classList.add("is-open");document.body.classList.add("mf-date-open")}
function close(){overlay.classList.remove("is-open");document.body.classList.remove("mf-date-open")}
input.addEventListener("click",open);overlay.querySelector(".mf-date-close").onclick=close;overlay.querySelector(".mf-date-cancel").onclick=close;overlay.addEventListener("click",e=>{if(e.target===overlay)close()});
overlay.querySelector("[data-date-prev]").onclick=()=>{const prev=new Date(view.getFullYear(),view.getMonth()-1,1);if(prev>=new Date(today.getFullYear(),today.getMonth(),1)){view=prev;draw()}};
overlay.querySelector("[data-date-next]").onclick=()=>{view=new Date(view.getFullYear(),view.getMonth()+1,1);draw()};
confirm.onclick=()=>{if(!chosen)return;input.value=fmt(chosen);input.dispatchEvent(new Event("change",{bubbles:true}));close()};
draw();
}
function renderReviews(){
const root=document.querySelector("#testimonial-list");if(!root)return;
const filter=document.querySelector("#review-filter"),count=document.querySelector("#review-count"),form=document.querySelector("#public-review-form"),productSelect=document.querySelector("#public-review-product");
if(productSelect)productSelect.innerHTML='<option value="">Pilih produk (opsional)</option>'+products.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join("");
const demoReviews=[{id:"demo-1",name:"Alya P.",rating:5,message:"Buketnya cantik banget! Warna bunganya lembut, wrapping-nya rapi, dan hasilnya persis seperti yang dibayangkan. Suka sekali!",date:"Contoh pelanggan",approved:true,productName:"Blush in Bloom"},{id:"demo-2",name:"Nadia R.",rating:5,message:"Pesan untuk hadiah ulang tahun sahabat. Bunganya fresh dan tampilannya elegan. Penerima hadiahnya senang banget.",date:"Contoh pelanggan",approved:true,productName:"Lavender Dream"},{id:"demo-3",name:"Dinda A.",rating:4,message:"Pelayanannya ramah dan buketnya dibuat dengan detail yang manis. Cocok untuk hadiah orang tersayang.",date:"Contoh pelanggan",approved:true,productName:"Ivory Elegance"}];
function draw(){
const actual=Array.isArray(reviews)?reviews.filter(r=>r.approved===true):[];
const source=actual.length?actual:demoReviews;
const visible=source.filter(r=>filter.value==="all"||Number(r.rating)===Number(filter.value));
const avg=actual.length?(actual.reduce((sum,r)=>sum+Number(r.rating||0),0)/actual.length).toFixed(1):"—";
const total=actual.length;
const summary=document.querySelector("#review-summary");
if(summary)summary.innerHTML='<strong class="review-average">'+avg+'</strong><span class="review-summary-stars">★★★★★</span><small>'+total+' ulasan disetujui</small>';
if(count)count.textContent=visible.length+" ulasan ditampilkan";
root.innerHTML=visible.length?visible.map(r=>'<article class="review-card"><div class="review-card-top"><span class="stars" aria-label="'+Number(r.rating||0)+' dari 5 bintang">'+"★".repeat(Math.max(1,Math.min(5,Number(r.rating)||5)))+'</span><span class="review-product">'+esc(r.productName||products.find(p=>p.id===r.productId)?.name||"Pengalaman pelanggan")+'</span></div><blockquote>“'+esc(r.message)+'”</blockquote><small>'+esc(r.name||"Pelanggan")+' · '+esc(r.date||"Customer")+'</small>'+(r.reply?'<div class="review-store-reply"><b>Balasan '+esc(settings.brandName||"Maison Fleur")+'</b><p>'+esc(r.reply)+'</p></div>':'')+'</article>').join(""):'<div class="empty-state">Belum ada ulasan untuk rating ini.</div>';
}
if(filter)filter.onchange=draw;
if(form)form.onsubmit=e=>{
e.preventDefault();
const data=Object.fromEntries(new FormData(form));
const selected=products.find(p=>p.id===data.productId);
const entry={id:"r-"+Date.now(),name:(data.name||"").trim()||"Pelanggan",productId:data.productId||"",productName:selected?.name||"",rating:Number(data.rating),message:(data.message||"").trim(),approved:false,reply:"",status:"Belum ditangani",date:new Date().toLocaleDateString("id-ID"),createdAt:new Date().toISOString()};
if(!entry.message)return;
reviews=Array.isArray(reviews)?reviews:[];reviews.unshift(entry);write(KEY.reviews,reviews);
const notice=document.querySelector("#review-submit-success");if(notice){notice.hidden=false;notice.textContent="Terima kasih! Ulasan kamu sudah dikirim dan akan tampil setelah ditinjau oleh admin."}
form.reset();draw();
};
draw();
}
function renderHomeBouquets(){
const defaults=["assets/buket1.webp","assets/buket2.webp","assets/buket3.webp"];
const photos=read(KEY.homeBouquets,defaults);
document.querySelectorAll("[data-home-bouquet]").forEach(el=>{
const index=Number(el.dataset.homeBouquet);
const src=photos[index]||defaults[index]||defaults[0];
el.style.backgroundImage='url("'+src+'")';
});
}
applyStoreTheme();applyPetalSettings();updateHeader();renderHomeCategories();renderHomeBouquets();renderHomeProducts();renderShop();renderProduct();renderCart();renderCheckout();initThemedDatePicker();renderReviews();
})();