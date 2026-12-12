const PRODUCTS = [
 {id:1,name:"Classic Bariw Banig",category:"Banig",material:"Bariw",price:850,stock:12,shape:"",symbol:"▧",desc:"A traditional handwoven mat made with carefully prepared bariw strips."},
 {id:2,name:"Woven Table Placemats",category:"Placemats",material:"Bariw",price:280,stock:24,shape:"round",symbol:"◉",desc:"Bring a touch of Libertad craft to your dining table."},
 {id:3,name:"Everyday Bariw Bag",category:"Bags",material:"Bariw",price:650,stock:8,shape:"bag",symbol:"▤",desc:"A practical handwoven carryall for everyday use."},
 {id:4,name:"Bariw Table Runner",category:"Runners",material:"Bariw",price:520,stock:6,shape:"runner",symbol:"▥",desc:"A decorative woven runner for a warm, natural table setting."},
 {id:5,name:"Mini Woven Souvenir",category:"Souvenirs",material:"Bariw",price:180,stock:30,shape:"small",symbol:"✿",desc:"A little piece of Libertad heritage, perfect for gifting."},
 {id:6,name:"Colorful Pattern Banig",category:"Banig",material:"Bariw",price:1100,stock:5,shape:"",symbol:"▦",desc:"A vibrant take on the traditional banig, woven with care."}
];
const MATERIALS = [{name:"Bariw",extra:0,stock:120},{name:"Abaca",extra:100,stock:45},{name:"Buri",extra:80,stock:35},{name:"Mixed materials",extra:130,stock:20}];
const WEAVERS = ["Weaver 1","Weaver 2","Weaver 3","Unassigned"];
const STATUSES = ["Pending","In Production / Weaving","Quality Check","Ready for Pickup / Shipped","Completed","Cancelled"];
const money = n => "₱"+Number(n||0).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2});
const read = (key, fallback) => {try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}};
let cart = read("parangabuhian_cart",[]);
let orders = read("parangabuhian_orders",[]);
let inventory = read("parangabuhian_inventory",MATERIALS.map(x=>({...x})));
let productStock = read("parangabuhian_product_stock",PRODUCTS.map(x=>({id:x.id,stock:x.stock})));
let currentCategory="All", currentProduct=null, adminTab="orders", lastTracking="";
const $ = id => document.getElementById(id);
const save = () => {localStorage.setItem("parangabuhian_cart",JSON.stringify(cart));localStorage.setItem("parangabuhian_orders",JSON.stringify(orders));localStorage.setItem("parangabuhian_inventory",JSON.stringify(inventory));localStorage.setItem("parangabuhian_product_stock",JSON.stringify(productStock));};
const stockFor = id => productStock.find(x=>x.id===id)?.stock ?? 0;
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2400)}
function productArt(p,large=false){return `<div class="${large?'modal-product-art':'product-art'} ${p.shape||''}"><span class="product-symbol">${p.symbol}</span>${large?'':`<span class="product-tag">HANDWOVEN</span>`}</div>`}
function renderProducts(){
 const q=$("productSearch").value.toLowerCase();
 const list=PRODUCTS.filter(p=>(currentCategory==="All"||p.category===currentCategory)&&(p.name.toLowerCase().includes(q)||p.material.toLowerCase().includes(q)));
 $("productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card">${productArt(p)}<div class="product-info"><span class="category">${p.category} · ${p.material}</span><h3>${p.name}</h3><div class="product-meta"><span class="product-price">From ${money(p.price)}</span><button data-product="${p.id}">Customize ↗</button></div></div></article>`).join(""):`<div class="empty-products">No products found. Try another search.</div>`;
 document.querySelectorAll("[data-product]").forEach(b=>b.addEventListener("click",()=>openProduct(+b.dataset.product)));
}
function openProduct(id){
 currentProduct=PRODUCTS.find(p=>p.id===id);
 const p=currentProduct;
 $("productModalContent").innerHTML=`${productArt(p,true)}<span class="eyebrow">${p.category} · ${p.material}</span><h2>${p.name}</h2><p style="color:var(--muted);font-size:12px;line-height:1.7">${p.desc}</p><div class="custom-grid">
 <label>Size<select id="customSize"><option value="0">Small</option><option value="150">Medium (+₱150)</option><option value="300">Large (+₱300)</option><option value="450">Custom size (+₱450)</option></select></label>
 <label>Material<select id="customMaterial">${MATERIALS.map(m=>`<option value="${m.name}" data-extra="${m.extra}">${m.name}${m.extra?` (+${money(m.extra)})`:''}</option>`).join("")}</select></label>
 <label>Color<select id="customColor"><option>Natural</option><option>Brown</option><option>Red</option><option>Green</option><option>Blue</option><option>Custom color request</option></select></label>
 <label>Pattern<select id="customPattern"><option>Classic</option><option>Checkered</option><option>Geometric</option><option>Custom design request</option></select></label>
 <label>Quantity<input id="customQty" type="number" min="1" max="100" value="1"></label>
 <label>Special instructions<input id="customNotes" placeholder="Optional details"></label></div>
 <div class="modal-price"><span>Estimated price</span><strong id="customPrice">${money(p.price)}</strong></div><button class="btn btn-primary full" id="addToCart">Add to cart</button><p class="demo-notice" style="margin-top:12px">Custom designs and sizes may need confirmation from the center before production.</p>`;
 const update=()=>{const size=+$("customSize").value,mat=$("customMaterial").selectedOptions[0],extra=+(mat.dataset.extra||0),qty=Math.max(1,+$("customQty").value||1);$("customPrice").textContent=money((p.price+size+extra)*qty)};
 ["customSize","customMaterial","customQty"].forEach(id=>$(id).addEventListener("change",update));
 $("customQty").addEventListener("input",update);
 $("addToCart").addEventListener("click",()=>{
  const qty=Math.max(1,Math.min(100,+$("customQty").value||1));
  const mat=$("customMaterial").selectedOptions[0];
  const unit=p.price+(+$("customSize").value)+(+mat.dataset.extra);
  cart.push({key:Date.now()+Math.random(),id:p.id,name:p.name,qty,unit,material:mat.value,size:$("customSize").selectedOptions[0].textContent,color:$("customColor").value,pattern:$("customPattern").value,notes:$("customNotes").value});
  save();renderCart();closeModal("productModal");toast("Added to your cart.");
 });
 openModal("productModal");
}
function renderCart(){
 $("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
 $("cartTotal").textContent=money(cart.reduce((s,x)=>s+x.qty*x.unit,0));
 $("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div><h4>${x.name}</h4><p>${x.size} · ${x.material} · ${x.color} · ${x.pattern}<br>Qty: ${x.qty}</p><div class="cart-line-actions"><button data-remove="${x.key}">Remove</button></div></div><strong>${money(x.qty*x.unit)}</strong></div>`).join(""):`<div class="empty-products">Your cart is waiting for something beautifully woven.</div>`;
 document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart=cart.filter(x=>String(x.key)!==b.dataset.remove);save();renderCart()}));
}
function openCart(){$("cartDrawer").classList.add("show");$("cartOverlay").classList.add("show")}
function closeCart(){$("cartDrawer").classList.remove("show");$("cartOverlay").classList.remove("show")}
function openModal(id){$(id).classList.add("show")}
function closeModal(id){$(id).classList.remove("show")}
$("openCart").onclick=openCart;$("closeCart").onclick=closeCart;$("cartOverlay").onclick=closeCart;
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModal(m.id)}));
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;currentCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
$("productSearch").addEventListener("input",renderProducts);
$("checkoutBtn").onclick=()=>{if(!cart.length){toast("Your cart is empty.");return}closeCart();$("checkoutTotal").textContent=money(cart.reduce((s,x)=>s+x.qty*x.unit,0));openModal("checkoutModal")};
$("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length)return;
 const data=Object.fromEntries(new FormData(e.target).entries());
 const tracking="PRG-"+Math.random().toString(36).slice(2,8).toUpperCase();
 const order={tracking,customer:data.name,phone:data.phone,address:data.address,orderType:data.orderType,payment:data.payment,notes:data.notes,items:[...cart],total:cart.reduce((s,x)=>s+x.qty*x.unit,0),status:"Pending",weaver:"Unassigned",date:new Date().toISOString()};
 orders.unshift(order);lastTracking=tracking;cart=[];save();renderCart();renderPreview();closeModal("checkoutModal");$("newTracking").textContent=tracking;openModal("successModal");e.target.reset();
});
$("copyTracking").onclick=()=>{navigator.clipboard?.writeText(lastTracking).then(()=>toast("Tracking number copied.")).catch(()=>toast("Tracking number: "+lastTracking))};
$("trackForm").addEventListener("submit",e=>{
 e.preventDefault();const key=$("trackingInput").value.trim().toUpperCase();const o=orders.find(x=>x.tracking.toUpperCase()===key);
 $("trackingResult").innerHTML=o?`<strong>${o.tracking}</strong> · ${o.status}<br>Customer: ${escapeHtml(o.customer)}<br>Order total: ${money(o.total)}<br><span>Assigned weaver: ${escapeHtml(o.weaver||"Unassigned")}</span>`:"No matching order found in this browser. Check your tracking number.";
});
function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("menuToggle").onclick=()=>$("mainNav").classList.toggle("open");
document.querySelectorAll("#mainNav a").forEach(a=>a.onclick=()=>$("mainNav").classList.remove("open"));
$("adminLoginBtn").onclick=()=>{const pin=prompt("Enter demo admin PIN (2468):");if(pin==="2468"){renderAdmin();openModal("adminModal")}else if(pin!==null)toast("Incorrect demo PIN.")};
function renderPreview(){$("previewOrders").textContent=orders.length}
function renderAdmin(){
 document.querySelectorAll(".admin-tab").forEach(b=>{b.classList.toggle("active",b.dataset.tab===adminTab);b.onclick=()=>{adminTab=b.dataset.tab;renderAdmin()}});
 const root=$("adminContent");
 if(adminTab==="orders"){
 root.innerHTML=orders.length?`<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Order / Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Weaver</th></tr></thead><tbody>${orders.map((o,i)=>`<tr><td><b>${o.tracking}</b><br>${escapeHtml(o.customer)}<br><small>${new Date(o.date).toLocaleDateString()}</small></td><td>${o.items.map(x=>`${x.qty} × ${escapeHtml(x.name)}`).join("<br>")}</td><td>${money(o.total)}</td><td><select data-status="${i}">${STATUSES.map(s=>`<option ${o.status===s?"selected":""}>${s}</option>`).join("")}</select></td><td><select data-weaver="${i}">${WEAVERS.map(w=>`<option ${o.weaver===w?"selected":""}>${w}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div>`:`<p class="empty-products">No orders yet. Demo orders from checkout will appear here.</p>`;
 root.querySelectorAll("[data-status]").forEach(s=>s.onchange=()=>{orders[+s.dataset.status].status=s.value;save();toast("Order status updated.");});
 root.querySelectorAll("[data-weaver]").forEach(s=>s.onchange=()=>{orders[+s.dataset.weaver].weaver=s.value;save();toast("Weaver assignment updated.");});
 }else if(adminTab==="inventory"){
 root.innerHTML=`<div class="inventory-add"><input id="newMaterial" placeholder="Material name"><input id="newMaterialStock" type="number" min="0" placeholder="Stock quantity"><button id="addMaterial">Add material</button></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Raw material</th><th>Extra cost</th><th>Available stock</th><th>Alert</th></tr></thead><tbody>${inventory.map((m,i)=>`<tr><td>${escapeHtml(m.name)}</td><td>${money(m.extra)}</td><td><input type="number" min="0" value="${m.stock}" data-material="${i}"></td><td>${m.stock<=20?'<span style="color:#a64f32">Low stock</span>':'In stock'}</td></tr>`).join("")}</tbody></table></div><h3 style="font:600 19px var(--serif);margin-top:25px">Finished products</h3><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Product</th><th>Category</th><th>Available stock</th><th>Alert</th></tr></thead><tbody>${PRODUCTS.map(p=>`<tr><td>${p.name}</td><td>${p.category}</td><td><input type="number" min="0" value="${stockFor(p.id)}" data-product-stock="${p.id}"></td><td>${stockFor(p.id)<=5?'<span style="color:#a64f32">Low stock</span>':'In stock'}</td></tr>`).join("")}</tbody></table></div>`;
 $("addMaterial").onclick=()=>{const name=$("newMaterial").value.trim(),stock=+$("newMaterialStock").value;if(!name||!Number.isFinite(stock)||stock<0){toast("Enter a material name and valid stock.");return}inventory.push({name,stock,extra:0});save();renderAdmin()};
 root.querySelectorAll("[data-material]").forEach(i=>i.onchange=()=>{inventory[+i.dataset.material].stock=Math.max(0,+i.value||0);save();renderAdmin()});
 root.querySelectorAll("[data-product-stock]").forEach(i=>i.onchange=()=>{const item=productStock.find(x=>x.id===+i.dataset.productStock);if(item)item.stock=Math.max(0,+i.value||0);save();renderAdmin()});
 }else if(adminTab==="weavers"){
 root.innerHTML=`<p style="font-size:12px;color:var(--muted);line-height:1.7">Assign each order to a weaver from the Orders tab. Add your center's actual weaver names here by editing the WEAVERS list in app.js.</p><div class="report-cards">${WEAVERS.filter(x=>x!=="Unassigned").map(w=>`<div class="report-card"><small>${w}</small><b>${orders.filter(o=>o.weaver===w&&o.status!=="Completed"&&o.status!=="Cancelled").length}</b><small>Active assigned orders</small></div>`).join("")}</div>`;
 }else{
 const sales=orders.filter(o=>o.status==="Completed").reduce((s,o)=>s+o.total,0);
 const active=orders.filter(o=>!["Completed","Cancelled"].includes(o.status)).length;
 const sold=orders.reduce((s,o)=>s+o.items.reduce((n,x)=>n+x.qty,0),0);
 root.innerHTML=`<div class="report-cards"><div class="report-card"><small>Total orders</small><b>${orders.length}</b></div><div class="report-card"><small>Active orders</small><b>${active}</b></div><div class="report-card"><small>Completed sales</small><b>${money(sales)}</b></div><div class="report-card"><small>Items ordered</small><b>${sold}</b></div></div><p style="font-size:11px;color:var(--muted);margin-top:18px">Reports are calculated from orders saved in this browser. For an actual sales report, connect the system to a shared database and record confirmed payments.</p>`;
 }
}
$("exportOrders").onclick=()=>{
 const rows=[["Tracking","Customer","Phone","Address","Order Type","Payment","Items","Total","Status","Weaver","Date"],...orders.map(o=>[o.tracking,o.customer,o.phone,o.address,o.orderType,o.payment,o.items.map(x=>`${x.qty}x ${x.name} (${x.material}, ${x.size}, ${x.color}, ${x.pattern})`).join("; "),o.total,o.status,o.weaver,o.date])];
 const csv=rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
 const blob=new Blob([csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="parangabuhian-orders.csv";a.click();URL.revokeObjectURL(url);
};
renderProducts();renderCart();renderPreview();
