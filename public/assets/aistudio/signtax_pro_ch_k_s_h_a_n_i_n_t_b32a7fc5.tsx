import React, { useState, useMemo, useEffect } from 'react';
import {
  ShieldCheck,
  FileText,
  Smartphone,
  Usb,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  Calculator,
  Search,
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  Layers,
  ArrowRight,
  Copy,
  Printer,
  Sparkles,
  Building2,
  Store,
  RefreshCw,
  AlertTriangle,
  Info,
  Check,
  MessageCircle,
  ExternalLink,
  HelpCircle,
  Laptop,
  Database,
  Headphones,
  FileCheck,
  BadgeCheck,
  Zap,
  Lock,
} from 'lucide-react';

// ============================================================================
// HẰNG SỐ & DỮ LIỆU SẢN PHẨM NĂM 2026 (GIÁ THAM KHẢO ĐÃ GỒM VAT 8%)
// ============================================================================

const PROVIDERS = [
  'Tư vấn gói tối ưu',
  'Viettel-CA / S-Invoice',
  'VNPT-CA / Invoice',
  'FPT-CA / eInvoice',
  'MISA eSign / meInvoice',
  'EasyCA / EasyInvoice',
];

const CKS_PRODUCTS = [
  // USB Token - Mua mới
  {
    id: 'usb-1y-new',
    category: 'cks',
    subType: 'USB Token',
    mode: 'new',
    years: 1,
    name: 'USB Token — Gói 1 Năm',
    shortDesc: 'Thiết bị USB Token bảo mật cao, tặng kèm chữ ký số công cộng chuẩn XAdES.',
    price: 1350000,
    badge: 'Linh hoạt',
    features: [
      'Cấp mới USB Token chuyên dụng',
      'Thời hạn chứng thư 12 tháng',
      'Ký thuế, BHXH, Hải quan, HĐĐT',
      'Hỗ trợ cài đặt qua UltraViewer',
    ],
  },
  {
    id: 'usb-2y-new',
    category: 'cks',
    subType: 'USB Token',
    mode: 'new',
    years: 2,
    name: 'USB Token — Gói 2 Năm',
    shortDesc: 'Cân bằng chi phí cho doanh nghiệp ổn định, tối ưu thủ tục gia hạn.',
    price: 2190000,
    badge: 'Tiết kiệm',
    features: [
      'Cấp mới USB Token chuyên dụng',
      'Thời hạn chứng thư 24 tháng',
      'Sẵn sàng chuẩn ký số XAdES',
      'Bảo hành thiết bị 24 tháng',
    ],
  },
  {
    id: 'usb-3y-new',
    category: 'cks',
    subType: 'USB Token',
    mode: 'new',
    years: 3,
    name: 'USB Token — Gói 3 Năm',
    shortDesc: 'Thời hạn tối đa theo NĐ 23/2025/NĐ-CP, chi phí mỗi năm thấp nhất.',
    price: 2690000,
    badge: 'Phổ biến nhất',
    popular: true,
    features: [
      'Cấp mới USB Token thế hệ mới',
      'Thời hạn tối đa 36 tháng (NĐ 23/2025)',
      'Ưu tiên hỗ trợ kỹ thuật 24/7',
      'Miễn phí cập nhật thông tin GPKD',
    ],
  },
  // USB Token - Gia hạn
  {
    id: 'usb-1y-renew',
    category: 'cks',
    subType: 'USB Token',
    mode: 'renew',
    years: 1,
    name: 'Gia hạn USB Token — 1 Năm',
    shortDesc: 'Gia hạn trực tiếp trên USB Token cũ đang sử dụng, cộng dồn ngày còn lại.',
    price: 1050000,
    badge: 'Gia hạn nhanh',
    features: [
      'Không cần mua mới thiết bị USB',
      'Cộng dồn thời hạn cũ (tối đa 36T)',
      'Cập nhật ngay lên chuẩn XAdES',
      'Kích hoạt từ xa trong 30 phút',
    ],
  },
  {
    id: 'usb-2y-renew',
    category: 'cks',
    subType: 'USB Token',
    mode: 'renew',
    years: 2,
    name: 'Gia hạn USB Token — 2 Năm',
    shortDesc: 'Gia hạn tiết kiệm, tự động cập nhật chứng thư lên cổng Thuế & BHXH.',
    price: 1790000,
    badge: 'Tiết kiệm',
    features: [
      'Giữ nguyên thiết bị USB hiện có',
      'Tự động cập nhật cổng DVC Thuế',
      'Hỗ trợ xử lý lỗi Java/Signer',
      'Bảo hành hỗ trợ kỹ thuật 2 năm',
    ],
  },
  {
    id: 'usb-3y-renew',
    category: 'cks',
    subType: 'USB Token',
    mode: 'renew',
    years: 3,
    name: 'Gia hạn USB Token — 3 Năm',
    shortDesc: 'Mức giá gia hạn tốt nhất, an tâm kê khai và ký hóa đơn suốt 3 năm.',
    price: 2150000,
    badge: 'Tối ưu nhất',
    popular: true,
    features: [
      'Thời hạn tối đa 36 tháng',
      'Miễn phí đổi USB nếu hỏng chip',
      'Đồng bộ Thuế, BHXH, Hải quan',
      'Ưu tiên hỗ trợ mùa quyết toán',
    ],
  },
  // Remote Signing - Mua mới
  {
    id: 'rs-1y-new',
    category: 'cks',
    subType: 'Remote Signing',
    mode: 'new',
    years: 1,
    name: 'Remote Signing — Gói 1 Năm',
    shortDesc: 'Ký số từ xa qua App di động, không cần cắm USB, giá trị pháp lý tương đương.',
    price: 950000,
    badge: 'Không cần USB',
    features: [
      'Xác thực ký nhanh trên iOS / Android',
      'Pháp lý ngang USB Token (NĐ 23/2025)',
      'Không lo mất, quên, hỏng thiết bị',
      'Phù hợp sếp hay đi công tác',
    ],
  },
  {
    id: 'rs-2y-new',
    category: 'cks',
    subType: 'Remote Signing',
    mode: 'new',
    years: 2,
    name: 'Remote Signing — Gói 2 Năm',
    shortDesc: 'Ký hóa đơn điện tử mọi lúc mọi nơi, phân quyền duyệt ký thông minh.',
    price: 1490000,
    badge: 'Linh hoạt',
    features: [
      'Phân quyền ký nhiều nhân sự',
      'Chuẩn ký XAdES mới nhất 2026',
      'Kết nối API phần mềm kế toán',
      'Hỗ trợ 24/7 qua Zalo/Hotline',
    ],
  },
  {
    id: 'rs-3y-new',
    category: 'cks',
    subType: 'Remote Signing',
    mode: 'new',
    years: 3,
    name: 'Remote Signing — Gói 3 Năm',
    shortDesc: 'Giải pháp chuyển đổi số toàn diện, chi phí siêu tiết kiệm chỉ ~52k/tháng.',
    price: 1890000,
    badge: 'Khuyên dùng',
    popular: true,
    features: [
      'Thời hạn tối đa 36 tháng',
      'Không tốn phí mua thiết bị cứng',
      'Ký đồng loạt trên Web / App',
      'Cập nhật bảo mật tự động',
    ],
  },
  // Remote Signing - Gia hạn
  {
    id: 'rs-1y-renew',
    category: 'cks',
    subType: 'Remote Signing',
    mode: 'renew',
    years: 1,
    name: 'Gia hạn Remote Signing — 1 Năm',
    shortDesc: 'Gia hạn tức thì trên tài khoản eSign/CA cũ, không gián đoạn ký phát hành.',
    price: 790000,
    badge: 'Gia hạn nhanh',
    features: [
      'Kích hoạt online 100% qua eKYC',
      'Giữ nguyên lịch sử ký trên App',
      'Tương thích chuẩn XAdES 2026',
      'Không gián đoạn phát hành HĐĐT',
    ],
  },
  {
    id: 'rs-2y-renew',
    category: 'cks',
    subType: 'Remote Signing',
    mode: 'renew',
    years: 2,
    name: 'Gia hạn Remote Signing — 2 Năm',
    shortDesc: 'Gia hạn dài hạn cho doanh nghiệp & hộ kinh doanh dùng ký số di động.',
    price: 1250000,
    badge: 'Tiết kiệm',
    features: [
      'Cộng dồn thời gian sử dụng cũ',
      'Hỗ trợ cập nhật mẫu 01/ĐKTĐ',
      'Ký mọi lúc trên điện thoại',
      'Miễn phí hỗ trợ kỹ thuật',
    ],
  },
  {
    id: 'rs-3y-renew',
    category: 'cks',
    subType: 'Remote Signing',
    mode: 'renew',
    years: 3,
    name: 'Gia hạn Remote Signing — 3 Năm',
    shortDesc: 'Tiết kiệm tối đa cho 3 năm ký số không dây tiện lợi.',
    price: 1590000,
    badge: 'Giá tốt nhất',
    popular: true,
    features: [
      'Thời hạn tối đa 36 tháng',
      'Đảm bảo chuẩn an ninh eIDAS/VN',
      'Phân quyền đa người dùng',
      'Ưu tiên CSKH doanh nghiệp',
    ],
  },
];

const INVOICE_PRODUCTS = [
  {
    id: 'inv-300',
    category: 'invoice',
    qty: 300,
    name: 'Gói 300 Hóa đơn điện tử',
    price: 360000,
    note: 'Có thể phát sinh phí khởi tạo/mẫu riêng tùy chọn',
    unitPrice: '1.200đ / HĐ',
    features: [
      'Không giới hạn thời gian sử dụng',
      'Lưu trữ an toàn 10 năm trên Cloud',
      'Ký hiệu mẫu 2026: 1C26TST',
      'Chuẩn NĐ 254/2026/NĐ-CP',
    ],
  },
  {
    id: 'inv-500',
    category: 'invoice',
    qty: 500,
    name: 'Gói 500 Hóa đơn điện tử',
    price: 540000,
    note: 'Có thể phát sinh phí khởi tạo/mẫu riêng tùy chọn',
    unitPrice: '1.080đ / HĐ',
    features: [
      'Không giới hạn thời gian sử dụng',
      'Gửi hóa đơn tự động qua Email/Zalo',
      'Xuất XML/PDF chuẩn Thuế',
      'Hỗ trợ đăng ký 01/ĐKTĐ-HĐĐT',
    ],
  },
  {
    id: 'inv-1000',
    category: 'invoice',
    qty: 1000,
    name: 'Gói 1.000 Hóa đơn điện tử',
    price: 850000,
    badge: 'Phổ biến nhất',
    popular: true,
    note: 'Miễn phí khởi tạo & mẫu hóa đơn chuẩn',
    unitPrice: '850đ / HĐ',
    features: [
      'Miễn phí khởi tạo & đấu nối Thuế',
      'Thiết kế logo trên mẫu hóa đơn',
      'Tích hợp MISA, SmartPro, FAST',
      'Lưu trữ bảo mật 10 năm',
    ],
  },
  {
    id: 'inv-2000',
    category: 'invoice',
    qty: 2000,
    name: 'Gói 2.000 Hóa đơn điện tử',
    price: 1350000,
    note: 'Miễn phí khởi tạo & mẫu hóa đơn chuẩn',
    unitPrice: '675đ / HĐ',
    features: [
      'Miễn phí khởi tạo trọn gói',
      'Hỗ trợ lập HĐ điều chỉnh/thay thế',
      'Báo cáo bảng kê bán ra chuẩn HTKK',
      'Phân quyền nhiều kế toán viên',
    ],
  },
  {
    id: 'inv-5000',
    category: 'invoice',
    qty: 5000,
    name: 'Gói 5.000 Hóa đơn điện tử',
    price: 2390000,
    note: 'Miễn phí khởi tạo & hỗ trợ API cơ bản',
    unitPrice: '478đ / HĐ',
    features: [
      'Đơn giá siêu tiết kiệm',
      'Kết nối phần mềm bán hàng/ERP',
      'Gửi nhắc nợ khách hàng tự động',
      'Hỗ trợ kỹ thuật ưu tiên 24/7',
    ],
  },
  {
    id: 'inv-10000',
    category: 'invoice',
    qty: 10000,
    name: 'Gói 10.000 Hóa đơn điện tử',
    price: 4190000,
    badge: 'Doanh nghiệp lớn',
    note: 'Miễn phí khởi tạo, API & CSKH riêng',
    unitPrice: '419đ / HĐ',
    features: [
      'Hỗ trợ kết nối API không giới hạn',
      'Thiết kế mẫu hóa đơn song ngữ',
      'Lưu trữ dự phòng đa máy chủ',
      'Chuyên viên kỹ thuật riêng',
    ],
  },
];

const POS_PRODUCTS = [
  {
    id: 'pos-500',
    category: 'pos',
    qty: 500,
    name: 'POS-500 HĐ Máy tính tiền',
    price: 320000,
    unitPrice: '640đ / HĐ',
    badge: 'Không bắt buộc CKS',
    features: [
      'Mẫu ký hiệu chuẩn M1-26-...',
      'Phù hợp HKD mới bắt đầu (>1 tỷ/năm)',
      'In bill trực tiếp ra máy in nhiệt',
      'Chuyển dữ liệu tự động lên CQT',
    ],
  },
  {
    id: 'pos-1000',
    category: 'pos',
    qty: 1000,
    name: 'POS-1.000 HĐ Máy tính tiền',
    price: 550000,
    unitPrice: '550đ / HĐ',
    badge: 'Phổ biến nhất',
    popular: true,
    features: [
      'Không bắt buộc CKS (NĐ 254/2026)',
      'Tích hợp KiotViet, Sapo, POS365',
      'Xuất hóa đơn 1 chạm trên điện thoại',
      'Miễn phí hướng dẫn sử dụng',
    ],
  },
  {
    id: 'pos-3000',
    category: 'pos',
    qty: 3000,
    name: 'POS-3.000 HĐ Máy tính tiền',
    price: 1190000,
    unitPrice: '397đ / HĐ',
    badge: 'Tiết kiệm',
    features: [
      'Lý tưởng cho quán ăn, café, bán lẻ',
      'Phát hành nhanh giờ cao điểm',
      'Tra cứu lại hóa đơn qua mã QR',
      'Lưu trữ đám mây 10 năm',
    ],
  },
  {
    id: 'pos-10000',
    category: 'pos',
    qty: 10000,
    name: 'POS-10.000 HĐ Máy tính tiền',
    price: 2690000,
    unitPrice: '269đ / HĐ',
    badge: 'Chuỗi cửa hàng',
    features: [
      'Quản lý đa chi nhánh tập trung',
      'Phân quyền thu ngân chi tiết',
      'Kết nối API đa nền tảng bán hàng',
      'Hỗ trợ xử lý sự cố 24/7',
    ],
  },
];

const COMBO_PRODUCTS = [
  {
    id: 'combo-startup',
    category: 'combo',
    name: 'Khởi nghiệp tiết kiệm',
    subtitle: 'CKS USB Token 1 năm + 300 HĐĐT',
    price: 1550000,
    originalPrice: 1710000,
    saving: 160000,
    badge: 'DN mới thành lập',
    features: [
      'USB Token mới 12 tháng chuẩn XAdES',
      '300 Hóa đơn điện tử (1C26TST)',
      'Miễn phí đăng ký mẫu 01/ĐKTĐ-HĐĐT',
      'Hỗ trợ cài đặt & xuất HĐ đầu tiên',
    ],
  },
  {
    id: 'combo-standard',
    category: 'combo',
    name: 'Doanh nghiệp tiêu chuẩn',
    subtitle: 'CKS USB Token 3 năm + 1.000 HĐĐT',
    price: 2990000,
    originalPrice: 3540000,
    saving: 550000,
    badge: 'Phổ biến nhất',
    popular: true,
    features: [
      'USB Token mới 36 tháng (tối đa NĐ 23/2025)',
      '1.000 Hóa đơn điện tử (không hạn dùng)',
      'Miễn phí khởi tạo & thiết kế logo',
      'Đấu nối Thuế, BHXH & phần mềm kế toán',
    ],
  },
  {
    id: 'combo-digital',
    category: 'combo',
    name: 'Chuyển đổi số linh hoạt',
    subtitle: 'Remote Signing 3 năm + 2.000 HĐĐT',
    price: 2790000,
    originalPrice: 3240000,
    saving: 450000,
    badge: 'Ký không dây',
    features: [
      'Ký số từ xa 36 tháng trên điện thoại',
      '2.000 Hóa đơn điện tử chuẩn NĐ 254/2026',
      'Phân quyền ký duyệt đa nhân sự',
      'Tặng tài liệu hướng dẫn kế toán 2026',
    ],
  },
  {
    id: 'combo-hkd',
    category: 'combo',
    name: 'HKD Bán lẻ Toàn diện',
    subtitle: 'Remote Signing 1 năm + POS-1.000 HĐĐT',
    price: 1290000,
    originalPrice: 1500000,
    saving: 210000,
    badge: 'HKD > 1 tỷ/năm',
    features: [
      'Remote Signing 12 tháng kê khai thuế',
      '1.000 HĐĐT Máy tính tiền (M1-26-...)',
      'Hỗ trợ kết nối phần mềm bán hàng',
      'Cầm tay chỉ việc phát hành qua App',
    ],
  },
];

const DEMO_MST_DATA = {
  '0316933147': {
    taxCode: '0316933147',
    type: 'Doanh nghiệp (10 số)',
    name: 'CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ MNP VIỆT NAM (Dữ liệu mẫu)',
    address: 'Tầng 5, Tòa nhà Văn phòng Mẫu, Quận 1, TP. Hồ Chí Minh',
    taxOffice: 'Thuế cơ sở TP.HCM (Demo)',
    status: 'Đang hoạt động',
    statusTone: 'green',
    cksExpiry: '15/01/2027',
    cksState: 'Sắp hết hạn (còn 28 ngày)',
    cksWarning: true,
    suggestProductId: 'usb-3y-renew',
    suggestLabel: 'Gia hạn USB Token 3 năm',
  },
  '0100109106-001': {
    taxCode: '0100109106-001',
    type: 'Chi nhánh / Đơn vị phụ thuộc (10-3 số)',
    name: 'CHI NHÁNH TẠI TP.HCM — TẬP ĐOÀN MẪU ABC (Dữ liệu mẫu)',
    address: 'Số 123 Đường Mẫu, Quận 3, TP. Hồ Chí Minh',
    taxOffice: 'Thuế cơ sở TP.HCM (Demo)',
    status: 'Đang hoạt động',
    statusTone: 'green',
    cksExpiry: '20/08/2028',
    cksState: 'Đang hiệu lực (ổn định)',
    cksWarning: false,
    suggestProductId: 'rs-3y-renew',
    suggestLabel: 'Chuyển đổi Remote Signing 3 năm',
  },
  '079095001234': {
    taxCode: '079095001234',
    type: 'Hộ kinh doanh / Cá nhân (12 số CCCD — TT 86/2024)',
    name: 'HỘ KINH DOANH CỬA HÀNG BÁN LẺ MINH ANH (Dữ liệu mẫu)',
    address: 'Số 45 Đường Demo, TP. Thủ Đức, TP. Hồ Chí Minh',
    taxOffice: 'Đội Thuế liên phường (Demo)',
    status: 'Đang hoạt động (> 1 tỷ/năm)',
    statusTone: 'amber',
    cksExpiry: 'Chưa đăng ký CKS / Dùng HĐĐT MTT',
    cksState: 'Cần triển khai HĐĐT Máy tính tiền',
    cksWarning: true,
    suggestProductId: 'combo-hkd',
    suggestLabel: 'Combo HKD Bán lẻ Toàn diện',
  },
};

const FAQ_ITEMS = [
  {
    q: 'Nghị định 254/2026/NĐ-CP và Thông tư 91/2026/TT-BTC có điểm gì mới cần lưu ý?',
    a: 'Có hiệu lực từ ngày 01/07/2026 (hướng dẫn Luật Quản lý thuế số 108/2025/QH15), Nghị định 254/2026/NĐ-CP chuẩn hóa lại quy trình đăng ký, lập, chuyển dữ liệu hóa đơn điện tử, đặc biệt mở rộng phạm vi áp dụng HĐĐT khởi tạo từ máy tính tiền và làm rõ thời điểm lập hóa đơn đối với dịch vụ, thương mại điện tử.',
  },
  {
    q: 'Ký số từ xa (Remote Signing) có giá trị pháp lý ngang với USB Token không?',
    a: 'Có. Theo Luật Giao dịch điện tử 20/2023/QH15 và Nghị định 23/2025/NĐ-CP, chứng thư chữ ký số công cộng dưới dạng USB Token, ký số di động (SIM PKI) và ký số từ xa (Remote Signing) đều có giá trị pháp lý tương đương nhau khi giao dịch với cơ quan Thuế, BHXH, Hải quan và đối tác.',
  },
  {
    q: 'Chuẩn ký số XAdES theo Quyết định 1233/QĐ-CT triển khai khi nào?',
    a: 'Lộ trình nâng cấp chuẩn ký số hóa đơn điện tử từ XMLDSig sang XAdES được triển khai từ tháng 11/2026 và có giai đoạn chuyển tiếp kỹ thuật để doanh nghiệp, tổ chức cung cấp giải pháp đồng bộ dần. Toàn bộ gói giải pháp trên SignTax Pro đều sẵn sàng cập nhật chuẩn XAdES miễn phí.',
  },
  {
    q: 'Hộ kinh doanh dùng HĐĐT khởi tạo từ máy tính tiền có bắt buộc mua Chữ ký số không?',
    a: 'Theo Nghị định 254/2026/NĐ-CP, hóa đơn điện tử khởi tạo từ máy tính tiền (ký hiệu mẫu M1-26-...) đối với hộ/cá nhân kinh doanh có doanh thu trên 1 tỷ đồng/năm khi kết nối chuyển dữ liệu với cơ quan thuế KHÔNG bắt buộc phải có chữ ký số. Tuy nhiên, nếu hộ kinh doanh cần ký tờ khai thuế điện tử hoặc hợp đồng online thì nên dùng thêm Remote Signing 1 năm tiết kiệm.',
  },
  {
    q: 'Thuế GTGT 8% năm 2026 áp dụng như thế nào và cần lưu ý gì khi chuyển giao sang 2027?',
    a: 'Các mức giá tham khảo trên website SignTax Pro đang tạm tính theo mức thuế GTGT 8% áp dụng cho năm 2026 (nếu thuộc diện giảm thuế theo Nghị quyết hiện hành). Khi chuyển giao sang đầu năm 2027, nếu chính sách thuế GTGT quay về mức 10% hoặc có nghị quyết gia hạn mới, hóa đơn dịch vụ sẽ xuất theo đúng mức thuế suất có hiệu lực tại thời điểm lập hóa đơn.',
  },
  {
    q: 'Chứng thư chữ ký số công cộng có thời hạn tối đa bao lâu?',
    a: 'Theo Nghị định 23/2025/NĐ-CP, chứng thư chữ ký số công cộng cấp cho thuê bao (doanh nghiệp, tổ chức, hộ kinh doanh) có thời hạn tối đa là 03 năm (36 tháng). Khi gia hạn sớm trước ngày hết hạn, phần thời gian còn lại thường được cộng dồn nhưng tổng thời hạn chứng thư mới không vượt quá 36 tháng.',
  },
];

// ============================================================================
// HÀM TIỆN ÍCH
// ============================================================================

const formatVND = (num) => {
  return new Intl.NumberFormat('vi-VN').format(Math.round(num)) + 'đ';
};

const validateTaxCodeFormat = (raw) => {
  const cleaned = (raw || '').trim().replace(/\s+/g, '');
  if (/^\d{10}$/.test(cleaned)) {
    return { valid: true, formatted: cleaned, type: 'Doanh nghiệp / Tổ chức (10 số)' };
  }
  if (/^\d{10}-\d{3}$/.test(cleaned)) {
    return { valid: true, formatted: cleaned, type: 'Chi nhánh / Đơn vị phụ thuộc (10-3 số)' };
  }
  if (/^\d{13}$/.test(cleaned)) {
    const withDash = `${cleaned.slice(0, 10)}-${cleaned.slice(10)}`;
    return { valid: true, formatted: withDash, type: 'Chi nhánh / Đơn vị phụ thuộc (10-3 số)' };
  }
  if (/^\d{12}$/.test(cleaned)) {
    return { valid: true, formatted: cleaned, type: 'Hộ kinh doanh / Cá nhân (12 số CCCD)' };
  }
  return { valid: false, formatted: cleaned, type: 'Không đúng định dạng chuẩn' };
};

// ============================================================================
// COMPONENT CHÍNH
// ============================================================================

export default function App() {
  // Top announcement bar
  const [showTopBar, setShowTopBar] = useState(true);

  // Pricing tab & filters
  const [activeTab, setActiveTab] = useState('combo'); // 'cks' | 'invoice' | 'pos' | 'combo'
  const [cksMode, setCksMode] = useState('new'); // 'new' | 'renew'
  const [cksSubFilter, setCksSubFilter] = useState('all'); // 'all' | 'USB Token' | 'Remote Signing'
  const [selectedProviders, setSelectedProviders] = useState({});

  // Cart Drawer
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderForm, setOrderForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    taxCode: '',
    companyName: '',
    note: '',
  });
  const [orderSuccess, setOrderSuccess] = useState(null);

  // Consult Modal
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [consultForm, setConsultForm] = useState({
    name: '',
    phone: '',
    need: 'Mua mới Combo CKS + HĐĐT',
    note: '',
  });
  const [consultDone, setConsultDone] = useState(false);

  // Toast notification
  const [toast, setToast] = useState(null);

  // Combo Estimator State
  const [estTarget, setEstTarget] = useState('business'); // 'business' | 'hkd'
  const [estStatus, setEstStatus] = useState('new'); // 'new' | 'renew'
  const [estCksType, setEstCksType] = useState('usb'); // 'none' | 'usb' | 'rs'
  const [estCksYears, setEstCksYears] = useState(3);
  const [estInvoiceQty, setEstInvoiceQty] = useState(1000);
  const [estPosAddon, setEstPosAddon] = useState(false);
  const [estBhxh, setEstBhxh] = useState(false);
  const [estTncn, setEstTncn] = useState(false);

  // MST Lookup Demo State
  const [mstInput, setMstInput] = useState('0316933147');
  const [mstResult, setMstResult] = useState(null);
  const [mstError, setMstError] = useState('');

  // FAQ Accordion
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const showToast = (message, tone = 'emerald') => {
    setToast({ message, tone });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3000);
  };

  // Scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Quick Audience Selector
  const handleAudienceSelect = (type) => {
    if (type === 'new-business') {
      setActiveTab('combo');
    } else if (type === 'renew-cks') {
      setActiveTab('cks');
      setCksMode('renew');
      setCksSubFilter('all');
    } else if (type === 'hkd') {
      setActiveTab('pos');
    }
    scrollToSection('san-pham');
  };

  // Add to cart
  const addToCart = (item) => {
    const provider =
      item.provider || selectedProviders[item.id] || 'Tư vấn gói tối ưu';
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (c) => c.id === item.id && c.provider === provider
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + 1,
        };
        return updated;
      }
      return [...prev, { ...item, provider, quantity: 1 }];
    });
    showToast(`Đã thêm "${item.name}" vào giỏ báo giá`);
  };

  const updateCartQty = (idx, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) =>
          i === idx ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (idx) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateCartProvider = (idx, newProvider) => {
    setCart((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, provider: newProvider } : item))
    );
  };

  // Cart Calculations (Auto 10% Combo discount if cart has standalone CKS + standalone Invoice/POS)
  const cartSummary = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const hasStandaloneCks = cart.some((item) => item.category === 'cks');
    const hasStandaloneInv = cart.some(
      (item) => item.category === 'invoice' || item.category === 'pos'
    );
    const comboEligible = hasStandaloneCks && hasStandaloneInv;
    const standaloneTotal = cart
      .filter(
        (item) =>
          item.category === 'cks' ||
          item.category === 'invoice' ||
          item.category === 'pos'
      )
      .reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discount = comboEligible ? Math.round(standaloneTotal * 0.1) : 0;
    const finalTotal = subtotal - discount;
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return { subtotal, discount, finalTotal, comboEligible, itemCount };
  }, [cart]);

  // Combo Estimator Calculations (Auto 12% discount if CKS + Invoice selected together)
  const estimator = useMemo(() => {
    const lines = [];
    let cksPrice = 0;
    let invPrice = 0;

    if (estCksType !== 'none') {
      const targetSub = estCksType === 'usb' ? 'USB Token' : 'Remote Signing';
      const found = CKS_PRODUCTS.find(
        (p) =>
          p.subType === targetSub && p.mode === estStatus && p.years === estCksYears
      );
      if (found) {
        cksPrice = found.price;
        lines.push({
          label: `${found.name} (${estStatus === 'new' ? 'Đăng ký mới' : 'Gia hạn'})`,
          price: found.price,
        });
      }
    }

    if (estInvoiceQty > 0) {
      const foundInv = INVOICE_PRODUCTS.find((p) => p.qty === estInvoiceQty);
      if (foundInv) {
        invPrice = foundInv.price;
        lines.push({
          label: foundInv.name,
          price: foundInv.price,
        });
      }
    }

    if (estPosAddon) {
      lines.push({
        label: 'HĐĐT Máy tính tiền (Gói POS-1.000)',
        price: 550000,
      });
      invPrice += 550000;
    }

    if (estBhxh) {
      lines.push({
        label: 'Phần mềm BHXH điện tử (1 năm)',
        price: 550000,
      });
    }

    if (estTncn) {
      lines.push({
        label: 'Chứng từ khấu trừ thuế TNCN điện tử',
        price: 650000,
      });
    }

    const subtotal = lines.reduce((sum, l) => sum + l.price, 0);
    const hasBoth = cksPrice > 0 && invPrice > 0;
    const discount = hasBoth ? Math.round((cksPrice + invPrice) * 0.12) : 0;
    const total = subtotal - discount;

    return { lines, subtotal, discount, total, hasBoth };
  }, [
    estTarget,
    estStatus,
    estCksType,
    estCksYears,
    estInvoiceQty,
    estPosAddon,
    estBhxh,
    estTncn,
  ]);

  const handleAddEstimateToCart = () => {
    if (estimator.total === 0) {
      showToast('Vui lòng chọn ít nhất 1 dịch vụ để thêm vào giỏ', 'amber');
      return;
    }
    const summaryName = `Combo tự chọn (${
      estCksType === 'none'
        ? 'Không CKS'
        : estCksType === 'usb'
        ? `USB ${estCksYears}N`
        : `RS ${estCksYears}N`
    }${estInvoiceQty > 0 ? ` + ${estInvoiceQty.toLocaleString('vi-VN')} HĐ` : ''}${
      estPosAddon ? ' + POS' : ''
    })`;

    addToCart({
      id: `custom-${estTarget}-${estStatus}-${estCksType}-${estCksYears}-${estInvoiceQty}-${estPosAddon}-${estBhxh}-${estTncn}`,
      category: 'combo',
      name: summaryName,
      price: estimator.total,
      subtitle: estimator.lines.map((l) => l.label).join(' · '),
      provider: 'Tư vấn gói tối ưu',
    });
    setIsCartOpen(true);
  };

  // Filtered CKS List
  const filteredCksProducts = useMemo(() => {
    return CKS_PRODUCTS.filter((p) => {
      if (p.mode !== cksMode) return false;
      if (cksSubFilter !== 'all' && p.subType !== cksSubFilter) return false;
      return true;
    });
  }, [cksMode, cksSubFilter]);

  // MST Lookup Action
  const handleLookupMst = (codeToUse) => {
    const raw = typeof codeToUse === 'string' ? codeToUse : mstInput;
    const check = validateTaxCodeFormat(raw);
    if (!check.valid) {
      setMstError(
        'Định dạng MST chưa hợp lệ. Vui lòng nhập 10 số (DN), 10-3 số (Chi nhánh) hoặc 12 số (CCCD/HKD theo TT 86/2024).'
      );
      setMstResult(null);
      return;
    }
    setMstError('');
    setMstInput(check.formatted);
    if (DEMO_MST_DATA[check.formatted]) {
      setMstResult(DEMO_MST_DATA[check.formatted]);
    } else {
      setMstResult({
        taxCode: check.formatted,
        type: check.type,
        name: `ĐƠN VỊ MẪU MÃ SỐ ${check.formatted} (Dữ liệu mô phỏng)`,
        address: 'Địa chỉ đăng ký kinh doanh (Mô phỏng Demo)',
        taxOffice: 'Cơ quan thuế quản lý trực tiếp (Demo)',
        status: 'Đang hoạt động',
        statusTone: 'green',
        cksExpiry: '30/11/2027',
        cksState: 'Đang hiệu lực (dữ liệu giả lập)',
        cksWarning: false,
        suggestProductId: 'combo-standard',
        suggestLabel: 'Xem Combo Doanh nghiệp tiêu chuẩn',
      });
    }
  };

  // Submit Order Form
  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!orderForm.fullName.trim() || !orderForm.phone.trim()) {
      showToast('Vui lòng nhập Họ tên và SĐT/Zalo liên hệ', 'amber');
      return;
    }
    const refCode = `ST-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderSuccess({
      refCode,
      createdAt: new Date().toLocaleString('vi-VN'),
      customer: { ...orderForm },
      items: [...cart],
      summary: { ...cartSummary },
    });
  };

  const copyQuoteText = (summaryObj) => {
    const lines = [
      `YÊU CẦU BÁO GIÁ - SIGNTAX PRO`,
      `Mã tham chiếu: ${summaryObj.refCode}`,
      `Khách hàng: ${summaryObj.customer.fullName} - ${summaryObj.customer.phone}`,
      summaryObj.customer.taxCode ? `MST: ${summaryObj.customer.taxCode}` : '',
      summaryObj.customer.companyName
        ? `Đơn vị: ${summaryObj.customer.companyName}`
        : '',
      `--- CHI TIẾT GÓI CHỌN (Giá tham khảo gồm VAT 8%) ---`,
      ...summaryObj.items.map(
        (it) =>
          `- ${it.name} (x${it.quantity}) [${it.provider}]: ${formatVND(
            it.price * it.quantity
          )}`
      ),
      summaryObj.summary.discount > 0
        ? `Chiết khấu Combo 10%: -${formatVND(summaryObj.summary.discount)}`
        : '',
      `TỔNG TẠM TÍNH: ${formatVND(summaryObj.summary.finalTotal)}`,
    ].filter(Boolean);

    navigator.clipboard?.writeText(lines.join('\n'));
    showToast('Đã sao chép tóm tắt báo giá để gửi Zalo!');
  };

  const handlePrintQuote = () => {
    window.print();
  };

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-slate-800"
      style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}
    >
      {/* Google Font Loader */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap');
        html { scroll-behavior: smooth; }
        @media print {
          .no-print { display: none !important; }
        }
      `}</style>

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex items-center gap-2.5 bg-[#0F2A56] text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700/50 animate-bounce no-print">
          <CheckCircle2
            className={`w-5 h-5 shrink-0 ${
              toast.tone === 'amber' ? 'text-amber-400' : 'text-emerald-400'
            }`}
          />
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* 1. TOP ANNOUNCEMENT BAR */}
      {showTopBar && (
        <div className="bg-[#0F2A56] text-white text-xs sm:text-sm py-2 px-4 no-print">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 mx-auto text-center">
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#059669] text-white">
                Mới 2026
              </span>
              <span className="text-slate-100">
                Sẵn sàng <strong className="text-white">Nghị định 254/2026/NĐ-CP</strong> &
                chuẩn ký <strong className="text-white">XAdES</strong> · Miễn phí đăng ký
                mẫu hóa đơn & hỗ trợ đấu nối thuế 24/7
              </span>
            </div>
            <button
              onClick={() => setShowTopBar(false)}
              className="text-slate-300 hover:text-white p-1 shrink-0"
              aria-label="Đóng thanh thông báo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. STICKY NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E2E8F0] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F2A56] to-[#1D4ED8] flex items-center justify-center shadow-sm">
              <svg
                className="w-6 h-6 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-lg font-extrabold tracking-tight text-[#0F2A56]">
                SignTax <span className="text-[#1D4ED8]">Pro</span>
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Chữ ký số & Hóa đơn điện tử
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              onClick={() => scrollToSection('san-pham')}
              className="hover:text-[#1D4ED8] transition"
            >
              Sản phẩm
            </button>
            <button
              onClick={() => scrollToSection('du-toan')}
              className="hover:text-[#1D4ED8] transition"
            >
              Dự toán Combo
            </button>
            <button
              onClick={() => scrollToSection('so-sanh')}
              className="hover:text-[#1D4ED8] transition"
            >
              So sánh CKS
            </button>
            <button
              onClick={() => scrollToSection('tra-cuu')}
              className="hover:text-[#1D4ED8] transition"
            >
              Tra cứu nhanh
            </button>
            <button
              onClick={() => scrollToSection('hoi-dap')}
              className="hover:text-[#1D4ED8] transition"
            >
              Hỏi đáp
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-slate-50 text-sm font-semibold text-[#0F2A56] transition"
            >
              <ShoppingCart className="w-4 h-4 text-[#1D4ED8]" />
              <span className="hidden sm:inline">Giỏ báo giá</span>
              {cartSummary.itemCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold bg-[#059669] text-white">
                  {cartSummary.itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => {
                setConsultDone(false);
                setIsConsultOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1e40af] text-white text-sm font-semibold shadow-sm transition"
            >
              <Headphones className="w-4 h-4 hidden sm:inline" />
              Tư vấn miễn phí
            </button>
          </div>
        </div>
      </header>

      {/* 3. HERO SECTION */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#F8FAFC] border-b border-[#E2E8F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#1D4ED8] text-xs font-semibold">
                <BadgeCheck className="w-4 h-4 text-[#059669]" />
                <span>Chuẩn NĐ 254/2026/NĐ-CP · TT 91/2026/TT-BTC · NĐ 23/2025/NĐ-CP</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0F2A56] leading-[1.18] tracking-tight">
                Triển khai Chữ ký số & Hóa đơn điện tử trọn gói —{' '}
                <span className="text-[#1D4ED8]">Ký phát hành trong ngày</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Giải pháp B2B đồng bộ cho doanh nghiệp mới thành lập, doanh nghiệp gia hạn
                và hộ kinh doanh. Hỗ trợ đấu nối trực tiếp cổng Thuế, BHXH, phần mềm kế
                toán và sẵn sàng lộ trình chuẩn ký số{' '}
                <strong className="text-[#0F2A56]">XAdES (QĐ 1233/QĐ-CT)</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => scrollToSection('san-pham')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F2A56] hover:bg-[#1e3a8a] text-white font-semibold shadow-md transition"
                >
                  Xem bảng giá 2026
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('du-toan')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-[#E2E8F0] text-[#0F2A56] font-semibold shadow-sm transition"
                >
                  <Calculator className="w-4 h-4 text-[#059669]" />
                  Tính chi phí Combo
                </button>
              </div>

              {/* 4 Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#E2E8F0]">
                {[
                  { icon: Headphones, label: 'Hỗ trợ kỹ thuật 24/7' },
                  { icon: Database, label: 'Lưu trữ HĐ 10 năm' },
                  { icon: FileCheck, label: 'Đấu nối Thuế trọn gói' },
                  { icon: Layers, label: 'MISA / SmartPro / FAST' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <item.icon className="w-4 h-4 text-[#059669] shrink-0" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Interactive Mockup */}
            <div className="lg:col-span-5 relative">
              <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xl p-5 sm:p-6 relative">
                {/* Invoice Header */}
                <div className="flex items-start justify-between border-b border-slate-100 pb-4 mb-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Hóa đơn GTGT điện tử (Mẫu 2026)
                    </div>
                    <div className="text-base font-bold text-[#0F2A56] mt-0.5">
                      Ký hiệu: <span className="text-[#1D4ED8] font-mono">1C26TST</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Số: 00001248 · Ngày 18/12/2026
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] text-[11px] font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Đã cấp mã CQT
                  </span>
                </div>

                {/* Invoice Lines */}
                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Đơn vị bán:</span>
                    <span className="font-semibold text-slate-800">
                      SignTax Pro (Giải pháp B2B)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Đơn vị mua:</span>
                    <span className="font-semibold text-slate-800">
                      Công ty TNHH Mẫu ABC
                    </span>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 space-y-1.5 mt-2">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Combo CKS 3 năm + 1.000 HĐĐT</span>
                      <span className="font-semibold text-slate-800">2.768.519đ</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Thuế GTGT (8% năm 2026)</span>
                      <span>221.481đ</span>
                    </div>
                    <div className="flex justify-between pt-1.5 border-t border-slate-200 font-bold text-[#0F2A56] text-sm">
                      <span>Tổng thanh toán</span>
                      <span>2.990.000đ</span>
                    </div>
                  </div>
                </div>

                {/* Signature Stamp */}
                <div className="mt-4 pt-3 border-t border-dashed border-slate-200 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-[#059669]">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div className="leading-tight">
                      <div className="text-[11px] font-bold text-[#059669]">
                        Chữ ký số hợp lệ · Chuẩn XAdES
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Quyết định 1233/QĐ-CT · Thời hạn 36 tháng
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Remote Signing Card */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 bg-[#0F2A56] text-white rounded-xl p-3.5 shadow-xl border border-slate-700 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#059669] flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">Remote Signing</div>
                    <div className="text-[11px] text-emerald-300 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Đã xác thực qua App di động
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4. QUICK AUDIENCE CARDS */}
          <div className="grid md:grid-cols-3 gap-4 mt-14">
            <button
              onClick={() => handleAudienceSelect('new-business')}
              className="text-left bg-white hover:border-[#1D4ED8] border border-[#E2E8F0] rounded-2xl p-5 shadow-sm hover:shadow-md transition group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] group-hover:translate-x-1 transition" />
              </div>
              <div className="font-bold text-[#0F2A56]">Doanh nghiệp mới thành lập</div>
              <p className="text-xs text-slate-500 mt-1">
                Chọn ngay Combo trọn gói CKS + HĐĐT, miễn phí đăng ký mẫu 01/ĐKTĐ-HĐĐT.
              </p>
            </button>

            <button
              onClick={() => handleAudienceSelect('renew-cks')}
              className="text-left bg-white hover:border-[#1D4ED8] border border-[#E2E8F0] rounded-2xl p-5 shadow-sm hover:shadow-md transition group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] group-hover:translate-x-1 transition" />
              </div>
              <div className="font-bold text-[#0F2A56]">Doanh nghiệp gia hạn / Ký từ xa</div>
              <p className="text-xs text-slate-500 mt-1">
                Gia hạn USB Token hoặc chuyển sang Remote Signing, cộng dồn ngày cũ.
              </p>
            </button>

            <button
              onClick={() => handleAudienceSelect('hkd')}
              className="text-left bg-white hover:border-[#1D4ED8] border border-[#E2E8F0] rounded-2xl p-5 shadow-sm hover:shadow-md transition group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Store className="w-5 h-5" />
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] group-hover:translate-x-1 transition" />
              </div>
              <div className="font-bold text-[#0F2A56]">Hộ kinh doanh (&gt; 1 tỷ/năm)</div>
              <p className="text-xs text-slate-500 mt-1">
                HĐĐT khởi tạo từ máy tính tiền M1-26-..., không bắt buộc CKS (NĐ 254/2026).
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 5. PRICING & PRODUCTS */}
      <section id="san-pham" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] text-xs font-bold mb-3">
            Giá tham khảo (đã gồm VAT 8% năm 2026)
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A56]">
            Bảng giá Chữ ký số & Hóa đơn điện tử 2026
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Lựa chọn linh hoạt theo nhu cầu thực tế. Toàn bộ gói đều sẵn sàng kết nối cổng
            Thuế điện tử và chuẩn ký số XAdES.
          </p>
        </div>

        {/* Main Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[
            { id: 'combo', label: 'Combo trọn gói', icon: Sparkles },
            { id: 'cks', label: 'Chữ ký số', icon: ShieldCheck },
            { id: 'invoice', label: 'Hóa đơn điện tử', icon: FileText },
            { id: 'pos', label: 'HĐĐT Máy tính tiền', icon: Store },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold border transition ${
                  active
                    ? 'bg-[#0F2A56] text-white border-[#0F2A56] shadow-md'
                    : 'bg-white text-slate-700 border-[#E2E8F0] hover:border-[#1D4ED8]'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Sub-filters for CKS Tab */}
        {activeTab === 'cks' && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <div className="inline-flex bg-slate-200/70 p-1 rounded-xl">
              <button
                onClick={() => setCksMode('new')}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition ${
                  cksMode === 'new'
                    ? 'bg-white text-[#0F2A56] shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Mua mới
              </button>
              <button
                onClick={() => setCksMode('renew')}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition ${
                  cksMode === 'renew'
                    ? 'bg-white text-[#059669] shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Gia hạn (Tiết kiệm)
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {['all', 'USB Token', 'Remote Signing'].map((sub) => (
                <button
                  key={sub}
                  onClick={() => setCksSubFilter(sub)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                    cksSubFilter === sub
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-white text-slate-600 border-[#E2E8F0] hover:border-slate-300'
                  }`}
                >
                  {sub === 'all' ? 'Tất cả hình thức' : sub}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Product Grid: COMBO */}
        {activeTab === 'combo' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMBO_PRODUCTS.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-5 flex flex-col justify-between transition hover:shadow-lg ${
                  item.popular
                    ? 'border-[#1D4ED8] ring-2 ring-blue-100 shadow-md'
                    : 'border-[#E2E8F0]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        item.popular
                          ? 'bg-[#1D4ED8] text-white'
                          : 'bg-emerald-50 text-[#059669]'
                      }`}
                    >
                      {item.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-[#059669]">
                      Tiết kiệm {formatVND(item.saving)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2A56]">{item.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{item.subtitle}</p>
                  <div className="mt-4 pb-4 border-b border-slate-100">
                    <div className="text-xs text-slate-400 line-through">
                      {formatVND(item.originalPrice)}
                    </div>
                    <div className="text-2xl font-extrabold text-[#1D4ED8]">
                      ~{formatVND(item.price)}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Giá tham khảo (đã gồm VAT 8%)
                    </div>
                  </div>
                  <ul className="space-y-2 mt-4 text-xs text-slate-700">
                    {item.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-2.5 pt-4 border-t border-slate-100">
                  <select
                    value={selectedProviders[item.id] || PROVIDERS[0]}
                    onChange={(e) =>
                      setSelectedProviders((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    className="w-full text-xs border border-[#E2E8F0] rounded-lg px-2.5 py-2 bg-slate-50 text-slate-700 focus:outline-none focus:border-[#1D4ED8]"
                  >
                    {PROVIDERS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => addToCart(item)}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold transition ${
                      item.popular
                        ? 'bg-[#1D4ED8] hover:bg-[#1e40af] text-white'
                        : 'bg-[#0F2A56] hover:bg-[#1e3a8a] text-white'
                    }`}
                  >
                    + Thêm vào giỏ báo giá
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product Grid: CKS */}
        {activeTab === 'cks' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCksProducts.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-5 flex flex-col justify-between transition hover:shadow-lg ${
                  item.popular
                    ? 'border-[#1D4ED8] ring-2 ring-blue-100 shadow-md'
                    : 'border-[#E2E8F0]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2A56] bg-slate-100 px-2.5 py-1 rounded-full">
                      {item.subType === 'USB Token' ? (
                        <Usb className="w-3.5 h-3.5 text-[#1D4ED8]" />
                      ) : (
                        <Smartphone className="w-3.5 h-3.5 text-[#059669]" />
                      )}
                      {item.subType}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        item.popular
                          ? 'bg-[#1D4ED8] text-white'
                          : 'bg-emerald-50 text-[#059669]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2A56]">{item.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{item.shortDesc}</p>
                  <div className="mt-4 pb-4 border-b border-slate-100">
                    <div className="text-2xl font-extrabold text-[#1D4ED8]">
                      ~{formatVND(item.price)}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Giá tham khảo (đã gồm VAT 8%) · ~
                      {formatVND(item.price / (item.years * 12))}/tháng
                    </div>
                  </div>
                  <ul className="space-y-2 mt-4 text-xs text-slate-700">
                    {item.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-2.5 pt-4 border-t border-slate-100">
                  <select
                    value={selectedProviders[item.id] || PROVIDERS[0]}
                    onChange={(e) =>
                      setSelectedProviders((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    className="w-full text-xs border border-[#E2E8F0] rounded-lg px-2.5 py-2 bg-slate-50 text-slate-700 focus:outline-none focus:border-[#1D4ED8]"
                  >
                    {PROVIDERS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => addToCart(item)}
                    className="w-full py-2.5 rounded-xl bg-[#0F2A56] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition"
                  >
                    + Thêm vào giỏ báo giá
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product Grid: INVOICE */}
        {activeTab === 'invoice' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INVOICE_PRODUCTS.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-5 flex flex-col justify-between transition hover:shadow-lg ${
                  item.popular
                    ? 'border-[#1D4ED8] ring-2 ring-blue-100 shadow-md'
                    : 'border-[#E2E8F0]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-500">
                      {item.unitPrice}
                    </span>
                    {item.badge && (
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          item.popular
                            ? 'bg-[#1D4ED8] text-white'
                            : 'bg-slate-100 text-[#0F2A56]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2A56]">{item.name}</h3>
                  <div className="mt-3 pb-3 border-b border-slate-100">
                    <div className="text-2xl font-extrabold text-[#1D4ED8]">
                      ~{formatVND(item.price)}
                    </div>
                    <div className="text-[11px] text-[#059669] font-medium mt-1">
                      {item.note}
                    </div>
                  </div>
                  <ul className="space-y-2 mt-4 text-xs text-slate-700">
                    {item.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-2.5 pt-4 border-t border-slate-100">
                  <select
                    value={selectedProviders[item.id] || PROVIDERS[0]}
                    onChange={(e) =>
                      setSelectedProviders((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    className="w-full text-xs border border-[#E2E8F0] rounded-lg px-2.5 py-2 bg-slate-50 text-slate-700 focus:outline-none focus:border-[#1D4ED8]"
                  >
                    {PROVIDERS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => addToCart(item)}
                    className="w-full py-2.5 rounded-xl bg-[#0F2A56] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition"
                  >
                    + Thêm vào giỏ báo giá
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product Grid: POS */}
        {activeTab === 'pos' && (
          <div>
            <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3 text-sm text-emerald-900">
              <Info className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
              <div>
                <strong>Lưu ý pháp lý Nghị định 254/2026/NĐ-CP:</strong> Hộ kinh doanh / cá
                nhân kinh doanh có doanh thu trên 1 tỷ đồng/năm bắt buộc dùng HĐĐT khởi tạo
                từ máy tính tiền (ký hiệu mẫu <code className="font-mono font-bold">M1-26-...</code>)
                và kết nối dữ liệu thuế; <strong>không bắt buộc phải có chữ ký số</strong>.
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {POS_PRODUCTS.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl border p-5 flex flex-col justify-between transition hover:shadow-lg ${
                    item.popular
                      ? 'border-[#059669] ring-2 ring-emerald-100 shadow-md'
                      : 'border-[#E2E8F0]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#059669]">
                        {item.badge}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {item.unitPrice}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0F2A56]">{item.name}</h3>
                    <div className="mt-3 pb-3 border-b border-slate-100">
                      <div className="text-2xl font-extrabold text-[#059669]">
                        ~{formatVND(item.price)}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Không bắt buộc CKS theo NĐ 254/2026
                      </div>
                    </div>
                    <ul className="space-y-2 mt-4 text-xs text-slate-700">
                      {item.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 space-y-2.5 pt-4 border-t border-slate-100">
                    <select
                      value={selectedProviders[item.id] || PROVIDERS[0]}
                      onChange={(e) =>
                        setSelectedProviders((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                      className="w-full text-xs border border-[#E2E8F0] rounded-lg px-2.5 py-2 bg-slate-50 text-slate-700 focus:outline-none focus:border-[#059669]"
                    >
                      {PROVIDERS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => addToCart(item)}
                      className="w-full py-2.5 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-sm font-semibold transition"
                    >
                      + Thêm vào giỏ báo giá
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pricing Disclaimer */}
        <p className="text-xs text-slate-500 text-center mt-8 max-w-3xl mx-auto">
          * Giá trên là mức <strong>tham khảo thị trường</strong> đã bao gồm thuế GTGT 8%
          năm 2026; giá thực tế phụ thuộc hãng cung cấp, chương trình ưu đãi và phí khởi
          tạo/tùy chỉnh mẫu hóa đơn (nếu có).
        </p>
      </section>

      {/* 6. INTERACTIVE COMBO ESTIMATOR */}
      <section
        id="du-toan"
        className="py-16 bg-white border-y border-[#E2E8F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1D4ED8] text-xs font-bold mb-2">
              <Zap className="w-3.5 h-3.5" />
              Tự động chiết khấu Combo 12%
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A56]">
              Bộ dự toán chi phí Combo theo nhu cầu
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Chọn cấu hình bên trái để nhận ngay bảng tạm tính thời gian thực (đã gồm VAT
              8% tham khảo).
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-7 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 space-y-6">
              {/* Target & Status */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
                    1. Đối tượng
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'business', label: 'Doanh nghiệp' },
                      { id: 'hkd', label: 'Hộ kinh doanh' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setEstTarget(opt.id);
                          if (opt.id === 'hkd') setEstPosAddon(true);
                        }}
                        className={`py-2.5 rounded-xl text-sm font-semibold border transition ${
                          estTarget === opt.id
                            ? 'bg-[#0F2A56] text-white border-[#0F2A56]'
                            : 'bg-white text-slate-700 border-[#E2E8F0]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
                    2. Tình trạng
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'new', label: 'Đăng ký mới' },
                      { id: 'renew', label: 'Gia hạn' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setEstStatus(opt.id)}
                        className={`py-2.5 rounded-xl text-sm font-semibold border transition ${
                          estStatus === opt.id
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                            : 'bg-white text-slate-700 border-[#E2E8F0]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* CKS Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
                  3. Chữ ký số (Tối đa 3 năm theo NĐ 23/2025)
                </label>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[
                    { id: 'none', label: 'Không chọn' },
                    { id: 'usb', label: 'USB Token' },
                    { id: 'rs', label: 'Remote Signing' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setEstCksType(opt.id)}
                      className={`py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                        estCksType === opt.id
                          ? 'bg-[#0F2A56] text-white border-[#0F2A56]'
                          : 'bg-white text-slate-700 border-[#E2E8F0]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {estCksType !== 'none' && (
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((yr) => (
                      <button
                        key={yr}
                        onClick={() => setEstCksYears(yr)}
                        className={`py-2 rounded-lg text-xs font-bold border transition ${
                          estCksYears === yr
                            ? 'bg-blue-50 text-[#1D4ED8] border-[#1D4ED8]'
                            : 'bg-white text-slate-600 border-[#E2E8F0]'
                        }`}
                      >
                        {yr} năm {yr === 3 && '(Tối ưu)'}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Invoice Quantity */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
                  4. Gói Hóa đơn điện tử (Không giới hạn thời gian)
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
                  {[0, 300, 500, 1000, 2000, 5000, 10000].map((qty) => (
                    <button
                      key={qty}
                      onClick={() => setEstInvoiceQty(qty)}
                      className={`py-2 rounded-lg text-xs font-bold border transition ${
                        estInvoiceQty === qty
                          ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                          : 'bg-white text-slate-700 border-[#E2E8F0]'
                      }`}
                    >
                      {qty === 0 ? 'Bỏ qua' : qty.toLocaleString('vi-VN')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-ons */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
                  5. Dịch vụ cộng thêm (Tùy chọn)
                </label>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  <label className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-xl p-3 cursor-pointer hover:border-[#1D4ED8]">
                    <input
                      type="checkbox"
                      checked={estPosAddon}
                      onChange={(e) => setEstPosAddon(e.target.checked)}
                      className="w-4 h-4 accent-[#1D4ED8]"
                    />
                    <span className="text-xs font-medium text-slate-700">
                      HĐĐT Máy tính tiền (+550k)
                    </span>
                  </label>
                  <label className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-xl p-3 cursor-pointer hover:border-[#1D4ED8]">
                    <input
                      type="checkbox"
                      checked={estBhxh}
                      onChange={(e) => setEstBhxh(e.target.checked)}
                      className="w-4 h-4 accent-[#1D4ED8]"
                    />
                    <span className="text-xs font-medium text-slate-700">
                      BHXH điện tử (+550k/năm)
                    </span>
                  </label>
                  <label className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-xl p-3 cursor-pointer hover:border-[#1D4ED8]">
                    <input
                      type="checkbox"
                      checked={estTncn}
                      onChange={(e) => setEstTncn(e.target.checked)}
                      className="w-4 h-4 accent-[#1D4ED8]"
                    />
                    <span className="text-xs font-medium text-slate-700">
                      Chứng từ TNCN (+650k/gói)
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Summary Card */}
            <div className="lg:col-span-5 bg-[#0F2A56] text-white rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold flex items-center gap-2 pb-4 border-b border-slate-700">
                <Calculator className="w-5 h-5 text-emerald-400" />
                Bảng tạm tính real-time
              </h3>

              <div className="space-y-3 py-4 text-sm">
                {estimator.lines.length === 0 ? (
                  <p className="text-slate-400 text-xs italic">
                    Chưa có dịch vụ nào được chọn. Hãy chọn cấu hình ở cột bên trái.
                  </p>
                ) : (
                  estimator.lines.map((line, i) => (
                    <div key={i} className="flex justify-between gap-3 text-slate-200">
                      <span>{line.label}</span>
                      <span className="font-semibold shrink-0">
                        {formatVND(line.price)}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-slate-700 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>Tạm tính chưa giảm</span>
                  <span>{formatVND(estimator.subtotal)}</span>
                </div>
                {estimator.hasBoth ? (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Chiết khấu Combo 12% (CKS + HĐĐT)</span>
                    <span>-{formatVND(estimator.discount)}</span>
                  </div>
                ) : (
                  <div className="text-[11px] text-amber-300">
                    Mẹo: Chọn đồng thời Chữ ký số + Hóa đơn điện tử để được tự động giảm
                    12%!
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-3 border-t border-slate-700">
                  <span className="font-bold text-base">Tổng thanh toán</span>
                  <span className="text-2xl font-extrabold text-emerald-400">
                    {formatVND(estimator.total)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 text-right">
                  Giá tham khảo đã bao gồm VAT 8% năm 2026
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  onClick={handleAddEstimateToCart}
                  className="w-full py-3 rounded-xl bg-[#059669] hover:bg-emerald-600 text-white font-bold text-sm transition shadow-md"
                >
                  Thêm Combo vào giỏ báo giá
                </button>
                <button
                  onClick={() => {
                    setConsultForm((prev) => ({
                      ...prev,
                      need: `Tư vấn Combo dự toán ~${formatVND(estimator.total)}`,
                    }));
                    setConsultDone(false);
                    setIsConsultOpen(true);
                  }}
                  className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Gửi yêu cầu báo giá Zalo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. COMPARISON TABLE */}
      <section id="so-sanh" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A56]">
            So sánh USB Token vs Ký số từ xa (Remote Signing)
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Hai hình thức đều có giá trị pháp lý tương đương theo Luật Giao dịch điện tử
            20/2023/QH15 & Nghị định 23/2025/NĐ-CP.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#0F2A56] text-white text-sm">
                <th className="p-4 font-bold w-1/3">Tiêu chí so sánh</th>
                <th className="p-4 font-bold w-1/3">
                  <div className="flex items-center gap-2">
                    <Usb className="w-4 h-4 text-blue-300" />
                    USB Token truyền thống
                  </div>
                </th>
                <th className="p-4 font-bold w-1/3 bg-[#1D4ED8]">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-emerald-300" />
                    Remote Signing (Ký số từ xa)
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {[
                {
                  label: 'Nơi lưu khóa bí mật',
                  usb: 'Lưu trong chip bảo mật của thiết bị USB phần cứng',
                  rs: 'Lưu trữ an toàn trên máy chủ HSM chuẩn quốc tế của CA',
                },
                {
                  label: 'Giá trị pháp lý',
                  usb: 'Đầy đủ giá trị pháp lý (NĐ 23/2025/NĐ-CP)',
                  rs: 'Ngang giá trị pháp lý với USB Token (NĐ 23/2025/NĐ-CP)',
                },
                {
                  label: 'Ký trên điện thoại / mọi nơi',
                  usb: 'Không hỗ trợ (bắt buộc cắm USB vào máy tính)',
                  rs: 'Ký nhanh 1 chạm trên iOS / Android, tablet, laptop',
                },
                {
                  label: 'Phân quyền nhiều nhân sự',
                  usb: 'Phức tạp, phải luân chuyển thiết bị USB vật lý',
                  rs: 'Dễ dàng phân quyền duyệt ký từ xa cho nhiều phòng ban',
                },
                {
                  label: 'Ký HĐĐT, Thuế, BHXH',
                  usb: 'Tương thích rộng rãi toàn bộ cổng truyền thống',
                  rs: 'Tích hợp API mượt với hầu hết phần mềm HĐĐT & DVC mới',
                },
                {
                  label: 'Chi phí thiết bị phần cứng',
                  usb: 'Phát sinh phí mua USB Token (~300k–400k khi cấp mới)',
                  rs: '0đ — không cần mua hay bảo quản thiết bị phần cứng',
                },
                {
                  label: 'Phù hợp nhất với',
                  usb: 'Kế toán làm việc cố định tại văn phòng, hay kê khai Hải quan',
                  rs: 'Giám đốc hay đi công tác, doanh nghiệp chuyển đổi số, HKD',
                },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70">
                  <td className="p-4 font-semibold text-[#0F2A56]">{row.label}</td>
                  <td className="p-4 text-slate-600">{row.usb}</td>
                  <td className="p-4 text-slate-800 bg-blue-50/30 font-medium">
                    {row.rs}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. MST LOOKUP DEMO */}
      <section
        id="tra-cuu"
        className="py-16 bg-gradient-to-br from-[#0F2A56] to-[#1e3a8a] text-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold mb-3">
              <AlertTriangle className="w-3.5 h-3.5" />
              Dữ liệu mô phỏng (Demo)
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Tra cứu định dạng MST & Kiểm tra hạn Chữ ký số
            </h2>
            <p className="text-sm text-slate-200 mt-2">
              Hỗ trợ kiểm tra chuẩn Thông tư 86/2024/TT-BTC: 10 số (DN), 10-3 số (Chi
              nhánh) và 12 số CCCD (Hộ kinh doanh).
            </p>
          </div>

          <div className="bg-white text-slate-800 rounded-2xl p-5 sm:p-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={mstInput}
                  onChange={(e) => setMstInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLookupMst()}
                  placeholder="Nhập MST 10 số, 10-3 số hoặc 12 số CCCD..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#E2E8F0] focus:outline-none focus:border-[#1D4ED8] text-sm font-medium"
                />
              </div>
              <button
                onClick={() => handleLookupMst()}
                className="px-6 py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1e40af] text-white font-bold text-sm transition shrink-0"
              >
                Tra cứu ngay
              </button>
            </div>

            {/* Quick sample buttons */}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
              <span className="text-slate-500 font-medium">Mẫu thử nhanh:</span>
              {[
                { code: '0316933147', label: '0316933147 (Sắp hết hạn CKS)' },
                { code: '0100109106-001', label: '0100109106-001 (Chi nhánh)' },
                { code: '079095001234', label: '079095001234 (HKD 12 số CCCD)' },
              ].map((s) => (
                <button
                  key={s.code}
                  onClick={() => handleLookupMst(s.code)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-[#1D4ED8] text-slate-700 font-medium transition"
                >
                  {s.label}
                </button>
              ))}
            </div>

            {mstError && (
              <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                {mstError}
              </div>
            )}

            {mstResult && (
              <div className="mt-5 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-200">
                  <div>
                    <div className="text-[11px] font-bold text-[#1D4ED8] uppercase">
                      {mstResult.type}
                    </div>
                    <h4 className="text-base font-bold text-[#0F2A56] mt-0.5">
                      {mstResult.name}
                    </h4>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      mstResult.statusTone === 'amber'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-[#059669]'
                    }`}
                  >
                    {mstResult.status}
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block">Mã số thuế:</span>
                    <span className="font-mono font-bold text-slate-800">
                      {mstResult.taxCode}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Cơ quan thuế (Demo):</span>
                    <span className="font-semibold text-slate-800">
                      {mstResult.taxOffice}
                    </span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-slate-500 block">Địa chỉ đăng ký (Demo):</span>
                    <span className="font-medium text-slate-700">
                      {mstResult.address}
                    </span>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-slate-500">
                      Trạng thái Chữ ký số mẫu:
                    </div>
                    <div
                      className={`text-xs font-bold ${
                        mstResult.cksWarning ? 'text-amber-600' : 'text-[#059669]'
                      }`}
                    >
                      {mstResult.cksState} — Hạn: {mstResult.cksExpiry}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      const prod =
                        CKS_PRODUCTS.find((p) => p.id === mstResult.suggestProductId) ||
                        COMBO_PRODUCTS.find((p) => p.id === mstResult.suggestProductId) ||
                        CKS_PRODUCTS[5];
                      addToCart(prod);
                      setIsCartOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-bold transition"
                  >
                    Gia hạn / Triển khai ngay
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 9. 4-STEP ONLINE PROCESS */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A56]">
            Quy trình triển khai Online trong ngày
          </h2>
          <p className="text-sm text-slate-600 mt-1.5">
            Đơn giản, minh bạch, hỗ trợ từ xa qua UltraViewer / AnyDesk.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              step: '01',
              title: 'Chọn gói & gửi hồ sơ',
              desc: 'Gửi GPKD, CCCD người đại diện qua Zalo hoặc biểu mẫu đặt hàng online.',
            },
            {
              step: '02',
              title: 'Xác minh eKYC / pháp lý',
              desc: 'Chuyên viên đối chiếu hồ sơ & hỗ trợ xác thực eKYC nhanh trong 15 phút.',
            },
            {
              step: '03',
              title: 'Cấp chứng thư & 01/ĐKTĐ',
              desc: 'Cấp CKS chuẩn XAdES, khởi tạo mẫu hóa đơn 2026 & nộp tờ khai đăng ký Thuế.',
            },
            {
              step: '04',
              title: 'Cài đặt & xuất HĐ đầu tiên',
              desc: 'Cài đặt vào máy tính/điện thoại và đồng hành phát hành hóa đơn hợp lệ đầu tiên.',
            },
          ].map((it) => (
            <div
              key={it.step}
              className="bg-white rounded-2xl border border-[#E2E8F0] p-5 relative"
            >
              <div className="text-3xl font-extrabold text-blue-100 mb-2">{it.step}</div>
              <h3 className="font-bold text-[#0F2A56]">{it.title}</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. ECOSYSTEM COMPATIBILITY */}
      <section className="py-10 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">
            Tương thích phần mềm kế toán & hệ sinh thái Thuế Việt Nam
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'MISA AMIS / SME',
              'SmartPro',
              'FAST Accounting',
              'Bravo ERP',
              'KiotViet POS',
              'Sapo',
              'Cổng Thuế điện tử (eTax)',
              'Dịch vụ công Thuế (DVC)',
            ].map((name) => (
              <span
                key={name}
                className="px-4 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm font-semibold text-[#0F2A56]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ ACCORDION */}
      <section id="hoi-dap" className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A56]">
            Hỏi đáp pháp lý & kỹ thuật 2026
          </h2>
        </div>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-[#0F2A56] text-sm sm:text-base hover:bg-slate-50 transition"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#1D4ED8] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 13. FOOTER */}
      <footer className="bg-[#0F2A56] text-slate-300 pt-12 pb-24 md:pb-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8 text-sm">
          <div className="md:col-span-2 space-y-3">
            <div className="text-xl font-extrabold text-white">
              SignTax <span className="text-blue-400">Pro</span>
            </div>
            <p className="text-xs text-slate-300 max-w-md leading-relaxed">
              Website mẫu thương mại điện tử & tư vấn giải pháp B2B về Chữ ký số công
              cộng, Hóa đơn điện tử và HĐĐT khởi tạo từ máy tính tiền theo chuẩn pháp lý
              năm 2026. Mọi mức giá hiển thị là giá tham khảo thị trường.
            </p>
          </div>
          <div className="space-y-2 text-xs">
            <div className="font-bold text-white text-sm mb-2">Liên hệ mẫu</div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>0900 000 000 (Hotline / Zalo)</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>hotro@signtax-demo.vn</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Quận 1, TP. Hồ Chí Minh (Địa chỉ mẫu)</span>
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <div className="font-bold text-white text-sm mb-2">Căn cứ pháp lý 2026</div>
            <div>• Nghị định 254/2026/NĐ-CP</div>
            <div>• Thông tư 91/2026/TT-BTC</div>
            <div>• Nghị định 23/2025/NĐ-CP</div>
            <div>• Quyết định 1233/QĐ-CT (XAdES)</div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-slate-700/80 text-xs text-slate-400 flex flex-wrap justify-between gap-2">
          <span>© 2026 SignTax Pro — Bản thiết kế & mô phỏng demo.</span>
          <span>Giá tham khảo đã gồm VAT 8% năm 2026.</span>
        </div>
      </footer>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#E2E8F0] px-4 py-2.5 flex items-center gap-3 shadow-lg no-print">
        <a
          href="tel:0900000000"
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#E2E8F0] text-[#0F2A56] text-sm font-bold"
        >
          <Phone className="w-4 h-4 text-[#059669]" />
          0900 000 000
        </a>
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1D4ED8] text-white text-sm font-bold"
        >
          <ShoppingCart className="w-4 h-4" />
          Giỏ ({cartSummary.itemCount})
        </button>
      </div>

      {/* 12. SLIDE-OUT CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs no-print"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col">
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between bg-[#0F2A56] text-white no-print">
              <div className="flex items-center gap-2 font-bold">
                <ShoppingCart className="w-5 h-5 text-emerald-400" />
                Giỏ báo giá ({cartSummary.itemCount} sản phẩm)
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1 hover:bg-white/10 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {orderSuccess ? (
                <div className="space-y-4">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center">
                    <CheckCircle2 className="w-12 h-12 text-[#059669] mx-auto mb-2" />
                    <h3 className="text-lg font-extrabold text-[#0F2A56]">
                      Đã tạo yêu cầu báo giá thành công!
                    </h3>
                    <div className="text-xs text-slate-600 mt-1">
                      Mã tham chiếu:{' '}
                      <span className="font-mono font-bold text-[#1D4ED8]">
                        {orderSuccess.refCode}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2">
                      (Đây là bản demo đặt hàng mẫu — dữ liệu không gửi ra máy chủ bên
                      ngoài.)
                    </p>
                  </div>

                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 text-xs space-y-2">
                    <div className="font-bold text-[#0F2A56] text-sm">
                      Tóm tắt báo giá
                    </div>
                    <div>Khách hàng: {orderSuccess.customer.fullName}</div>
                    <div>SĐT / Zalo: {orderSuccess.customer.phone}</div>
                    {orderSuccess.customer.taxCode && (
                      <div>MST: {orderSuccess.customer.taxCode}</div>
                    )}
                    <div className="border-t border-slate-200 pt-2 space-y-1">
                      {orderSuccess.items.map((it, i) => (
                        <div key={i} className="flex justify-between">
                          <span>
                            {it.name} (x{it.quantity})
                          </span>
                          <span className="font-semibold">
                            {formatVND(it.price * it.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-sm text-[#0F2A56]">
                      <span>Tổng tạm tính</span>
                      <span>{formatVND(orderSuccess.summary.finalTotal)}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 no-print">
                    <button
                      onClick={() => copyQuoteText(orderSuccess)}
                      className="py-2.5 rounded-xl bg-[#1D4ED8] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <Copy className="w-4 h-4" />
                      Sao chép gửi Zalo
                    </button>
                    <button
                      onClick={handlePrintQuote}
                      className="py-2.5 rounded-xl bg-[#0F2A56] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <Printer className="w-4 h-4" />
                      In / Lưu PDF
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setOrderSuccess(null);
                      setCart([]);
                      setIsCartOpen(false);
                    }}
                    className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 no-print"
                  >
                    Đóng & Tạo báo giá mới
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm font-medium">Giỏ báo giá đang trống.</p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      scrollToSection('san-pham');
                    }}
                    className="mt-3 px-4 py-2 rounded-xl bg-[#1D4ED8] text-white text-xs font-semibold"
                  >
                    Chọn gói sản phẩm
                  </button>
                </div>
              ) : (
                <>
                  {/* Items */}
                  <div className="space-y-3">
                    {cart.map((item, idx) => (
                      <div
                        key={`${item.id}-${idx}`}
                        className="p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2"
                      >
                        <div className="flex justify-between gap-2">
                          <div>
                            <div className="text-sm font-bold text-[#0F2A56]">
                              {item.name}
                            </div>
                            <div className="text-xs font-bold text-[#1D4ED8]">
                              {formatVND(item.price)}
                            </div>
                          </div>
                          <button
                            onClick={() => removeCartItem(idx)}
                            className="text-slate-400 hover:text-red-500 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <select
                            value={item.provider}
                            onChange={(e) => updateCartProvider(idx, e.target.value)}
                            className="text-[11px] border border-[#E2E8F0] rounded-lg px-2 py-1 bg-white text-slate-700 max-w-[180px]"
                          >
                            {PROVIDERS.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                          <div className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-lg px-1.5 py-0.5">
                            <button
                              onClick={() => updateCartQty(idx, -1)}
                              className="p-1 hover:text-[#1D4ED8]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQty(idx, 1)}
                              className="p-1 hover:text-[#1D4ED8]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary */}
                  <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-4 space-y-1.5 text-sm">
                    <div className="flex justify-between text-slate-600">
                      <span>Tạm tính</span>
                      <span>{formatVND(cartSummary.subtotal)}</span>
                    </div>
                    {cartSummary.comboEligible && (
                      <div className="flex justify-between text-[#059669] font-semibold">
                        <span>Chiết khấu Combo 10% (CKS + HĐĐT)</span>
                        <span>-{formatVND(cartSummary.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-extrabold text-[#0F2A56] text-base pt-1.5 border-t border-blue-200/60">
                      <span>Tổng cộng (VAT 8%)</span>
                      <span>{formatVND(cartSummary.finalTotal)}</span>
                    </div>
                  </div>

                  {/* Contact Form */}
                  <form onSubmit={handleSubmitOrder} className="space-y-3 pt-2">
                    <div className="text-sm font-bold text-[#0F2A56]">
                      Thông tin liên hệ & xuất hóa đơn VAT
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        required
                        placeholder="Họ và tên *"
                        value={orderForm.fullName}
                        onChange={(e) =>
                          setOrderForm({ ...orderForm, fullName: e.target.value })
                        }
                        className="col-span-2 sm:col-span-1 text-xs border border-[#E2E8F0] rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#1D4ED8]"
                      />
                      <input
                        required
                        placeholder="SĐT / Zalo *"
                        value={orderForm.phone}
                        onChange={(e) =>
                          setOrderForm({ ...orderForm, phone: e.target.value })
                        }
                        className="col-span-2 sm:col-span-1 text-xs border border-[#E2E8F0] rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#1D4ED8]"
                      />
                      <input
                        placeholder="Email nhận báo giá"
                        value={orderForm.email}
                        onChange={(e) =>
                          setOrderForm({ ...orderForm, email: e.target.value })
                        }
                        className="col-span-2 text-xs border border-[#E2E8F0] rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#1D4ED8]"
                      />
                      <input
                        placeholder="Mã số thuế"
                        value={orderForm.taxCode}
                        onChange={(e) =>
                          setOrderForm({ ...orderForm, taxCode: e.target.value })
                        }
                        className="col-span-2 sm:col-span-1 text-xs border border-[#E2E8F0] rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#1D4ED8]"
                      />
                      <input
                        placeholder="Tên đơn vị"
                        value={orderForm.companyName}
                        onChange={(e) =>
                          setOrderForm({ ...orderForm, companyName: e.target.value })
                        }
                        className="col-span-2 sm:col-span-1 text-xs border border-[#E2E8F0] rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#1D4ED8]"
                      />
                      <textarea
                        rows={2}
                        placeholder="Ghi chú thêm (nếu có)..."
                        value={orderForm.note}
                        onChange={(e) =>
                          setOrderForm({ ...orderForm, note: e.target.value })
                        }
                        className="col-span-2 text-xs border border-[#E2E8F0] rounded-lg px-3 py-2 focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition"
                    >
                      Gửi yêu cầu đặt hàng / nhận báo giá
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CONSULT MODAL */}
      {isConsultOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print">
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setIsConsultOpen(false)}
          />
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6">
            <button
              onClick={() => setIsConsultOpen(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
            {consultDone ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#059669] mx-auto" />
                <h3 className="text-lg font-extrabold text-[#0F2A56]">
                  Đã ghi nhận yêu cầu tư vấn!
                </h3>
                <p className="text-xs text-slate-600">
                  Chuyên viên SignTax Pro sẽ liên hệ lại với{' '}
                  <strong>{consultForm.name}</strong> qua SĐT/Zalo{' '}
                  <strong>{consultForm.phone}</strong> trong vòng 15 phút (bản demo).
                </p>
                <button
                  onClick={() => setIsConsultOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#0F2A56] text-white text-sm font-semibold"
                >
                  Đóng
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setConsultDone(true);
                }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-lg font-extrabold text-[#0F2A56]">
                    Đăng ký tư vấn miễn phí
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Hỗ trợ chọn gói tối ưu theo quy mô doanh nghiệp & hộ kinh doanh.
                  </p>
                </div>
                <div className="space-y-3">
                  <input
                    required
                    placeholder="Họ và tên *"
                    value={consultForm.name}
                    onChange={(e) =>
                      setConsultForm({ ...consultForm, name: e.target.value })
                    }
                    className="w-full text-sm border border-[#E2E8F0] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#1D4ED8]"
                  />
                  <input
                    required
                    placeholder="Số điện thoại / Zalo *"
                    value={consultForm.phone}
                    onChange={(e) =>
                      setConsultForm({ ...consultForm, phone: e.target.value })
                    }
                    className="w-full text-sm border border-[#E2E8F0] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#1D4ED8]"
                  />
                  <select
                    value={consultForm.need}
                    onChange={(e) =>
                      setConsultForm({ ...consultForm, need: e.target.value })
                    }
                    className="w-full text-sm border border-[#E2E8F0] rounded-xl px-3.5 py-2.5 bg-slate-50 focus:outline-none focus:border-[#1D4ED8]"
                  >
                    <option>Mua mới Combo CKS + HĐĐT</option>
                    <option>Gia hạn Chữ ký số</option>
                    <option>Chuyển sang Remote Signing</option>
                    <option>HĐĐT Máy tính tiền (HKD &gt; 1 tỷ)</option>
                  </select>
                  <textarea
                    rows={2}
                    placeholder="Nội dung cần tư vấn..."
                    value={consultForm.note}
                    onChange={(e) =>
                      setConsultForm({ ...consultForm, note: e.target.value })
                    }
                    className="w-full text-sm border border-[#E2E8F0] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1e40af] text-white font-bold text-sm transition"
                >
                  Gửi yêu cầu tư vấn ngay
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}