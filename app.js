(() => {
  'use strict';

  const WA_NUMBER = '6285219517770';
  const SITE_NAME = 'kedaimasrizki.co.id';
  const STORE_ADDRESS = 'Perumahan Shappire Karangwangkal, Blok Zamrud C12';
  const STORAGE_KEY = 'kmr_cart_v1';
  const CUSTOMER_STORAGE_KEY = 'kmr_customer_v1';

  const CATEGORIES = [
    { key: 'Semua', label: 'Semua Menu', desc: '' },
    { key: 'Nasi Liwet', label: 'Nasi Liwet', desc: 'Termasuk Jukut Goreng & Sambel Korek' },
    { key: 'Nasi Daun Jeruk', label: 'Nasi Daun Jeruk', desc: 'Termasuk Jukut Goreng & Sambel Korek' },
    { key: 'Nasi Putih', label: 'Nasi Putih', desc: 'Termasuk Jukut Goreng & Sambel Korek' },
    { key: 'Makanan Non Paket', label: 'Non Paket', desc: 'Camilan & lauk praktis tanpa nasi' },
    { key: 'Tambahan', label: 'Tambahan', desc: 'Ekstra lauk, nasi & sambal' },
    { key: 'Minuman', label: 'Minuman', desc: 'Pilihan segar dingin atau hangat' },
  ];

  // Seluruh 66 menu & harga sesuai daftar menu resmi Kedai Mas Rizki
  const MENU_ITEMS = [
    // Nasi Liwet (12)
    { id: 'nl-1', cat: 'Nasi Liwet', name: 'Nasi Liwet Ayam Bakar Taliwang', price: 19000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['best', 'spicy'] },
    { id: 'nl-2', cat: 'Nasi Liwet', name: 'Nasi Liwet Ayam Goreng Taliwang', price: 19000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['spicy'] },
    { id: 'nl-3', cat: 'Nasi Liwet', name: 'Nasi Liwet Ayam Bakar Original', price: 17000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['best'] },
    { id: 'nl-4', cat: 'Nasi Liwet', name: 'Nasi Liwet Ayam Goreng Original', price: 17000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'nl-5', cat: 'Nasi Liwet', name: 'Nasi Liwet Katsu', price: 17000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['best'] },
    { id: 'nl-6', cat: 'Nasi Liwet', name: 'Nasi Liwet Telur Isi Ayam Suwir', price: 16000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'nl-7', cat: 'Nasi Liwet', name: 'Nasi Liwet Kulit Ayam', price: 15000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['best'] },
    { id: 'nl-8', cat: 'Nasi Liwet', name: 'Nasi Liwet Ayam Suwir Kemangi', price: 15000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['spicy'] },
    { id: 'nl-9', cat: 'Nasi Liwet', name: 'Nasi Liwet Ayam Popcorn', price: 15000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'nl-10', cat: 'Nasi Liwet', name: 'Nasi Liwet Bakar Ayam Suwir Kemangi', price: 12000, note: 'Aroma bakaran daun & suwir kemangi', tags: ['best', 'spicy'] },
    { id: 'nl-11', cat: 'Nasi Liwet', name: 'Nasi Liwet Telur Mata Sapi/Dadar', price: 12000, note: 'Tulis pilihan telur di catatan pesanan', tags: [] },
    { id: 'nl-12', cat: 'Nasi Liwet', name: 'Nasi Liwet Bakar', price: 12000, note: 'Harum gurih khas nasi liwet bakar', tags: [] },

    // Nasi Daun Jeruk (11)
    { id: 'ndj-1', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Ayam Bakar Taliwang', price: 18000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['best', 'spicy'] },
    { id: 'ndj-2', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Ayam Goreng Taliwang', price: 18000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['spicy'] },
    { id: 'ndj-3', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Ayam Bakar Original', price: 16000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['best'] },
    { id: 'ndj-4', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Ayam Goreng Original', price: 16000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['best'] },
    { id: 'ndj-5', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Telur Isi Ayam Suwir', price: 16000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'ndj-6', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Ayam Katsu', price: 16000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'ndj-7', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Ayam Suwir Kemangi', price: 15000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['spicy'] },
    { id: 'ndj-8', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Kulit Ayam', price: 15000, note: 'Kulit renyah + Jukut Goreng & Sambel Korek', tags: ['best'] },
    { id: 'ndj-9', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Ayam Popcorn', price: 15000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'ndj-10', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Telur Mata Sapi/Dadar', price: 11000, note: 'Tulis pilihan telur di catatan pesanan', tags: [] },
    { id: 'ndj-11', cat: 'Nasi Daun Jeruk', name: 'Nasi Daun Jeruk Bakar', price: 11000, note: 'Wangi daun jeruk berpadu aroma bakar', tags: [] },

    // Nasi Putih (11)
    { id: 'np-1', cat: 'Nasi Putih', name: 'Nasi Putih Ayam Bakar Taliwang', price: 17000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['spicy'] },
    { id: 'np-2', cat: 'Nasi Putih', name: 'Nasi Putih Ayam Goreng Taliwang', price: 17000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['spicy'] },
    { id: 'np-3', cat: 'Nasi Putih', name: 'Nasi Putih Telur Isi Ayam Suwir', price: 15000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'np-4', cat: 'Nasi Putih', name: 'Nasi Putih Ayam Bakar Original', price: 15000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'np-5', cat: 'Nasi Putih', name: 'Nasi Putih Ayam Goreng Original', price: 15000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['best'] },
    { id: 'np-6', cat: 'Nasi Putih', name: 'Nasi Putih Katsu', price: 15000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'np-7', cat: 'Nasi Putih', name: 'Nasi Putih Ayam Suwir Kemangi', price: 14000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: ['spicy'] },
    { id: 'np-8', cat: 'Nasi Putih', name: 'Nasi Putih Kulit Ayam', price: 14000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'np-9', cat: 'Nasi Putih', name: 'Nasi Putih Ayam Popcorn', price: 14000, note: 'Termasuk Jukut Goreng & Sambel Korek', tags: [] },
    { id: 'np-10', cat: 'Nasi Putih', name: 'Nasi Putih Bakar Ayam Suwir Kemangi', price: 10000, note: 'Paket hemat paling favorit mahasiswa', tags: ['best', 'spicy'] },
    { id: 'np-11', cat: 'Nasi Putih', name: 'Nasi Putih Telur Mata Sapi/Dadar', price: 10000, note: 'Tulis pilihan telur di catatan pesanan', tags: [] },

    // Makanan Non Paket (6)
    { id: 'mnp-1', cat: 'Makanan Non Paket', name: 'Omlet + Kentang', price: 15000, note: 'Cocok untuk sarapan atau camilan sore', tags: [] },
    { id: 'mnp-2', cat: 'Makanan Non Paket', name: 'Ayam Katsu + Salad + Kentang', price: 15000, note: 'Porsi mengenyangkan tanpa nasi', tags: ['best'] },
    { id: 'mnp-3', cat: 'Makanan Non Paket', name: 'Tahu Bakso', price: 12000, note: 'Gurih hangat dengan isian padat', tags: [] },
    { id: 'mnp-4', cat: 'Makanan Non Paket', name: 'Kentang Goreng', price: 12000, note: 'Renyah di luar, lembut di dalam', tags: [] },
    { id: 'mnp-5', cat: 'Makanan Non Paket', name: 'Sosis Solo Isi 3', price: 12000, note: 'Isian ayam gurih, cocok untuk sharing', tags: ['best'] },
    { id: 'mnp-6', cat: 'Makanan Non Paket', name: 'Sayur Soup', price: 5000, note: 'Kuah hangat segar pendamping makan', tags: [] },

    // Tambahan (14)
    { id: 'tmb-1', cat: 'Tambahan', name: 'Ayam Bakar Taliwang', price: 12000, note: 'Lauk tambahan bumbu Taliwang pedas gurih', tags: ['spicy'] },
    { id: 'tmb-2', cat: 'Tambahan', name: 'Ayam Goreng Taliwang', price: 12000, note: 'Lauk tambahan goreng pedas Taliwang', tags: ['spicy'] },
    { id: 'tmb-3', cat: 'Tambahan', name: 'Ayam Bakar Original', price: 10000, note: 'Lauk tambahan tanpa nasi', tags: [] },
    { id: 'tmb-4', cat: 'Tambahan', name: 'Ayam Goreng Original', price: 10000, note: 'Lauk tambahan tanpa nasi', tags: [] },
    { id: 'tmb-5', cat: 'Tambahan', name: 'Ayam Katsu', price: 10000, note: 'Lauk tambahan tanpa nasi', tags: [] },
    { id: 'tmb-6', cat: 'Tambahan', name: 'Ayam Popcorn', price: 10000, note: 'Lauk tambahan renyah sekali lahap', tags: [] },
    { id: 'tmb-7', cat: 'Tambahan', name: 'Ayam Suwir Kemangi', price: 10000, note: 'Pedas wangi kemangi', tags: ['spicy'] },
    { id: 'tmb-8', cat: 'Tambahan', name: 'Nasi Liwet', price: 6000, note: 'Ekstra porsi nasi liwet hangat', tags: [] },
    { id: 'tmb-9', cat: 'Tambahan', name: 'Nasi Daun Jeruk', price: 6000, note: 'Ekstra porsi nasi daun jeruk wangi', tags: [] },
    { id: 'tmb-10', cat: 'Tambahan', name: 'Telur Ceplok/Dadar', price: 5000, note: 'Tulis pilihan ceplok/dadar di catatan', tags: [] },
    { id: 'tmb-11', cat: 'Tambahan', name: 'Nasi Putih', price: 5000, note: 'Ekstra porsi nasi putih pulen', tags: [] },
    { id: 'tmb-12', cat: 'Tambahan', name: 'Tempe Goreng Isi 3', price: 3000, note: 'Pelengkap gurih renyah', tags: [] },
    { id: 'tmb-13', cat: 'Tambahan', name: 'Sambal Taliwang', price: 3000, note: 'Ekstra sambal khas Taliwang', tags: ['spicy'] },
    { id: 'tmb-14', cat: 'Tambahan', name: 'Sambal Korek', price: 3000, note: 'Ekstra sambal korek pedas nampol', tags: ['spicy'] },

    // Minuman (12)
    { id: 'mnm-1', cat: 'Minuman', name: 'Es/Panas Milo', price: 7000, note: 'Tulis Es atau Panas di catatan', tags: ['best'] },
    { id: 'mnm-2', cat: 'Minuman', name: 'Es/Panas Jeruk Peras', price: 6000, note: 'Tulis Es atau Panas di catatan', tags: ['best'] },
    { id: 'mnm-3', cat: 'Minuman', name: 'Air Mineral Dingin', price: 5000, note: 'Segar dingin dari lemari es', tags: [] },
    { id: 'mnm-4', cat: 'Minuman', name: 'Es/Panas Chocolatos', price: 5000, note: 'Tulis Es atau Panas di catatan', tags: [] },
    { id: 'mnm-5', cat: 'Minuman', name: 'Es/Panas Kopi GoodDay', price: 5000, note: 'Tulis Es atau Panas di catatan', tags: [] },
    { id: 'mnm-6', cat: 'Minuman', name: 'Es/Panas Lemon Tea', price: 5000, note: 'Tulis Es atau Panas di catatan', tags: [] },
    { id: 'mnm-7', cat: 'Minuman', name: 'Es Nutrisari', price: 4000, note: 'Segar manis dingin', tags: [] },
    { id: 'mnm-8', cat: 'Minuman', name: 'Air Mineral Biasa', price: 4000, note: 'Suhu ruang', tags: [] },
    { id: 'mnm-9', cat: 'Minuman', name: 'Es/Panas Teh Manis', price: 4000, note: 'Tulis Es atau Panas di catatan', tags: ['best'] },
    { id: 'mnm-10', cat: 'Minuman', name: 'Es/Panas Teh Tawar', price: 2000, note: 'Tulis Es atau Panas di catatan', tags: [] },
    { id: 'mnm-11', cat: 'Minuman', name: 'Air Es', price: 2000, note: 'Air putih dingin menyegarkan', tags: [] },
    { id: 'mnm-12', cat: 'Minuman', name: 'Es Batu', price: 2000, note: 'Tambahan es batu', tags: [] },
  ];

  const ITEM_BY_ID = Object.fromEntries(MENU_ITEMS.map((item) => [item.id, item]));

  const state = {
    activeCat: 'Semua',
    quickFilter: 'all',
    search: '',
    cart: loadCart(),
  };

  // DOM refs
  const els = {
    siteHeader: document.getElementById('siteHeader'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    navLinks: document.getElementById('navLinks'),
    categoryTabs: document.getElementById('categoryTabs'),
    menuContainer: document.getElementById('menuContainer'),
    menuEmpty: document.getElementById('menuEmpty'),
    menuCountText: document.getElementById('menuCountText'),
    menuSearch: document.getElementById('menuSearch'),
    searchClear: document.getElementById('searchClear'),
    resetFilterBtn: document.getElementById('resetFilterBtn'),
    openCartBtn: document.getElementById('openCartBtn'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    navCartCount: document.getElementById('navCartCount'),
    stickyCartBar: document.getElementById('stickyCartBar'),
    stickyOpenCartBtn: document.getElementById('stickyOpenCartBtn'),
    stickyWaLink: document.getElementById('stickyWaLink'),
    stickyCartQty: document.getElementById('stickyCartQty'),
    stickyCartTotal: document.getElementById('stickyCartTotal'),
    cartBackdrop: document.getElementById('cartBackdrop'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartItemsList: document.getElementById('cartItemsList'),
    cartEmptyState: document.getElementById('cartEmptyState'),
    browseFromCartBtn: document.getElementById('browseFromCartBtn'),
    cartCheckoutWrap: document.getElementById('cartCheckoutWrap'),
    waOrderLink: document.getElementById('waOrderLink'),
    checkoutForm: document.getElementById('checkoutForm'),
    custName: document.getElementById('custName'),
    custKos: document.getElementById('custKos'),
    custPhone: document.getElementById('custPhone'),
    deliveryAreaGroup: document.getElementById('deliveryAreaGroup'),
    deliveryArea: document.getElementById('deliveryArea'),
    addressGroup: document.getElementById('addressGroup'),
    custAddress: document.getElementById('custAddress'),
    payMethod: document.getElementById('payMethod'),
    orderNotes: document.getElementById('orderNotes'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartTotal: document.getElementById('cartTotal'),
    copyOrderBtn: document.getElementById('copyOrderBtn'),
    clearCartBtn: document.getElementById('clearCartBtn'),
    copyAddressBtn: document.getElementById('copyAddressBtn'),
    toast: document.getElementById('toast'),
  };

  let toastTimer = null;

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      const clean = {};
      if (parsed && typeof parsed === 'object') {
        for (const [id, qty] of Object.entries(parsed)) {
          if (ITEM_BY_ID[id] && Number.isInteger(qty) && qty > 0) {
            clean[id] = qty;
          }
        }
      }
      return clean;
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }

  function formatRupiah(num) {
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  function getCartTotals() {
    let totalQty = 0;
    let totalPrice = 0;
    for (const [id, qty] of Object.entries(state.cart)) {
      const item = ITEM_BY_ID[id];
      if (!item) continue;
      totalQty += qty;
      totalPrice += item.price * qty;
    }
    return { totalQty, totalPrice };
  }

  function updateQty(id, delta) {
    const current = state.cart[id] || 0;
    const next = current + delta;
    const item = ITEM_BY_ID[id];
    if (!item) return;

    if (next <= 0) {
      delete state.cart[id];
      if (current > 0) showToast(`"${item.name}" dihapus dari keranjang`);
    } else {
      state.cart[id] = next;
      if (current === 0) showToast(`"${item.name}" ditambahkan`);
    }
    saveCart();
    renderMenu();
    renderCart();
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  function renderTabs() {
    els.categoryTabs.innerHTML = CATEGORIES.map((cat) => {
      const count = cat.key === 'Semua'
        ? MENU_ITEMS.length
        : MENU_ITEMS.filter((i) => i.cat === cat.key).length;
      const selected = state.activeCat === cat.key;
      return `
        <button type="button" class="cat-tab" role="tab" aria-selected="${selected}" data-cat="${escapeHtml(cat.key)}">
          <span>${escapeHtml(cat.label)}</span>
          <span class="tab-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (state.activeCat !== 'Semua' && item.cat !== state.activeCat) return false;
      if (state.quickFilter === 'best' && !item.tags.includes('best')) return false;
      if (state.quickFilter === 'spicy' && !item.tags.includes('spicy')) return false;
      if (state.quickFilter === 'budget' && item.price > 12000) return false;
      if (q) {
        const hay = `${item.name} ${item.cat} ${item.note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCard(item) {
    const qty = state.cart[item.id] || 0;
    const tagsHtml = [];
    if (item.tags.includes('best')) tagsHtml.push('<span class="tag tag-best">Favorit</span>');
    if (item.tags.includes('spicy')) tagsHtml.push('<span class="tag tag-spicy">Pedas</span>');
    if (state.activeCat === 'Semua') tagsHtml.push(`<span class="tag tag-cat">${escapeHtml(item.cat)}</span>`);

    const actionHtml = qty === 0
      ? `<button type="button" class="btn-add" data-add="${item.id}" aria-label="Tambah ${escapeHtml(item.name)}">+ Tambah</button>`
      : `
        <div class="qty-stepper" aria-label="Jumlah ${escapeHtml(item.name)}">
          <button type="button" class="qty-btn" data-dec="${item.id}" aria-label="Kurangi jumlah">−</button>
          <span class="qty-val">${qty}</span>
          <button type="button" class="qty-btn" data-inc="${item.id}" aria-label="Tambah jumlah">+</button>
        </div>
      `;

    return `
      <article class="menu-card ${qty > 0 ? 'in-cart' : ''}">
        <div>
          <div class="menu-card-tags">${tagsHtml.join('')}</div>
          <h4 class="menu-card-title">${escapeHtml(item.name)}</h4>
          <p class="menu-card-note">${escapeHtml(item.note)}</p>
        </div>
        <div class="menu-card-footer">
          <span class="menu-price">${formatRupiah(item.price)}</span>
          ${actionHtml}
        </div>
      </article>
    `;
  }

  function renderMenu() {
    const items = getFilteredItems();
    els.menuCountText.textContent = `Menampilkan ${items.length} menu`;

    if (items.length === 0) {
      els.menuContainer.innerHTML = '';
      els.menuEmpty.hidden = false;
      return;
    }

    els.menuEmpty.hidden = true;

    const groups = state.activeCat === 'Semua'
      ? CATEGORIES.slice(1).map((c) => ({
          meta: c,
          items: items.filter((i) => i.cat === c.key),
        })).filter((g) => g.items.length > 0)
      : [{
          meta: CATEGORIES.find((c) => c.key === state.activeCat),
          items,
        }];

    els.menuContainer.innerHTML = groups.map((g) => `
      <div class="menu-group">
        <div class="menu-group-header">
          <h3>${escapeHtml(g.meta.key)}</h3>
          <span>${escapeHtml(g.meta.desc || `${g.items.length} item`)}</span>
        </div>
        <div class="menu-grid">
          ${g.items.map(renderCard).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderCart() {
    const { totalQty, totalPrice } = getCartTotals();
    els.navCartCount.textContent = totalQty;
    els.stickyCartQty.textContent = `${totalQty} item`;
    els.stickyCartTotal.textContent = formatRupiah(totalPrice);
    const isDrawerOpen = !els.cartDrawer.hidden;
    els.stickyCartBar.hidden = totalQty === 0 || isDrawerOpen;

    els.cartSubtotal.textContent = formatRupiah(totalPrice);
    els.cartTotal.textContent = formatRupiah(totalPrice);

    if (totalQty === 0) {
      els.cartItemsList.innerHTML = '';
      els.cartEmptyState.hidden = false;
      els.cartCheckoutWrap.hidden = true;
      updateWaLinks();
      return;
    }

    els.cartEmptyState.hidden = true;
    els.cartCheckoutWrap.hidden = false;

    const rows = Object.entries(state.cart).map(([id, qty]) => {
      const item = ITEM_BY_ID[id];
      if (!item) return '';
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${escapeHtml(item.name)}</h4>
            <div class="cart-item-meta">${formatRupiah(item.price)} × ${qty}</div>
          </div>
          <div class="cart-item-actions">
            <span class="cart-item-subtotal">${formatRupiah(item.price * qty)}</span>
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-dec="${item.id}" aria-label="Kurangi ${escapeHtml(item.name)}">−</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-inc="${item.id}" aria-label="Tambah ${escapeHtml(item.name)}">+</button>
            </div>
          </div>
        </div>
      `;
    });
    els.cartItemsList.innerHTML = rows.join('');
    updateWaLinks();
  }

  function updateWaLinks() {
    const { totalQty } = getCartTotals();
    const url = totalQty === 0
      ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo Kedai Mas Rizki, saya mau pesan menu.')}`
      : `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildOrderMessage())}`;
    if (els.waOrderLink) els.waOrderLink.href = url;
    if (els.stickyWaLink) els.stickyWaLink.href = url;
  }

  function openCart() {
    els.cartBackdrop.hidden = false;
    els.cartDrawer.hidden = false;
    els.stickyCartBar.hidden = true;
    document.body.style.overflow = 'hidden';
    els.closeCartBtn.focus();
  }

  function closeCart() {
    els.cartBackdrop.hidden = true;
    els.cartDrawer.hidden = true;
    document.body.style.overflow = '';
    const { totalQty } = getCartTotals();
    els.stickyCartBar.hidden = totalQty === 0;
  }

  function getSelectedMethod() {
    const checked = document.querySelector('input[name="orderMethod"]:checked');
    return checked ? checked.value : 'Delivery Order';
  }

  function syncDeliveryFields() {
    const isDelivery = getSelectedMethod() === 'Delivery Order';
    els.deliveryAreaGroup.hidden = !isDelivery;
    els.addressGroup.hidden = !isDelivery;
  }

  let detailsTouched = false;

  function loadCustomer() {
    try {
      const raw = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data && typeof data === 'object') {
        if (typeof data.name === 'string') els.custName.value = data.name;
        if (typeof data.kos === 'string') els.custKos.value = data.kos;
        if (typeof data.phone === 'string') els.custPhone.value = data.phone;
      }
    } catch {
      // Ignore storage read errors
    }
  }

  function saveCustomer() {
    try {
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify({
        name: els.custName.value.trim(),
        kos: els.custKos.value.trim(),
        phone: els.custPhone.value.trim(),
      }));
    } catch {
      // Ignore storage write errors
    }
  }

  function buildOrderMessage() {
    const { totalQty, totalPrice } = getCartTotals();
    const name = els.custName.value.trim();
    const kos = els.custKos.value.trim();
    const phone = els.custPhone.value.trim();
    const method = getSelectedMethod();
    const area = els.deliveryArea.value;
    const address = els.custAddress.value.trim();
    const pay = els.payMethod.value;
    const notes = els.orderNotes.value.trim();

    const lines = [
      `Halo Kedai Mas Rizki (${SITE_NAME}), saya mau pesan:`,
      '',
      ...Object.entries(state.cart).map(([id, qty]) => {
        const item = ITEM_BY_ID[id];
        return `• ${item.name} (${qty}×) — ${formatRupiah(item.price * qty)}`;
      }),
      '',
      `Total Item: ${totalQty}`,
      `Total Menu: ${formatRupiah(totalPrice)}`,
    ];

    if (name || kos || phone) lines.push('');
    if (name) lines.push(`Nama: ${name}`);
    if (kos) lines.push(`Nama Kos: ${kos}`);
    if (phone) lines.push(`No. HP: ${phone}`);

    if (detailsTouched || address || notes) {
      lines.push(`Metode: ${method}`);
      if (method === 'Delivery Order') {
        lines.push(`Area: ${area}`);
        if (address) lines.push(`Alamat/Patokan: ${address}`);
      } else {
        lines.push(`Lokasi Ambil: ${STORE_ADDRESS}`);
      }
      lines.push(`Pembayaran: ${pay}`);
    }
    if (notes) lines.push(`Catatan: ${notes}`);
    lines.push('', 'Mohon konfirmasi pesanannya ya. Terima kasih!');
    return lines.join('\n');
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(okMsg);
    }
  }

  function jumpToCategory(catKey) {
    state.activeCat = catKey;
    state.quickFilter = 'all';
    state.search = '';
    els.menuSearch.value = '';
    els.searchClear.hidden = true;
    document.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.filter === 'all' ? 'true' : 'false');
    });
    renderTabs();
    renderMenu();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  }

  // Events
  window.addEventListener('scroll', () => {
    els.siteHeader.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  els.mobileMenuBtn.addEventListener('click', () => {
    const open = els.navLinks.classList.toggle('open');
    els.mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });

  els.navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      els.navLinks.classList.remove('open');
      els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  els.categoryTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    state.activeCat = btn.dataset.cat;
    renderTabs();
    renderMenu();
  });

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.quickFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-pill').forEach((b) => {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      renderMenu();
    });
  });

  document.querySelectorAll('[data-jump-cat]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      jumpToCategory(el.dataset.jumpCat);
    });
  });

  els.menuSearch.addEventListener('input', () => {
    state.search = els.menuSearch.value;
    els.searchClear.hidden = !state.search;
    renderMenu();
  });

  els.searchClear.addEventListener('click', () => {
    state.search = '';
    els.menuSearch.value = '';
    els.searchClear.hidden = true;
    els.menuSearch.focus();
    renderMenu();
  });

  els.resetFilterBtn.addEventListener('click', () => {
    jumpToCategory('Semua');
  });

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      updateQty(addBtn.dataset.add, 1);
      return;
    }
    const incBtn = e.target.closest('[data-inc]');
    if (incBtn) {
      updateQty(incBtn.dataset.inc, 1);
      return;
    }
    const decBtn = e.target.closest('[data-dec]');
    if (decBtn) {
      updateQty(decBtn.dataset.dec, -1);
    }
  });

  els.openCartBtn.addEventListener('click', openCart);
  els.stickyOpenCartBtn.addEventListener('click', openCart);
  els.closeCartBtn.addEventListener('click', closeCart);
  els.cartBackdrop.addEventListener('click', closeCart);

  els.browseFromCartBtn.addEventListener('click', () => {
    closeCart();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.cartDrawer.hidden) {
      closeCart();
    }
  });

  document.querySelectorAll('input[name="orderMethod"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      detailsTouched = true;
      syncDeliveryFields();
      updateWaLinks();
    });
  });

  [els.custName, els.custKos, els.custPhone].forEach((input) => {
    input.addEventListener('input', () => {
      saveCustomer();
      updateWaLinks();
    });
    input.addEventListener('change', () => {
      saveCustomer();
      updateWaLinks();
    });
  });

  [els.custAddress, els.orderNotes, els.deliveryArea, els.payMethod].forEach((input) => {
    input.addEventListener('input', () => {
      detailsTouched = true;
      updateWaLinks();
    });
    input.addEventListener('change', () => {
      detailsTouched = true;
      updateWaLinks();
    });
  });

  els.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    updateWaLinks();
    window.open(els.waOrderLink.href, '_blank', 'noopener');
  });

  els.copyOrderBtn.addEventListener('click', () => {
    const msg = buildOrderMessage();
    copyText(msg, 'Format pesanan disalin! Siap ditempel ke WhatsApp.');
  });

  els.clearCartBtn.addEventListener('click', () => {
    state.cart = {};
    saveCart();
    renderMenu();
    renderCart();
    showToast('Keranjang dikosongkan');
  });

  els.copyAddressBtn.addEventListener('click', () => {
    copyText(STORE_ADDRESS, 'Alamat kedai berhasil disalin');
  });

  // Init
  loadCustomer();
  renderTabs();
  renderMenu();
  renderCart();
  syncDeliveryFields();
})();
