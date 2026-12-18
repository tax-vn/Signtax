/**
 * SignTax — FastCA & Hệ sinh thái xCyber.vn Controller (Vanilla ES6+, zero deps)
 * Features: 5-Tab Catalog + FastCA Filters, Slide-Out Quote Cart Drawer
 * (Web3Forms + mailto: + Copy Zalo + Print PDF), Real-Time Combo Estimator,
 * Accessible FAQ, & On-Page Quote Form.
 */

const SIGNTAX_CONFIG = {
  brandName: "SignTax",
  email: "info@SignTax.com.vn",
  hotline: "0787778066",
  hotlineDisplay: "0787 778 066",
  zaloUrl: "https://zalo.me/0938188682",
  web3formsEndpoint: "https://api.web3forms.com/submit",
  // Bước cấu hình: Truy cập https://web3forms.com, nhập info@SignTax.com.vn để nhận Access Key miễn phí và dán vào đây
  web3formsAccessKey: "YOUR_ACCESS_KEY",
  cartStorageKey: "signtax_quote_cart_v1",
};

const FASTCA_PRICE_MATRIX = {
  new: {
    usb: { 1: 1190000, 2: 1790000, 3: 2190000 },
    remote: { 1: 890000, 2: 1350000, 3: 1690000 },
  },
  renew: {
    usb: { 1: 950000, 2: 1150000, 3: 1290000 },
    remote: { 1: 750000, 2: 1150000, 3: 1450000 },
  },
};

const XCYBER_BILL_PRICES = {
  300: 360000,
  500: 540000,
  1000: 850000,
  3000: 1950000,
  5000: 2750000,
};


const vndFormatter = new Intl.NumberFormat("vi-VN");

function formatVnd(amount) {
  return `${vndFormatter.format(Math.round(amount))} đ`;
}

function normalizeVietnamPhone(raw) {
  const digits = String(raw || "").replace(/[\s.\-()]/g, "");
  if (digits.startsWith("+84")) return "0" + digits.slice(3);
  if (digits.startsWith("84") && digits.length === 11) return "0" + digits.slice(2);
  return digits;
}

function isValidVietnamPhone(raw) {
  return /^(03|05|07|08|09)\d{8}$/.test(normalizeVietnamPhone(raw));
}

function isValidEmail(email) {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}


async function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_err) {
      // Fallback below
    }
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch (_err) {
    return false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initDynamicYear();
  initHeaderScrollAndNav();
  initMobileDrawer();
  const toastApi = initToast();
  const cartApi = initQuoteCartDrawer(toastApi);
  const pricingApi = initPricingTabs();
  const quoteApi = initQuoteForm();
  initAddToCartButtons(cartApi);
  initPackageSelectionButtons(quoteApi);
  initAudienceJumpCards(pricingApi);
  initCrossTabLinks(pricingApi);
  initComboEstimator(cartApi, quoteApi);
  initFaqAccordion();
  initScrollReveal();
});

/* ==========================================================================
   1. Dynamic Footer Year
   ========================================================================== */
function initDynamicYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    const year = new Date().getFullYear();
    if (year >= 2026) yearEl.textContent = String(year);
  }
}

/* ==========================================================================
   2. Toast Notification
   ========================================================================== */
function initToast() {
  const toastEl = document.getElementById("site-toast");
  const msgEl = document.getElementById("site-toast-msg");
  const openCartBtn = document.getElementById("toast-open-cart");
  let timer = null;

  function show(message, withCartButton = false) {
    if (!toastEl || !msgEl) return;
    msgEl.textContent = message;
    if (openCartBtn) {
      openCartBtn.classList.toggle("hidden", !withCartButton);
    }
    toastEl.classList.add("is-visible");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3400);
  }

  return { show, openCartBtn };
}

/* ==========================================================================
   3. Sticky Header & Active Section Highlight
   ========================================================================== */
function initHeaderScrollAndNav() {
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));

  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (!("IntersectionObserver" in window) || navLinks.length === 0) return;

  const sectionIds = ["chu-ky-so", "combo-uu-dai", "so-sanh", "quy-trinh", "hoi-dap"];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeHref = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === activeHref;
          if (isMatch) {
            link.setAttribute("aria-current", "true");
            link.classList.add("text-[#0F2A5F]");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}

/* ==========================================================================
   4. Mobile Slide-Out Navigation Drawer
   ========================================================================== */
function initMobileDrawer() {
  const openBtn = document.getElementById("mobile-menu-open");
  const closeBtn = document.getElementById("mobile-menu-close");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("mobile-drawer-backdrop");
  const links = document.querySelectorAll("[data-drawer-link]");

  if (!openBtn || !closeBtn || !drawer || !backdrop) return;
  let isOpen = false;

  function open() {
    isOpen = true;
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function close(restoreFocus = true) {
    if (!isOpen) return;
    isOpen = false;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (restoreFocus) openBtn.focus();
  }

  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", () => close(true));
  backdrop.addEventListener("click", () => close(true));
  links.forEach((link) => link.addEventListener("click", () => close(false)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) close(true);
  });
}

/* ==========================================================================
   5. 5-Tab Product Catalog & FastCA Filters
   ========================================================================== */
function initPricingTabs() {
  const mainTabs = Array.from(document.querySelectorAll("[data-main-tab]"));
  const panels = {
    combo: document.getElementById("panel-combo"),
    cks: document.getElementById("panel-cks"),
    hddt: document.getElementById("panel-hddt"),
    pos: document.getElementById("panel-pos"),
    xcyber: document.getElementById("panel-xcyber"),
  };

  const modeBtns = Array.from(document.querySelectorAll("[data-cks-mode]"));
  const typeBtns = Array.from(document.querySelectorAll("[data-cks-type]"));
  const cksCards = Array.from(document.querySelectorAll("[data-cks-card]"));

  let currentCksMode = "new";
  let currentCksType = "all";

  function activateMainTab(tabKey) {
    if (!panels[tabKey]) return;
    mainTabs.forEach((btn) => {
      const active = btn.dataset.mainTab === tabKey;
      btn.setAttribute("aria-selected", String(active));
      btn.classList.toggle("bg-[#0F2A5F]", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("border", !active);
      btn.classList.toggle("border-slate-200", !active);
      btn.classList.toggle("bg-white", !active);
      btn.classList.toggle("text-slate-700", !active);
    });

    Object.entries(panels).forEach(([key, panel]) => {
      if (panel) panel.hidden = key !== tabKey;
    });
  }

  function applyCksFilters() {
    modeBtns.forEach((btn) => {
      const active = btn.dataset.cksMode === currentCksMode;
      btn.setAttribute("aria-selected", String(active));
      btn.classList.toggle("bg-white", active);
      btn.classList.toggle("text-[#0F2A5F]", active);
      btn.classList.toggle("shadow-sm", active);
      btn.classList.toggle("text-slate-600", !active);
    });

    typeBtns.forEach((btn) => {
      const active = btn.dataset.cksType === currentCksType;
      btn.setAttribute("aria-selected", String(active));
      btn.classList.toggle("bg-[#2563EB]", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("border", !active);
      btn.classList.toggle("border-slate-200", !active);
      btn.classList.toggle("bg-white", !active);
      btn.classList.toggle("text-slate-700", !active);
    });

    cksCards.forEach((card) => {
      const matchMode = card.dataset.mode === currentCksMode;
      const matchType = currentCksType === "all" || card.dataset.type === currentCksType;
      card.hidden = !(matchMode && matchType);
    });
  }

  mainTabs.forEach((btn) => {
    btn.addEventListener("click", () => activateMainTab(btn.dataset.mainTab));
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCksMode = btn.dataset.cksMode;
      applyCksFilters();
    });
  });

  typeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCksType = btn.dataset.cksType;
      applyCksFilters();
    });
  });

  applyCksFilters();

  return {
    activateMainTab,
    setCksFilter: (mode, type = "all") => {
      activateMainTab("cks");
      currentCksMode = mode;
      currentCksType = type;
      applyCksFilters();
    },
  };
}

function initAudienceJumpCards(pricingApi) {
  document.querySelectorAll("[data-audience-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-audience-jump");
      if (target === "combo") {
        pricingApi.activateMainTab("combo");
      } else if (target === "renew") {
        pricingApi.setCksFilter("renew", "all");
      } else if (target === "pos") {
        pricingApi.activateMainTab("pos");
      }
      const pricingSection = document.getElementById("chu-ky-so");
      if (pricingSection) pricingSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function initCrossTabLinks(pricingApi) {
  document.querySelectorAll("[data-activate-tab]").forEach((link) => {
    link.addEventListener("click", () => {
      const tab = link.getAttribute("data-activate-tab");
      if (tab) pricingApi.activateMainTab(tab);
    });
  });
}

/* ==========================================================================
   6. Slide-Out Quote Cart Drawer (localStorage + Web3Forms + mailto + Zalo + PDF)
   ========================================================================== */
function initQuoteCartDrawer(toastApi) {
  const openBtn = document.getElementById("cart-open-btn");
  const closeBtn = document.getElementById("cart-close-btn");
  const browseBtn = document.getElementById("cart-browse-btn");
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-drawer-backdrop");

  const headerCountEl = document.getElementById("header-cart-count");
  const drawerCountEl = document.getElementById("drawer-cart-count");
  const emptyStateEl = document.getElementById("cart-empty-state");
  const filledStateEl = document.getElementById("cart-filled-state");
  const itemsListEl = document.getElementById("cart-items-list");
  const subtotalEl = document.getElementById("cart-subtotal");
  const discountRowEl = document.getElementById("cart-discount-row");
  const discountEl = document.getElementById("cart-discount");
  const totalEl = document.getElementById("cart-total");

  const copyZaloBtn = document.getElementById("cart-copy-zalo-btn");
  const printBtn = document.getElementById("cart-print-btn");

  const form = document.getElementById("cart-quote-form");
  const nameInput = document.getElementById("cart-name");
  const phoneInput = document.getElementById("cart-phone");
  const emailInput = document.getElementById("cart-email");
  const mstInput = document.getElementById("cart-mst");
  const companyInput = document.getElementById("cart-company");
  const noteInput = document.getElementById("cart-note");
  const botcheckInput = document.getElementById("cart-botcheck");
  const feedbackEl = document.getElementById("cart-feedback");
  const submitBtn = document.getElementById("cart-submit-btn");
  const submitLabel = document.getElementById("cart-submit-label");
  const mailtoBtn = document.getElementById("cart-mailto-btn");

  let cart = loadCart();
  let isOpen = false;

  function loadCart() {
    try {
      const raw = localStorage.getItem(SIGNTAX_CONFIG.cartStorageKey);
      const parsed = JSON.parse(raw || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(SIGNTAX_CONFIG.cartStorageKey, JSON.stringify(cart));
    } catch (_err) {
      // Ignore storage quota issues
    }
  }

  function computeSummary() {
    const subtotal = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
    const hasCks = cart.some((it) => it.category === "cks");
    const hasBillOrPos = cart.some((it) => it.category === "invoice" || it.category === "pos");
    const comboEligible = hasCks && hasBillOrPos;
    const eligibleAmount = cart
      .filter((it) => it.category === "cks" || it.category === "invoice" || it.category === "pos")
      .reduce((sum, it) => sum + it.price * it.qty, 0);
    const discount = comboEligible ? Math.round(eligibleAmount * 0.1) : 0;
    const total = subtotal - discount;
    const itemCount = cart.reduce((sum, it) => sum + it.qty, 0);
    return { subtotal, discount, total, comboEligible, itemCount };
  }

  function buildCartPlainText(refCode = "") {
    const summary = computeSummary();
    const lines = [
      `YÊU CẦU BÁO GIÁ — ${SIGNTAX_CONFIG.brandName} (FastCA & xCyber.vn)`,
      refCode ? `Mã tham chiếu: ${refCode}` : "",
      nameInput && nameInput.value.trim() ? `Khách hàng: ${nameInput.value.trim()}` : "",
      phoneInput && phoneInput.value.trim() ? `SĐT / Zalo: ${phoneInput.value.trim()}` : "",
      mstInput && mstInput.value.trim() ? `MST: ${mstInput.value.trim()}` : "",
      companyInput && companyInput.value.trim() ? `Đơn vị: ${companyInput.value.trim()}` : "",
      "",
      "Danh sách gói đã chọn:",
      ...cart.map((it) => `- ${it.name} (x${it.qty}): ${formatVnd(it.price * it.qty)}`),
      "",
      `Tạm tính: ${formatVnd(summary.subtotal)}`,
      summary.discount > 0 ? `Chiết khấu Combo (-10%): -${formatVnd(summary.discount)}` : "",
      `TỔNG TẠM TÍNH: ${formatVnd(summary.total)}`,
      noteInput && noteInput.value.trim() ? `Ghi chú: ${noteInput.value.trim()}` : "",
      "",
      `Liên hệ SignTax: ${SIGNTAX_CONFIG.hotlineDisplay} | ${SIGNTAX_CONFIG.email}`,
    ].filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""));

    return lines.join("\n");
  }

  function syncCartMailto() {
    if (!mailtoBtn) return;
    const summary = computeSummary();
    const subject = encodeURIComponent(
      `[SignTax] Yêu cầu báo giá Giỏ hàng (${summary.itemCount} gói — ${formatVnd(summary.total)})`
    );
    const body = encodeURIComponent(buildCartPlainText());
    mailtoBtn.href = `mailto:${SIGNTAX_CONFIG.email}?subject=${subject}&body=${body}`;
  }

  function renderCart() {
    const summary = computeSummary();
    if (headerCountEl) headerCountEl.textContent = String(summary.itemCount);
    if (drawerCountEl) drawerCountEl.textContent = String(summary.itemCount);

    const isEmpty = cart.length === 0;
    if (emptyStateEl) emptyStateEl.classList.toggle("hidden", !isEmpty);
    if (filledStateEl) filledStateEl.classList.toggle("hidden", isEmpty);

    if (itemsListEl) {
      itemsListEl.innerHTML = "";
      cart.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "rounded-xl border border-slate-200 bg-slate-50/70 p-3.5";

        const top = document.createElement("div");
        top.className = "flex items-start justify-between gap-3";

        const info = document.createElement("div");
        const title = document.createElement("p");
        title.className = "text-sm font-bold text-[#0F2A5F]";
        title.textContent = item.name;
        const unit = document.createElement("p");
        unit.className = "font-numeric mt-0.5 text-xs font-semibold text-[#2563EB]";
        unit.textContent = formatVnd(item.price);
        info.appendChild(title);
        info.appendChild(unit);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "no-print rounded px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-red-50 hover:text-red-700";
        removeBtn.setAttribute("aria-label", `Xóa ${item.name}`);
        removeBtn.textContent = "Xóa";
        removeBtn.addEventListener("click", () => {
          cart.splice(index, 1);
          saveCart();
          renderCart();
        });

        top.appendChild(info);
        top.appendChild(removeBtn);

        const bottom = document.createElement("div");
        bottom.className = "mt-3 flex items-center justify-between";

        const qtyWrap = document.createElement("div");
        qtyWrap.className = "no-print inline-flex items-center rounded-lg border border-slate-200 bg-white";

        const decBtn = document.createElement("button");
        decBtn.type = "button";
        decBtn.className = "flex h-8 w-8 items-center justify-center text-sm font-bold text-slate-700 hover:bg-slate-100";
        decBtn.setAttribute("aria-label", "Giảm số lượng");
        decBtn.textContent = "−";
        decBtn.addEventListener("click", () => {
          if (item.qty > 1) {
            item.qty -= 1;
          } else {
            cart.splice(index, 1);
          }
          saveCart();
          renderCart();
        });

        const qtyVal = document.createElement("span");
        qtyVal.className = "font-numeric w-8 text-center text-xs font-bold text-[#0F2A5F]";
        qtyVal.textContent = String(item.qty);

        const incBtn = document.createElement("button");
        incBtn.type = "button";
        incBtn.className = "flex h-8 w-8 items-center justify-center text-sm font-bold text-slate-700 hover:bg-slate-100";
        incBtn.setAttribute("aria-label", "Tăng số lượng");
        incBtn.textContent = "+";
        incBtn.addEventListener("click", () => {
          item.qty += 1;
          saveCart();
          renderCart();
        });

        qtyWrap.appendChild(decBtn);
        qtyWrap.appendChild(qtyVal);
        qtyWrap.appendChild(incBtn);

        const lineTotal = document.createElement("span");
        lineTotal.className = "font-numeric text-sm font-bold text-[#0F2A5F]";
        lineTotal.textContent = formatVnd(item.price * item.qty);

        bottom.appendChild(qtyWrap);
        bottom.appendChild(lineTotal);

        row.appendChild(top);
        row.appendChild(bottom);
        itemsListEl.appendChild(row);
      });
    }

    if (subtotalEl) subtotalEl.textContent = formatVnd(summary.subtotal);
    if (discountRowEl) {
      discountRowEl.classList.toggle("hidden", summary.discount <= 0);
      discountRowEl.classList.toggle("flex", summary.discount > 0);
    }
    if (discountEl) discountEl.textContent = `-${formatVnd(summary.discount)}`;
    if (totalEl) totalEl.textContent = formatVnd(summary.total);

    syncCartMailto();
  }

  function openDrawer() {
    if (!drawer || !backdrop) return;
    isOpen = true;
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    renderCart();
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer(restoreFocus = true) {
    if (!isOpen || !drawer || !backdrop) return;
    isOpen = false;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (restoreFocus && openBtn) openBtn.focus();
  }

  function addItem(item, openImmediately = false) {
    const existing = cart.find((it) => it.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: item.id,
        category: item.category || "combo",
        name: item.name,
        price: Number(item.price || 0),
        qty: 1,
      });
    }
    saveCart();
    renderCart();
    if (openImmediately) {
      openDrawer();
    } else {
      toastApi.show(`Đã thêm "${item.name}" vào giỏ báo giá`, true);
    }
  }

  function showCartFeedback(variant, title, message, withActions = false) {
    if (!feedbackEl) return;
    feedbackEl.classList.remove(
      "hidden",
      "border-emerald-200",
      "bg-emerald-50",
      "text-emerald-900",
      "border-blue-200",
      "bg-blue-50",
      "text-[#0F2A5F]",
      "border-red-200",
      "bg-red-50",
      "text-red-900"
    );
    if (variant === "success") {
      feedbackEl.classList.add("border-emerald-200", "bg-emerald-50", "text-emerald-900");
    } else if (variant === "error") {
      feedbackEl.classList.add("border-red-200", "bg-red-50", "text-red-900");
    } else {
      feedbackEl.classList.add("border-blue-200", "bg-blue-50", "text-[#0F2A5F]");
    }
    feedbackEl.innerHTML = "";
    const p1 = document.createElement("p");
    p1.className = "font-semibold";
    p1.textContent = title;
    const p2 = document.createElement("p");
    p2.className = "mt-1 text-xs leading-relaxed";
    p2.textContent = message;
    feedbackEl.appendChild(p1);
    feedbackEl.appendChild(p2);

    if (withActions) {
      const actions = document.createElement("div");
      actions.className = "mt-3 flex flex-wrap gap-2";
      const mailA = document.createElement("a");
      mailA.href = mailtoBtn ? mailtoBtn.href : `mailto:${SIGNTAX_CONFIG.email}`;
      mailA.className = "inline-flex min-h-[38px] items-center rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]";
      mailA.textContent = "Mở ứng dụng Mail gửi ngay";
      actions.appendChild(mailA);

      const zaloA = document.createElement("a");
      zaloA.href = SIGNTAX_CONFIG.zaloUrl;
      zaloA.target = "_blank";
      zaloA.rel = "noopener noreferrer";
      zaloA.className = "inline-flex min-h-[38px] items-center rounded-lg border border-current/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2A5F] hover:bg-slate-50";
      zaloA.textContent = "Mở Zalo SignTax";
      actions.appendChild(zaloA);
      feedbackEl.appendChild(actions);
    }
  }

  if (openBtn) openBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", () => closeDrawer(true));
  if (backdrop) backdrop.addEventListener("click", () => closeDrawer(true));
  if (toastApi.openCartBtn) toastApi.openCartBtn.addEventListener("click", openDrawer);
  if (browseBtn) {
    browseBtn.addEventListener("click", () => {
      closeDrawer(false);
      const sec = document.getElementById("chu-ky-so");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) closeDrawer(true);
  });

  if (copyZaloBtn) {
    copyZaloBtn.addEventListener("click", async () => {
      const ok = await copyTextToClipboard(buildCartPlainText());
      toastApi.show(ok ? "Đã sao chép bảng báo giá để dán gửi Zalo!" : "Không thể sao chép tự động, vui lòng dùng nút Gửi Email.");
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  [nameInput, phoneInput, emailInput, mstInput, companyInput, noteInput].forEach((field) => {
    if (field) field.addEventListener("input", syncCartMailto);
  });

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (botcheckInput && botcheckInput.checked) return;

      const name = nameInput ? nameInput.value.trim() : "";
      const phoneRaw = phoneInput ? phoneInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";

      if (name.length < 2) {
        showCartFeedback("error", "Thiếu họ và tên", "Vui lòng nhập họ và tên người liên hệ.");
        if (nameInput) nameInput.focus();
        return;
      }
      if (!isValidVietnamPhone(phoneRaw)) {
        showCartFeedback("error", "Số điện thoại chưa hợp lệ", "Vui lòng nhập đúng SĐT Việt Nam 10 số (đầu 03, 05, 07, 08, 09).");
        if (phoneInput) phoneInput.focus();
        return;
      }
      if (!isValidEmail(email)) {
        showCartFeedback("error", "Email chưa đúng định dạng", "Vui lòng kiểm tra lại địa chỉ email.");
        if (emailInput) emailInput.focus();
        return;
      }

      const refCode = `ST-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const summary = computeSummary();
      syncCartMailto();

      const hasKey =
        SIGNTAX_CONFIG.web3formsAccessKey &&
        SIGNTAX_CONFIG.web3formsAccessKey !== "YOUR_ACCESS_KEY";

      if (!hasKey) {
        showCartFeedback(
          "info",
          `Đã tạo bảng báo giá mã ${refCode} (${formatVnd(summary.total)})`,
          `Khi gắn Access Key Web3Forms trong app.js, đơn hàng sẽ gửi thẳng về ${SIGNTAX_CONFIG.email}. Hiện tại bạn có thể bấm Sao chép gửi Zalo hoặc mở ứng dụng Mail bên dưới.`,
          true
        );
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = "Đang gửi báo giá...";

      try {
        const res = await fetch(SIGNTAX_CONFIG.web3formsEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: SIGNTAX_CONFIG.web3formsAccessKey,
            subject: `[SignTax] Đơn báo giá ${refCode} từ ${name} (${normalizeVietnamPhone(phoneRaw)})`,
            from_name: `${SIGNTAX_CONFIG.brandName} Quote Cart`,
            replyto: email || SIGNTAX_CONFIG.email,
            "Mã tham chiếu": refCode,
            "Họ và tên": name,
            "Số điện thoại": normalizeVietnamPhone(phoneRaw),
            Email: email || "Không cung cấp",
            "Mã số thuế": mstInput ? mstInput.value.trim() : "",
            "Tên đơn vị": companyInput ? companyInput.value.trim() : "",
            "Chi tiết giỏ báo giá": buildCartPlainText(refCode),
            botcheck: false,
          }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          showCartFeedback(
            "success",
            `Gửi yêu cầu thành công! Mã: ${refCode}`,
            `SignTax đã nhận danh sách báo giá (${formatVnd(summary.total)}) và sẽ liên hệ số ${normalizeVietnamPhone(phoneRaw)} trong 10 phút.`
          );
          cart = [];
          saveCart();
          form.reset();
          renderCart();
        } else {
          throw new Error(data.message || "Lỗi kết nối máy chủ gửi email.");
        }
      } catch (_err) {
        showCartFeedback(
          "error",
          "Chưa thể gửi trực tiếp do lỗi mạng",
          `Bạn vui lòng mở ứng dụng Mail gửi danh sách này đến ${SIGNTAX_CONFIG.email} hoặc gọi Hotline ${SIGNTAX_CONFIG.hotlineDisplay}.`,
          true
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = "Gửi yêu cầu đặt hàng / nhận báo giá";
      }
    });
  }

  renderCart();
  return { addItem, openDrawer };
}

function initAddToCartButtons(cartApi) {
  document.querySelectorAll("[data-add-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cartApi.addItem({
        id: btn.getAttribute("data-item-id"),
        category: btn.getAttribute("data-item-category") || "combo",
        name: btn.getAttribute("data-item-name") || "Gói dịch vụ SignTax",
        price: Number(btn.getAttribute("data-item-price") || 0),
      });
    });
  });
}

/* ==========================================================================
   7. Real-Time Combo Estimator (FastCA + xCyber Ecosystem)
   ========================================================================== */
function initComboEstimator(cartApi, quoteApi) {
  const targetBtns = Array.from(document.querySelectorAll("[data-est-target]"));
  const statusBtns = Array.from(document.querySelectorAll("[data-est-status]"));
  const cksBtns = Array.from(document.querySelectorAll("[data-est-cks]"));
  const yearBtns = Array.from(document.querySelectorAll("[data-est-year]"));
  const invBtns = Array.from(document.querySelectorAll("[data-est-inv]"));
  const yearsWrap = document.getElementById("est-years-wrap");

  const addonPos = document.getElementById("est-addon-pos");
  const addonCare = document.getElementById("est-addon-care");
  const addonBillStore = document.getElementById("est-addon-billstore");
  const addonContract = document.getElementById("est-addon-contract");

  const linesListEl = document.getElementById("est-lines-list");
  const subtotalEl = document.getElementById("est-subtotal");
  const discountRowEl = document.getElementById("est-discount-row");
  const discountAmountEl = document.getElementById("est-discount-amount");
  const discountTipEl = document.getElementById("est-discount-tip");
  const totalEl = document.getElementById("est-total");

  const addCartBtn = document.getElementById("est-add-cart-btn");
  const prefillFormBtn = document.getElementById("est-prefill-form-btn");

  if (!linesListEl || !addCartBtn || !prefillFormBtn) return;

  const state = {
    target: "business",
    status: "new",
    cks: "usb",
    year: 3,
    inv: 1000,
    pos: false,
    care: false,
    billstore: false,
    contract: false,
  };

  function styleToggleGroup(buttons, activeVal, attrName, activeClasses) {
    buttons.forEach((btn) => {
      const isMatch = btn.getAttribute(attrName) === String(activeVal);
      btn.setAttribute("aria-checked", String(isMatch));
      btn.className = btn.className
        .replace(/bg-\[#0F2A5F\]|bg-\[#2563EB\]|bg-blue-50|bg-white|text-white|text-\[#2563EB\]|text-slate-700|border-slate-200|border-\[#2563EB\]|font-bold/g, "")
        .trim();
      if (isMatch) {
        btn.classList.add(...activeClasses);
      } else {
        btn.classList.add("border", "border-slate-200", "bg-white", "text-slate-700");
      }
    });
  }

  function computeEstimate() {
    const lines = [];
    let cksPrice = 0;
    let billPosPrice = 0;

    if (state.cks !== "none") {
      cksPrice = FASTCA_PRICE_MATRIX[state.status][state.cks][state.year];
      const typeLabel = state.cks === "usb" ? "FastCA USB Token" : "FastCA Remote Signing";
      const statusLabel = state.status === "new" ? "Đăng ký mới" : "Gia hạn";
      lines.push({ label: `${typeLabel} ${state.year} Năm (${statusLabel})`, price: cksPrice });
    }

    if (state.inv > 0 && XCYBER_BILL_PRICES[state.inv]) {
      const invPrice = XCYBER_BILL_PRICES[state.inv];
      billPosPrice += invPrice;
      lines.push({
        label: `xCyber Bill – Gói ${vndFormatter.format(state.inv)} Hóa đơn`,
        price: invPrice,
      });
    }

    if (state.pos) {
      billPosPrice += 550000;
      lines.push({ label: "xCyber Bill POS-1.000 (HĐ Máy tính tiền)", price: 550000 });
    }
    if (state.care) {
      lines.push({ label: "xCyber Care – BHXH điện tử (1 năm)", price: 200000 });
    }
    if (state.billstore) {
      lines.push({ label: "xCyber BillStore – Quản lý HĐ đầu vào (1 năm)", price: 490000 });
    }
    if (state.contract) {
      lines.push({ label: "xCyber Contract – Gói 100 Hợp đồng (xCont-100)", price: 650000 });
    }

    const subtotal = lines.reduce((sum, l) => sum + l.price, 0);
    const hasCombo = cksPrice > 0 && billPosPrice > 0;
    const discount = hasCombo ? Math.round((cksPrice + billPosPrice) * 0.12) : 0;
    const total = subtotal - discount;

    return { lines, subtotal, discount, total, hasCombo };
  }

  function render() {
    styleToggleGroup(targetBtns, state.target, "data-est-target", ["bg-[#0F2A5F]", "text-white"]);
    styleToggleGroup(statusBtns, state.status, "data-est-status", ["bg-[#2563EB]", "text-white"]);
    styleToggleGroup(cksBtns, state.cks, "data-est-cks", ["bg-[#0F2A5F]", "text-white"]);
    styleToggleGroup(yearBtns, state.year, "data-est-year", ["border", "border-[#2563EB]", "bg-blue-50", "text-[#2563EB]", "font-bold"]);
    styleToggleGroup(invBtns, state.inv, "data-est-inv", ["bg-[#2563EB]", "text-white"]);

    if (yearsWrap) yearsWrap.classList.toggle("hidden", state.cks === "none");

    const est = computeEstimate();

    linesListEl.innerHTML = "";
    if (est.lines.length === 0) {
      const empty = document.createElement("p");
      empty.className = "text-xs text-slate-300 italic";
      empty.textContent = "Hãy chọn ít nhất 1 sản phẩm FastCA hoặc xCyber ở cột bên trái.";
      linesListEl.appendChild(empty);
    } else {
      est.lines.forEach((line) => {
        const row = document.createElement("div");
        row.className = "flex items-start justify-between gap-4";
        const lbl = document.createElement("span");
        lbl.className = "text-slate-200";
        lbl.textContent = line.label;
        const pr = document.createElement("span");
        pr.className = "font-numeric shrink-0 font-semibold text-white";
        pr.textContent = formatVnd(line.price);
        row.appendChild(lbl);
        row.appendChild(pr);
        linesListEl.appendChild(row);
      });
    }

    if (subtotalEl) subtotalEl.textContent = formatVnd(est.subtotal);
    if (discountRowEl) {
      discountRowEl.classList.toggle("hidden", !est.hasCombo);
      discountRowEl.classList.toggle("flex", est.hasCombo);
    }
    if (discountAmountEl) discountAmountEl.textContent = `-${formatVnd(est.discount)}`;
    if (discountTipEl) discountTipEl.classList.toggle("hidden", est.hasCombo);
    if (totalEl) totalEl.textContent = formatVnd(est.total);
  }

  targetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.target = btn.dataset.estTarget;
      if (state.target === "hkd" && addonPos) {
        state.pos = true;
        addonPos.checked = true;
      }
      render();
    });
  });

  statusBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.status = btn.dataset.estStatus;
      render();
    });
  });

  cksBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cks = btn.dataset.estCks;
      render();
    });
  });

  yearBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.year = Number(btn.dataset.estYear);
      render();
    });
  });

  invBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.inv = Number(btn.dataset.estInv);
      render();
    });
  });

  if (addonPos) addonPos.addEventListener("change", () => { state.pos = addonPos.checked; render(); });
  if (addonCare) addonCare.addEventListener("change", () => { state.care = addonCare.checked; render(); });
  if (addonBillStore) addonBillStore.addEventListener("change", () => { state.billstore = addonBillStore.checked; render(); });
  if (addonContract) addonContract.addEventListener("change", () => { state.contract = addonContract.checked; render(); });

  function getComboLabel(est) {
    const parts = [];
    if (state.cks !== "none") {
      parts.push(`FastCA ${state.cks === "usb" ? "USB" : "Remote"} ${state.year}N (${state.status === "new" ? "Mới" : "Gia hạn"})`);
    }
    if (state.inv > 0) parts.push(`xCyber Bill ${vndFormatter.format(state.inv)} HĐ`);
    if (state.pos) parts.push("POS-1.000");
    if (state.care) parts.push("xCyber Care");
    if (state.billstore) parts.push("BillStore");
    if (state.contract) parts.push("Contract 100");
    return `Combo tự chọn: ${parts.join(" + ")} (${formatVnd(est.total)})`;
  }

  addCartBtn.addEventListener("click", () => {
    const est = computeEstimate();
    if (est.total <= 0) return;
    const id = `est-${state.target}-${state.status}-${state.cks}-${state.year}-${state.inv}-${state.pos}-${state.care}-${state.billstore}-${state.contract}`;
    cartApi.addItem(
      {
        id,
        category: "combo",
        name: getComboLabel(est),
        price: est.total,
      },
      true
    );
  });

  prefillFormBtn.addEventListener("click", () => {
    const est = computeEstimate();
    if (est.total <= 0) return;
    const noteLines = [
      `Dự toán Combo (${state.target === "hkd" ? "Hộ kinh doanh" : "Doanh nghiệp"}):`,
      ...est.lines.map((l) => `- ${l.label}: ${formatVnd(l.price)}`),
      est.hasCombo ? `- Chiết khấu Combo (-12%): -${formatVnd(est.discount)}` : "",
      `- Tổng dự kiến: ${formatVnd(est.total)}`,
    ].filter(Boolean);

    quoteApi.prefillPackage(getComboLabel(est), noteLines.join("\n"));
  });

  render();
}

/* ==========================================================================
   9. Pricing Card "Chọn gửi form báo giá" Auto-Prefill
   ========================================================================== */
function initPackageSelectionButtons(quoteApi) {
  document.querySelectorAll("[data-select-package]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-select-package") || "";
      const price = btn.getAttribute("data-package-price") || "";
      quoteApi.prefillPackage(price ? `${name} — ${price}` : name);
    });
  });
}

/* ==========================================================================
   10. Accessible FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const next = item.getAttribute("data-open") !== "true";
      item.setAttribute("data-open", String(next));
      trigger.setAttribute("aria-expanded", String(next));
    });
  });
}

/* ==========================================================================
   11. On-Page Smart Quote Form (Web3Forms fetch() + Dynamic mailto:)
   ========================================================================== */
function initQuoteForm() {
  const form = document.getElementById("quote-form");
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");
  const emailInput = document.getElementById("customer-email");
  const companyInput = document.getElementById("customer-company");
  const packageInput = document.getElementById("customer-package");
  const noteInput = document.getElementById("customer-note");
  const botcheckInput = document.getElementById("botcheck");

  const errorName = document.getElementById("error-name");
  const errorPhone = document.getElementById("error-phone");
  const errorEmail = document.getElementById("error-email");
  const feedbackEl = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("quote-submit-btn");
  const submitLabel = document.getElementById("quote-submit-label");
  const mailtoBtn = document.getElementById("mailto-direct-btn");

  if (!form || !nameInput || !phoneInput || !packageInput || !mailtoBtn) {
    return { prefillPackage: () => {} };
  }

  function getFormData() {
    return {
      name: nameInput.value.trim(),
      phone: normalizeVietnamPhone(phoneInput.value),
      phoneRaw: phoneInput.value.trim(),
      email: emailInput ? emailInput.value.trim() : "",
      company: companyInput ? companyInput.value.trim() : "",
      selectedPackage: packageInput.value.trim(),
      note: noteInput ? noteInput.value.trim() : "",
    };
  }

  function buildMailtoHref() {
    const data = getFormData();
    const subjectParts = ["Yêu cầu báo giá FastCA & xCyber — SignTax"];
    if (data.selectedPackage) subjectParts.push(data.selectedPackage.slice(0, 72));

    const bodyLines = [
      "Kính gửi SignTax,",
      "",
      "Tôi cần nhận báo giá Chữ ký số FastCA / sản phẩm xCyber.vn với thông tin sau:",
      `- Họ và tên: ${data.name || "(Chưa nhập)"}`,
      `- Số điện thoại: ${data.phoneRaw || "(Chưa nhập)"}`,
      `- Email: ${data.email || "(Chưa nhập)"}`,
      `- MST / Doanh nghiệp: ${data.company || "(Chưa nhập)"}`,
      `- Gói dịch vụ quan tâm: ${data.selectedPackage || "Tư vấn gói phù hợp"}`,
      `- Ghi chú: ${data.note || "Không có"}`,
      "",
      "Trân trọng cảm ơn!",
    ];

    return `mailto:${SIGNTAX_CONFIG.email}?subject=${encodeURIComponent(subjectParts.join(" — "))}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  }

  function syncMailtoLink() {
    mailtoBtn.setAttribute("href", buildMailtoHref());
  }

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.classList.add("border-red-500");
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
      errorEl.classList.remove("hidden");
      errorEl.classList.add("flex");
    } else {
      inputEl.classList.remove("border-red-500");
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
      errorEl.classList.add("hidden");
      errorEl.classList.remove("flex");
    }
  }

  function clearFeedback() {
    if (!feedbackEl) return;
    feedbackEl.classList.add("hidden");
    feedbackEl.textContent = "";
  }

  function showFeedback(variant, title, message, includeMailtoAction = false) {
    if (!feedbackEl) return;
    feedbackEl.classList.remove(
      "hidden",
      "border-emerald-200",
      "bg-emerald-50",
      "text-emerald-900",
      "border-blue-200",
      "bg-blue-50",
      "text-[#0F2A5F]",
      "border-red-200",
      "bg-red-50",
      "text-red-900"
    );

    if (variant === "success") {
      feedbackEl.classList.add("border-emerald-200", "bg-emerald-50", "text-emerald-900");
    } else if (variant === "error") {
      feedbackEl.classList.add("border-red-200", "bg-red-50", "text-red-900");
    } else {
      feedbackEl.classList.add("border-blue-200", "bg-blue-50", "text-[#0F2A5F]");
    }

    feedbackEl.innerHTML = "";
    const titleEl = document.createElement("p");
    titleEl.className = "font-semibold";
    titleEl.textContent = title;
    const msgEl = document.createElement("p");
    msgEl.className = "mt-1 leading-relaxed";
    msgEl.textContent = message;
    feedbackEl.appendChild(titleEl);
    feedbackEl.appendChild(msgEl);

    if (includeMailtoAction) {
      const actionsRow = document.createElement("div");
      actionsRow.className = "mt-3 flex flex-wrap gap-3";
      const mailLink = document.createElement("a");
      mailLink.href = buildMailtoHref();
      mailLink.className =
        "inline-flex min-h-[40px] items-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]";
      mailLink.textContent = "Mở ứng dụng Mail gửi ngay";
      actionsRow.appendChild(mailLink);

      const phoneLink = document.createElement("a");
      phoneLink.href = `tel:${SIGNTAX_CONFIG.hotline}`;
      phoneLink.className =
        "inline-flex min-h-[40px] items-center rounded-lg border border-current/25 bg-white px-4 py-2 text-xs font-semibold text-[#0F2A5F] hover:bg-slate-50";
      phoneLink.textContent = `Gọi Hotline ${SIGNTAX_CONFIG.hotlineDisplay}`;
      actionsRow.appendChild(phoneLink);
      feedbackEl.appendChild(actionsRow);
    }
  }

  function validateForm() {
    const data = getFormData();
    let valid = true;

    if (data.name.length < 2) {
      setFieldError(nameInput, errorName, "Vui lòng nhập họ và tên (tối thiểu 2 ký tự).");
      valid = false;
    } else {
      setFieldError(nameInput, errorName, "");
    }

    if (!isValidVietnamPhone(data.phoneRaw)) {
      setFieldError(
        phoneInput,
        errorPhone,
        "Số điện thoại không hợp lệ. Vui lòng nhập đủ 10 số đầu 03, 05, 07, 08 hoặc 09."
      );
      valid = false;
    } else {
      setFieldError(phoneInput, errorPhone, "");
    }

    if (!isValidEmail(data.email)) {
      setFieldError(emailInput, errorEmail, "Địa chỉ email chưa đúng định dạng.");
      valid = false;
    } else {
      setFieldError(emailInput, errorEmail, "");
    }

    return valid;
  }

  [nameInput, phoneInput, emailInput, companyInput, packageInput, noteInput].forEach((field) => {
    if (!field) return;
    field.addEventListener("input", () => {
      syncMailtoLink();
      if (field === nameInput) setFieldError(nameInput, errorName, "");
      if (field === phoneInput) setFieldError(phoneInput, errorPhone, "");
      if (field === emailInput) setFieldError(emailInput, errorEmail, "");
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearFeedback();
    if (botcheckInput && botcheckInput.checked) return;

    if (!validateForm()) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const data = getFormData();
    syncMailtoLink();

    const hasConfiguredKey =
      SIGNTAX_CONFIG.web3formsAccessKey &&
      SIGNTAX_CONFIG.web3formsAccessKey !== "YOUR_ACCESS_KEY";

    if (!hasConfiguredKey) {
      showFeedback(
        "info",
        "Thông tin báo giá đã sẵn sàng gửi đến SignTax.",
        `Gắn mã Access Key Web3Forms trong app.js để gửi thẳng về ${SIGNTAX_CONFIG.email}, hoặc bấm nút bên dưới để mở ứng dụng Mail gửi ngay.`,
        true
      );
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = "Đang gửi yêu cầu...";

    try {
      const response = await fetch(SIGNTAX_CONFIG.web3formsEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SIGNTAX_CONFIG.web3formsAccessKey,
          subject: `[SignTax] Báo giá FastCA/xCyber từ ${data.name} (${data.phone})`,
          from_name: `${SIGNTAX_CONFIG.brandName} Website`,
          replyto: data.email || SIGNTAX_CONFIG.email,
          "Họ và tên": data.name,
          "Số điện thoại": data.phone,
          Email: data.email || "Không cung cấp",
          "MST / Doanh nghiệp": data.company || "Không cung cấp",
          "Gói dịch vụ quan tâm": data.selectedPackage || "Tư vấn gói phù hợp",
          "Ghi chú": data.note || "Không có",
          botcheck: false,
        }),
      });
      const result = await response.json();
      if (response.ok && result.success) {
        showFeedback(
          "success",
          "Đã gửi yêu cầu báo giá thành công!",
          `Cảm ơn ${data.name}. Chuyên viên SignTax sẽ liên hệ số ${data.phone} và gửi báo giá FastCA & xCyber trong 10 phút làm việc.`
        );
        form.reset();
        syncMailtoLink();
      } else {
        throw new Error(result.message || "Không thể gửi yêu cầu.");
      }
    } catch (_error) {
      showFeedback(
        "error",
        "Chưa thể gửi trực tiếp do sự cố kết nối.",
        `Bạn vui lòng mở ứng dụng Mail gửi trực tiếp đến ${SIGNTAX_CONFIG.email} hoặc gọi Hotline ${SIGNTAX_CONFIG.hotlineDisplay}.`,
        true
      );
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = "Gửi yêu cầu báo giá";
    }
  });

  function prefillPackage(packageText, noteText = "") {
    if (packageText) {
      packageInput.value = packageText;
      packageInput.classList.remove("is-highlighted");
      void packageInput.offsetWidth;
      packageInput.classList.add("is-highlighted");
    }
    if (noteText && noteInput) {
      noteInput.value = noteText;
    }
    syncMailtoLink();
    clearFeedback();

    const quoteSection = document.getElementById("bao-gia");
    if (quoteSection) quoteSection.scrollIntoView({ behavior: "smooth", block: "start" });

    window.setTimeout(() => {
      if (!nameInput.value.trim()) nameInput.focus({ preventScroll: true });
      else if (!phoneInput.value.trim()) phoneInput.focus({ preventScroll: true });
    }, 450);
  }

  syncMailtoLink();
  return { prefillPackage };
}

/* ==========================================================================
   12. Lightweight IntersectionObserver Scroll Reveal
   ========================================================================== */
function initScrollReveal() {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = Array.from(document.querySelectorAll(".reveal-on-scroll"));

  if (prefersReduced || !("IntersectionObserver" in window) || targets.length === 0) return;

  document.documentElement.classList.add("js-enabled");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}
