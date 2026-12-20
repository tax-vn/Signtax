/**
 * SignTax — FastCA.vn-Inspired Interactive Controller (Vanilla ES6+, zero deps)
 * Features: 6-Tab FastCA (Business, Personal, Q4/2026 Combo) + xCyber.vn + POS Catalog,
 * Business/Personal New vs Renewal filters, Unified Single Fee Hub (#bao-gia),
 * Web3Forms + mailto: + Copy Zalo + A4 PDF Print, FAQ Accordion & Mobile Drawer.
 */

const SIGNTAX_CONFIG = {
  brandName: "SignTax",
  legalName: "HỘ KINH DOANH DỊCH VỤ KASPER",
  taxId: "079188031822",
  address: "104/2 Lê Văn Duyệt, Phường Gia Định, Thành phố Hồ Chí Minh, Việt Nam",
  bankAccount: "50366237",
  bankName: "Ngân hàng TMCP Á Châu (ACB)",
  bankBin: "ACB",
  bankAccountName: "HO KINH DOANH DICH VU KASPER",
  vietqrTemplate: "compact2",
  noelExpiryIso: "2026-12-31T23:59:59+07:00",
  newYearStartIso: "2027-01-01T00:00:00+07:00",
  newYearExpiryIso: "2027-01-31T23:59:59+07:00",
  noelDisabledKey: "signtax_noel_disabled",
  seasonDisabledKey: "signtax_season_disabled",
  seasonModeKey: "signtax_season_mode",
  email: "info@SignTax.com.vn",
  hotline: "0787778066",
  hotlineDisplay: "078 7778 066",
  zaloDisplay: "0938 188 682",
  zaloUrl: "https://zalo.me/0938188682",
  web3formsEndpoint: "https://api.web3forms.com/submit",
  web3formsAccessKey: "f816f480-88bb-4cc4-9018-a1367c7b4cfc",
  storageKey: "signtax_fee_quote_v3",
};

/**
 * Danh sách link ứng dụng hỗ trợ hiển thị trong popup "Ứng dụng hỗ trợ khác".
 * Bạn chỉ cần sửa, thêm hoặc dán link mới trực tiếp vào mảng bên dưới (mỗi mục gồm name, desc, actionLabel, url).
 */
const SUPPORT_APP_LINKS = [
  {
    name: "FastCA Token Manager & Driver",
    desc: "Trình quản lý thiết bị USB Token chữ ký số FastCA (đổi mã PIN, kiểm tra hạn chứng thư)",
    actionLabel: "Tải bộ cài",
    url: "https://fastca.vn/tai-ve#phan-mem",
  },
  {
    name: "FastCA Plugin ký trình duyệt",
    desc: "Công cụ ký số trực tuyến trên cổng Thuế điện tử, Hải quan, BHXH và Dịch vụ công",
    actionLabel: "Tải Plugin",
    url: "https://fastca.vn/tai-ve#phan-mem",
  },
  {
    name: "Ứng dụng ký số FastCA Desktop / Remote Signing",
    desc: "Bộ cài ứng dụng ký số trên máy tính và hỗ trợ ký số từ xa của FastCA",
    actionLabel: "Tải ngay",
    url: "https://fastca.vn/tai-ve#phan-mem",
  },
  {
    name: "UltraViewer",
    desc: "Phần mềm điều khiển máy tính từ xa phổ biến để kỹ thuật hỗ trợ cài đặt",
    actionLabel: "Tải ngay",
    url: "https://www.ultraviewer.net/vi/download.html",
  },
  {
    name: "AnyDesk",
    desc: "Công cụ hỗ trợ từ xa gọn nhẹ, tốc độ cao cho Windows và macOS",
    actionLabel: "Tải ngay",
    url: "https://anydesk.com/en/downloads",
  },
  {
    name: "TeamViewer",
    desc: "Hỗ trợ kỹ thuật từ xa thay thế khi UltraViewer không kết nối được",
    actionLabel: "Tải ngay",
    url: "https://www.teamviewer.com/vi/download/",
  },
  {
    name: "Cổng Thuế điện tử (eTax / eSigner / HTKK / iTaxViewer)",
    desc: "Trang tải eSigner Java, HTKK và phần mềm đọc tờ khai XML chính thức của Tổng cục Thuế",
    actionLabel: "Mở trang",
    url: "https://thuedientu.gdt.gov.vn/",
  },
  {
    name: "Cổng Dịch vụ công BHXH Việt Nam",
    desc: "Mục Tài liệu & ứng dụng: tải Extension ký số và công cụ nền kê khai BHXH điện tử",
    actionLabel: "Mở trang",
    url: "https://dichvucong.baohiemxahoi.gov.vn/",
  },
  {
    name: "Hệ thống Quản lý người sử dụng Hải quan",
    desc: "Cổng cập nhật và quản lý chữ ký số doanh nghiệp trên hệ thống Hải quan điện tử",
    actionLabel: "Mở trang",
    url: "https://dksd.customs.gov.vn/client/external",
  },
  {
    name: "Hóa đơn điện tử xCyber Bill",
    desc: "Truy cập hệ thống phát hành và tra cứu hóa đơn điện tử xCyber.vn",
    actionLabel: "Mở trang",
    url: "https://xcyber.vn/",
  },
];

const QUICK_CATALOG_ITEMS = {
  // FastCA Doanh nghiệp — Cấp mới
  "fastca-usb-new-1": { id: "fastca-usb-new-1", category: "cks", name: "FastCA Doanh nghiệp USB Token 1 Năm (Cấp mới)", price: 1190000 },
  "fastca-usb-new-2": { id: "fastca-usb-new-2", category: "cks", name: "FastCA Doanh nghiệp USB Token 2 Năm (Cấp mới)", price: 1790000 },
  "fastca-usb-new-3": { id: "fastca-usb-new-3", category: "cks", name: "FastCA Doanh nghiệp USB Token 3 Năm (Cấp mới)", price: 2190000 },
  "fastca-rs-new-1": { id: "fastca-rs-new-1", category: "cks", name: "FastCA Remote Signing 1 Năm (Cấp mới)", price: 890000 },
  "fastca-rs-new-2": { id: "fastca-rs-new-2", category: "cks", name: "FastCA Remote Signing 2 Năm (Cấp mới)", price: 1350000 },
  "fastca-rs-new-3": { id: "fastca-rs-new-3", category: "cks", name: "FastCA Remote Signing 3 Năm (Cấp mới)", price: 1690000 },
  // FastCA Doanh nghiệp — Gia hạn
  "fastca-usb-renew-1": { id: "fastca-usb-renew-1", category: "cks", name: "Gia hạn FastCA USB Token 1 Năm", price: 950000 },
  "fastca-usb-renew-2": { id: "fastca-usb-renew-2", category: "cks", name: "Gia hạn FastCA USB Token 2 Năm", price: 1150000 },
  "fastca-usb-renew-3": { id: "fastca-usb-renew-3", category: "cks", name: "Gia hạn FastCA USB Token 3 Năm", price: 1290000 },
  "fastca-rs-renew-1": { id: "fastca-rs-renew-1", category: "cks", name: "Gia hạn FastCA Remote Signing 1 Năm", price: 750000 },
  "fastca-rs-renew-2": { id: "fastca-rs-renew-2", category: "cks", name: "Gia hạn FastCA Remote Signing 2 Năm", price: 1150000 },
  "fastca-rs-renew-3": { id: "fastca-rs-renew-3", category: "cks", name: "Gia hạn FastCA Remote Signing 3 Năm", price: 1450000 },
  // FastCA Cá nhân & Cá nhân trong Tổ chức
  "fastca-ind-new-1": { id: "fastca-ind-new-1", category: "cks", name: "FastCA Cá nhân USB Token 1 Năm (Cấp mới)", price: 650000 },
  "fastca-ind-new-3": { id: "fastca-ind-new-3", category: "cks", name: "FastCA Cá nhân USB Token 3 Năm (Cấp mới)", price: 1250000 },
  "fastca-ind-renew-1": { id: "fastca-ind-renew-1", category: "cks", name: "Gia hạn FastCA Cá nhân 1 Năm", price: 540000 },
  "fastca-ind-org-3": { id: "fastca-ind-org-3", category: "cks", name: "FastCA Cá nhân trong Tổ chức 3 Năm (Cấp mới)", price: 1390000 },
  // Combo ưu đãi Q4/2026 (Phụ lục 02)
  "combo-24": { id: "combo-24", category: "combo", name: "COMBO24 (FastCA 1N cấp mới + xBill-200)", price: 1290000 },
  "combo-26": { id: "combo-26", category: "combo", name: "COMBO26 (FastCA 3N cấp mới + xBill-500)", price: 2290000 },
  "combo-27": { id: "combo-27", category: "combo", name: "COMBO27 (FastCA 1N + xBill-200 + xCyber Care 1N)", price: 1490000 },
  "combo-28": { id: "combo-28", category: "combo", name: "COMBO28 (FastCA 3N + xBill-500 + xCyber Care 3N)", price: 2890000 },
  "combo-29": { id: "combo-29", category: "combo", name: "COMBO29 (xCyber HSM 1N + xBill-MTT-1K)", price: 890000 },
  "combo-30": { id: "combo-30", category: "combo", name: "COMBO30 (xCyber HSM 3N + xBill-MTT-1K)", price: 1890000 },
  "combo-37": { id: "combo-37", category: "combo", name: "COMBO37 (xCyber Contract-300 + xCyber HSM 1N)", price: 2480000 },
  "combo-38": { id: "combo-38", category: "combo", name: "COMBO38 (xBooks-ST-1Y + HĐ đầu vào xBill 300)", price: 1980000 },
  // Combo POS ưu đãi Q4/2026 (Phụ lục 04)
  "pos-xf1": { id: "pos-xf1", category: "combo", name: "Combo XF1 (FinOne 1N + xBill-MTT-1K)", price: 890000 },
  "pos-xf2": { id: "pos-xf2", category: "combo", name: "Combo XF2 (FinOne 1N + xBill-MTT-1K + HSM 1N)", price: 1290000 },
  "pos-xf3": { id: "pos-xf3", category: "combo", name: "Combo XF3 (FinOne 1N + xBill-MTT-5K)", price: 990000 },
  "pos-xf4": { id: "pos-xf4", category: "combo", name: "Combo XF4 (FinOne 1N + xBill-MTT-5K + HSM 1N)", price: 1390000 },
  "pos-xf5": { id: "pos-xf5", category: "combo", name: "Combo XF5 (FinOne 1N + xBill-MTT-10K + HSM 3N)", price: 2690000 },
  "pos-billpos1": { id: "pos-billpos1", category: "combo", name: "BILLPOS1 (POS365 1N + xBill-1K-MTT)", price: 2650000 },
  "pos-billposhsm1": { id: "pos-billposhsm1", category: "combo", name: "BILLPOSHSM1 (POS365 1N + xBill-1K-MTT + HSM 1N)", price: 3500000 },
  "pos-billpos3": { id: "pos-billpos3", category: "combo", name: "BILLPOS3 (POS365 3N + xBill-10K-MTT)", price: 7950000 },
  "pos-billposhsm3": { id: "pos-billposhsm3", category: "combo", name: "BILLPOSHSM3 (POS365 3N + xBill-10K-MTT + HSM 3N)", price: 9950000 },
  // Phần mềm quản lý bán hàng POS lẻ (Phụ lục 03)
  "sw-finone-std-1y": { id: "sw-finone-std-1y", category: "pos-sw", name: "FinOne Tiêu chuẩn (1 năm)", price: 360000 },
  "sw-finone-std-2y": { id: "sw-finone-std-2y", category: "pos-sw", name: "FinOne Tiêu chuẩn (2 năm)", price: 720000 },
  "sw-finone-std-3y": { id: "sw-finone-std-3y", category: "pos-sw", name: "FinOne Tiêu chuẩn (3 năm)", price: 1080000 },
  "sw-finone-pro-1y": { id: "sw-finone-pro-1y", category: "pos-sw", name: "FinOne Phổ thông (1 năm)", price: 1188000 },
  "sw-finone-pro-2y": { id: "sw-finone-pro-2y", category: "pos-sw", name: "FinOne Phổ thông (2 năm)", price: 2376000 },
  "sw-finone-pro-3y": { id: "sw-finone-pro-3y", category: "pos-sw", name: "FinOne Phổ thông (3 năm)", price: 3564000 },
  "sw-pos365-1y": { id: "sw-pos365-1y", category: "pos-sw", name: "Phần mềm POS365 (1 năm / 1 cửa hàng)", price: 1950000 },
  "sw-pos365-2y": { id: "sw-pos365-2y", category: "pos-sw", name: "Phần mềm POS365 (2 năm / 1 cửa hàng)", price: 3900000 },
  "sw-pos365-3y": { id: "sw-pos365-3y", category: "pos-sw", name: "Phần mềm POS365 (3 năm / 1 cửa hàng)", price: 5850000 },
  "sw-senpos-basic-1y": { id: "sw-senpos-basic-1y", category: "pos-sw", name: "SenPOS Cơ bản (1 năm)", price: 1800000 },
  "sw-senpos-basic-2y": { id: "sw-senpos-basic-2y", category: "pos-sw", name: "SenPOS Cơ bản (2 năm)", price: 3240000 },
  "sw-senpos-basic-3y": { id: "sw-senpos-basic-3y", category: "pos-sw", name: "SenPOS Cơ bản (3 năm)", price: 4320000 },
  "sw-senpos-adv-1y": { id: "sw-senpos-adv-1y", category: "pos-sw", name: "SenPOS Nâng cao (1 năm)", price: 3600000 },
  "sw-senpos-adv-2y": { id: "sw-senpos-adv-2y", category: "pos-sw", name: "SenPOS Nâng cao (2 năm)", price: 6480000 },
  "sw-senpos-adv-3y": { id: "sw-senpos-adv-3y", category: "pos-sw", name: "SenPOS Nâng cao (3 năm)", price: 8640000 },
  "sw-ric-basic-1y": { id: "sw-ric-basic-1y", category: "pos-sw", name: "RIC Cơ bản (1 năm / 1 cửa hàng)", price: 1680000 },
  "sw-ric-basic-2y": { id: "sw-ric-basic-2y", category: "pos-sw", name: "RIC Cơ bản (2 năm + 2 tháng)", price: 3192000 },
  "sw-ric-basic-3y": { id: "sw-ric-basic-3y", category: "pos-sw", name: "RIC Cơ bản (3 năm + 4 tháng)", price: 4536000 },
  "sw-ric-basic-branch": { id: "sw-ric-basic-branch", category: "pos-sw", name: "RIC Cơ bản – Mua thêm chi nhánh", price: 1188000 },
  "sw-ric-adv-1y": { id: "sw-ric-adv-1y", category: "pos-sw", name: "RIC Nâng cao (1 năm / 1 cửa hàng)", price: 2388000 },
  "sw-ric-adv-2y": { id: "sw-ric-adv-2y", category: "pos-sw", name: "RIC Nâng cao (2 năm + 2 tháng)", price: 4537200 },
  "sw-ric-adv-3y": { id: "sw-ric-adv-3y", category: "pos-sw", name: "RIC Nâng cao (3 năm + 4 tháng)", price: 6447600 },
  "sw-ric-adv-branch": { id: "sw-ric-adv-branch", category: "pos-sw", name: "RIC Nâng cao – Mua thêm chi nhánh", price: 1428000 },
  // Thiết bị máy POS cầm tay (Phụ lục 05)
  "hw-mobistar-b79": { id: "hw-mobistar-b79", category: "hardware", name: "Máy POS in hóa đơn cầm tay Mobistar B79", price: 4500000 },
  // xCyber Bill & POS
  "xcyber-bill-300": { id: "xcyber-bill-300", category: "invoice", name: "xCyber Bill – Gói 300 Hóa đơn điện tử", price: 360000 },
  "xcyber-bill-500": { id: "xcyber-bill-500", category: "invoice", name: "xCyber Bill – Gói 500 Hóa đơn điện tử", price: 540000 },
  "xcyber-bill-1000": { id: "xcyber-bill-1000", category: "invoice", name: "xCyber Bill – Gói 1.000 Hóa đơn điện tử", price: 850000 },
  "xcyber-bill-3000": { id: "xcyber-bill-3000", category: "invoice", name: "xCyber Bill – Gói 3.000 Hóa đơn điện tử", price: 1950000 },
  "xcyber-bill-5000": { id: "xcyber-bill-5000", category: "invoice", name: "xCyber Bill – Gói 5.000 Hóa đơn điện tử", price: 2750000 },
  "xcyber-pos-500": { id: "xcyber-pos-500", category: "pos", name: "xCyber Bill POS-500 HĐ Máy tính tiền", price: 320000 },
  "xcyber-pos-1000": { id: "xcyber-pos-1000", category: "pos", name: "xCyber Bill POS-1.000 HĐ Máy tính tiền", price: 550000 },
  "xcyber-pos-3000": { id: "xcyber-pos-3000", category: "pos", name: "xCyber Bill POS-3.000 HĐ Máy tính tiền", price: 1190000 },
  "xcyber-pos-10000": { id: "xcyber-pos-10000", category: "pos", name: "xCyber Bill POS-10.000 HĐ Máy tính tiền", price: 2690000 },
  // Hệ sinh thái xCyber.vn
  "xcyber-care-1y": { id: "xcyber-care-1y", category: "addon", name: "xCyber Care – BHXH điện tử (1 năm, <20 lao động)", price: 200000 },
  "xcyber-billstore-1y": { id: "xcyber-billstore-1y", category: "addon", name: "xCyber BillStore – Quản lý hóa đơn đầu vào (1 năm)", price: 490000 },
  "xcyber-contract-100": { id: "xcyber-contract-100", category: "addon", name: "xCyber Contract – Gói 100 Hợp đồng điện tử (xCont-100)", price: 650000 },
  "xcyber-books-1y": { id: "xcyber-books-1y", category: "addon", name: "xCyber Books – Phần mềm kế toán trực tuyến (1 năm)", price: 1450000 },
};

const vndFormatter = new Intl.NumberFormat("vi-VN");

function formatVnd(amount) {
  return `${vndFormatter.format(Math.round(amount))} đ`;
}

function toAsciiSafe(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^a-zA-Z0-9\s\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildVietQrUrl(amount, addInfo) {
  const safeAmount = Math.max(0, Math.round(Number(amount) || 0));
  const safeInfo = toAsciiSafe(addInfo || "SignTax thanh toan").slice(0, 50);
  const params = new URLSearchParams();
  if (safeAmount > 0) params.set("amount", String(safeAmount));
  if (safeInfo) params.set("addInfo", safeInfo);
  params.set("accountName", SIGNTAX_CONFIG.bankAccountName);
  return `https://img.vietqr.io/image/${SIGNTAX_CONFIG.bankBin}-${SIGNTAX_CONFIG.bankAccount}-${SIGNTAX_CONFIG.vietqrTemplate}.png?${params.toString()}`;
}

const SEGMENT_RECOMMENDATIONS = {
  "dn-moi": {
    kicker: "Khuyến nghị · Doanh nghiệp mới thành lập",
    title: "COMBO26 — FastCA 3N cấp mới + xBill-500",
    desc: "Trọn gói chữ ký số & hóa đơn điện tử dùng ngay cho doanh nghiệp mới, giá ưu đãi cố định Q4/2026.",
    primaryId: "combo-26",
    altId: "combo-24",
    altLabel: "Gói gọn hơn: COMBO24 (1.290.000 đ)",
  },
  "gia-han": {
    kicker: "Khuyến nghị · Gia hạn chữ ký số doanh nghiệp",
    title: "Gia hạn FastCA USB Token 3 Năm (Ưu đãi KM70)",
    desc: "Cộng dồn 100% thời hạn cũ, gia hạn online qua UltraViewer trong 15 phút mà không cần đổi USB Token.",
    primaryId: "fastca-usb-renew-3",
    altId: "fastca-rs-renew-3",
    altLabel: "Dùng không cần USB: Remote Signing 3N (1.450.000 đ)",
  },
  "hkd-pos": {
    kicker: "Khuyến nghị · Hộ kinh doanh & Quán ăn POS",
    title: "Combo XF2 — FinOne 1N + xBill-MTT-1K + HSM 1N",
    desc: "Đủ phần mềm bán hàng, hóa đơn máy tính tiền chuẩn NĐ 70 và ký số HSM tự động xuất bill tức thì.",
    primaryId: "pos-xf2",
    altId: "pos-xf1",
    altLabel: "Đã có CKS: Chọn XF1 (890.000 đ)",
  },
  "ke-toan": {
    kicker: "Khuyến nghị · Kế toán & Quản lý hóa đơn",
    title: "COMBO38 — xBooks-ST-1Y + HĐ đầu vào xBill 300",
    desc: "Tự động đồng bộ hóa đơn đầu vào vào sổ sách kế toán trực tuyến, tiết kiệm tối đa thời gian đối chiếu thuế.",
    primaryId: "combo-38",
    altId: "combo-28",
    altLabel: "Trọn gói 3 năm + Care: COMBO28 (2.890.000 đ)",
  },
};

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
  const pricingApi = initPricingCatalog();
  const quoteHubApi = initUnifiedQuoteHub(toastApi);
  initSegmentRecommender(quoteHubApi);
  initCatalogPickButtons(quoteHubApi);
  initAudienceJumpCards(pricingApi);
  initCrossTabLinks(pricingApi);
  initFaqAccordion();
  initSupportAppsModal();
  initScrollReveal();
  initNoelEffects(toastApi);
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
  const jumpBtn = document.getElementById("toast-jump-quote");
  let timer = null;

  function show(message, withJumpLink = false) {
    if (!toastEl || !msgEl) return;
    msgEl.textContent = message;
    if (jumpBtn) {
      jumpBtn.classList.toggle("hidden", !withJumpLink);
    }
    toastEl.classList.add("is-visible");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3400);
  }

  return { show };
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

  const sectionIds = ["san-pham", "chu-ky-so", "quy-trinh", "ho-tro", "hoi-dap"];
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
            link.classList.add("text-[#0A2540]");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-28% 0px -60% 0px", threshold: 0 }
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
   5. FastCA, xCyber.vn & POS 6-Tab Product Catalog + Sub-Filters
   ========================================================================== */
function initPricingCatalog() {
  const mainTabs = Array.from(document.querySelectorAll("[data-main-tab]"));
  const panels = {
    cks: document.getElementById("panel-cks"),
    personal: document.getElementById("panel-personal"),
    combo: document.getElementById("panel-combo"),
    hddt: document.getElementById("panel-hddt"),
    pos: document.getElementById("panel-pos"),
    xcyber: document.getElementById("panel-xcyber"),
  };

  // FastCA Business sub-filters (Cấp mới / Gia hạn × Tất cả / USB / Remote)
  const modeBtns = Array.from(document.querySelectorAll("[data-cks-mode]"));
  const typeBtns = Array.from(document.querySelectorAll("[data-cks-type]"));
  const cksCards = Array.from(document.querySelectorAll("[data-cks-card]"));

  // xCyber Bill vs xCyber Bill POS sub-toggle inside panel-hddt
  const billSubBtns = Array.from(document.querySelectorAll("[data-bill-sub]"));
  const billGridEl = document.getElementById("subpanel-bill-standard");
  const posGridEl = document.getElementById("subpanel-bill-pos");

  // POS software, combo & hardware sub-toggle inside panel-pos
  const posSubBtns = Array.from(document.querySelectorAll("[data-pos-sub]"));
  const posSubPanels = {
    combo: document.getElementById("subpanel-pos-combo"),
    software: document.getElementById("subpanel-pos-software"),
    hardware: document.getElementById("subpanel-pos-hardware"),
  };

  let currentCksMode = "new";
  let currentCksType = "all";
  let currentBillSub = "standard";
  let currentPosSub = "combo";

  function activateMainTab(tabKey) {
    if (!panels[tabKey]) return;
    mainTabs.forEach((btn) => {
      const active = btn.dataset.mainTab === tabKey;
      const isPromo = btn.dataset.promoTab === "true";
      btn.setAttribute("aria-selected", String(active));

      if (isPromo) {
        const icon = btn.querySelector("svg");
        btn.classList.toggle("bg-[#0A2540]", active);
        btn.classList.toggle("text-white", active);
        btn.classList.toggle("border-2", active);
        btn.classList.toggle("border-[#F5C451]", active);
        btn.classList.toggle("shadow-md", active);
        btn.classList.toggle("hover:bg-[#133A63]", active);

        btn.classList.toggle("bg-[#F5C451]/15", !active);
        btn.classList.toggle("text-[#9A6B16]", !active);
        btn.classList.toggle("border", !active);
        btn.classList.toggle("border-[#9A6B16]/40", !active);
        btn.classList.toggle("hover:bg-[#F5C451]/25", !active);

        if (icon) {
          icon.classList.toggle("text-[#F5C451]", active);
          icon.classList.toggle("text-[#9A6B16]", !active);
        }
      } else {
        btn.classList.toggle("bg-[#0A2540]", active);
        btn.classList.toggle("text-white", active);
        btn.classList.toggle("border", !active);
        btn.classList.toggle("border-slate-200", !active);
        btn.classList.toggle("bg-white", !active);
        btn.classList.toggle("text-slate-700", !active);
      }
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
      btn.classList.toggle("text-[#0A2540]", active);
      btn.classList.toggle("shadow-sm", active);
      btn.classList.toggle("text-slate-600", !active);
    });

    typeBtns.forEach((btn) => {
      const active = btn.dataset.cksType === currentCksType;
      btn.setAttribute("aria-selected", String(active));
      btn.classList.toggle("bg-[#047857]", active);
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

  function applyBillSub(subKey) {
    currentBillSub = subKey;
    billSubBtns.forEach((btn) => {
      const active = btn.dataset.billSub === currentBillSub;
      btn.setAttribute("aria-selected", String(active));
      btn.classList.toggle("bg-white", active);
      btn.classList.toggle("text-[#0A2540]", active);
      btn.classList.toggle("shadow-sm", active);
      btn.classList.toggle("text-slate-600", !active);
    });
    if (billGridEl) billGridEl.hidden = currentBillSub !== "standard";
    if (posGridEl) posGridEl.hidden = currentBillSub !== "pos";
  }

  function applyPosSub(subKey) {
    if (!posSubPanels[subKey]) return;
    currentPosSub = subKey;
    posSubBtns.forEach((btn) => {
      const active = btn.dataset.posSub === currentPosSub;
      btn.setAttribute("aria-selected", String(active));
      btn.classList.toggle("bg-white", active);
      btn.classList.toggle("text-[#0A2540]", active);
      btn.classList.toggle("shadow-sm", active);
      btn.classList.toggle("text-slate-600", !active);
    });
    Object.entries(posSubPanels).forEach(([key, panel]) => {
      if (panel) panel.hidden = key !== currentPosSub;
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

  billSubBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyBillSub(btn.dataset.billSub));
  });

  posSubBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyPosSub(btn.dataset.posSub));
  });

  applyCksFilters();
  applyBillSub("standard");
  applyPosSub("combo");

  return {
    activateMainTab,
    activateBillSub: (subKey) => {
      activateMainTab("hddt");
      applyBillSub(subKey);
    },
    activatePosSub: (subKey) => {
      activateMainTab("pos");
      applyPosSub(subKey);
    },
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
      if (target === "business") {
        pricingApi.setCksFilter("new", "all");
      } else if (target === "hkd") {
        pricingApi.activateBillSub("pos");
      } else if (target === "personal") {
        pricingApi.activateMainTab("personal");
      } else if (target === "xcyber") {
        pricingApi.activateMainTab("xcyber");
      } else if (target === "combo") {
        pricingApi.activateMainTab("combo");
      } else if (target === "renew") {
        pricingApi.setCksFilter("renew", "all");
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
      if (tab === "pos") {
        pricingApi.activateBillSub("pos");
      } else if (tab) {
        pricingApi.activateMainTab(tab);
      }
    });
  });
}

/* ==========================================================================
   6. Unified Single Fee-Quotation Hub (#bao-gia)
   ========================================================================== */
function initUnifiedQuoteHub(toastApi) {
  const sectionEl = document.getElementById("bao-gia");
  const feeCardEl = document.getElementById("quote-fee-card");
  const headerCountEl = document.getElementById("header-quote-count");

  const quickSelectEl = document.getElementById("quick-add-select");
  const quickAddBtn = document.getElementById("quick-add-btn");
  const presetBtns = Array.from(document.querySelectorAll("[data-quote-preset]"));

  const emptyEl = document.getElementById("quote-items-empty");
  const listEl = document.getElementById("quote-items-list");
  const subtotalEl = document.getElementById("quote-subtotal");
  const discountRowEl = document.getElementById("quote-discount-row");
  const discountEl = document.getElementById("quote-discount");
  const totalEl = document.getElementById("quote-total");

  const copyStkBtn = document.getElementById("quote-copy-stk-btn");
  const copyZaloBtn = document.getElementById("quote-copy-zalo-btn");
  const printBtn = document.getElementById("quote-print-btn");

  const printAmountEl = document.getElementById("print-transfer-amount");
  const printNoteEl = document.getElementById("print-transfer-note");
  const printQrWrapEl = document.getElementById("print-vietqr-wrap");
  const printQrImgEl = document.getElementById("print-vietqr-img");
  let printQrFailed = false;
  if (printQrImgEl) {
    printQrImgEl.addEventListener("error", () => {
      printQrFailed = true;
      if (printQrWrapEl) {
        printQrWrapEl.classList.add("hidden");
        printQrWrapEl.classList.remove("flex");
      }
    });
    printQrImgEl.addEventListener("load", () => {
      printQrFailed = false;
    });
  }

  const form = document.getElementById("quote-form");
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");
  const emailInput = document.getElementById("customer-email");
  const mstInput = document.getElementById("customer-mst");
  const companyInput = document.getElementById("customer-company");
  const noteInput = document.getElementById("customer-note");
  const botcheckInput = document.getElementById("botcheck");

  const errorName = document.getElementById("error-name");
  const errorPhone = document.getElementById("error-phone");
  const errorEmail = document.getElementById("error-email");
  const feedbackEl = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("quote-submit-btn");
  const submitLabel = document.getElementById("quote-submit-label");
  const mailtoBtn = document.getElementById("mailto-direct-btn");

  let items = loadItems();

  function loadItems() {
    try {
      const raw = localStorage.getItem(SIGNTAX_CONFIG.storageKey);
      const parsed = JSON.parse(raw || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function saveItems() {
    try {
      localStorage.setItem(SIGNTAX_CONFIG.storageKey, JSON.stringify(items));
    } catch (_err) {
      // Ignore storage quota issues
    }
  }

  function computeSummary() {
    const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
    const hasCks = items.some((it) => it.category === "cks");
    const hasBillOrPos = items.some((it) => it.category === "invoice" || it.category === "pos");
    const comboEligible = hasCks && hasBillOrPos;
    const eligibleAmount = items
      .filter((it) => it.category === "cks" || it.category === "invoice" || it.category === "pos")
      .reduce((sum, it) => sum + it.price * it.qty, 0);
    const discount = comboEligible ? Math.round(eligibleAmount * 0.1) : 0;
    const total = subtotal - discount;
    const itemCount = items.reduce((sum, it) => sum + it.qty, 0);
    return { subtotal, discount, total, comboEligible, itemCount };
  }

  function getFormData() {
    return {
      name: nameInput ? nameInput.value.trim() : "",
      phone: normalizeVietnamPhone(phoneInput ? phoneInput.value : ""),
      phoneRaw: phoneInput ? phoneInput.value.trim() : "",
      email: emailInput ? emailInput.value.trim() : "",
      mst: mstInput ? mstInput.value.trim() : "",
      company: companyInput ? companyInput.value.trim() : "",
      note: noteInput ? noteInput.value.trim() : "",
    };
  }

  function buildPlainText(refCode = "") {
    const data = getFormData();
    const summary = computeSummary();
    const packageLines =
      items.length > 0
        ? items.map((it) => `- ${it.name} (x${it.qty}): ${formatVnd(it.price * it.qty)}`)
        : ["- Tư vấn chọn gói FastCA / xCyber phù hợp"];

    const lines = [
      `YÊU CẦU BÁO PHÍ & XUẤT BÁO GIÁ — ${SIGNTAX_CONFIG.brandName}`,
      refCode ? `Mã tham chiếu: ${refCode}` : "",
      `Họ và tên: ${data.name || "(Chưa nhập)"}`,
      `SĐT / Zalo: ${data.phoneRaw || "(Chưa nhập)"}`,
      data.email ? `Email nhận báo giá: ${data.email}` : "",
      data.mst ? `Mã số thuế xuất hóa đơn: ${data.mst}` : "",
      data.company ? `Tên đơn vị: ${data.company}` : "",
      "",
      "Danh mục dịch vụ báo phí:",
      ...packageLines,
      items.length > 0 ? `Tạm tính: ${formatVnd(summary.subtotal)}` : "",
      summary.discount > 0 ? `Chiết khấu Combo (-10%): -${formatVnd(summary.discount)}` : "",
      items.length > 0 ? `TỔNG CHI PHÍ DỰ KIẾN: ${formatVnd(summary.total)}` : "",
      data.note ? `Ghi chú: ${data.note}` : "",
      "",
      "Thông tin chuyển khoản thanh toán:",
      `- Đơn vị thụ hưởng: ${SIGNTAX_CONFIG.legalName}`,
      `- Số tài khoản: ${SIGNTAX_CONFIG.bankAccount} — ${SIGNTAX_CONFIG.bankName}`,
      `- Nội dung chuyển khoản: [MST / Tên đơn vị] + [SĐT liên hệ]`,
      "",
      `${SIGNTAX_CONFIG.brandName} (${SIGNTAX_CONFIG.legalName} · MST: ${SIGNTAX_CONFIG.taxId})`,
      `Địa chỉ: ${SIGNTAX_CONFIG.address}`,
      `Hotline: ${SIGNTAX_CONFIG.hotlineDisplay} · Zalo: ${SIGNTAX_CONFIG.zaloDisplay} · Email: ${SIGNTAX_CONFIG.email}`,
    ].filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""));

    return lines.join("\n");
  }

  function buildMailtoHref() {
    const summary = computeSummary();
    const subject =
      items.length > 0
        ? `[SignTax] Yêu cầu báo phí (${summary.itemCount} gói — ${formatVnd(summary.total)})`
        : "[SignTax] Yêu cầu báo phí FastCA & xCyber";
    return `mailto:${SIGNTAX_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildPlainText())}`;
  }

  function buildTransferNote(refCode = "", overrideData = null) {
    const data = overrideData || getFormData();
    const idPart = toAsciiSafe(data.mst || data.company || "");
    const phonePart = toAsciiSafe(data.phone || "");
    const parts = [refCode ? toAsciiSafe(refCode) : "", idPart, phonePart].filter(Boolean);
    if (parts.length > 0) return parts.join(" ").slice(0, 50);
    return "SignTax bao phi";
  }

  function syncPrintPayment(summary) {
    const data = getFormData();
    const transferNote = buildTransferNote("", data);
    if (printAmountEl) printAmountEl.textContent = formatVnd(summary.total);
    if (printNoteEl) printNoteEl.textContent = transferNote;

    if (printQrWrapEl && printQrImgEl) {
      if (summary.total > 0) {
        const nextUrl = buildVietQrUrl(summary.total, transferNote);
        if (printQrImgEl.getAttribute("src") !== nextUrl) {
          printQrFailed = false;
          printQrImgEl.setAttribute("src", nextUrl);
        }
        if (!printQrFailed) {
          printQrWrapEl.classList.remove("hidden");
          printQrWrapEl.classList.add("flex");
        }
      } else {
        printQrWrapEl.classList.add("hidden");
        printQrWrapEl.classList.remove("flex");
        printQrImgEl.removeAttribute("src");
      }
    }
  }

  function syncMailto() {
    if (mailtoBtn) mailtoBtn.setAttribute("href", buildMailtoHref());
  }

  function render() {
    const summary = computeSummary();

    if (headerCountEl) {
      headerCountEl.textContent = String(summary.itemCount);
      headerCountEl.classList.toggle("hidden", summary.itemCount === 0);
    }

    const isEmpty = items.length === 0;
    if (emptyEl) emptyEl.classList.toggle("hidden", !isEmpty);
    if (listEl) {
      listEl.classList.toggle("hidden", isEmpty);
      listEl.innerHTML = "";
      items.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "rounded-xl border border-slate-200 bg-slate-50/75 p-3.5";

        const top = document.createElement("div");
        top.className = "flex items-start justify-between gap-3";

        const info = document.createElement("div");
        info.className = "min-w-0 flex-1";
        const title = document.createElement("p");
        title.className = "break-words text-sm font-bold text-[#0A2540]";
        title.textContent = item.name;
        const unit = document.createElement("p");
        unit.className = "font-numeric mt-0.5 text-xs font-semibold text-[#047857]";
        unit.textContent = formatVnd(item.price);
        info.appendChild(title);
        info.appendChild(unit);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className =
          "no-print shrink-0 rounded px-2 py-1 text-xs font-semibold text-slate-500 transition-colors hover:bg-red-50 hover:text-red-700";
        removeBtn.setAttribute("aria-label", `Xóa ${item.name}`);
        removeBtn.textContent = "Xóa";
        removeBtn.addEventListener("click", () => {
          items.splice(index, 1);
          saveItems();
          render();
        });

        top.appendChild(info);
        top.appendChild(removeBtn);

        const bottom = document.createElement("div");
        bottom.className = "mt-2.5 flex items-center justify-between";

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
            items.splice(index, 1);
          }
          saveItems();
          render();
        });

        const qtyVal = document.createElement("span");
        qtyVal.className = "font-numeric w-8 text-center text-xs font-bold text-[#0A2540]";
        qtyVal.textContent = String(item.qty);

        const incBtn = document.createElement("button");
        incBtn.type = "button";
        incBtn.className = "flex h-8 w-8 items-center justify-center text-sm font-bold text-slate-700 hover:bg-slate-100";
        incBtn.setAttribute("aria-label", "Tăng số lượng");
        incBtn.textContent = "+";
        incBtn.addEventListener("click", () => {
          item.qty += 1;
          saveItems();
          render();
        });

        qtyWrap.appendChild(decBtn);
        qtyWrap.appendChild(qtyVal);
        qtyWrap.appendChild(incBtn);

        const lineTotal = document.createElement("span");
        lineTotal.className = "font-numeric text-sm font-bold text-[#0A2540]";
        lineTotal.textContent = formatVnd(item.price * item.qty);

        bottom.appendChild(qtyWrap);
        bottom.appendChild(lineTotal);

        row.appendChild(top);
        row.appendChild(bottom);
        listEl.appendChild(row);
      });
    }

    if (subtotalEl) subtotalEl.textContent = formatVnd(summary.subtotal);
    if (discountRowEl) {
      discountRowEl.classList.toggle("hidden", summary.discount <= 0);
      discountRowEl.classList.toggle("flex", summary.discount > 0);
    }
    if (discountEl) discountEl.textContent = `-${formatVnd(summary.discount)}`;
    if (totalEl) totalEl.textContent = formatVnd(summary.total);

    syncPrintPayment(summary);
    syncMailto();
  }

  function addItem(item, scrollToHub = false) {
    const existing = items.find((it) => it.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      items.push({
        id: item.id,
        category: item.category || "combo",
        name: item.name,
        price: Number(item.price || 0),
        qty: 1,
      });
    }
    saveItems();
    render();

    if (scrollToHub && sectionEl) {
      sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
      if (feeCardEl) {
        feeCardEl.classList.remove("is-highlighted");
        void feeCardEl.offsetWidth;
        feeCardEl.classList.add("is-highlighted");
      }
      toastApi.show(`Đã chọn "${item.name}" vào bảng báo phí`);
    } else {
      toastApi.show(`Đã thêm "${item.name}" vào bảng báo phí`, true);
    }
  }

  if (quickAddBtn && quickSelectEl) {
    quickAddBtn.addEventListener("click", () => {
      const id = quickSelectEl.value;
      const found = QUICK_CATALOG_ITEMS[id];
      if (!found) return;
      addItem(found, false);
      quickSelectEl.value = "";
    });
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const presetId = btn.getAttribute("data-quote-preset");
      const found = QUICK_CATALOG_ITEMS[presetId];
      if (found) addItem(found, false);
    });
  });

  if (copyStkBtn) {
    copyStkBtn.addEventListener("click", async () => {
      const ok = await copyTextToClipboard(SIGNTAX_CONFIG.bankAccount);
      toastApi.show(
        ok
          ? `Đã sao chép STK ACB: ${SIGNTAX_CONFIG.bankAccount}`
          : `STK ACB: ${SIGNTAX_CONFIG.bankAccount}`
      );
    });
  }

  if (copyZaloBtn) {
    copyZaloBtn.addEventListener("click", async () => {
      const ok = await copyTextToClipboard(buildPlainText());
      toastApi.show(
        ok
          ? "Đã sao chép bảng báo phí để dán gửi Zalo!"
          : "Không thể sao chép tự động, bạn vui lòng dùng nút Gửi Email."
      );
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      syncPrintPayment(computeSummary());
      window.print();
    });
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

  function showFeedback(variant, title, message, includeActions = false, paymentInfo = null) {
    if (!feedbackEl) return;
    feedbackEl.classList.remove(
      "hidden",
      "border-emerald-200",
      "bg-emerald-50",
      "text-emerald-900",
      "border-sky-200",
      "bg-sky-50",
      "text-[#0A2540]",
      "border-red-200",
      "bg-red-50",
      "text-red-900"
    );

    if (variant === "success") {
      feedbackEl.classList.add("border-emerald-200", "bg-emerald-50", "text-emerald-900");
    } else if (variant === "error") {
      feedbackEl.classList.add("border-red-200", "bg-red-50", "text-red-900");
    } else {
      feedbackEl.classList.add("border-sky-200", "bg-sky-50", "text-[#0A2540]");
    }

    feedbackEl.innerHTML = "";
    const p1 = document.createElement("p");
    p1.className = "font-semibold";
    p1.textContent = title;
    const p2 = document.createElement("p");
    p2.className = "mt-1 leading-relaxed";
    p2.textContent = message;
    feedbackEl.appendChild(p1);
    feedbackEl.appendChild(p2);

    if (paymentInfo && paymentInfo.total > 0) {
      const qrBox = document.createElement("div");
      qrBox.className =
        "mt-3 grid grid-cols-1 items-center gap-3 rounded-xl border border-emerald-200 bg-white p-3 text-xs text-[#0A2540] sm:grid-cols-[124px_1fr]";

      const qrImgWrap = document.createElement("div");
      qrImgWrap.className = "mx-auto flex flex-col items-center rounded-lg border border-slate-200 bg-white p-1.5";
      const qrImg = document.createElement("img");
      qrImg.src = buildVietQrUrl(paymentInfo.total, paymentInfo.note);
      qrImg.alt = `Mã VietQR thanh toán ACB ${SIGNTAX_CONFIG.bankAccount}`;
      qrImg.width = 112;
      qrImg.height = 112;
      qrImg.className = "h-[112px] w-[112px] object-contain";
      qrImg.addEventListener("error", () => {
        qrImgWrap.classList.add("hidden");
        qrBox.classList.remove("sm:grid-cols-[124px_1fr]");
      });
      const qrCap = document.createElement("span");
      qrCap.className = "mt-1 text-[10px] font-bold text-slate-600";
      qrCap.textContent = "VietQR · ACB";
      qrImgWrap.appendChild(qrImg);
      qrImgWrap.appendChild(qrCap);

      const details = document.createElement("div");
      details.className = "min-w-0 space-y-1";

      const hdr = document.createElement("p");
      hdr.className = "text-[11px] font-bold uppercase tracking-wider text-[#047857]";
      hdr.textContent = "Chuyển khoản nhanh để kích hoạt ngay";
      details.appendChild(hdr);

      const mkLine = (label, value, valueClass = "font-bold text-[#0A2540]") => {
        const line = document.createElement("p");
        const k = document.createElement("span");
        k.className = "text-slate-500";
        k.textContent = `${label}: `;
        const v = document.createElement("span");
        v.className = valueClass;
        v.textContent = value;
        line.appendChild(k);
        line.appendChild(v);
        return line;
      };

      details.appendChild(mkLine("Thụ hưởng", SIGNTAX_CONFIG.legalName));
      details.appendChild(mkLine("STK ACB", SIGNTAX_CONFIG.bankAccount, "font-numeric font-extrabold text-[#047857]"));
      details.appendChild(mkLine("Số tiền", formatVnd(paymentInfo.total), "font-numeric font-extrabold text-[#0A2540]"));
      details.appendChild(mkLine("Nội dung CK", paymentInfo.note, "font-numeric font-semibold text-[#0A2540] break-words"));

      const btnRow = document.createElement("div");
      btnRow.className = "mt-2 flex flex-wrap gap-2 pt-1";

      const btnCopyStk = document.createElement("button");
      btnCopyStk.type = "button";
      btnCopyStk.className =
        "min-h-[34px] rounded-lg border border-slate-300 bg-[#F7F9FC] px-3 text-[11px] font-bold text-[#0A2540] transition-colors hover:border-[#047857] hover:text-[#047857]";
      btnCopyStk.textContent = "Sao chép STK";
      btnCopyStk.addEventListener("click", async () => {
        const ok = await copyTextToClipboard(SIGNTAX_CONFIG.bankAccount);
        toastApi.show(ok ? `Đã sao chép STK ACB: ${SIGNTAX_CONFIG.bankAccount}` : `STK ACB: ${SIGNTAX_CONFIG.bankAccount}`);
      });

      const btnCopyNote = document.createElement("button");
      btnCopyNote.type = "button";
      btnCopyNote.className =
        "min-h-[34px] rounded-lg border border-slate-300 bg-[#F7F9FC] px-3 text-[11px] font-bold text-[#0A2540] transition-colors hover:border-[#0369A1] hover:text-[#0369A1]";
      btnCopyNote.textContent = "Sao chép nội dung CK";
      btnCopyNote.addEventListener("click", async () => {
        const ok = await copyTextToClipboard(paymentInfo.note);
        toastApi.show(ok ? "Đã sao chép nội dung chuyển khoản!" : paymentInfo.note);
      });

      btnRow.appendChild(btnCopyStk);
      btnRow.appendChild(btnCopyNote);
      details.appendChild(btnRow);

      qrBox.appendChild(qrImgWrap);
      qrBox.appendChild(details);
      feedbackEl.appendChild(qrBox);
    }

    if (includeActions) {
      const actionsRow = document.createElement("div");
      actionsRow.className = "mt-3 flex flex-wrap gap-2.5";

      const mailLink = document.createElement("a");
      mailLink.href = buildMailtoHref();
      mailLink.className =
        "inline-flex min-h-[40px] items-center rounded-lg bg-[#047857] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065F46]";
      mailLink.textContent = "Mở ứng dụng Mail gửi ngay";
      actionsRow.appendChild(mailLink);

      const zaloLink = document.createElement("a");
      zaloLink.href = SIGNTAX_CONFIG.zaloUrl;
      zaloLink.target = "_blank";
      zaloLink.rel = "noopener noreferrer";
      zaloLink.className =
        "inline-flex min-h-[40px] items-center rounded-lg border border-current/25 bg-white px-4 py-2 text-xs font-semibold text-[#0A2540] hover:bg-slate-50";
      zaloLink.textContent = "Gửi qua Zalo SignTax";
      actionsRow.appendChild(zaloLink);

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

  [nameInput, phoneInput, emailInput, mstInput, companyInput, noteInput].forEach((field) => {
    if (!field) return;
    field.addEventListener("input", () => {
      syncPrintPayment(computeSummary());
      syncMailto();
      if (field === nameInput && nameInput.value.trim().length >= 2) setFieldError(nameInput, errorName, "");
      if (field === phoneInput && isValidVietnamPhone(phoneInput.value)) setFieldError(phoneInput, errorPhone, "");
      if (field === emailInput && isValidEmail(emailInput.value)) setFieldError(emailInput, errorEmail, "");
    });
  });

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (botcheckInput && botcheckInput.checked) return;
      if (!validateForm()) return;

      const data = getFormData();
      const summary = computeSummary();
      const refCode = `ST-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      syncMailto();

      const hasKey =
        SIGNTAX_CONFIG.web3formsAccessKey &&
        SIGNTAX_CONFIG.web3formsAccessKey !== "YOUR_ACCESS_KEY";

      if (!hasKey) {
        showFeedback(
          "info",
          `Đã lập phiếu báo phí mã ${refCode}${items.length > 0 ? ` (${formatVnd(summary.total)})` : ""}`,
          `Sau khi gắn mã Web3Forms miễn phí vào app.js, yêu cầu sẽ tự gửi thẳng về ${SIGNTAX_CONFIG.email}. Hiện tại bạn có thể bấm gửi qua Mail hoặc Zalo bên dưới để nhận báo giá & xuất hóa đơn điện tử trong 10 phút.`,
          true
        );
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = "Đang gửi yêu cầu báo phí...";

      try {
        const res = await fetch(SIGNTAX_CONFIG.web3formsEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: SIGNTAX_CONFIG.web3formsAccessKey,
            subject: `[SignTax] Yêu cầu báo phí ${refCode} từ ${data.name} (${data.phone})`,
            from_name: `${SIGNTAX_CONFIG.brandName} Website`,
            replyto: data.email || SIGNTAX_CONFIG.email,
            "Mã tham chiếu": refCode,
            "Họ và tên": data.name,
            "Số điện thoại": data.phone,
            Email: data.email || "Không cung cấp",
            "Mã số thuế": data.mst || "Chưa cung cấp",
            "Tên đơn vị": data.company || "Chưa cung cấp",
            "Chi tiết báo phí": buildPlainText(refCode),
            botcheck: false,
          }),
        });

        const result = await res.json();
        if (res.ok && result.success) {
          const paymentInfo =
            summary.total > 0
              ? {
                  total: summary.total,
                  note: buildTransferNote(refCode, data),
                }
              : null;
          showFeedback(
            "success",
            `Đã tiếp nhận yêu cầu báo phí! Mã: ${refCode}`,
            paymentInfo
              ? `SignTax sẽ gửi bảng báo giá chính thức qua Zalo/Email trong 10 phút. Bạn có thể quét mã VietQR bên dưới để thanh toán nhanh và kích hoạt dịch vụ ngay.`
              : `SignTax sẽ gửi bảng báo giá chính thức qua Zalo/Email trong 10 phút để quý khách xác nhận và kích hoạt dịch vụ ngay.`,
            false,
            paymentInfo
          );
          form.reset();
          items = [];
          saveItems();
          render();
        } else {
          throw new Error(result.message || "Lỗi kết nối máy chủ gửi email.");
        }
      } catch (_err) {
        showFeedback(
          "error",
          "Chưa thể gửi trực tiếp do gián đoạn mạng",
          `Bạn vui lòng bấm gửi qua ứng dụng Mail tới ${SIGNTAX_CONFIG.email} hoặc gọi Hotline ${SIGNTAX_CONFIG.hotlineDisplay} để được hỗ trợ ngay.`,
          true
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = "Nhận báo giá chính thức";
      }
    });
  }

  render();

  // Support deep-links from dedicated SEO sub-pages (e.g. ./?add=combo-26#bao-gia)
  try {
    const params = new URLSearchParams(window.location.search);
    const addId = params.get("add");
    if (addId && QUICK_CATALOG_ITEMS[addId]) {
      const targetItem = QUICK_CATALOG_ITEMS[addId];
      addItem(targetItem, false);
      params.delete("add");
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ""}${window.location.hash}`;
      window.history.replaceState({}, "", nextUrl);
      if (feeCardEl) {
        feeCardEl.classList.remove("is-highlighted");
        void feeCardEl.offsetWidth;
        feeCardEl.classList.add("is-highlighted");
      }
      toastApi.show(`Đã chọn "${targetItem.name}" vào bảng báo phí`);
    }
  } catch (_err) {
    // Ignore malformed query strings
  }

  return { addItem };
}

function initSegmentRecommender(quoteHubApi) {
  const root = document.getElementById("segment-recommender");
  if (!root) return;

  const segBtns = Array.from(root.querySelectorAll("[data-segment-btn]"));
  const kickerEl = document.getElementById("rec-kicker");
  const titleEl = document.getElementById("rec-title");
  const descEl = document.getElementById("rec-desc");
  const priceEl = document.getElementById("rec-price");
  const addBtn = document.getElementById("rec-add-btn");
  const altBtn = document.getElementById("rec-alt-btn");

  let activeKey = "dn-moi";

  const applySegment = (key) => {
    const seg = SEGMENT_RECOMMENDATIONS[key];
    if (!seg) return;
    const primaryItem = QUICK_CATALOG_ITEMS[seg.primaryId];
    const altItem = QUICK_CATALOG_ITEMS[seg.altId];
    if (!primaryItem) return;

    activeKey = key;
    segBtns.forEach((btn) => {
      const selected = btn.getAttribute("data-segment-btn") === key;
      btn.setAttribute("aria-selected", String(selected));
      btn.classList.toggle("border-[#0A2540]", selected);
      btn.classList.toggle("bg-[#0A2540]", selected);
      btn.classList.toggle("font-bold", selected);
      btn.classList.toggle("text-white", selected);
      btn.classList.toggle("border-slate-300", !selected);
      btn.classList.toggle("bg-white", !selected);
      btn.classList.toggle("font-semibold", !selected);
      btn.classList.toggle("text-slate-700", !selected);
    });

    if (kickerEl) kickerEl.textContent = seg.kicker;
    if (titleEl) titleEl.textContent = seg.title;
    if (descEl) descEl.textContent = seg.desc;
    if (priceEl) priceEl.textContent = formatVnd(primaryItem.price);
    if (altBtn) {
      if (altItem) {
        altBtn.textContent = seg.altLabel;
        altBtn.classList.remove("hidden");
      } else {
        altBtn.classList.add("hidden");
      }
    }
  };

  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-segment-btn");
      if (key) applySegment(key);
    });
  });

  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const seg = SEGMENT_RECOMMENDATIONS[activeKey];
      const item = seg ? QUICK_CATALOG_ITEMS[seg.primaryId] : null;
      if (item) quoteHubApi.addItem(item, false);
    });
  }

  if (altBtn) {
    altBtn.addEventListener("click", () => {
      const seg = SEGMENT_RECOMMENDATIONS[activeKey];
      const item = seg ? QUICK_CATALOG_ITEMS[seg.altId] : null;
      if (item) quoteHubApi.addItem(item, false);
    });
  }

  applySegment(activeKey);
}

function initCatalogPickButtons(quoteHubApi) {
  document.querySelectorAll("[data-pick-item]").forEach((btn) => {
    btn.addEventListener("click", () => {
      quoteHubApi.addItem(
        {
          id: btn.getAttribute("data-item-id"),
          category: btn.getAttribute("data-item-category") || "combo",
          name: btn.getAttribute("data-item-name") || "Gói dịch vụ SignTax",
          price: Number(btn.getAttribute("data-item-price") || 0),
        },
        true
      );
    });
  });
}

/* ==========================================================================
   7. Accessible FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const items = Array.from(document.querySelectorAll(".faq-item"));
  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const next = item.getAttribute("data-open") !== "true";
      items.forEach((other) => {
        if (other !== item) {
          other.setAttribute("data-open", "false");
          const otherTrigger = other.querySelector(".faq-trigger");
          if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
        }
      });
      item.setAttribute("data-open", String(next));
      trigger.setAttribute("aria-expanded", String(next));
    });
  });
}

/* ==========================================================================
   8. Scroll Reveal (IntersectionObserver, compositor-only)
   ========================================================================== */
function initScrollReveal() {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = Array.from(document.querySelectorAll(".reveal-on-scroll"));
  if (prefersReduced || !("IntersectionObserver" in window) || targets.length === 0) return;

  document.documentElement.classList.add("js-enabled");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   9. Support Applications Popup Modal
   ========================================================================== */
function isSafeHttpUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || ""), window.location.origin);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch (_err) {
    return false;
  }
}

function initSupportAppsModal() {
  const openBtn = document.getElementById("open-support-apps-btn");
  const modal = document.getElementById("support-apps-modal");
  const backdrop = document.getElementById("support-apps-backdrop");
  const closeBtn = document.getElementById("close-support-apps-btn");
  const doneBtn = document.getElementById("done-support-apps-btn");
  const listEl = document.getElementById("support-apps-list");

  if (!openBtn || !modal || !listEl) return;

  // Render configured links safely via DOM APIs (zero innerHTML)
  listEl.textContent = "";
  SUPPORT_APP_LINKS.forEach((app) => {
    const safeUrl = isSafeHttpUrl(app.url) ? app.url : null;

    const li = document.createElement("li");
    li.className = "flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4";

    const info = document.createElement("div");
    info.className = "min-w-0 flex-1";

    const title = document.createElement("p");
    title.className = "text-sm font-bold text-[#0A2540]";
    title.textContent = app.name;
    info.appendChild(title);

    if (app.desc) {
      const desc = document.createElement("p");
      desc.className = "mt-0.5 text-xs leading-relaxed text-slate-600";
      desc.textContent = app.desc;
      info.appendChild(desc);
    }

    li.appendChild(info);

    if (safeUrl) {
      const link = document.createElement("a");
      link.href = safeUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className =
        "inline-flex min-h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-[#0369A1]/25 bg-[#F7F9FC] px-3.5 text-xs font-bold text-[#0369A1] transition-colors hover:border-[#0369A1] hover:bg-[#0369A1] hover:text-white sm:self-center";
      link.textContent = `${app.actionLabel || "Tải về"} →`;
      li.appendChild(link);
    }

    listEl.appendChild(li);
  });

  let lastTrigger = null;

  const openModal = () => {
    lastTrigger = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  openBtn.addEventListener("click", openModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (doneBtn) doneBtn.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

/* ==========================================================================
   10. Seasonal Effects: Noel (to 31/12/2026) -> New Year 2027 (01/01 - 31/01/2027)
   Supports ?season=2027 or ?season=noel preview query params.
   ========================================================================== */
function detectActiveSeason() {
  try {
    const qs = new URLSearchParams(window.location.search).get("season");
    if (qs === "2027") return "2027";
    if (qs === "noel") return "noel";
    if (qs === "off") return null;
  } catch (_err) {
    // Ignore query parse issues
  }

  const now = Date.now();
  const noelEnd = Date.parse(SIGNTAX_CONFIG.noelExpiryIso);
  const nyStart = Date.parse(SIGNTAX_CONFIG.newYearStartIso);
  const nyEnd = Date.parse(SIGNTAX_CONFIG.newYearExpiryIso);

  if (Number.isFinite(noelEnd) && now <= noelEnd) return "noel";
  if (Number.isFinite(nyStart) && Number.isFinite(nyEnd) && now >= nyStart && now <= nyEnd) {
    return "2027";
  }
  return null;
}

function getSeasonToggleIcon(season) {
  if (season === "2027") {
    return `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.1 6.2L20.5 10l-6.4 1.8L12 18l-2.1-6.2L3.5 10l6.4-1.8L12 2z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" /></svg>`;
  }
  return `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" /><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5" /></svg>`;
}

function initNoelEffects(toastApi) {
  const lightsBar = document.getElementById("noel-lights-bar");
  const nyBanner = document.getElementById("newyear-banner");
  const canvas = document.getElementById("snowfall-canvas");
  const toggleBtn = document.getElementById("noel-toggle-btn");

  const defaultSeason = detectActiveSeason();

  if (!defaultSeason) {
    if (lightsBar) lightsBar.classList.add("hidden");
    if (nyBanner) {
      nyBanner.classList.add("hidden");
      nyBanner.classList.remove("flex");
    }
    if (canvas) canvas.classList.add("hidden");
    if (toggleBtn) toggleBtn.classList.add("hidden");
    return;
  }

  const now = Date.now();
  const noelEnd = Date.parse(SIGNTAX_CONFIG.noelExpiryIso);
  const canPreview2027 = Number.isFinite(noelEnd) && now <= noelEnd;
  const modes = canPreview2027 ? ["noel", "2027", "off"] : ["2027", "off"];

  let currentMode = defaultSeason;
  try {
    const forced = new URLSearchParams(window.location.search).get("season");
    if (forced === "2027" || forced === "noel" || forced === "off") {
      currentMode = forced;
    } else {
      const saved = localStorage.getItem(SIGNTAX_CONFIG.seasonModeKey);
      if (saved && modes.includes(saved)) {
        currentMode = saved;
      } else if (localStorage.getItem(SIGNTAX_CONFIG.noelDisabledKey) === "1" && defaultSeason === "noel") {
        currentMode = "off";
      } else if (localStorage.getItem(SIGNTAX_CONFIG.seasonDisabledKey) === "1" && defaultSeason === "2027") {
        currentMode = "off";
      }
    }
  } catch (_err) {
    currentMode = defaultSeason;
  }

  const lightsCtrl = canPreview2027 ? initNoelLights() : null;
  const snowCtrl = canPreview2027 ? initNoelSnowfall(() => currentMode === "noel") : null;
  const fireworksCtrl = initNewYearFireworks(() => currentMode === "2027");

  const applyMode = (mode, announce = false) => {
    currentMode = mode;

    // Stop inactive animations first so frames never overlap
    if (snowCtrl && mode !== "noel") snowCtrl.stop();
    if (fireworksCtrl && mode !== "2027") fireworksCtrl.stop();

    if (lightsBar) {
      const showLights = mode === "noel";
      lightsBar.classList.toggle("hidden", !showLights);
      if (showLights && lightsCtrl) lightsCtrl.rebuild();
    }

    if (nyBanner) {
      const showNy = mode === "2027";
      nyBanner.classList.toggle("hidden", !showNy);
      nyBanner.classList.toggle("flex", showNy);
    }

    if (canvas) {
      canvas.classList.toggle("hidden", mode === "off");
    }

    if (mode === "noel" && snowCtrl) snowCtrl.start();
    if (mode === "2027" && fireworksCtrl) fireworksCtrl.start();

    if (toggleBtn) {
      const active = mode !== "off";
      toggleBtn.classList.remove("hidden");
      toggleBtn.classList.add("inline-flex");
      toggleBtn.setAttribute("data-season", mode === "2027" ? "2027" : "noel");
      toggleBtn.setAttribute("aria-pressed", String(active));
      toggleBtn.innerHTML = getSeasonToggleIcon(mode === "2027" ? "2027" : "noel");

      const nextMode = modes[(modes.indexOf(mode) + 1) % modes.length];
      const labelMap = {
        noel: "Chuyển sang hiệu ứng Noel",
        "2027": "Xem trước hiệu ứng Năm mới 2027",
        off: "Tắt hiệu ứng theo mùa",
      };
      const label = labelMap[nextMode] || "Chuyển hiệu ứng theo mùa";
      toggleBtn.setAttribute("aria-label", label);
      toggleBtn.setAttribute("title", label);
    }

    if (announce && toastApi && typeof toastApi.show === "function") {
      if (mode === "2027") toastApi.show("Đang bật hiệu ứng Năm mới 2027");
      else if (mode === "noel") toastApi.show("Đang bật hiệu ứng Noel");
      else toastApi.show("Đã tắt hiệu ứng theo mùa");
    }
  };

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const idx = modes.indexOf(currentMode);
      const nextMode = modes[(idx + 1) % modes.length];
      try {
        localStorage.setItem(SIGNTAX_CONFIG.seasonModeKey, nextMode);
      } catch (_err) {
        // Ignore storage errors
      }
      applyMode(nextMode, true);
    });
  }

  applyMode(currentMode, false);
}

function initNoelLights() {
  const bar = document.getElementById("noel-lights-bar");
  if (!bar) return null;

  const colors = ["gold", "ruby", "emerald", "cyan"];
  const drops = [6, 9, 11, 9, 6]; // Mirrors the gentle SVG wire scallop curve

  const buildLights = () => {
    const width = bar.clientWidth || window.innerWidth;
    if (width <= 0) return;
    const spacing = width < 640 ? 38 : 48;
    const count = Math.max(8, Math.floor(width / spacing));

    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const bulb = document.createElement("span");
      const color = colors[i % colors.length];
      bulb.className = `noel-bulb noel-bulb--${color}`;
      bulb.style.setProperty("--drop", `${drops[i % drops.length]}px`);
      bulb.style.setProperty("--twinkle-dur", `${(1.8 + (i % 4) * 0.35).toFixed(2)}s`);
      bulb.style.setProperty("--twinkle-delay", `${((i % 5) * 0.28).toFixed(2)}s`);
      frag.appendChild(bulb);
    }
    bar.textContent = "";
    bar.appendChild(frag);
  };

  buildLights();
  let resizeTimer = null;
  window.addEventListener(
    "resize",
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(buildLights, 180);
    },
    { passive: true }
  );

  return { rebuild: buildLights };
}

function initNoelSnowfall(isEnabledFn) {
  const canvas = document.getElementById("snowfall-canvas");
  if (!canvas || !canvas.getContext) return null;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return null;

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;
  let running = false;

  const createFlake = (randomY = true) => {
    const radius = 1.6 + Math.random() * 3.1;
    const isStar = radius > 3.5 && Math.random() > 0.45;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12,
      radius,
      speedY: 0.45 + Math.random() * 0.85,
      driftAmp: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.008 + Math.random() * 0.016,
      alpha: 0.45 + Math.random() * 0.45,
      isStar,
      rotation: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.02,
    };
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = width < 640 ? 34 : width < 1024 ? 50 : 68;
    if (flakes.length !== targetCount) {
      flakes = Array.from({ length: targetCount }, () => createFlake(true));
    }
  };

  const drawStarFlake = (f) => {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rotation);
    ctx.strokeStyle = `rgba(186, 230, 253, ${f.alpha})`;
    ctx.lineWidth = 1.1;
    ctx.lineCap = "round";
    for (let arm = 0; arm < 3; arm += 1) {
      ctx.beginPath();
      ctx.moveTo(-f.radius * 1.15, 0);
      ctx.lineTo(f.radius * 1.15, 0);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, f.alpha + 0.15)})`;
    ctx.beginPath();
    ctx.arc(0, 0, f.radius * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const tick = () => {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < flakes.length; i += 1) {
      const f = flakes[i];
      f.phase += f.phaseSpeed;
      f.y += f.speedY;
      f.x += Math.sin(f.phase) * f.driftAmp;
      f.rotation += f.rotSpeed;

      if (f.y > height + 14) {
        flakes[i] = createFlake(false);
        continue;
      }
      if (f.x < -12) f.x = width + 10;
      else if (f.x > width + 12) f.x = -10;

      if (f.isStar) {
        drawStarFlake(f);
      } else {
        // Soft ice-blue rim so flakes remain visible on both dark navy & white backgrounds
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
        ctx.lineWidth = 0.7;
        ctx.strokeStyle = `rgba(125, 211, 252, ${f.alpha * 0.58})`;
        ctx.stroke();
      }
    }

    rafId = window.requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    rafId = null;
    ctx.clearRect(0, 0, width, height);
  };

  const start = () => {
    if (running || document.hidden) return;
    if (!isEnabledFn()) return;
    resize();
    running = true;
    tick();
  };

  let resizeTimer = null;
  window.addEventListener(
    "resize",
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (running) resize();
      }, 150);
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else if (isEnabledFn()) {
      start();
    }
  });

  return { start, stop };
}

function initNewYearFireworks(isEnabledFn) {
  const canvas = document.getElementById("snowfall-canvas");
  if (!canvas || !canvas.getContext) return null;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return null;

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const palettes = [
    ["#F5C451", "#FFE08A", "#D49A1A"], // Royal Gold
    ["#10B981", "#6EE7B7", "#F5C451"], // Emerald + Gold
    ["#38BDF8", "#BAE6FD", "#F5C451"], // Ocean Cyan + Gold
    ["#FB7185", "#FDA4AF", "#FFE08A"], // Ruby Rose + Gold
  ];

  let width = 0;
  let height = 0;
  let sparks = [];
  let confetti = [];
  let rafId = null;
  let launchTimer = null;
  let running = false;

  const createConfetti = (randomY = true) => {
    const colorSet = palettes[Math.floor(Math.random() * palettes.length)];
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -14,
      w: 3 + Math.random() * 4,
      h: 2 + Math.random() * 2.5,
      vy: 0.45 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.4,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.05,
      color: colorSet[0],
      alpha: 0.42 + Math.random() * 0.35,
    };
  };

  const spawnBurst = (cx, cy) => {
    const colors = palettes[Math.floor(Math.random() * palettes.length)];
    const count = width < 640 ? 18 : 26;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.2 + Math.random() * 2.4;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.014 + Math.random() * 0.012,
        radius: 1.5 + Math.random() * 1.4,
        color: colors[i % colors.length],
      });
    }
    if (sparks.length > 160) sparks = sparks.slice(-160);
  };

  const scheduleBurst = () => {
    if (!running) return;
    // Keep bursts softly near left/right/upper margins so center text stays easy to read
    const sideLeft = Math.random() > 0.5;
    const cx = sideLeft
      ? width * (0.08 + Math.random() * 0.22)
      : width * (0.7 + Math.random() * 0.22);
    const cy = height * (0.12 + Math.random() * 0.26);
    spawnBurst(cx, cy);
    const nextMs = 1500 + Math.random() * 1700;
    launchTimer = window.setTimeout(scheduleBurst, nextMs);
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = width < 640 ? 18 : 30;
    if (confetti.length !== target) {
      confetti = Array.from({ length: target }, () => createConfetti(true));
    }
  };

  const tick = () => {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    // Draw subtle falling golden confetti sparkles
    for (let i = 0; i < confetti.length; i += 1) {
      const c = confetti[i];
      c.phase += 0.02;
      c.y += c.vy;
      c.x += c.vx + Math.sin(c.phase) * 0.25;
      c.rot += c.vrot;
      if (c.y > height + 16) {
        confetti[i] = createConfetti(false);
        continue;
      }
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.globalAlpha = c.alpha;
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }

    // Draw firework burst sparks
    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const s = sparks[i];
      s.vx *= 0.975;
      s.vy = s.vy * 0.975 + 0.04;
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = s.life * 0.9;
      ctx.fillStyle = s.color;
      ctx.shadowColor = s.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius * s.life + 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    rafId = window.requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    if (launchTimer !== null) window.clearTimeout(launchTimer);
    rafId = null;
    launchTimer = null;
    sparks = [];
    ctx.clearRect(0, 0, width, height);
  };

  const start = () => {
    if (running || document.hidden) return;
    if (!isEnabledFn()) return;
    resize();
    running = true;
    // Kick off a gentle opening burst on both top corners
    spawnBurst(width * 0.16, height * 0.22);
    spawnBurst(width * 0.84, height * 0.19);
    launchTimer = window.setTimeout(scheduleBurst, 1400);
    tick();
  };

  let resizeTimer = null;
  window.addEventListener(
    "resize",
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (running) resize();
      }, 150);
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else if (isEnabledFn()) {
      start();
    }
  });

  return { start, stop };
}

