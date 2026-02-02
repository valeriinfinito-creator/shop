// js/shop.js
// NO declaramos API_URL aquí, se hereda de auth.js

let cart = [];

async function loadProducts() {
    console.log("Conectando a API..."); // Ver en consola
    const grid = document.getElementById('products-grid');
    
    if (!grid) {
        console.error("No se encontró el grid en el HTML");
        return;
    }

    try {
        const res = await fetch(`${API_URL}/products`);
        const products = await res.json();
        console.log("Productos cargados:", products);

        if (!products || products.length === 0) {
            grid.innerHTML = '<p class="col-span-3 text-center text-slate-500">Database_Empty</p>';
            return;
        }

        grid.innerHTML = products.map(p => `
            <div class="bg-[#1e293b] border border-slate-800 p-8 hover:border-cyan-500 transition-all group">
                <div class="text-6xl mb-6 flex justify-center group-hover:scale-110 transition-transform">${p.image}</div>
                <p class="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">${p.category}</p>
                <h3 class="font-bold text-white text-lg mb-2 uppercase">${p.name}</h3>
                <p class="text-cyan-400 font-mono font-light mb-6">$${p.price.toFixed(2)}</p>
                <button onclick="addToCart('${p.id}', '${p.name}', ${p.price})" 
                    class="w-full bg-transparent text-cyan-400 py-3 text-[10px] font-black uppercase tracking-widest border border-cyan-400/30 hover:bg-cyan-500 hover:text-slate-900 transition-all">
                    Add_To_Buffer
                </button>
            </div>
        `).join('');

    } catch (error) {
        console.error("Error en fetch:", error);
        grid.innerHTML = '<p class="col-span-3 text-red-500 text-center font-mono">CONNECTION_FAILURE: JSON Server is offline</p>';
    }
}

// FUNCIONES DEL CARRITO
function addToCart(id, name, price) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    let total = 0;

    container.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="bg-[#0f172a] p-4 border-l-2 border-cyan-500 flex justify-between items-center">
                <div>
                    <p class="text-[10px] font-bold uppercase">${item.name}</p>
                    <p class="text-[9px] text-slate-500">${item.quantity} unit(s)</p>
                </div>
                <p class="text-xs font-mono text-cyan-400">$${(item.price * item.quantity).toFixed(2)}</p>
            </div>`;
    }).join('');
    totalEl.innerText = `$${total.toFixed(2)}`;
}

async function checkout() {
    if (cart.length === 0) return alert("Empty Buffer");
    const user = JSON.parse(localStorage.getItem('currentUser'));

    const newOrder = {
        userId: String(user.id),
        customerName: user.name,
        date: new Date().toISOString(),
        status: 'pending',
        items: cart,
        total: cart.reduce((s, i) => s + (i.price * i.quantity), 0)
    };

    await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder)
    });

    alert("Purchase Executed");
    window.location.href = 'orders.html';
}

// Ejecución manual al cargar la página
loadProducts();