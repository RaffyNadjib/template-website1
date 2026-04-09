// Navigasi Mobile (Sederhana)
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    // Anda bisa menambahkan logika toggle class di sini untuk tampilan mobile
    alert('Menu navigasi mobile diklik!');
});

// Efek Klik Tambah ke Keranjang
const cartButtons = document.querySelectorAll('.add-to-cart');

cartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productTitle = button.parentElement.querySelector('h3').innerText;
        alert(`${productTitle} telah ditambahkan ke keranjang belanja Anda!`);
    });
});

// Sticky Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 8%';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.padding = '20px 8%';
        navbar.style.background = '#fff';
    }
});