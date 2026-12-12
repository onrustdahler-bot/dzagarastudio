/* DZAGARA STUDIO — Multi-Page Store & GA4 Event Logic */

const PRODUCTS_DATA = [
    {
        id: 'keychain-custom-character',
        category: 'character',
        badge: 'Best Seller',
        name: 'Keychain Custom Character',
        price: 18000,
        rating: 4.9,
        sold: '3.4rb',
        image: 'https://media.discordapp.net/attachments/1304378728922615894/1568624917052915763/Gemini_Generated_Image_ogc409ogc409ogc4-removebg-preview.png?ex=6af07f4b&is=6aef2dcb&hm=4ceed2fc8b64c8d7505e2b44cf5d1acae6124375c0bc3b39e4d86627bacaa7bb&=&format=webp&quality=lossless',
        desc: 'Custom keychain karakter anime, chibi, OC (Original Character), maupun foto ilustrasi sesuai request. Dipotong laser presisi mengikuti bentuk karakter.',
        sizes: [
            { label: '5 x 5 cm (Standard)', extraPrice: 0 },
            { label: '6 x 6 cm (+Rp3.000)', extraPrice: 3000 },
            { label: '7 x 7 cm (+Rp6.000)', extraPrice: 6000 }
        ],
        specs: ['Bahan: Akrilik Bening 3mm Die-Cut', 'Cetak: UV Print 2 Sisi Bolak-Balik', 'Lapisan: Varnish Anti-Gores']
    },
    {
        id: 'keychain-custom-name',
        category: 'name',
        badge: 'Favorit Pelajar',
        name: 'Keychain Custom Name',
        price: 15000,
        rating: 4.9,
        sold: '4.2rb',
        image: 'https://media.discordapp.net/attachments/1304378728922615894/1568624917052915763/Gemini_Generated_Image_ogc409ogc409ogc4-removebg-preview.png?ex=6af07f4b&is=6aef2dcb&hm=4ceed2fc8b64c8d7505e2b44cf5d1acae6124375c0bc3b39e4d86627bacaa7bb&=&format=webp&quality=lossless',
        desc: 'Gantungan kunci akrilik custom nama dengan pilihan font estetik, warna latar transparan/neon, dan aksesori kait ring sesuai selera.',
        sizes: [
            { label: '4 x 4 cm (Standard)', extraPrice: 0 },
            { label: '5 x 5 cm (+Rp3.000)', extraPrice: 3000 },
            { label: '6 x 6 cm (+Rp5.000)', extraPrice: 5000 }
        ],
        specs: ['Bahan: Akrilik Bening 3mm', 'Bebas Pilih Font & Warna', 'Varian Kait: Udang Silver / Star Gold']
    },
    {
        id: 'keychain-pack',
        category: 'pack',
        badge: 'Hemat Bundle',
        name: 'Keychain Pack (Anime Edition)',
        price: 35000,
        rating: 5.0,
        sold: '1.5rb',
        image: 'https://media.discordapp.net/attachments/1304378728922615894/1568803416627613867/e04ce348-73a5-4d5c-ac9f-683c43fd6edb.webp?ex=6af12589&is=6aefd409&hm=826d659eb3789d4c0b3d6445f8191e643c17f06799598a37d77a45032e796b87&=&format=webp',
        desc: 'Paket koleksi isi 3 pcs keychain karakter anime populer (Naruto, Jujutsu Kaisen, Demon Slayer, One Piece, atau mix karakter pilihanmu).',
        sizes: [
            { label: 'Isi 3 Pcs (Ukuran 5 cm)', extraPrice: 0 },
            { label: 'Isi 5 Pcs (+Rp18.000)', extraPrice: 18000 }
        ],
        specs: ['Isi Paket: 3 Pcs Keychain Anime', 'Free Stiker Vinyl Tema Anime', 'Kemasan Collector Pouch']
    },
    {
        id: 'keychain-couple',
        category: 'couple',
        badge: 'Top Gift',
        name: 'Keychain Couple',
        price: 25000,
        rating: 4.9,
        sold: '2.1rb',
        image: 'https://media.discordapp.net/attachments/1304378728922615894/1568798040981119036/765dbb01-ccb6-4864-8f94-6935d6c82c62-removebg-preview.png?ex=6af12087&is=6aefcf07&hm=c25401462d96a30cd511d4dbe417ec2515dec8f331c95e1127727473a1cfaa2d&=&format=webp&quality=lossless',
        desc: 'Paket hemat isi 2 pcs keychain akrilik custom berpasangan untuk kado anniversary, sahabat, atau pasangan karakter favorit. Desain saling melengkapi.',
        sizes: [
            { label: '2 Pcs - 4 x 4 cm (Standard)', extraPrice: 0 },
            { label: '2 Pcs - 5 x 5 cm (+Rp5.000)', extraPrice: 5000 },
            { label: '2 Pcs - 6 x 6 cm (+Rp8.000)', extraPrice: 8000 }
        ],
        specs: ['Isi Paket: 2 Pcs Keychain Couple', 'Free Greeting Card Couple', 'Garansi Retur 100%']
    }
];

const CART_STORAGE_KEY = 'dzagara_cart_v1';
const LAST_ORDER_KEY = 'dzagara_last_order_v1';

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const cart = getCart();
    document.querySelectorAll('.cart-counter-badge').forEach(el => {
        el.innerText = cart.length;
    });
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');
    if (!menu) return;
    menu.classList.toggle('hidden');
    if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
    }
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;
    toastMsg.innerText = msg;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
}

// Mascot Eye Tracking (Beranda)
function initMascotEyeTracking() {
    const container = document.getElementById('mascot-container');
    const leftPupil = document.getElementById('left-pupil');
    const rightPupil = document.getElementById('right-pupil');
    if (!container || !leftPupil || !rightPupil) return;

    document.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const mascotX = rect.left + rect.width / 2;
        const mascotY = rect.top + rect.height / 2;
        const angle = Math.atan2(e.clientY - mascotY, e.clientX - mascotX);
        const distance = Math.min(3.5, Math.hypot(e.clientX - mascotX, e.clientY - mascotY) / 40);
        leftPupil.setAttribute('cx', 38 + Math.cos(angle) * distance);
        leftPupil.setAttribute('cy', 45 + Math.sin(angle) * distance);
        rightPupil.setAttribute('cx', 62 + Math.cos(angle) * distance);
        rightPupil.setAttribute('cy', 45 + Math.sin(angle) * distance);
    });
}

// Katalog Rendering & Modal
function renderKatalog(category = 'all') {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const list = category === 'all' ? PRODUCTS_DATA : PRODUCTS_DATA.filter(p => p.category === category);
    list.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'glass-card rounded-3xl p-5 border-blue-500/20 hover:border-blue-400/50 transition-all duration-300 flex flex-col justify-between group';
        card.innerHTML = `
            <div>
                <div class="relative w-full h-52 rounded-2xl overflow-hidden mb-4 bg-slate-950/70">
                    <img src="${prod.image}" alt="${prod.name}" class="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                        ${prod.badge}
                    </div>
                    <div class="absolute bottom-3 left-3 text-xs text-amber-400 font-bold flex items-center gap-1 bg-slate-950/70 px-2.5 py-1 rounded-full">
                        <i class="fa-solid fa-star"></i> ${prod.rating} <span class="text-slate-300 font-normal">(${prod.sold} Terjual)</span>
                    </div>
                </div>
                <h3 class="font-extrabold text-base text-white group-hover:text-blue-300 transition-colors mb-1">${prod.name}</h3>
                <p class="text-slate-300 text-xs leading-relaxed mb-4">${prod.desc}</p>
            </div>
            <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <div>
                    <span class="text-[10px] text-slate-400 block">Harga Mulai</span>
                    <span class="text-lg font-black text-blue-400 font-mono">Rp${prod.price.toLocaleString('id-ID')}</span>
                </div>
                <div class="flex gap-2">
                    <button onclick="openProductModal('${prod.id}')" class="px-3.5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-blue-600/30 flex items-center gap-1.5 transition-all">
                        <i class="fa-solid fa-sliders"></i> Pilih & Custom
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openProductModal(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    const modal = document.getElementById('modal-product');
    const content = document.getElementById('modal-product-content');
    if (!product || !modal || !content) return;

    const sizeOptions = product.sizes.map((s, idx) => `<option value="${idx}">${s.label}</option>`).join('');

    content.innerHTML = `
        <div class="rounded-2xl overflow-hidden bg-slate-950/80 h-56 flex items-center justify-center p-4">
            <img src="${product.image}" alt="${product.name}" class="max-h-full object-contain">
        </div>
        <div class="space-y-3">
            <span class="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-950 px-2.5 py-1 rounded-full border border-blue-500/30">${product.badge}</span>
            <h3 class="font-extrabold text-lg text-white">${product.name}</h3>
            <p id="modal-display-price" class="text-xl font-black text-blue-400 font-mono">Rp${product.price.toLocaleString('id-ID')}</p>
            <p class="text-xs text-slate-300 leading-relaxed">${product.desc}</p>
            <div>
                <label class="block text-[11px] font-bold text-slate-300 mb-1">Pilih Varian / Ukuran:</label>
                <select id="modal-product-size" onchange="updateModalPrice('${product.id}')" class="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-blue-500">
                    ${sizeOptions}
                </select>
            </div>
            <div>
                <label class="block text-[11px] font-bold text-slate-300 mb-1">Catatan Custom (Nama / Karakter / Kait):</label>
                <textarea id="modal-custom-note" rows="2" placeholder="Contoh: Karakter Gojo Satoru, kait bintang gold..." class="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-blue-500 resize-none"></textarea>
            </div>
            <div class="flex gap-2 pt-2">
                <button onclick="addProductAndGoCheckout('${product.id}', false)" class="w-1/2 py-2.5 glass-card-light hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all">
                    + Keranjang
                </button>
                <button onclick="addProductAndGoCheckout('${product.id}', true)" class="w-1/2 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-blue-600/30 transition-all">
                    Lanjut Pesan →
                </button>
            </div>
        </div>
    `;
    modal.classList.remove('hidden');
}

function closeProductModal() {
    const modal = document.getElementById('modal-product');
    if (modal) modal.classList.add('hidden');
}

function updateModalPrice(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    const sizeSelect = document.getElementById('modal-product-size');
    if (!product || !sizeSelect) return;
    const extra = product.sizes[parseInt(sizeSelect.value)].extraPrice;
    document.getElementById('modal-display-price').innerText = `Rp${(product.price + extra).toLocaleString('id-ID')}`;
}

function addProductAndGoCheckout(productId, redirectToPesan) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;
    const sizeSelect = document.getElementById('modal-product-size');
    const noteEl = document.getElementById('modal-custom-note');
    const selectedSizeObj = sizeSelect ? product.sizes[parseInt(sizeSelect.value)] : product.sizes[0];
    const finalPrice = product.price + selectedSizeObj.extraPrice;

    const cart = getCart();
    cart.push({
        id: product.id,
        name: product.name,
        selectedSize: selectedSizeObj.label,
        note: noteEl ? noteEl.value.trim() : '',
        finalPrice: finalPrice,
        image: product.image
    });
    saveCart(cart);
    closeProductModal();

    if (redirectToPesan) {
        window.location.href = 'pesan.html';
    } else {
        showToast(`${product.name} ditambahkan ke keranjang!`);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initMascotEyeTracking();
});
