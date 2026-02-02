// js/orders.js

async function fetchMyOrders() {
    const container = document.getElementById('orders-container');
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) {
        window.location.href = 'index.html';
        return;
    }

    try {
        // IMPORTANTE: Forzamos el ID a String para que coincida con el db.json
        const res = await fetch(`${API_URL}/orders?userId=${String(user.id)}`);
        const orders = await res.json();

        if (orders.length === 0) {
            container.innerHTML = `
                <div class="border border-dashed border-slate-800 p-20 text-center">
                    <p class="text-slate-600 font-mono text-xs uppercase tracking-[0.3em]">
                        No_Records_Found_For_UID: ${user.id}
                    </p>
                </div>`;
            return;
        }

        container.innerHTML = orders.reverse().map(o => `
            <div class="bg-[#1e293b] border-l-4 border-cyan-500 p-6 flex justify-between items-center group hover:bg-[#232f45] transition-all">
                <div class="space-y-2">
                    <p class="font-mono text-[9px] text-cyan-500 uppercase tracking-tighter">Process_ID: ${o.id}</p>
                    <h3 class="text-sm font-bold uppercase tracking-tight">
                        ${new Date(o.date).toLocaleDateString()} - ${new Date(o.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </h3>
                    <div class="flex flex-wrap gap-2">
                        ${o.items.map(i => `
                            <span class="text-[8px] bg-[#0f172a] px-2 py-1 text-slate-400 border border-slate-800 uppercase font-black">
                                ${i.quantity}x ${i.name}
                            </span>
                        `).join('')}
                    </div>
                </div>
                <div class="text-right">
                    <p class="text-2xl font-light text-white mb-2 font-mono tracking-tighter">$${o.total.toFixed(2)}</p>
                    <span class="text-[9px] font-black px-3 py-1 border rounded-sm uppercase tracking-widest 
                        ${o.status === 'delivered' ? 'text-green-400 border-green-400/30' : 'text-cyan-400 border-cyan-400/30'}">
                        ${o.status}
                    </span>
                </div>
            </div>
        `).join('');

    } catch (error) {
        console.error("Error fetching logs:", error);
        container.innerHTML = '<p class="text-red-500 font-mono text-center">FETCH_ERROR: Terminal link broken</p>';
    }
}

// Ejecutar carga
fetchMyOrders();