const defaultProducts=[
{id:1,name:"PlayStation 5",category:"Consolas",price:499,image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600"},
{id:2,name:"Xbox Series X",category:"Consolas",price:449,image:"https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600"},
{id:3,name:"Nintendo Switch",category:"Consolas",price:299,image:"https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600"},
{id:4,name:"Control Gamer",category:"Accesorios",price:49.99,image:"https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=600"},
{id:5,name:"Audífonos Gamer",category:"Accesorios",price:39.99,image:"https://images.unsplash.com/photo-1599669454699-248893623440?w=600"},
{id:6,name:"Videojuego Gamer",category:"Videojuegos",price:59.99,image:"https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600"}];
let products=JSON.parse(localStorage.getItem("cc_products")||"null")||defaultProducts;
let cart=[];
function saveProducts(){localStorage.setItem("cc_products",JSON.stringify(products))}
function escapeHTML(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderProducts(){
const search=document.getElementById("search").value.toLowerCase(),filter=document.getElementById("filter").value;
const filtered=products.filter(p=>p.name.toLowerCase().includes(search)&&(filter==="todos"||p.category===filter));
document.getElementById("products").innerHTML=filtered.map(p=>`<article class="product"><img src="${escapeHTML(p.image||"")}" alt="${escapeHTML(p.name)}" onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=Producto'"><div class="product-info"><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.category)}</p><div class="price">$${Number(p.price).toFixed(2)}</div><button class="primary" onclick="addToCart(${p.id})">Agregar al carrito</button></div></article>`).join("")||"<p>No se encontraron productos.</p>";
}
function addToCart(id){const p=products.find(p=>p.id===id);if(!p)return;const old=cart.find(p=>p.id===id);if(old)old.quantity++;else cart.push({...p,quantity:1});updateCart()}
function changeQuantity(id,n){const p=cart.find(p=>p.id===id);if(!p)return;p.quantity+=n;if(p.quantity<=0)cart=cart.filter(p=>p.id!==id);updateCart()}
function removeItem(id){cart=cart.filter(p=>p.id!==id);updateCart()}
function updateCart(){document.getElementById("cartItems").innerHTML=cart.map(p=>`<div class="cart-item"><strong>${escapeHTML(p.name)}</strong><p>$${Number(p.price).toFixed(2)}</p><p>Cantidad: ${p.quantity}</p><button class="secondary" onclick="changeQuantity(${p.id},-1)">−</button><button class="secondary" onclick="changeQuantity(${p.id},1)">+</button><button class="secondary" onclick="removeItem(${p.id})">Eliminar</button></div>`).join("")||'<p class="description">Tu carrito está vacío.</p>';
const total=cart.reduce((s,p)=>s+p.price*p.quantity,0),count=cart.reduce((s,p)=>s+p.quantity,0);document.getElementById("total").textContent=total.toFixed(2);document.getElementById("cartCount").textContent=count}
function toggleCart(){document.getElementById("cart").classList.toggle("open")}
function checkout(){if(!cart.length){alert("Tu carrito está vacío.");return}const total=cart.reduce((s,p)=>s+p.price*p.quantity,0),details=cart.map(p=>p.name+" x "+p.quantity).join("\n");alert("RESUMEN DE PEDIDO\n\n"+details+"\n\nTotal: $"+total.toFixed(2)+"\n\nDemostración: no se realizó ningún cobro.");cart=[];updateCart();toggleCart()}
function toggleTheme(){document.body.classList.toggle("dark");const dark=document.body.classList.contains("dark");localStorage.setItem("cc_theme",dark?"dark":"light");document.getElementById("themeButton").textContent=dark?"☀️":"🌙"}
function loadTheme(){const dark=localStorage.getItem("cc_theme")==="dark";document.body.classList.toggle("dark",dark);document.getElementById("themeButton").textContent=dark?"☀️":"🌙"}
function goToProducts(){document.getElementById("productos").scrollIntoView({behavior:"smooth"})}
function renderAll(){renderProducts();updateCart()}
loadTheme();renderAll();
