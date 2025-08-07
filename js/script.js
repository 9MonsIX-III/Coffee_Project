// Khai báo chung cho mọi trang
let navbar = document.querySelector('.navbar');
let searchForm = document.querySelector('.search-form');
let cartItem = document.querySelector('.cart-items-container');

// Toggle navbar
if (document.querySelector('#menu-btn')) {
    document.querySelector('#menu-btn').onclick = () => {
        navbar.classList.toggle('active');
        if (searchForm) searchForm.classList.remove('active');
        if (cartItem) cartItem.classList.remove('active');
    };
}

// Toggle search form
if (document.querySelector('#search-btn')) {
    document.querySelector('#search-btn').onclick = () => {
        searchForm.classList.toggle('active');
        if (navbar) navbar.classList.remove('active');
        if (cartItem) cartItem.classList.remove('active');
    };
}

// Toggle cart
if (document.querySelector('#cart-btn')) {
    document.querySelector('#cart-btn').onclick = () => {
        cartItem.classList.toggle('active');
        if (navbar) navbar.classList.remove('active');
        if (searchForm) searchForm.classList.remove('active');
    };
}

// Đóng các thành phần khi scroll
window.onscroll = () => {
    if (navbar) navbar.classList.remove('active');
    if (searchForm) searchForm.classList.remove('active');
    if (cartItem) cartItem.classList.remove('active');
};

// Redirect đến login.html khi click login-btn
if (document.querySelector('#login-btn')) {
    document.querySelector('#login-btn').onclick = () => {
        window.location.href = 'login.html';
    };
}

// Xử lý form đăng nhập (chỉ trong login.html)
if (document.getElementById('login-form')) {
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            alert(`Chào mừng ${user.username}!`);
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = 'index.html';
        } else {
            alert('Email hoặc mật khẩu sai!');
        }
    });
}

// Xử lý form đăng ký (chỉ trong signup.html)
if (document.getElementById('signup-form')) {
    document.getElementById('signup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('signup-username').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;

        const users = JSON.parse(localStorage.getItem('users')) || [];
        if (users.find(u => u.email === email)) {
            alert('Email đã tồn tại!');
            return;
        }

        users.push({ username, email, password });
        localStorage.setItem('users', JSON.stringify(users));
        alert('Đăng ký thành công! Vui lòng đăng nhập.');
        window.location.href = 'login.html';
    });
}

// Cập nhật header để hiển thị user đã đăng nhập
function updateHeader() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser && document.querySelector('#login-btn')) {
        document.querySelector('#login-btn').outerHTML = `
            <div class="user-info">
                Hi, ${currentUser.username} <a href="#" onclick="logout()">Logout</a>
            </div>
        `;
    }
}

// Đăng xuất
function logout() {
    localStorage.removeItem('currentUser');
    alert('Đã đăng xuất!');
    window.location.href = 'index.html';
}

// Gọi updateHeader khi load trang
updateHeader();