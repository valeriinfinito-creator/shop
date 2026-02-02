const API_URL = 'http://localhost:3000'; // Se declara una sola vez para todo el proyecto

async function login(email, password) {
    try {
        const res = await fetch(`${API_URL}/users?email=${email}&password=${password}`);
        const users = await res.json();
        
        if (users.length > 0) {
            const userData = { ...users[0], id: String(users[0].id) };
            localStorage.setItem('currentUser', JSON.stringify(userData));
            window.location.href = userData.role === 'admin' ? 'admin.html' : 'shop.html';
        } else {
            alert("Credenciales inválidas.");
        }
    } catch (error) {
        console.error("Error en login:", error);
    }
}

function checkAuth(roleRequired) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) { window.location.href = 'index.html'; return; }
    if (roleRequired && user.role !== roleRequired) {
        window.location.href = user.role === 'admin' ? 'admin.html' : 'shop.html';
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}