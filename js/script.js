// ================================
//  ESPAÇO TATI RODRIGUES — Script
// ================================

const WHATSAPP = '5511940213407';

const PRODUCTS = [
  { id:'c1', name:'Trench Coat Verde Salvia',   img:'img/casaco-verde-salvia.jpeg',     cat:'casacos'  },
  { id:'c2', name:'Casaco Caramelo Wide Leg',   img:'img/casaco-caramelo-wide-leg.jpeg',cat:'casacos'  },
  { id:'c3', name:'Blazer Xadrez Houndstooth',  img:'img/blazer-xadrez-houndstooth.jpeg',cat:'casacos'},
  { id:'c4', name:'Casaco Off White Relaxed',   img:'img/casaco-off-white-relaxed.jpeg',cat:'casacos'  },
  { id:'c5', name:'Blazer Xadrez Premium',      img:'img/blazer-xadrez-premium.jpeg',   cat:'casacos'  },
  { id:'c6', name:'Casaco Houndstooth Bege',    img:'img/casaco-houndstooth-bege.jpeg', cat:'casacos'  },
  { id:'c7', name:'Casaco Navy Duplo',          img:'img/casaco-navy-duplo.jpeg',        cat:'casacos'  },
  { id:'c8', name:'Casaco Mostarda',            img:'img/casaco-mostarda.jpeg',          cat:'casacos'  },
  { id:'e1', name:'Echarpe Xadrez Caramelo',   img:'img/echarpe-xadrez-caramelo.jpeg',  cat:'echarpes' },
  { id:'e2', name:'Echarpe Leopardo Cinza',    img:'img/echarpe-leopardo-cinza.jpeg',   cat:'echarpes' },
  { id:'e3', name:'Echarpe Leopardo Dourada',  img:'img/echarpe-leopardo-dourada.jpeg', cat:'echarpes' },
  { id:'e4', name:'Echarpe Leopardo Bege',     img:'img/echarpe-leopardo-bege.jpeg',    cat:'echarpes' },
  { id:'e5', name:'Echarpe Vinho Liso',        img:'img/echarpe-vinho-liso.jpeg',       cat:'echarpes' },
  { id:'e6', name:'Echarpe Vermelho Liso',     img:'img/echarpe-vermelho-liso.jpeg',    cat:'echarpes' },
  { id:'e7', name:'Echarpe Leopardo Camel',    img:'img/echarpe-leopardo-camel.jpeg',   cat:'echarpes' },
  { id:'e8', name:'Echarpe Terracota',         img:'img/echarpe-terracota.jpeg',         cat:'echarpes' },
  { id:'e9', name:'Echarpe Preto Liso',        img:'img/echarpe-preto-liso.jpeg',       cat:'echarpes' },
  { id:'e10',name:'Echarpe Pink Fuchsia',      img:'img/echarpe-pink-fuchsia.jpeg',     cat:'echarpes' },
  { id:'e11',name:'Echarpe Verde Esmeralda',   img:'img/echarpe-verde-esmeralda.jpeg',  cat:'echarpes' },
];

// ---- CART STATE ----
let cart = JSON.parse(localStorage.getItem('tati_cart') || '[]');

function saveCart() {
  localStorage.setItem('tati_cart', JSON.stringify(cart));
}

function getItem(id) { return cart.find(i => i.id === id); }

function addItem(product) {
  const existing = getItem(product.id);
  if (existing) { existing.qty++; }
  else { cart.push({ id: product.id, name: product.name, img: product.img, qty: 1 }); }
  saveCart();
  renderCart();
  updateBadge();
  showToast(`"${product.name}" adicionado!`);
}

function updateQty(id, delta) {
  const item = getItem(id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { cart = cart.filter(i => i.id !== id); }
  saveCart();
  renderCart();
  updateBadge();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
  updateBadge();
}

function totalItems() { return cart.reduce((s,i) => s + i.qty, 0); }

// ---- RENDER PRODUCT GRID ----
function renderGrid() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = PRODUCTS.map(p => `
    <div class="product-card" data-cat="${p.cat}" id="card-${p.id}">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <p class="product-name">${p.name}</p>
        <button class="btn-add" onclick="addItem(PRODUCTS.find(x=>x.id==='${p.id}'))">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Adicionar
        </button>
      </div>
    </div>
  `).join('');
}

// ---- FILTER ----
function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.product-card').forEach(card => {
    card.style.display = (cat === 'todos' || card.dataset.cat === cat) ? '' : 'none';
  });
}

// ---- RENDER CART ----
function renderCart() {
  const body    = document.getElementById('cartItems');
  const empty   = document.getElementById('cartEmpty');
  const footer  = document.getElementById('cartFooter');

  if (cart.length === 0) {
    body.innerHTML = '';
    empty.style.display = 'flex';
    footer.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  footer.style.display = 'block';
  body.innerHTML = cart.map(item => `
    <div class="cart-item" id="ci-${item.id}">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" />
      <div class="cart-item-details">
        <p class="cart-item-name">${item.name}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateQty('${item.id}', -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeItem('${item.id}')" title="Remover">✕</button>
    </div>
  `).join('');
}

// ---- BADGE ----
function updateBadge() {
  const badge = document.getElementById('cartBadge');
  const n = totalItems();
  badge.textContent = n;
  badge.style.display = n > 0 ? 'flex' : 'none';
}

// ---- TOGGLE CART ----
function toggleCart() {
  document.getElementById('cartPanel').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
  document.body.style.overflow = document.getElementById('cartPanel').classList.contains('open') ? 'hidden' : '';
}

// ---- SEND ORDER ----
async function sendOrder() {
  if (cart.length === 0) return;

  const btn      = document.getElementById('btnWhatsapp');
  const btnText  = document.getElementById('btnWhatsappText');
  const text     = `Olá, Tati! Gostaria de encomendar:\n\n${cart.map(i => `▪ ${i.qty}x *${i.name}*`).join('\n')}`;

  // -- Mobile: Web Share API with actual image files --
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  if (isMobile && navigator.share && navigator.canShare) {
    try {
      btnText.textContent = 'Preparando fotos...';
      btn.disabled = true;

      const files = await Promise.all(cart.map(async item => {
        const res  = await fetch(item.img);
        const blob = await res.blob();
        const ext  = blob.type.includes('png') ? 'png' : 'jpeg';
        return new File([blob], `${item.name}.${ext}`, { type: blob.type });
      }));

      if (navigator.canShare({ files, text })) {
        await navigator.share({ files, text });
        btnText.textContent = 'Fazer Pedido via WhatsApp';
        btn.disabled = false;
        return;
      }
    } catch (e) {
      // fall through
    } finally {
      btnText.textContent = 'Fazer Pedido via WhatsApp';
      btn.disabled = false;
    }
  }

  // -- Desktop: copy images to clipboard + open WhatsApp Web --
  if (!isMobile && navigator.clipboard && window.ClipboardItem) {
    try {
      btnText.textContent = 'Copiando fotos...';
      btn.disabled = true;

      // Build a single canvas with all product images side by side
      const imgEls = await Promise.all(cart.map(item => new Promise((res, rej) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => res(img);
        img.onerror = rej;
        img.src = item.img + '?t=' + Date.now();
      })));

      const H   = 300;
      const W   = Math.round(H * 0.75);
      const canvas = document.createElement('canvas');
      canvas.width  = W * imgEls.length + 8 * (imgEls.length - 1);
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      imgEls.forEach((img, i) => {
        const sx = (img.width  - img.width)  / 2;
        const sy = (img.height - img.height) / 2;
        ctx.drawImage(img, sx, sy, img.width, img.height, i * (W + 8), 0, W, H);
      });

      const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);

      // Open WhatsApp Web with text pre-filled
      window.open(`https://web.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(text)}`, '_blank');

      showToast('Fotos copiadas! Cole no WhatsApp com Ctrl+V', 4000);
      btnText.textContent = 'Fazer Pedido via WhatsApp';
      btn.disabled = false;
      return;
    } catch (e) {
      // fall through
    } finally {
      btnText.textContent = 'Fazer Pedido via WhatsApp';
      btn.disabled = false;
    }
  }

  // -- Final fallback: WhatsApp link with text only --
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank');
}

// ---- TOAST ----
function showToast(msg, duration = 2500) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
      background:#3a2a2e; color:#fff; padding:10px 20px; border-radius:999px;
      font-size:13px; font-family:'DM Sans',sans-serif; z-index:999;
      box-shadow:0 4px 20px rgba(0,0,0,.2); white-space:nowrap;
      opacity:0; transition:opacity .25s;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.opacity = '0'; }, duration);
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  renderGrid();
  renderCart();
  updateBadge();
});
