/**
 * IRON AND STEEL - Main UI Interactions
 * Handles navbar scroll state, scroll reveal animations, back-to-top button,
 * and gallery category filtering + lightbox modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initBackToTop();
  initScrollReveal();
  initGalleryFilter();
  initGalleryLightbox();
  initWelcomeQuoteModal();
  initSteelChatWidget();
  initWeightEstimator();
});

/* Navbar shadow & compact state on scroll */
function initNavbarScroll() {
  const navbar = document.querySelector('.main-navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 36) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* Back-to-top button */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const toggleVisibility = () => {
    if (window.scrollY > 320) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* Subtle scroll reveal using IntersectionObserver with staggered card delays */
function initScrollReveal() {
  const autoTargets = document.querySelectorAll(
    '.highlight-card, .quick-tile-card, .product-card, .brand-card, .feature-box, .network-card, #galleryGrid .gallery-card'
  );

  autoTargets.forEach((el) => {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
    }
    const col = el.closest('[class*="col-"]');
    if (col && col.parentElement) {
      const siblings = Array.from(col.parentElement.children);
      const idx = siblings.indexOf(col);
      if (idx > 0) {
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 75, 360)}ms`);
      }
    }
  });

  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* Gallery Category Filtering */
function initGalleryFilter() {
  const filterButtons = document.querySelectorAll('[data-gallery-filter]');
  const galleryItems = document.querySelectorAll('[data-gallery-category]');
  const emptyMsg = document.getElementById('galleryEmptyState');

  if (!filterButtons.length || !galleryItems.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-gallery-filter');

      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      let visibleCount = 0;
      galleryItems.forEach((item) => {
        const category = item.getAttribute('data-gallery-category');
        if (selected === 'all' || category === selected) {
          item.classList.remove('d-none');
          visibleCount += 1;
        } else {
          item.classList.add('d-none');
        }
      });

      if (emptyMsg) {
        emptyMsg.classList.toggle('d-none', visibleCount > 0);
      }
    });
  });
}

/* Gallery Lightbox Modal */
function initGalleryLightbox() {
  const modalEl = document.getElementById('galleryLightboxModal');
  if (!modalEl || typeof bootstrap === 'undefined') return;

  const modal = new bootstrap.Modal(modalEl);
  const modalImg = document.getElementById('lightboxImage');
  const modalTitle = document.getElementById('lightboxTitle');
  const modalCategory = document.getElementById('lightboxCategory');
  const modalCaption = document.getElementById('lightboxCaption');

  const triggers = document.querySelectorAll('.gallery-card[data-img-src]');
  triggers.forEach((card) => {
    card.addEventListener('click', () => {
      const src = card.getAttribute('data-img-src');
      const title = card.getAttribute('data-img-title') || '';
      const category = card.getAttribute('data-img-category') || '';
      const caption = card.getAttribute('data-img-caption') || '';

      if (modalImg) {
        modalImg.src = src;
        modalImg.alt = title;
      }
      if (modalTitle) modalTitle.textContent = title;
      if (modalCategory) modalCategory.textContent = category;
      if (modalCaption) modalCaption.textContent = caption;

      modal.show();
    });
  });
}

/* Opening Free Quote Popup Modal */
function initWelcomeQuoteModal() {
  const modalEl = document.getElementById('welcomeQuoteModal');
  if (!modalEl || typeof bootstrap === 'undefined') return;

  const storageKey = 'ironSteelQuoteModalDismissed';
  if (sessionStorage.getItem(storageKey) === 'true') return;

  const modal = new bootstrap.Modal(modalEl);

  const timer = setTimeout(() => {
    modal.show();
  }, 1200);

  modalEl.addEventListener('hidden.bs.modal', () => {
    clearTimeout(timer);
    sessionStorage.setItem(storageKey, 'true');
  });
}

/* Floating Steel Quote Chat Widget */
function initSteelChatWidget() {
  if (document.getElementById('steelChatLauncher')) return;

  const launcher = document.createElement('div');
  launcher.id = 'steelChatLauncher';
  launcher.className = 'steel-chat-launcher';
  launcher.innerHTML = `
    <div class="steel-chat-bubble" id="steelChatBubble" role="button" tabindex="0" aria-label="Chat with us for a steel quote">
      <span>Need a steel quote? Chat with us!</span>
      <button type="button" class="steel-chat-bubble-close" id="steelChatBubbleClose" aria-label="Dismiss chat prompt">&times;</button>
    </div>
    <button type="button" class="steel-chat-btn" id="steelChatToggle" aria-label="Open steel quote assistant">
      <i class="bi bi-robot"></i>
    </button>
  `;

  const chatBox = document.createElement('div');
  chatBox.id = 'steelChatBox';
  chatBox.className = 'steel-chat-box';
  chatBox.setAttribute('role', 'dialog');
  chatBox.setAttribute('aria-label', 'IRON AND STEEL Quote Assistant');
  chatBox.innerHTML = `
    <div class="steel-chat-header">
      <div class="d-flex align-items-center gap-2">
        <i class="bi bi-robot fs-5"></i>
        <div>
          <div class="fw-bold small">IRON AND STEEL Assistant</div>
          <div style="font-size: 0.72rem; opacity: 0.8;">Est. 2006 &bull; Tamil Nadu</div>
        </div>
      </div>
      <button type="button" class="btn-close btn-close-white btn-sm" id="steelChatClose" aria-label="Close chat"></button>
    </div>
    <div class="steel-chat-messages" id="steelChatMessages">
      <div class="steel-msg steel-msg-bot">
        Welcome to <strong>IRON AND STEEL</strong>! How can we help with your steel requirement today?
      </div>
    </div>
    <div class="steel-chat-quick">
      <button type="button" class="steel-chat-chip" data-topic="quote">Request a Quote</button>
      <button type="button" class="steel-chat-chip" data-topic="products">Product Range</button>
      <button type="button" class="steel-chat-chip" data-topic="brands">Confirmed Brands</button>
    </div>
    <form class="steel-chat-input-row" id="steelChatForm">
      <input type="text" class="form-control form-control-sm" id="steelChatInput" placeholder="Ask about TMT, sheets, plates..." required>
      <button type="submit" class="btn btn-navy btn-sm px-3" aria-label="Send message">
        <i class="bi bi-send-fill"></i>
      </button>
    </form>
  `;

  document.body.appendChild(launcher);
  document.body.appendChild(chatBox);

  const bubble = document.getElementById('steelChatBubble');
  const bubbleClose = document.getElementById('steelChatBubbleClose');
  const toggleBtn = document.getElementById('steelChatToggle');
  const closeBtn = document.getElementById('steelChatClose');
  const messagesEl = document.getElementById('steelChatMessages');
  const chatForm = document.getElementById('steelChatForm');
  const chatInput = document.getElementById('steelChatInput');

  const openChat = () => {
    chatBox.classList.add('open');
    if (bubble) bubble.classList.add('d-none');
    if (chatInput) chatInput.focus();
  };

  const closeChat = () => {
    chatBox.classList.remove('open');
  };

  if (bubbleClose) {
    bubbleClose.addEventListener('click', (e) => {
      e.stopPropagation();
      bubble.classList.add('d-none');
    });
  }

  if (bubble) {
    bubble.addEventListener('click', openChat);
    bubble.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openChat();
      }
    });
  }

  toggleBtn.addEventListener('click', () => {
    if (chatBox.classList.contains('open')) {
      closeChat();
    } else {
      openChat();
    }
  });

  closeBtn.addEventListener('click', closeChat);

  const appendMsg = (html, isUser = false) => {
    const div = document.createElement('div');
    div.className = `steel-msg ${isUser ? 'steel-msg-user' : 'steel-msg-bot'}`;
    div.innerHTML = html;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const replyFor = (topicOrText) => {
    const q = topicOrText.toLowerCase();
    if (q.includes('quote') || q.includes('price') || q.includes('enquiry')) {
      return 'You can submit your product & quantity details directly on our <a href="contact.html#product-enquiry" class="fw-bold text-navy">Product Enquiry Form</a> for a prompt quotation.';
    }
    if (q.includes('brand') || q.includes('nezone') || q.includes('sail')) {
      return 'We supply confirmed brands including <strong>Nezone</strong>, <strong>SAIL</strong>, and trusted mill partners across Tamil Nadu.';
    }
    if (q.includes('product') || q.includes('tmt') || q.includes('sheet') || q.includes('plate') || q.includes('coil')) {
      return 'We supply <strong>TMT Bars</strong>, <strong>GP &amp; GC Sheets</strong>, <strong>MS Angles/Channels/Plates</strong>, <strong>CR &amp; HR Plates</strong>, <strong>GI Products</strong>, <strong>Colour-Coated Sheets</strong>, and <strong>Steel Coils</strong>. <a href="index.html#products" class="fw-bold text-navy">View all products</a>.';
    }
    return 'Thank you for reaching out! Please share your required steel product and quantity on our <a href="contact.html#product-enquiry" class="fw-bold text-navy">Enquiry Page</a> and our team will assist you.';
  };

  chatBox.querySelectorAll('.steel-chat-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const label = chip.textContent.trim();
      const topic = chip.getAttribute('data-topic') || label;
      appendMsg(label, true);
      setTimeout(() => appendMsg(replyFor(topic), false), 220);
    });
  });

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value.trim();
    if (!val) return;
    const safeDiv = document.createElement('div');
    safeDiv.textContent = val;
    appendMsg(safeDiv.innerHTML, true);
    chatInput.value = '';
    setTimeout(() => appendMsg(replyFor(val), false), 250);
  });
}

/* Quick Steel Weight Estimator */
function initWeightEstimator() {
  const form = document.getElementById('weightEstimatorForm');
  const productEl = document.getElementById('estProduct');
  const thicknessEl = document.getElementById('estThickness');
  const quantityEl = document.getElementById('estQuantity');
  const clearBtn = document.getElementById('estClearBtn');
  const resultEl = document.getElementById('estResult');

  if (!form || !productEl || !thicknessEl || !quantityEl || !resultEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const product = productEl.value;
    const thickness = parseFloat(thicknessEl.value);
    const qty = parseInt(quantityEl.value, 10);

    if (isNaN(thickness) || thickness <= 0 || isNaN(qty) || qty <= 0) {
      resultEl.classList.remove('d-none');
      resultEl.innerHTML = '<i class="bi bi-exclamation-triangle text-warning me-2"></i>Please enter a valid positive thickness/diameter (mm) and quantity.';
      return;
    }

    let unitWeightKg = 0;
    let basisNote = '';

    if (product === 'TMT Bars') {
      // Standard 12m length: (d^2 / 162.2) * 12
      unitWeightKg = ((thickness * thickness) / 162.2) * 12;
      basisNote = `based on standard 12 m length per bar (${thickness} mm dia)`;
    } else {
      // Standard sheet/plate 1250mm x 2500mm (3.125 m^2) * thickness(mm) * 7.85 kg/m^2/mm
      unitWeightKg = 1.25 * 2.5 * thickness * 7.85;
      basisNote = `based on standard 1250 &times; 2500 mm sheet/plate size (${thickness} mm thick)`;
    }

    const totalKg = unitWeightKg * qty;
    const totalTons = totalKg / 1000;

    resultEl.classList.remove('d-none');
    resultEl.innerHTML = `
      <i class="bi bi-calculator text-warning me-2"></i>
      <strong>Estimated Weight for ${qty} &times; ${product}:</strong>
      <span class="text-warning fw-bold">${totalKg.toFixed(2)} kg</span>
      (${totalTons.toFixed(3)} Metric Tons)
      <span class="opacity-75 ms-1">&mdash; ${basisNote}.</span>
    `;
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      form.reset();
      resultEl.classList.add('d-none');
      resultEl.innerHTML = '';
    });
  }
}
