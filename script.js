const products = [
  {
    name: "KWT Argosari",
    category: "kwt",
    emoji: "🌿",
    price: "Produk KWT",
    seller: "Kelompok Wanita Tani Argosari",
    desc: "KWT Argosari merupakan kelompok usaha masyarakat yang mengembangkan produk lokal desa. Melalui katalog digital ini, profil dan produk KWT dapat dipromosikan secara lebih rapi, modern, dan mudah diakses oleh calon pembeli.",
    wa: "6281234567890"
  },
  {
    name: "Tape Ketan “FREZZ” Bu Tri",
    category: "frezz",
    emoji: "🍚",
    price: "Hubungi Penjual",
    seller: "Bu Tri",
    desc: "Tape Ketan “FREZZ” Bu Tri adalah produk kuliner rumahan khas Desa Argosari. Produk ini menjadi salah satu UMKM yang didorong untuk memperluas promosi melalui media digital agar lebih mudah dikenal oleh masyarakat luas.",
    wa: "6281234567890"
  }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");

let activeFilter = "semua";

function formatCategory(category) {
  const labels = {
    kwt: "KWT Argosari",
    frezz: "Tape Ketan FREZZ"
  };
  return labels[category] || category;
}

function renderProducts() {
  const keyword = searchInput.value.toLowerCase();

  const filtered = products.filter(product => {
    const matchFilter = activeFilter === "semua" || product.category === activeFilter;
    const matchSearch = product.name.toLowerCase().includes(keyword) ||
      product.desc.toLowerCase().includes(keyword) ||
      product.seller.toLowerCase().includes(keyword);
    return matchFilter && matchSearch;
  });

  productGrid.innerHTML = "";

  if (!filtered.length) {
    productGrid.innerHTML = `<div class="intro-card"><h3>UMKM tidak ditemukan</h3><p>Coba gunakan kata kunci lain atau pilih kategori berbeda.</p></div>`;
    return;
  }

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image">${product.emoji}</div>
      <div class="product-body">
        <div class="product-top">
          <span class="badge">${formatCategory(product.category)}</span>
          <span class="price">${product.price}</span>
        </div>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
      </div>
    `;
    card.addEventListener("click", () => openModal(product));
    productGrid.appendChild(card);
  });
}

function openModal(product) {
  document.getElementById("modalImage").textContent = product.emoji;
  document.getElementById("modalCategory").textContent = formatCategory(product.category);
  document.getElementById("modalTitle").textContent = product.name;
  document.getElementById("modalDesc").textContent = product.desc;
  document.getElementById("modalPrice").textContent = product.price;
  document.getElementById("modalSeller").textContent = product.seller;
  document.getElementById("modalWa").href =
    `https://wa.me/${product.wa}?text=${encodeURIComponent("Halo, saya tertarik dengan " + product.name + " dari UMKM Desa Argosari.")}`;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);
modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("show"));
});

const glow = document.querySelector(".cursor-glow");
window.addEventListener("mousemove", event => {
  glow.style.left = event.clientX + "px";
  glow.style.top = event.clientY + "px";
});

renderProducts();
