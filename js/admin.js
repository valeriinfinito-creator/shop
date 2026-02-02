async function loadAdminData() {
    const res = await fetch(`${API_URL}/orders`);
    const orders = await res.json();

    // Métricas
    document.getElementById('admin-total-orders').innerText = orders.length;
    document.getElementById('admin-pending-orders').innerText = orders.filter(o => o.status === 'pending').length;
    const revenue = orders.reduce((s, o) => s + o.total, 0);
    document.getElementById('admin-revenue').innerText = `$${revenue.toFixed(2)}`;

    // Tabla
    const table = document.getElementById('admin-orders-table');
    table.innerHTML = orders.reverse().map(o => `
        <tr class="border-b border-gray-50">
            <td class="px-8 py-5 text-xs font-bold text-gray-400">#${o.id}</td>
            <td class="px-8 py-5 font-bold">${o.customerName}</td>
            <td class="px-8 py-5 text-xs text-gray-400">${new Date(o.date).toLocaleDateString()}</td>
            <td class="px-8 py-5">
                <span class="px-3 py-1 rounded-lg text-[9px] font-black uppercase ${o.status === 'delivered' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}">
                    ${o.status}
                </span>
            </td>
            <td class="px-8 py-5 font-black">$${o.total.toFixed(2)}</td>
            <td class="px-8 py-5">
                <button onclick="updateStatus(${o.id}, 'delivered')" class="bg-green-500 text-white p-2 rounded-xl">✓</button>
            </td>
        </tr>
    `).join('');
}

async function updateStatus(id, status) {
    await fetch(`${API_URL}/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
    });
    loadAdminData();
}

loadAdminData();