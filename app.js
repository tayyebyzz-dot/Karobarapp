const STORAGE_KEY = 'karobar_books_v1';

    // -------------------- Icons --------------------
    const ICONS = {
      home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
      stock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
      tx: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
      ledger: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      reports: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
      plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
      minus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
      search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
      printer: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
      whatsapp: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
      download: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
      upload: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
      trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`,
      edit: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
      wallet: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`,
      arrowUp: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`,
      arrowDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="17" y1="7" x2="7" y2="17"/><polyline points="17 17 7 17 7 7"/></svg>`,
      alert: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    };

    // -------------------- Utilities --------------------
    function uid(prefix = 'id') {
      return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    }
    function todayStr() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }
    function daysAgoStr(n) {
      const d = new Date();
      d.setDate(d.getDate() - n);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }
    function esc(s) {
      return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function num(v) {
      const n = Number(v);
      return Number.isFinite(n) ? n : 0;
    }
    function fmtMoney(amount, withSign = false) {
      const sym = state.data.settings.currencySymbol || 'Rs.';
      const val = Math.round(num(amount));
      const abs = Math.abs(val).toLocaleString('en-PK');
      if (val < 0) return `-${sym} ${abs}`;
      if (withSign && val > 0) return `+${sym} ${abs}`;
      return `${sym} ${abs}`;
    }
    function fmtDate(iso) {
      if (!iso) return '';
      const [y, m, d] = iso.split('-');
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1] || m} ${y}`;
    }
    function fmtShortDate(iso) {
      if (!iso) return '';
      const [, m, d] = iso.split('-');
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1] || m}`;
    }
    function cleanPhoneForWA(phone) {
      if (!phone) return '';
      let p = String(phone).replace(/[^\d+]/g, '');
      if (p.startsWith('+')) p = p.slice(1);
      if (p.startsWith('03') && p.length === 11) p = '92' + p.slice(1);
      return p;
    }
    function methodLabel(m) {
      const map = { cash: 'Cash', bank: 'Bank', easypaisa: 'Easypaisa', jazzcash: 'JazzCash', credit: 'Credit (Udhaar)' };
      return map[m] || m || 'Cash';
    }
    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
    }

    // -------------------- Sample Demo Data --------------------
    function createDemoData() {
      const d0 = todayStr();
      const d1 = daysAgoStr(1);
      const d2 = daysAgoStr(2);
      const d3 = daysAgoStr(3);
      const d5 = daysAgoStr(5);
      const d6 = daysAgoStr(6);

      const products = [
        { id: 'p_rice', name: 'Basmati Rice Super', sku: 'GR-101', category: 'Grains & Flour', variant: '5kg Bag', unit: 'bag', purchasePrice: 1450, salePrice: 1750, stock: 28, minStock: 10 },
        { id: 'p_oil', name: 'Cooking Oil Pouch', sku: 'OL-204', category: 'Cooking Oil', variant: '1 Ltr x 5', unit: 'pack', purchasePrice: 2420, salePrice: 2700, stock: 6, minStock: 8 },
        { id: 'p_sugar', name: 'Refined Sugar', sku: 'GR-105', category: 'Grains & Flour', variant: '10kg Sack', unit: 'bag', purchasePrice: 1380, salePrice: 1550, stock: 18, minStock: 6 },
        { id: 'p_tea', name: 'Black Tea Danedar', sku: 'BV-301', category: 'Beverages', variant: '900g Pack', unit: 'pack', purchasePrice: 1320, salePrice: 1580, stock: 4, minStock: 8 },
        { id: 'p_flour', name: 'Chakki Atta', sku: 'GR-102', category: 'Grains & Flour', variant: '20kg Bag', unit: 'bag', purchasePrice: 2150, salePrice: 2400, stock: 14, minStock: 5 },
        { id: 'p_soap', name: 'Bath Soap Box', sku: 'PC-401', category: 'Personal Care', variant: 'Dozen (12 pcs)', unit: 'box', purchasePrice: 1080, salePrice: 1320, stock: 0, minStock: 5 },
        { id: 'p_milk', name: 'UHT Milk Carton', sku: 'BV-310', category: 'Beverages', variant: '12 x 1 Ltr', unit: 'carton', purchasePrice: 3480, salePrice: 3900, stock: 11, minStock: 4 },
        { id: 'p_ghee', name: 'Banaspati Ghee', sku: 'OL-210', category: 'Cooking Oil', variant: '2.5kg Tin', unit: 'tin', purchasePrice: 1290, salePrice: 1490, stock: 16, minStock: 6 },
      ];

      const parties = [
        { id: 'c_hamza', type: 'customer', name: 'Hamza General Store', phone: '0300-4521890', address: 'Model Town Link Rd, Lahore', openingBalance: 12000 },
        { id: 'c_bilal', type: 'customer', name: 'Bilal Mart', phone: '0321-7782341', address: 'Gulberg III, Lahore', openingBalance: 5500 },
        { id: 'c_sana', type: 'customer', name: 'Sana Kiryana', phone: '0333-9012345', address: 'Saddar Bazaar, Rawalpindi', openingBalance: 0 },
        { id: 's_rehman', type: 'supplier', name: 'Rehman Flour & Mills', phone: '0301-8844210', address: 'Badami Bagh, Lahore', openingBalance: 18000 },
        { id: 's_indus', type: 'supplier', name: 'Indus Wholesale Dist.', phone: '0345-1122990', address: 'Akbari Mandi, Lahore', openingBalance: 0 },
      ];

      const sales = [
        {
          id: 'sal_1', invoiceNo: 'INV-1001', date: d6, createdAt: `${d6}T11:20:00`,
          customerId: 'c_hamza', customerName: 'Hamza General Store',
          items: [
            { productId: 'p_rice', name: 'Basmati Rice Super', variant: '5kg Bag', unit: 'bag', qty: 6, salePrice: 1750, unitCost: 1450, lineTotal: 10500 },
            { productId: 'p_oil', name: 'Cooking Oil Pouch', variant: '1 Ltr x 5', unit: 'pack', qty: 4, salePrice: 2700, unitCost: 2420, lineTotal: 10800 },
          ],
          subtotal: 21300, discount: 300, taxPct: 0, taxAmount: 0, total: 21000, paidAmount: 15000, dueAmount: 6000,
          paymentMethod: 'cash', notes: 'Remaining Rs. 6,000 due next week'
        },
        {
          id: 'sal_2', invoiceNo: 'INV-1002', date: d5, createdAt: `${d5}T15:10:00`,
          customerId: null, customerName: 'Walk-in Customer',
          items: [
            { productId: 'p_tea', name: 'Black Tea Danedar', variant: '900g Pack', unit: 'pack', qty: 5, salePrice: 1580, unitCost: 1320, lineTotal: 7900 },
            { productId: 'p_sugar', name: 'Refined Sugar', variant: '10kg Sack', unit: 'bag', qty: 3, salePrice: 1550, unitCost: 1380, lineTotal: 4650 },
          ],
          subtotal: 12550, discount: 50, taxPct: 0, taxAmount: 0, total: 12500, paidAmount: 12500, dueAmount: 0,
          paymentMethod: 'easypaisa', notes: ''
        },
        {
          id: 'sal_3', invoiceNo: 'INV-1003', date: d3, createdAt: `${d3}T10:40:00`,
          customerId: 'c_bilal', customerName: 'Bilal Mart',
          items: [
            { productId: 'p_milk', name: 'UHT Milk Carton', variant: '12 x 1 Ltr', unit: 'carton', qty: 5, salePrice: 3900, unitCost: 3480, lineTotal: 19500 },
            { productId: 'p_flour', name: 'Chakki Atta', variant: '20kg Bag', unit: 'bag', qty: 4, salePrice: 2400, unitCost: 2150, lineTotal: 9600 },
          ],
          subtotal: 29100, discount: 600, taxPct: 0, taxAmount: 0, total: 28500, paidAmount: 18500, dueAmount: 10000,
          paymentMethod: 'bank', notes: 'Bank transfer partial payment'
        },
        {
          id: 'sal_4', invoiceNo: 'INV-1004', date: d2, createdAt: `${d2}T16:25:00`,
          customerId: 'c_sana', customerName: 'Sana Kiryana',
          items: [
            { productId: 'p_ghee', name: 'Banaspati Ghee', variant: '2.5kg Tin', unit: 'tin', qty: 6, salePrice: 1490, unitCost: 1290, lineTotal: 8940 },
            { productId: 'p_rice', name: 'Basmati Rice Super', variant: '5kg Bag', unit: 'bag', qty: 4, salePrice: 1750, unitCost: 1450, lineTotal: 7000 },
          ],
          subtotal: 15940, discount: 140, taxPct: 0, taxAmount: 0, total: 15800, paidAmount: 10000, dueAmount: 5800,
          paymentMethod: 'jazzcash', notes: ''
        },
        {
          id: 'sal_5', invoiceNo: 'INV-1005', date: d1, createdAt: `${d1}T13:05:00`,
          customerId: 'c_hamza', customerName: 'Hamza General Store',
          items: [
            { productId: 'p_oil', name: 'Cooking Oil Pouch', variant: '1 Ltr x 5', unit: 'pack', qty: 6, salePrice: 2700, unitCost: 2420, lineTotal: 16200 },
            { productId: 'p_soap', name: 'Bath Soap Box', variant: 'Dozen (12 pcs)', unit: 'box', qty: 4, salePrice: 1320, unitCost: 1080, lineTotal: 5280 },
          ],
          subtotal: 21480, discount: 480, taxPct: 0, taxAmount: 0, total: 21000, paidAmount: 21000, dueAmount: 0,
          paymentMethod: 'cash', notes: 'Paid in full'
        },
        {
          id: 'sal_6', invoiceNo: 'INV-1006', date: d0, createdAt: `${d0}T10:15:00`,
          customerId: 'c_bilal', customerName: 'Bilal Mart',
          items: [
            { productId: 'p_rice', name: 'Basmati Rice Super', variant: '5kg Bag', unit: 'bag', qty: 5, salePrice: 1750, unitCost: 1450, lineTotal: 8750 },
            { productId: 'p_sugar', name: 'Refined Sugar', variant: '10kg Sack', unit: 'bag', qty: 4, salePrice: 1550, unitCost: 1380, lineTotal: 6200 },
            { productId: 'p_tea', name: 'Black Tea Danedar', variant: '900g Pack', unit: 'pack', qty: 2, salePrice: 1580, unitCost: 1320, lineTotal: 3160 },
          ],
          subtotal: 18110, discount: 110, taxPct: 0, taxAmount: 0, total: 18000, paidAmount: 12000, dueAmount: 6000,
          paymentMethod: 'cash', notes: ''
        },
      ];

      const purchases = [
        {
          id: 'pur_1', billNo: 'PUR-501', date: d5, createdAt: `${d5}T09:30:00`,
          supplierId: 's_rehman', supplierName: 'Rehman Flour & Mills',
          items: [
            { productId: 'p_rice', name: 'Basmati Rice Super', variant: '5kg Bag', unit: 'bag', qty: 20, purchasePrice: 1450, lineTotal: 29000 },
            { productId: 'p_flour', name: 'Chakki Atta', variant: '20kg Bag', unit: 'bag', qty: 10, purchasePrice: 2150, lineTotal: 21500 },
          ],
          subtotal: 50500, discount: 500, total: 50000, paidAmount: 35000, dueAmount: 15000,
          paymentMethod: 'bank', notes: 'Delivered by loader #4'
        },
        {
          id: 'pur_2', billNo: 'PUR-502', date: d2, createdAt: `${d2}T11:00:00`,
          supplierId: 's_indus', supplierName: 'Indus Wholesale Dist.',
          items: [
            { productId: 'p_oil', name: 'Cooking Oil Pouch', variant: '1 Ltr x 5', unit: 'pack', qty: 10, purchasePrice: 2420, lineTotal: 24200 },
            { productId: 'p_milk', name: 'UHT Milk Carton', variant: '12 x 1 Ltr', unit: 'carton', qty: 6, purchasePrice: 3480, lineTotal: 20880 },
          ],
          subtotal: 45080, discount: 0, total: 45080, paidAmount: 30080, dueAmount: 15000,
          paymentMethod: 'cash', notes: ''
        },
      ];

      const expenses = [
        { id: 'exp_1', date: d6, createdAt: `${d6}T18:00:00`, category: 'Transport / Freight', title: 'Delivery rickshaw charges', amount: 1200, paymentMethod: 'cash', notes: '' },
        { id: 'exp_2', date: d3, createdAt: `${d3}T17:15:00`, category: 'Electricity & Utilities', title: 'LESCO bill (shop)', amount: 4500, paymentMethod: 'easypaisa', notes: '' },
        { id: 'exp_3', date: d1, createdAt: `${d1}T19:00:00`, category: 'Tea & Refreshments', title: 'Staff & customer chai', amount: 450, paymentMethod: 'cash', notes: '' },
        { id: 'exp_4', date: d0, createdAt: `${d0}T12:00:00`, category: 'Salaries', title: 'Helper weekly advance', amount: 2500, paymentMethod: 'cash', notes: '' },
      ];

      const ledgerPayments = [
        { id: 'lp_1', date: d2, createdAt: `${d2}T14:00:00`, partyId: 'c_hamza', partyType: 'customer', partyName: 'Hamza General Store', direction: 'in', amount: 10000, paymentMethod: 'cash', notes: 'Against previous udhaar' },
        { id: 'lp_2', date: d1, createdAt: `${d1}T16:30:00`, partyId: 's_rehman', partyType: 'supplier', partyName: 'Rehman Flour & Mills', direction: 'out', amount: 12000, paymentMethod: 'bank', notes: 'Partial clearing' },
      ];

      return {
        version: 1,
        settings: {
          businessName: 'Al-Noor Traders',
          phone: '0300-1234567',
          address: 'Main Market, Lahore',
          currencySymbol: 'Rs.',
          invoicePrefix: 'INV',
          purchasePrefix: 'PUR',
          openingCash: 85000,
          defaultTaxPct: 0,
          receiptFooter: 'Thank you for your business! Goods once sold can be exchanged within 3 days.',
          lastBackupAt: null,
        },
        products,
        parties,
        sales,
        purchases,
        expenses,
        ledgerPayments,
        stockAdjustments: [],
      };
    }

    function createEmptyData() {
      return {
        version: 1,
        settings: {
          businessName: state.data?.settings?.businessName || 'My Business',
          phone: state.data?.settings?.phone || '',
          address: state.data?.settings?.address || '',
          currencySymbol: 'Rs.',
          invoicePrefix: 'INV',
          purchasePrefix: 'PUR',
          openingCash: 0,
          defaultTaxPct: 0,
          receiptFooter: 'Thank you for your business!',
          lastBackupAt: null,
        },
        products: [],
        parties: [],
        sales: [],
        purchases: [],
        expenses: [],
        ledgerPayments: [],
        stockAdjustments: [],
      };
    }

    function loadData() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.settings && Array.isArray(parsed.products)) {
            return {
              ...createEmptyData(),
              ...parsed,
              stockAdjustments: Array.isArray(parsed.stockAdjustments) ? parsed.stockAdjustments : [],
              ledgerPayments: Array.isArray(parsed.ledgerPayments) ? parsed.ledgerPayments : [],
            };
          }
        }
      } catch (e) { console.warn('Load failed, using demo data', e); }
      return createDemoData();
    }

    function saveData() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
      } catch (e) {
        showToast('Warning: could not save locally (storage full)');
      }
    }

    // -------------------- App State --------------------
    const state = {
      data: null,
      tab: 'home', // home | stock | tx | ledger | reports
      range: '7d', // today | 7d | 30d | all | custom
      customFrom: daysAgoStr(30),
      customTo: todayStr(),
      stockSearch: '',
      stockCat: 'All',
      stockLowOnly: false,
      txSub: 'sales', // sales | purchases
      txSearch: '',
      ledgerSub: 'customer', // customer | supplier
      ledgerSearch: '',
      reportSub: 'pnl', // pnl | cashbook | expenses | settings
      cashFilterMethod: 'all',
      draft: null, // active sale/purchase draft inside modal
    };
    state.data = loadData();
    if (!localStorage.getItem(STORAGE_KEY)) saveData();

    // -------------------- Date Range Helpers --------------------
    function getDateBounds() {
      const today = todayStr();
      if (state.range === 'today') return { from: today, to: today, label: 'Today' };
      if (state.range === '7d') return { from: daysAgoStr(6), to: today, label: 'Last 7 Days' };
      if (state.range === '30d') return { from: daysAgoStr(29), to: today, label: 'Last 30 Days' };
      if (state.range === 'custom') return { from: state.customFrom || '1970-01-01', to: state.customTo || today, label: `${fmtShortDate(state.customFrom)} – ${fmtShortDate(state.customTo)}` };
      return { from: '1970-01-01', to: '2999-12-31', label: 'All Time' };
    }
    function inRange(dateStr, from, to) {
      return dateStr >= from && dateStr <= to;
    }

    // -------------------- Accounting Engine --------------------
    function getPartyBalance(party) {
      const base = num(party.openingBalance);
      if (party.type === 'customer') {
        const creditSales = state.data.sales
          .filter(s => s.customerId === party.id)
          .reduce((acc, s) => acc + (num(s.total) - num(s.paidAmount)), 0);
        const paymentsIn = state.data.ledgerPayments
          .filter(p => p.partyId === party.id && p.direction === 'in')
          .reduce((acc, p) => acc + num(p.amount), 0);
        return base + creditSales - paymentsIn;
      } else {
        const creditPurchases = state.data.purchases
          .filter(p => p.supplierId === party.id)
          .reduce((acc, p) => acc + (num(p.total) - num(p.paidAmount)), 0);
        const paymentsOut = state.data.ledgerPayments
          .filter(p => p.partyId === party.id && p.direction === 'out')
          .reduce((acc, p) => acc + num(p.amount), 0);
        return base + creditPurchases - paymentsOut;
      }
    }

    function calcSummary(from, to) {
      const sales = state.data.sales.filter(s => inRange(s.date, from, to));
      const purchases = state.data.purchases.filter(p => inRange(p.date, from, to));
      const expenses = state.data.expenses.filter(e => inRange(e.date, from, to));
      const payments = state.data.ledgerPayments.filter(lp => inRange(lp.date, from, to));

      const grossSales = sales.reduce((a, s) => a + num(s.subtotal), 0);
      const discounts = sales.reduce((a, s) => a + num(s.discount), 0);
      const taxCollected = sales.reduce((a, s) => a + num(s.taxAmount), 0);
      const netRevenue = grossSales - discounts;
      const totalBilled = sales.reduce((a, s) => a + num(s.total), 0);
      const cogs = sales.reduce((a, s) => a + (s.items || []).reduce((ia, it) => ia + num(it.qty) * num(it.unitCost), 0), 0);
      const grossProfit = netRevenue - cogs;
      const grossMargin = netRevenue > 0 ? (grossProfit / netRevenue) * 100 : 0;

      const totalPurchases = purchases.reduce((a, p) => a + num(p.total), 0);
      const totalExpenses = expenses.reduce((a, e) => a + num(e.amount), 0);
      const netProfit = grossProfit - totalExpenses;
      const netMargin = netRevenue > 0 ? (netProfit / netRevenue) * 100 : 0;

      // Cashbook for range
      const cashInSales = sales.reduce((a, s) => a + num(s.paidAmount), 0);
      const cashInPayments = payments.filter(p => p.direction === 'in').reduce((a, p) => a + num(p.amount), 0);
      const cashIn = cashInSales + cashInPayments;

      const cashOutPurchases = purchases.reduce((a, p) => a + num(p.paidAmount), 0);
      const cashOutExpenses = totalExpenses;
      const cashOutPayments = payments.filter(p => p.direction === 'out').reduce((a, p) => a + num(p.amount), 0);
      const cashOut = cashOutPurchases + cashOutExpenses + cashOutPayments;

      // Opening cash balance prior to `from`
      const priorSalesIn = state.data.sales.filter(s => s.date < from).reduce((a, s) => a + num(s.paidAmount), 0);
      const priorPayIn = state.data.ledgerPayments.filter(p => p.date < from && p.direction === 'in').reduce((a, p) => a + num(p.amount), 0);
      const priorPurOut = state.data.purchases.filter(p => p.date < from).reduce((a, p) => a + num(p.paidAmount), 0);
      const priorExpOut = state.data.expenses.filter(e => e.date < from).reduce((a, e) => a + num(e.amount), 0);
      const priorPayOut = state.data.ledgerPayments.filter(p => p.date < from && p.direction === 'out').reduce((a, p) => a + num(p.amount), 0);
      const openingCash = num(state.data.settings.openingCash) + priorSalesIn + priorPayIn - priorPurOut - priorExpOut - priorPayOut;
      const closingCash = openingCash + cashIn - cashOut;

      // Receivables & Payables (live overall)
      const totalReceivable = state.data.parties
        .filter(p => p.type === 'customer')
        .reduce((a, p) => a + Math.max(0, getPartyBalance(p)), 0);
      const totalPayable = state.data.parties
        .filter(p => p.type === 'supplier')
        .reduce((a, p) => a + Math.max(0, getPartyBalance(p)), 0);

      // Inventory valuation (live)
      const stockCostValue = state.data.products.reduce((a, p) => a + Math.max(0, num(p.stock)) * num(p.purchasePrice), 0);
      const stockSaleValue = state.data.products.reduce((a, p) => a + Math.max(0, num(p.stock)) * num(p.salePrice), 0);
      const lowStockCount = state.data.products.filter(p => num(p.stock) <= num(p.minStock)).length;

      return {
        sales, purchases, expenses, payments,
        grossSales, discounts, taxCollected, netRevenue, totalBilled, cogs,
        grossProfit, grossMargin, totalPurchases, totalExpenses, netProfit, netMargin,
        cashIn, cashInSales, cashInPayments, cashOut, cashOutPurchases, cashOutExpenses, cashOutPayments,
        openingCash, closingCash, totalReceivable, totalPayable,
        stockCostValue, stockSaleValue, lowStockCount,
      };
    }

    function nextDocNo(type) {
      const prefix = type === 'sale' ? (state.data.settings.invoicePrefix || 'INV') : (state.data.settings.purchasePrefix || 'PUR');
      const list = type === 'sale' ? state.data.sales : state.data.purchases;
      let maxNum = type === 'sale' ? 1000 : 500;
      for (const doc of list) {
        const no = type === 'sale' ? doc.invoiceNo : doc.billNo;
        const m = String(no || '').match(/(\d+)$/);
        if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
      }
      return `${prefix}-${maxNum + 1}`;
    }

    // -------------------- Navigation & Shell --------------------
    const NAV_ITEMS = [
      { id: 'home', label: 'Home', title: 'Overview', icon: 'home' },
      { id: 'stock', label: 'Stock', title: 'Inventory & Stock', icon: 'stock' },
      { id: 'tx', label: 'Bills', title: 'Sales & Purchases', icon: 'tx' },
      { id: 'ledger', label: 'Ledger', title: 'Udhaar & Parties', icon: 'ledger' },
      { id: 'reports', label: 'Reports', title: 'P&L, Cashbook & Backup', icon: 'reports' },
    ];

    function setTab(tab) {
      state.tab = tab;
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    function goLowStock() {
      state.tab = 'stock';
      state.stockLowOnly = true;
      render();
    }
    function setRange(r) {
      state.range = r;
      render();
    }

    function renderChrome() {
      const navItem = NAV_ITEMS.find(n => n.id === state.tab) || NAV_ITEMS[0];
      document.getElementById('header-title').textContent = navItem.title;
      document.getElementById('header-subtitle').textContent = state.data.settings.businessName || 'Karobar Books';
      document.getElementById('side-biz-name').textContent = state.data.settings.businessName || 'Karobar Books';

      const lastBackup = state.data.settings.lastBackupAt;
      document.getElementById('side-backup-hint').textContent = lastBackup
        ? `Backed up ${fmtShortDate(lastBackup.slice(0, 10))}`
        : 'Saved locally on device';

      const lowCount = state.data.products.filter(p => num(p.stock) <= num(p.minStock)).length;
      const pill = document.getElementById('btn-low-stock-pill');
      if (lowCount > 0) {
        pill.classList.remove('hidden');
        document.getElementById('low-stock-count').textContent = `${lowCount} Low`;
      } else {
        pill.classList.add('hidden');
      }

      document.getElementById('desktop-nav').innerHTML = NAV_ITEMS.map(n => {
        const active = state.tab === n.id;
        return `<button onclick="setTab('${n.id}')" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${active ? 'bg-[var(--primary)]/12 text-[var(--primary)]' : 'text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]'}">
          ${ICONS[n.icon]}
          <span>${n.label}</span>
          ${n.id === 'stock' && lowCount > 0 ? `<span class="ml-auto px-1.5 py-0.5 text-xs rounded-full bg-[var(--warning)]/20 text-[var(--warning)] font-bold">${lowCount}</span>` : ''}
        </button>`;
      }).join('');

      document.getElementById('mobile-nav').innerHTML = NAV_ITEMS.map(n => {
        const active = state.tab === n.id;
        return `<button onclick="setTab('${n.id}')" class="relative flex flex-col items-center justify-center py-1 rounded-xl text-xs font-semibold transition cursor-pointer ${active ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}">
          <div class="px-3 py-1 rounded-full ${active ? 'bg-[var(--primary)]/12' : ''}">${ICONS[n.icon]}</div>
          <span class="mt-0.5">${n.label}</span>
          ${n.id === 'stock' && lowCount > 0 ? `<span class="absolute top-0.5 right-3 w-2 h-2 rounded-full bg-[var(--warning)]"></span>` : ''}
        </button>`;
      }).join('');
    }

    function renderRangeBar() {
      const opts = [
        { id: 'today', label: 'Today' },
        { id: '7d', label: '7D' },
        { id: '30d', label: '30D' },
        { id: 'all', label: 'All' },
        { id: 'custom', label: 'Custom' },
      ];
      return `
        <div class="space-y-2">
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${opts.map(o => `<button onclick="setRange('${o.id}')" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${state.range === o.id ? 'chip-active' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}">${o.label}</button>`).join('')}
          </div>
          ${state.range === 'custom' ? `
            <div class="grid grid-cols-2 gap-2">
              <label class="text-xs text-[var(--muted-foreground)] flex flex-col gap-1">
                From
                <input type="date" value="${esc(state.customFrom)}" onchange="state.customFrom=this.value;render();" class="px-2.5 py-1.5 rounded-lg border text-xs" />
              </label>
              <label class="text-xs text-[var(--muted-foreground)] flex flex-col gap-1">
                To
                <input type="date" value="${esc(state.customTo)}" onchange="state.customTo=this.value;render();" class="px-2.5 py-1.5 rounded-lg border text-xs" />
              </label>
            </div>` : ''}
        </div>`;
    }

    // -------------------- SVG Bar Chart (Sales vs Profit) --------------------
    function renderSalesProfitChart() {
      const days = 7;
      const buckets = [];
      for (let i = days - 1; i >= 0; i--) {
        const d = daysAgoStr(i);
        const daySales = state.data.sales.filter(s => s.date === d);
        const dayExp = state.data.expenses.filter(e => e.date === d);
        const rev = daySales.reduce((a, s) => a + (num(s.subtotal) - num(s.discount)), 0);
        const cogs = daySales.reduce((a, s) => a + (s.items || []).reduce((ia, it) => ia + num(it.qty) * num(it.unitCost), 0), 0);
        const exp = dayExp.reduce((a, e) => a + num(e.amount), 0);
        const profit = rev - cogs - exp;
        buckets.push({ date: d, label: fmtShortDate(d).split(' ')[0] + ' ' + fmtShortDate(d).split(' ')[1].slice(0, 3), rev, profit });
      }
      const maxVal = Math.max(1000, ...buckets.map(b => Math.max(b.rev, Math.abs(b.profit))));
      const W = 560, H = 170, padL = 8, padR = 8, padT = 18, padB = 30;
      const chartH = H - padT - padB;
      const slotW = (W - padL - padR) / buckets.length;
      const barW = Math.min(20, slotW * 0.34);

      const bars = buckets.map((b, i) => {
        const cx = padL + i * slotW + slotW / 2;
        const revH = Math.max(2, (b.rev / maxVal) * chartH);
        const profH = Math.max(b.profit === 0 ? 2 : 3, (Math.abs(b.profit) / maxVal) * chartH);
        const profColor = b.profit >= 0 ? 'var(--success)' : 'var(--error)';
        const tip = `${fmtDate(b.date)}: Sales ${fmtMoney(b.rev)}, Net ${fmtMoney(b.profit)}`;
        return `
          <g>
            <title>${esc(tip)}</title>
            <rect x="${(cx - barW - 2).toFixed(1)}" y="${(padT + chartH - revH).toFixed(1)}" width="${barW.toFixed(1)}" height="${revH.toFixed(1)}" rx="4" fill="var(--chart-1)" opacity="0.88" />
            <rect x="${(cx + 2).toFixed(1)}" y="${(padT + chartH - profH).toFixed(1)}" width="${barW.toFixed(1)}" height="${profH.toFixed(1)}" rx="4" fill="${profColor}" opacity="0.92" />
            <text x="${cx.toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="var(--muted-foreground)">${esc(b.label)}</text>
          </g>`;
      }).join('');

      return `
        <div class="w-full overflow-x-auto no-scrollbar">
          <svg viewBox="0 0 ${W} ${H}" class="w-full min-w-[300px] h-auto">
            <line x1="${padL}" y1="${padT + chartH}" x2="${W - padR}" y2="${padT + chartH}" stroke="var(--border)" stroke-width="1" />
            <line x1="${padL}" y1="${padT + chartH / 2}" x2="${W - padR}" y2="${padT + chartH / 2}" stroke="var(--border)" stroke-dasharray="3 4" stroke-width="1" opacity="0.6" />
            ${bars}
          </svg>
        </div>
        <div class="flex items-center justify-center gap-4 text-xs text-[var(--muted-foreground)] pt-1">
          <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm inline-block" style="background:var(--chart-1)"></span>Net Sales</span>
          <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm inline-block" style="background:var(--success)"></span>Net Profit</span>
          <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-sm inline-block" style="background:var(--error)"></span>Loss</span>
        </div>`;
    }

    // -------------------- View: HOME --------------------
    function renderHome() {
      const b = getDateBounds();
      const s = calcSummary(b.from, b.to);
      const isProfit = s.netProfit >= 0;

      // Recent combined activity
      const activity = [
        ...state.data.sales.map(x => ({ kind: 'sale', date: x.date, ts: x.createdAt || x.date, id: x.id, title: x.customerName || 'Walk-in', sub: `${x.invoiceNo} · ${methodLabel(x.paymentMethod)}`, amount: x.total, due: x.dueAmount })),
        ...state.data.purchases.map(x => ({ kind: 'purchase', date: x.date, ts: x.createdAt || x.date, id: x.id, title: x.supplierName || 'Vendor', sub: `${x.billNo} · Stock In`, amount: x.total, due: x.dueAmount })),
        ...state.data.expenses.map(x => ({ kind: 'expense', date: x.date, ts: x.createdAt || x.date, id: x.id, title: x.title, sub: `${x.category} · Expense`, amount: x.amount, due: 0 })),
        ...state.data.ledgerPayments.map(x => ({ kind: x.direction === 'in' ? 'pay_in' : 'pay_out', date: x.date, ts: x.createdAt || x.date, id: x.id, title: x.partyName, sub: x.direction === 'in' ? 'Udhaar Received' : 'Supplier Paid', amount: x.amount, due: 0 })),
      ].sort((a, z) => String(z.ts).localeCompare(String(a.ts))).slice(0, 8);

      const lowItems = state.data.products.filter(p => num(p.stock) <= num(p.minStock)).slice(0, 4);

      return `
        ${renderRangeBar()}

        <!-- Hero Net Profit Card -->
        <section class="rounded-2xl p-4 md:p-5 bg-[var(--card)] border border-[var(--border)] shadow-sm">
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="text-xs font-medium text-[var(--muted-foreground)]">Net ${isProfit ? 'Profit' : 'Loss'} · ${esc(b.label)}</div>
              <div class="text-3xl font-extrabold tracking-tight tabular mt-1 ${isProfit ? 'text-[var(--success)]' : 'text-[var(--error)]'}">${fmtMoney(s.netProfit, true)}</div>
              <div class="text-xs text-[var(--muted-foreground)] mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 tabular">
                <span>Margin: <strong class="text-[var(--foreground)]">${s.netMargin.toFixed(1)}%</strong></span>
                <span>Gross Profit: <strong class="text-[var(--foreground)]">${fmtMoney(s.grossProfit)}</strong></span>
                <span>COGS: <strong class="text-[var(--foreground)]">${fmtMoney(s.cogs)}</strong></span>
              </div>
            </div>
            <button onclick="state.tab='reports';state.reportSub='pnl';render();" class="shrink-0 px-3 py-1.5 rounded-xl bg-[var(--secondary)] text-[var(--secondary-foreground)] text-xs font-semibold hover:opacity-90 cursor-pointer">
              P&amp;L →
            </button>
          </div>
          <div class="mt-4 pt-3 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <div class="text-[var(--muted-foreground)]">Net Sales</div>
              <div class="font-bold text-sm tabular mt-0.5">${fmtMoney(s.netRevenue)}</div>
            </div>
            <div>
              <div class="text-[var(--muted-foreground)]">Purchases</div>
              <div class="font-bold text-sm tabular mt-0.5">${fmtMoney(s.totalPurchases)}</div>
            </div>
            <div>
              <div class="text-[var(--muted-foreground)]">Expenses</div>
              <div class="font-bold text-sm tabular mt-0.5 text-[var(--error)]">${fmtMoney(s.totalExpenses)}</div>
            </div>
            <div>
              <div class="text-[var(--muted-foreground)]">Cash Balance</div>
              <div class="font-bold text-sm tabular mt-0.5 text-[var(--primary)]">${fmtMoney(s.closingCash)}</div>
            </div>
          </div>
        </section>

        <!-- Quick Actions -->
        <section class="grid grid-cols-4 gap-2">
          <button onclick="openSaleModal()" class="p-3 rounded-2xl bg-[var(--primary)] text-[var(--primary-foreground)] flex flex-col items-center gap-1.5 active:scale-95 transition cursor-pointer">
            ${ICONS.plus}
            <span class="text-xs font-semibold">New Sale</span>
          </button>
          <button onclick="openPurchaseModal()" class="p-3 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col items-center gap-1.5 hover:bg-[var(--secondary)] active:scale-95 transition cursor-pointer">
            ${ICONS.stock}
            <span class="text-xs font-semibold">Purchase</span>
          </button>
          <button onclick="openExpenseModal()" class="p-3 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col items-center gap-1.5 hover:bg-[var(--secondary)] active:scale-95 transition cursor-pointer">
            ${ICONS.wallet}
            <span class="text-xs font-semibold">Expense</span>
          </button>
          <button onclick="openPaymentModal()" class="p-3 rounded-2xl bg-[var(--card)] border border-[var(--border)] flex flex-col items-center gap-1.5 hover:bg-[var(--secondary)] active:scale-95 transition cursor-pointer">
            ${ICONS.ledger}
            <span class="text-xs font-semibold">Payment</span>
          </button>
        </section>

        <!-- Receivables / Payables / Stock Value Strip -->
        <section class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button onclick="state.tab='ledger';state.ledgerSub='customer';render();" class="text-left p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/50 transition cursor-pointer">
            <div class="text-xs text-[var(--muted-foreground)] flex items-center justify-between">
              <span>To Receive (Customers)</span>
              <span class="text-[var(--success)]">${ICONS.arrowDown}</span>
            </div>
            <div class="text-lg font-bold tabular text-[var(--success)] mt-1">${fmtMoney(s.totalReceivable)}</div>
          </button>
          <button onclick="state.tab='ledger';state.ledgerSub='supplier';render();" class="text-left p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/50 transition cursor-pointer">
            <div class="text-xs text-[var(--muted-foreground)] flex items-center justify-between">
              <span>To Pay (Suppliers)</span>
              <span class="text-[var(--error)]">${ICONS.arrowUp}</span>
            </div>
            <div class="text-lg font-bold tabular text-[var(--error)] mt-1">${fmtMoney(s.totalPayable)}</div>
          </button>
          <button onclick="state.tab='stock';state.stockLowOnly=false;render();" class="text-left p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/50 transition cursor-pointer">
            <div class="text-xs text-[var(--muted-foreground)] flex items-center justify-between">
              <span>Stock Value (Cost)</span>
              <span class="text-xs font-semibold text-[var(--primary)]">${state.data.products.length} items</span>
            </div>
            <div class="text-lg font-bold tabular mt-1">${fmtMoney(s.stockCostValue)}</div>
          </button>
        </section>

        <!-- Low Stock Alert Banner -->
        ${lowItems.length ? `
        <section class="rounded-2xl p-3.5 bg-[var(--warning)]/10 border border-[var(--warning)]/30">
          <div class="flex items-center justify-between gap-2 mb-2">
            <div class="flex items-center gap-2 text-xs font-bold text-[var(--warning)]">
              ${ICONS.alert}
              <span>Low Stock Alerts (${s.lowStockCount})</span>
            </div>
            <button onclick="goLowStock()" class="text-xs font-semibold text-[var(--warning)] underline cursor-pointer">View all</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            ${lowItems.map(p => `
              <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-[var(--card)]/80 text-xs">
                <span class="truncate font-medium">${esc(p.name)}</span>
                <span class="shrink-0 font-bold tabular ${num(p.stock) <= 0 ? 'text-[var(--error)]' : 'text-[var(--warning)]'}">${num(p.stock) <= 0 ? 'OUT (0)' : `${p.stock} ${esc(p.unit)} left`}</span>
              </div>`).join('')}
          </div>
        </section>` : ''}

        <!-- 7-Day Chart -->
        <section class="rounded-2xl p-4 bg-[var(--card)] border border-[var(--border)]">
          <div class="flex items-center justify-between mb-2">
            <h2 class="font-bold text-sm">Last 7 Days · Sales vs Net Profit</h2>
            <span class="text-xs text-[var(--muted-foreground)]">Daily PKR</span>
          </div>
          ${renderSalesProfitChart()}
        </section>

        <!-- Recent Activity -->
        <section class="rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden">
          <div class="px-4 py-3 border-b border-[var(--border)] flex items-center justify-between">
            <h2 class="font-bold text-sm">Recent Activity</h2>
            <button onclick="setTab('tx')" class="text-xs font-semibold text-[var(--primary)] cursor-pointer">All Bills →</button>
          </div>
          ${activity.length === 0 ? `<div class="p-6 text-center text-sm text-[var(--muted-foreground)]">No transactions yet. Tap <strong>+ New Sale</strong> to start.</div>` :
          `<div class="divide-y divide-[var(--border)]">
            ${activity.map(a => {
              const isIn = a.kind === 'sale' || a.kind === 'pay_in';
              const badgeColor = a.kind === 'sale' ? 'bg-[var(--success)]/12 text-[var(--success)]'
                : a.kind === 'pay_in' ? 'bg-[var(--primary)]/12 text-[var(--primary)]'
                : a.kind === 'purchase' ? 'bg-[var(--warning)]/15 text-[var(--warning)]'
                : 'bg-[var(--error)]/12 text-[var(--error)]';
              const click = a.kind === 'sale' ? `onclick="openReceiptModal('sale','${a.id}')"`
                : a.kind === 'purchase' ? `onclick="openReceiptModal('purchase','${a.id}')"` : '';
              return `<div ${click} class="px-4 py-3 flex items-center justify-between gap-3 ${click ? 'hover:bg-[var(--secondary)]/50 cursor-pointer' : ''}">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-xl ${badgeColor} flex items-center justify-center shrink-0">
                    ${isIn ? ICONS.arrowDown : ICONS.arrowUp}
                  </div>
                  <div class="min-w-0">
                    <div class="text-sm font-semibold truncate">${esc(a.title)}</div>
                    <div class="text-xs text-[var(--muted-foreground)] truncate">${fmtShortDate(a.date)} · ${esc(a.sub)}</div>
                  </div>
                </div>
                <div class="text-right shrink-0">
                  <div class="text-sm font-bold tabular ${isIn ? 'text-[var(--success)]' : ''}">${isIn ? '+' : '-'}${fmtMoney(a.amount)}</div>
                  ${num(a.due) > 0 ? `<div class="text-xs text-[var(--warning)] tabular">Due ${fmtMoney(a.due)}</div>` : ''}
                </div>
              </div>`;
            }).join('')}
          </div>`}
        </section>`;
    }

    // -------------------- View: STOCK / INVENTORY --------------------
    function renderStock() {
      const cats = ['All', ...new Set(state.data.products.map(p => p.category || 'General'))];
      const q = state.stockSearch.trim().toLowerCase();
      const filtered = state.data.products.filter(p => {
        if (state.stockCat !== 'All' && (p.category || 'General') !== state.stockCat) return false;
        if (state.stockLowOnly && num(p.stock) > num(p.minStock)) return false;
        if (q && !`${p.name} ${p.sku || ''} ${p.variant || ''} ${p.category || ''}`.toLowerCase().includes(q)) return false;
        return true;
      });
      const totalVal = state.data.products.reduce((a, p) => a + Math.max(0, num(p.stock)) * num(p.purchasePrice), 0);
      const lowCnt = state.data.products.filter(p => num(p.stock) <= num(p.minStock)).length;
      const potentialProfit = state.data.products.reduce((a, p) => a + Math.max(0, num(p.stock)) * (num(p.salePrice) - num(p.purchasePrice)), 0);

      return `
        <div class="grid grid-cols-3 gap-2">
          <div class="rounded-2xl p-3 bg-[var(--card)] border border-[var(--border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Stock Cost</div>
            <div class="text-sm sm:text-base font-bold tabular mt-0.5">${fmtMoney(totalVal)}</div>
          </div>
          <div class="rounded-2xl p-3 bg-[var(--card)] border border-[var(--border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Est. Profit</div>
            <div class="text-sm sm:text-base font-bold tabular text-[var(--success)] mt-0.5">${fmtMoney(potentialProfit)}</div>
          </div>
          <button onclick="state.stockLowOnly=!state.stockLowOnly;render();" class="text-left rounded-2xl p-3 border transition cursor-pointer ${state.stockLowOnly ? 'bg-[var(--warning)]/15 border-[var(--warning)]' : 'bg-[var(--card)] border-[var(--border)]'}">
            <div class="text-xs text-[var(--muted-foreground)]">Low Stock</div>
            <div class="text-sm sm:text-base font-bold tabular mt-0.5 ${lowCnt > 0 ? 'text-[var(--warning)]' : 'text-[var(--success)]'}">${lowCnt} items</div>
          </button>
        </div>

        <div class="flex items-center gap-2">
          <div class="relative flex-1 min-w-0">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]">${ICONS.search}</span>
            <input type="text" placeholder="Search product, SKU, variant..." value="${esc(state.stockSearch)}" oninput="state.stockSearch=this.value;renderStockListOnly();" class="w-full pl-9 pr-3 py-2.5 rounded-xl border text-sm" />
          </div>
          <button onclick="openProductModal()" class="shrink-0 px-3.5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-semibold flex items-center gap-1.5 cursor-pointer">
            ${ICONS.plus} <span class="hidden sm:inline">Add Item</span>
          </button>
        </div>

        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          ${cats.map(c => `<button onclick="state.stockCat='${esc(c)}';render();" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${state.stockCat === c ? 'chip-active' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}">${esc(c)}</button>`).join('')}
        </div>

        <div id="stock-list-wrap" class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          ${renderStockCards(filtered)}
        </div>`;
    }

    function renderStockListOnly() {
      const q = state.stockSearch.trim().toLowerCase();
      const filtered = state.data.products.filter(p => {
        if (state.stockCat !== 'All' && (p.category || 'General') !== state.stockCat) return false;
        if (state.stockLowOnly && num(p.stock) > num(p.minStock)) return false;
        if (q && !`${p.name} ${p.sku || ''} ${p.variant || ''} ${p.category || ''}`.toLowerCase().includes(q)) return false;
        return true;
      });
      const el = document.getElementById('stock-list-wrap');
      if (el) el.innerHTML = renderStockCards(filtered);
    }

    function renderStockCards(list) {
      if (!list.length) {
        return `<div class="md:col-span-2 rounded-2xl p-8 bg-[var(--card)] border border-[var(--border)] text-center text-sm text-[var(--muted-foreground)]">
          No matching products found. <button onclick="openProductModal()" class="text-[var(--primary)] font-semibold underline cursor-pointer">Add a product</button>
        </div>`;
      }
      return list.map(p => {
        const out = num(p.stock) <= 0;
        const low = !out && num(p.stock) <= num(p.minStock);
        const unitProfit = num(p.salePrice) - num(p.purchasePrice);
        const margin = num(p.salePrice) > 0 ? (unitProfit / num(p.salePrice)) * 100 : 0;
        const badgeCls = out ? 'bg-[var(--error)]/15 text-[var(--error)]' : low ? 'bg-[var(--warning)]/15 text-[var(--warning)]' : 'bg-[var(--success)]/12 text-[var(--success)]';
        return `
          <div class="rounded-2xl p-3.5 bg-[var(--card)] border border-[var(--border)] flex flex-col gap-3">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="font-bold text-sm truncate">${esc(p.name)}</div>
                <div class="text-xs text-[var(--muted-foreground)] truncate mt-0.5">${esc(p.category || 'General')}${p.variant ? ` · ${esc(p.variant)}` : ''}${p.sku ? ` · ${esc(p.sku)}` : ''}</div>
              </div>
              <span class="shrink-0 px-2.5 py-1 rounded-full text-xs font-bold tabular ${badgeCls}">
                ${out ? 'OUT' : `${num(p.stock)} ${esc(p.unit)}`}
              </span>
            </div>
            <div class="grid grid-cols-3 gap-2 text-xs pt-2 border-t border-[var(--border)]">
              <div>
                <div class="text-[var(--muted-foreground)]">Cost</div>
                <div class="font-semibold tabular mt-0.5">${fmtMoney(p.purchasePrice)}</div>
              </div>
              <div>
                <div class="text-[var(--muted-foreground)]">Sale Price</div>
                <div class="font-semibold tabular mt-0.5">${fmtMoney(p.salePrice)}</div>
              </div>
              <div>
                <div class="text-[var(--muted-foreground)]">Unit Margin</div>
                <div class="font-semibold tabular mt-0.5 ${unitProfit >= 0 ? 'text-[var(--success)]' : 'text-[var(--error)]'}">${fmtMoney(unitProfit)} (${margin.toFixed(0)}%)</div>
              </div>
            </div>
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5">
                <button onclick="quickAdjustStock('${p.id}', -1)" title="Decrease stock" class="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center hover:bg-[var(--secondary)] active:scale-95 cursor-pointer">${ICONS.minus}</button>
                <button onclick="quickAdjustStock('${p.id}', 1)" title="Increase stock" class="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center hover:bg-[var(--secondary)] active:scale-95 cursor-pointer">${ICONS.plus}</button>
                <button onclick="openStockAdjustModal('${p.id}')" class="px-2.5 h-8 rounded-lg border border-[var(--border)] text-xs font-semibold hover:bg-[var(--secondary)] cursor-pointer">Adjust</button>
              </div>
              <div class="flex items-center gap-1">
                <button onclick="openProductModal('${p.id}')" class="w-8 h-8 rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)] flex items-center justify-center cursor-pointer" title="Edit">${ICONS.edit}</button>
                <button onclick="deleteProduct('${p.id}')" class="w-8 h-8 rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--error)]/12 hover:text-[var(--error)] flex items-center justify-center cursor-pointer" title="Delete">${ICONS.trash}</button>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    function quickAdjustStock(productId, delta) {
      const p = state.data.products.find(x => x.id === productId);
      if (!p) return;
      if (num(p.stock) + delta < 0) return showToast('Stock cannot go below 0');
      p.stock = num(p.stock) + delta;
      state.data.stockAdjustments.unshift({ id: uid('adj'), date: todayStr(), productId: p.id, productName: p.name, delta, reason: delta > 0 ? 'Quick Add' : 'Quick Remove', notes: '' });
      saveData();
      render();
      showToast(`${p.name}: ${p.stock} ${p.unit}`);
    }

    // -------------------- View: TRANSACTIONS (SALES & PURCHASES) --------------------
    function renderTx() {
      const isSales = state.txSub === 'sales';
      const q = state.txSearch.trim().toLowerCase();
      const list = (isSales ? state.data.sales : state.data.purchases)
        .filter(x => {
          if (!q) return true;
          const docNo = isSales ? x.invoiceNo : x.billNo;
          const name = isSales ? x.customerName : x.supplierName;
          return `${docNo} ${name} ${x.paymentMethod} ${x.date}`.toLowerCase().includes(q);
        })
        .sort((a, b) => String(b.createdAt || b.date).localeCompare(String(a.createdAt || a.date)));

      const total = list.reduce((a, x) => a + num(x.total), 0);
      const due = list.reduce((a, x) => a + num(x.dueAmount), 0);

      return `
        <div class="grid grid-cols-2 p-1 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
          <button onclick="state.txSub='sales';render();" class="py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${isSales ? 'bg-[var(--primary)] text-[var(--primary-foreground)]' : 'text-[var(--muted-foreground)]'}">Sales (${state.data.sales.length})</button>
          <button onclick="state.txSub='purchases';render();" class="py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${!isSales ? 'bg-[var(--primary)] text-[var(--primary-foreground)]' : 'text-[var(--muted-foreground)]'}">Purchases (${state.data.purchases.length})</button>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div class="rounded-2xl p-3 bg-[var(--card)] border border-[var(--border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Total ${isSales ? 'Sales' : 'Purchases'}</div>
            <div class="text-base font-bold tabular mt-0.5">${fmtMoney(total)}</div>
          </div>
          <div class="rounded-2xl p-3 bg-[var(--card)] border border-[var(--border)]">
            <div class="text-xs text-[var(--muted-foreground)]">${isSales ? 'Pending Receivable' : 'Pending Payable'}</div>
            <div class="text-base font-bold tabular mt-0.5 ${due > 0 ? 'text-[var(--warning)]' : 'text-[var(--success)]'}">${fmtMoney(due)}</div>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <div class="relative flex-1 min-w-0">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]">${ICONS.search}</span>
            <input type="text" placeholder="Search invoice #, party, date..." value="${esc(state.txSearch)}" oninput="state.txSearch=this.value;renderTxListOnly();" class="w-full pl-9 pr-3 py-2.5 rounded-xl border text-sm" />
          </div>
          <button onclick="${isSales ? 'openSaleModal()' : 'openPurchaseModal()'}" class="shrink-0 px-3.5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-semibold flex items-center gap-1.5 cursor-pointer">
            ${ICONS.plus} <span class="hidden sm:inline">New ${isSales ? 'Sale' : 'Purchase'}</span>
          </button>
        </div>

        <div id="tx-list-wrap" class="space-y-2.5">${renderTxCards(list, isSales)}</div>`;
    }

    function renderTxListOnly() {
      const isSales = state.txSub === 'sales';
      const q = state.txSearch.trim().toLowerCase();
      const list = (isSales ? state.data.sales : state.data.purchases)
        .filter(x => {
          if (!q) return true;
          const docNo = isSales ? x.invoiceNo : x.billNo;
          const name = isSales ? x.customerName : x.supplierName;
          return `${docNo} ${name} ${x.paymentMethod} ${x.date}`.toLowerCase().includes(q);
        })
        .sort((a, b) => String(b.createdAt || b.date).localeCompare(String(a.createdAt || a.date)));
      const el = document.getElementById('tx-list-wrap');
      if (el) el.innerHTML = renderTxCards(list, isSales);
    }

    function renderTxCards(list, isSales) {
      if (!list.length) {
        return `<div class="rounded-2xl p-8 bg-[var(--card)] border border-[var(--border)] text-center text-sm text-[var(--muted-foreground)]">No ${isSales ? 'sales invoices' : 'purchase bills'} yet.</div>`;
      }
      return list.map(x => {
        const docNo = isSales ? x.invoiceNo : x.billNo;
        const name = isSales ? (x.customerName || 'Walk-in Customer') : (x.supplierName || 'Cash Vendor');
        const cogs = isSales ? (x.items || []).reduce((a, it) => a + num(it.qty) * num(it.unitCost), 0) : 0;
        const profit = isSales ? (num(x.subtotal) - num(x.discount) - cogs) : 0;
        return `
          <div class="rounded-2xl p-3.5 bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/40 transition cursor-pointer" onclick="openReceiptModal('${isSales ? 'sale' : 'purchase'}','${x.id}')">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="font-bold text-sm">${esc(docNo)}</span>
                  <span class="text-xs px-2 py-0.5 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] font-medium">${esc(methodLabel(x.paymentMethod))}</span>
                  ${num(x.dueAmount) > 0 ? `<span class="text-xs px-2 py-0.5 rounded-full bg-[var(--warning)]/15 text-[var(--warning)] font-semibold tabular">Due ${fmtMoney(x.dueAmount)}</span>` : `<span class="text-xs px-2 py-0.5 rounded-full bg-[var(--success)]/12 text-[var(--success)] font-semibold">Paid</span>`}
                </div>
                <div class="text-sm font-medium mt-1 truncate">${esc(name)}</div>
                <div class="text-xs text-[var(--muted-foreground)] mt-0.5">${fmtDate(x.date)} · ${(x.items || []).length} item(s)${isSales ? ` · Profit <span class="${profit >= 0 ? 'text-[var(--success)]' : 'text-[var(--error)]'} font-semibold tabular">${fmtMoney(profit)}</span>` : ''}</div>
              </div>
              <div class="text-right shrink-0">
                <div class="text-base font-extrabold tabular">${fmtMoney(x.total)}</div>
                <div class="text-xs text-[var(--primary)] font-semibold mt-1">Receipt →</div>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    // -------------------- View: LEDGER (CUSTOMERS & SUPPLIERS) --------------------
    function renderLedger() {
      const isCust = state.ledgerSub === 'customer';
      const q = state.ledgerSearch.trim().toLowerCase();
      const allOfType = state.data.parties.filter(p => p.type === state.ledgerSub);
      const list = allOfType.filter(p => !q || `${p.name} ${p.phone || ''} ${p.address || ''}`.toLowerCase().includes(q))
        .map(p => ({ ...p, balance: getPartyBalance(p) }))
        .sort((a, b) => b.balance - a.balance);

      const totalRec = state.data.parties.filter(p => p.type === 'customer').reduce((a, p) => a + Math.max(0, getPartyBalance(p)), 0);
      const totalPay = state.data.parties.filter(p => p.type === 'supplier').reduce((a, p) => a + Math.max(0, getPartyBalance(p)), 0);

      return `
        <div class="grid grid-cols-2 p-1 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
          <button onclick="state.ledgerSub='customer';render();" class="py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${isCust ? 'bg-[var(--primary)] text-[var(--primary-foreground)]' : 'text-[var(--muted-foreground)]'}">Customers</button>
          <button onclick="state.ledgerSub='supplier';render();" class="py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${!isCust ? 'bg-[var(--primary)] text-[var(--primary-foreground)]' : 'text-[var(--muted-foreground)]'}">Suppliers</button>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div class="rounded-2xl p-3 bg-[var(--card)] border border-[var(--border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Receivable (Lena)</div>
            <div class="text-base font-bold tabular text-[var(--success)] mt-0.5">${fmtMoney(totalRec)}</div>
          </div>
          <div class="rounded-2xl p-3 bg-[var(--card)] border border-[var(--border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Payable (Dena)</div>
            <div class="text-base font-bold tabular text-[var(--error)] mt-0.5">${fmtMoney(totalPay)}</div>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <div class="relative flex-1 min-w-0">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]">${ICONS.search}</span>
            <input type="text" placeholder="Search ${isCust ? 'customer' : 'supplier'} or phone..." value="${esc(state.ledgerSearch)}" oninput="state.ledgerSearch=this.value;renderLedgerListOnly();" class="w-full pl-9 pr-3 py-2.5 rounded-xl border text-sm" />
          </div>
          <button onclick="openPartyModal('${state.ledgerSub}')" class="shrink-0 px-3.5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-semibold flex items-center gap-1.5 cursor-pointer">
            ${ICONS.plus} <span class="hidden sm:inline">Add ${isCust ? 'Customer' : 'Supplier'}</span>
          </button>
        </div>

        <div id="ledger-list-wrap" class="space-y-2.5">${renderPartyCards(list, isCust)}</div>`;
    }

    function renderLedgerListOnly() {
      const isCust = state.ledgerSub === 'customer';
      const q = state.ledgerSearch.trim().toLowerCase();
      const list = state.data.parties.filter(p => p.type === state.ledgerSub)
        .filter(p => !q || `${p.name} ${p.phone || ''} ${p.address || ''}`.toLowerCase().includes(q))
        .map(p => ({ ...p, balance: getPartyBalance(p) }))
        .sort((a, b) => b.balance - a.balance);
      const el = document.getElementById('ledger-list-wrap');
      if (el) el.innerHTML = renderPartyCards(list, isCust);
    }

    function renderPartyCards(list, isCust) {
      if (!list.length) {
        return `<div class="rounded-2xl p-8 bg-[var(--card)] border border-[var(--border)] text-center text-sm text-[var(--muted-foreground)]">No ${isCust ? 'customers' : 'suppliers'} found.</div>`;
      }
      return list.map(p => {
        const bal = p.balance;
        const balColor = bal === 0 ? 'text-[var(--muted-foreground)]' : isCust ? (bal > 0 ? 'text-[var(--success)]' : 'text-[var(--warning)]') : (bal > 0 ? 'text-[var(--error)]' : 'text-[var(--success)]');
        const label = bal === 0 ? 'Settled' : isCust ? (bal > 0 ? 'Will Receive' : 'Advance') : (bal > 0 ? 'Will Pay' : 'Advance');
        return `
          <div class="rounded-2xl p-3.5 bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]/40 transition cursor-pointer" onclick="openPartyStatement('${p.id}')">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-10 h-10 rounded-full bg-[var(--primary)]/12 text-[var(--primary)] font-bold flex items-center justify-center shrink-0">
                  ${esc((p.name || '?').slice(0, 1).toUpperCase())}
                </div>
                <div class="min-w-0">
                  <div class="font-bold text-sm truncate">${esc(p.name)}</div>
                  <div class="text-xs text-[var(--muted-foreground)] truncate">${esc(p.phone || 'No phone')}${p.address ? ` · ${esc(p.address)}` : ''}</div>
                </div>
              </div>
              <div class="text-right shrink-0">
                <div class="text-base font-extrabold tabular ${balColor}">${fmtMoney(Math.abs(bal))}</div>
                <div class="text-xs text-[var(--muted-foreground)]">${label}</div>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    // -------------------- View: REPORTS (P&L, CASHBOOK, EXPENSES, SETTINGS) --------------------
    function renderReports() {
      const tabs = [
        { id: 'pnl', label: 'Profit & Loss' },
        { id: 'cashbook', label: 'Cashbook' },
        { id: 'expenses', label: 'Expenses' },
        { id: 'settings', label: 'Backup & Setup' },
      ];
      let body = '';
      if (state.reportSub === 'pnl') body = renderPnLSection();
      else if (state.reportSub === 'cashbook') body = renderCashbookSection();
      else if (state.reportSub === 'expenses') body = renderExpensesSection();
      else body = renderSettingsSection();

      return `
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          ${tabs.map(t => `<button onclick="state.reportSub='${t.id}';render();" class="shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${state.reportSub === t.id ? 'chip-active' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}">${t.label}</button>`).join('')}
        </div>
        ${body}`;
    }

    function renderPnLSection() {
      const b = getDateBounds();
      const s = calcSummary(b.from, b.to);

      // Expense breakdown by category
      const expByCat = {};
      s.expenses.forEach(e => { expByCat[e.category] = (expByCat[e.category] || 0) + num(e.amount); });
      const expCats = Object.entries(expByCat).sort((a, z) => z[1] - a[1]);

      // Top products by profit
      const prodStats = {};
      s.sales.forEach(sale => {
        (sale.items || []).forEach(it => {
          const k = it.productId || it.name;
          if (!prodStats[k]) prodStats[k] = { name: it.name, qty: 0, rev: 0, cost: 0 };
          prodStats[k].qty += num(it.qty);
          prodStats[k].rev += num(it.lineTotal);
          prodStats[k].cost += num(it.qty) * num(it.unitCost);
        });
      });
      const topProds = Object.values(prodStats).map(p => ({ ...p, profit: p.rev - p.cost })).sort((a, z) => z.profit - a.profit).slice(0, 6);

      return `
        ${renderRangeBar()}

        <div class="flex flex-wrap items-center gap-2">
          <button onclick="printPnL()" class="px-3 py-2 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs font-semibold flex items-center gap-1.5 hover:bg-[var(--secondary)] cursor-pointer">${ICONS.printer} Print / PDF P&amp;L</button>
          <button onclick="exportPnLCSV()" class="px-3 py-2 rounded-xl bg-[var(--card)] border border-[var(--border)] text-xs font-semibold flex items-center gap-1.5 hover:bg-[var(--secondary)] cursor-pointer">${ICONS.download} Export CSV</button>
        </div>

        <section class="rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden">
          <div class="px-4 py-3 border-b border-[var(--border)] flex items-center justify-between">
            <h2 class="font-bold text-sm">Profit &amp; Loss Statement · ${esc(b.label)}</h2>
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${s.netProfit >= 0 ? 'bg-[var(--success)]/15 text-[var(--success)]' : 'bg-[var(--error)]/15 text-[var(--error)]'}">${s.netProfit >= 0 ? 'PROFIT' : 'LOSS'}</span>
          </div>
          <div class="divide-y divide-[var(--border)] text-sm">
            ${pnlRow('Gross Sales Revenue', s.grossSales)}
            ${pnlRow('Less: Sales Discounts', -s.discounts, 'text-[var(--error)]')}
            ${pnlRow('Net Revenue', s.netRevenue, '', true)}
            ${pnlRow('Less: Cost of Goods Sold (COGS)', -s.cogs, 'text-[var(--error)]')}
            ${pnlRow(`Gross Profit (${s.grossMargin.toFixed(1)}% margin)`, s.grossProfit, s.grossProfit >= 0 ? 'text-[var(--success)]' : 'text-[var(--error)]', true)}
            ${expCats.map(([cat, amt]) => pnlRow(`Expense · ${cat}`, -amt, 'text-[var(--muted-foreground)]', false, true)).join('')}
            ${pnlRow('Total Operating Expenses', -s.totalExpenses, 'text-[var(--error)]')}
            <div class="px-4 py-3.5 bg-[var(--secondary)]/50 flex items-center justify-between font-extrabold text-base">
              <span>Net ${s.netProfit >= 0 ? 'Profit' : 'Loss'} (${s.netMargin.toFixed(1)}%)</span>
              <span class="tabular ${s.netProfit >= 0 ? 'text-[var(--success)]' : 'text-[var(--error)]'}">${fmtMoney(s.netProfit, true)}</span>
            </div>
            ${s.taxCollected > 0 ? pnlRow('Tax Collected (pass-through)', s.taxCollected, 'text-[var(--muted-foreground)]', false, true) : ''}
          </div>
        </section>

        <section class="rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden">
          <div class="px-4 py-3 border-b border-[var(--border)]">
            <h2 class="font-bold text-sm">Most Profitable Products · ${esc(b.label)}</h2>
          </div>
          ${topProds.length === 0 ? `<div class="p-6 text-center text-sm text-[var(--muted-foreground)]">No sales in this period.</div>` :
          `<div class="divide-y divide-[var(--border)]">
            ${topProds.map(p => {
              const margin = p.rev > 0 ? (p.profit / p.rev) * 100 : 0;
              return `<div class="px-4 py-3 flex items-center justify-between gap-2 text-sm">
                <div class="min-w-0">
                  <div class="font-semibold truncate">${esc(p.name)}</div>
                  <div class="text-xs text-[var(--muted-foreground)] tabular">Qty ${p.qty} · Revenue ${fmtMoney(p.rev)}</div>
                </div>
                <div class="text-right shrink-0">
                  <div class="font-bold tabular ${p.profit >= 0 ? 'text-[var(--success)]' : 'text-[var(--error)]'}">${fmtMoney(p.profit)}</div>
                  <div class="text-xs text-[var(--muted-foreground)] tabular">${margin.toFixed(1)}%</div>
                </div>
              </div>`;
            }).join('')}
          </div>`}
        </section>`;
    }

    function pnlRow(label, amount, cls = '', bold = false, indent = false) {
      return `<div class="px-4 py-2.5 flex items-center justify-between gap-2 ${bold ? 'font-bold bg-[var(--secondary)]/25' : ''}">
        <span class="${indent ? 'pl-3 text-xs text-[var(--muted-foreground)]' : ''}">${esc(label)}</span>
        <span class="tabular ${cls}">${fmtMoney(amount)}</span>
      </div>`;
    }

    function renderCashbookSection() {
      const b = getDateBounds();
      const s = calcSummary(b.from, b.to);
      const mf = state.cashFilterMethod;

      const entries = [];
      s.sales.forEach(x => { if (num(x.paidAmount) > 0) entries.push({ date: x.date, ts: x.createdAt || x.date, type: 'in', title: `Sale ${x.invoiceNo}`, party: x.customerName || 'Walk-in', method: x.paymentMethod, amount: x.paidAmount }); });
      s.payments.filter(p => p.direction === 'in').forEach(p => entries.push({ date: p.date, ts: p.createdAt || p.date, type: 'in', title: 'Udhaar Received', party: p.partyName, method: p.paymentMethod, amount: p.amount }));
      s.purchases.forEach(x => { if (num(x.paidAmount) > 0) entries.push({ date: x.date, ts: x.createdAt || x.date, type: 'out', title: `Purchase ${x.billNo}`, party: x.supplierName || 'Vendor', method: x.paymentMethod, amount: x.paidAmount }); });
      s.expenses.forEach(e => entries.push({ date: e.date, ts: e.createdAt || e.date, type: 'out', title: e.title, party: e.category, method: e.paymentMethod, amount: e.amount }));
      s.payments.filter(p => p.direction === 'out').forEach(p => entries.push({ date: p.date, ts: p.createdAt || p.date, type: 'out', title: 'Supplier Payment', party: p.partyName, method: p.paymentMethod, amount: p.amount }));

      const filtered = entries
        .filter(e => mf === 'all' || e.method === mf)
        .sort((a, z) => String(z.ts).localeCompare(String(a.ts)));

      return `
        ${renderRangeBar()}
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div class="rounded-2xl p-3 bg-[var(--card)] border border-[var(--border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Opening Cash</div>
            <div class="text-sm font-bold tabular mt-0.5">${fmtMoney(s.openingCash)}</div>
          </div>
          <div class="rounded-2xl p-3 bg-[var(--card)] border border-[var(--border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Cash In</div>
            <div class="text-sm font-bold tabular text-[var(--success)] mt-0.5">+${fmtMoney(s.cashIn)}</div>
          </div>
          <div class="rounded-2xl p-3 bg-[var(--card)] border border-[var(--border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Cash Out</div>
            <div class="text-sm font-bold tabular text-[var(--error)] mt-0.5">-${fmtMoney(s.cashOut)}</div>
          </div>
          <div class="rounded-2xl p-3 bg-[var(--card)] border border-[var(--border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Closing Balance</div>
            <div class="text-sm font-bold tabular text-[var(--primary)] mt-0.5">${fmtMoney(s.closingCash)}</div>
          </div>
        </div>

        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          ${['all', 'cash', 'bank', 'easypaisa', 'jazzcash'].map(m => `<button onclick="state.cashFilterMethod='${m}';render();" class="shrink-0 px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${mf === m ? 'chip-active' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}">${m === 'all' ? 'All Methods' : methodLabel(m)}</button>`).join('')}
        </div>

        <section class="rounded-2xl bg-[var(--card)] border border-[var(--border)] overflow-hidden">
          <div class="px-4 py-3 border-b border-[var(--border)] flex items-center justify-between">
            <h2 class="font-bold text-sm">Cashbook Entries (${filtered.length})</h2>
            <button onclick="openExpenseModal()" class="text-xs font-semibold text-[var(--primary)] cursor-pointer">+ Add Expense</button>
          </div>
          ${filtered.length === 0 ? `<div class="p-6 text-center text-sm text-[var(--muted-foreground)]">No cash entries for this filter.</div>` :
          `<div class="divide-y divide-[var(--border)]">
            ${filtered.map(e => `
              <div class="px-4 py-3 flex items-center justify-between gap-2 text-sm">
                <div class="min-w-0">
                  <div class="font-semibold truncate">${esc(e.title)}</div>
                  <div class="text-xs text-[var(--muted-foreground)] truncate">${fmtDate(e.date)} · ${esc(e.party)} · ${esc(methodLabel(e.method))}</div>
                </div>
                <div class="font-bold tabular shrink-0 ${e.type === 'in' ? 'text-[var(--success)]' : 'text-[var(--error)]'}">${e.type === 'in' ? '+' : '-'}${fmtMoney(e.amount)}</div>
              </div>`).join('')}
          </div>`}
        </section>`;
    }

    function renderExpensesSection() {
      const b = getDateBounds();
      const list = state.data.expenses.filter(e => inRange(e.date, b.from, b.to))
        .sort((a, z) => String(z.createdAt || z.date).localeCompare(String(a.createdAt || a.date)));
      const total = list.reduce((a, e) => a + num(e.amount), 0);
      return `
        ${renderRangeBar()}
        <div class="flex items-center justify-between gap-2 rounded-2xl p-4 bg-[var(--card)] border border-[var(--border)]">
          <div>
            <div class="text-xs text-[var(--muted-foreground)]">Total Expenses · ${esc(b.label)}</div>
            <div class="text-xl font-extrabold tabular text-[var(--error)] mt-0.5">${fmtMoney(total)}</div>
          </div>
          <button onclick="openExpenseModal()" class="px-3.5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-semibold flex items-center gap-1.5 cursor-pointer">${ICONS.plus} Add Expense</button>
        </div>
        <section class="rounded-2xl bg-[var(--card)] border border-[var(--border)] divide-y divide-[var(--border)]">
          ${list.length === 0 ? `<div class="p-6 text-center text-sm text-[var(--muted-foreground)]">No expenses recorded in this period.</div>` :
          list.map(e => `
            <div class="px-4 py-3 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="font-semibold text-sm truncate">${esc(e.title)}</div>
                <div class="text-xs text-[var(--muted-foreground)] truncate">${fmtDate(e.date)} · ${esc(e.category)} · ${esc(methodLabel(e.paymentMethod))}</div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="font-bold text-sm tabular text-[var(--error)]">${fmtMoney(e.amount)}</span>
                <button onclick="deleteExpense('${e.id}')" class="w-8 h-8 rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--error)]/12 hover:text-[var(--error)] flex items-center justify-center cursor-pointer">${ICONS.trash}</button>
              </div>
            </div>`).join('')}
        </section>`;
    }

    function renderSettingsSection() {
      const st = state.data.settings;
      return `
        <section class="rounded-2xl p-4 bg-[var(--card)] border border-[var(--border)] space-y-3">
          <h2 class="font-bold text-sm">Business Profile &amp; Defaults</h2>
          <form onsubmit="saveSettings(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Business Name
              <input name="businessName" value="${esc(st.businessName)}" required class="px-3 py-2 rounded-xl border text-sm" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Phone / WhatsApp
              <input name="phone" value="${esc(st.phone)}" class="px-3 py-2 rounded-xl border text-sm" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)] sm:col-span-2">Shop Address
              <input name="address" value="${esc(st.address)}" class="px-3 py-2 rounded-xl border text-sm" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Opening Cash Balance (${esc(st.currencySymbol)})
              <input type="number" step="1" name="openingCash" value="${esc(st.openingCash)}" class="px-3 py-2 rounded-xl border text-sm tabular" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Currency Symbol
              <input name="currencySymbol" value="${esc(st.currencySymbol)}" class="px-3 py-2 rounded-xl border text-sm" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Default Sales Tax %
              <input type="number" step="0.5" min="0" max="50" name="defaultTaxPct" value="${esc(st.defaultTaxPct)}" class="px-3 py-2 rounded-xl border text-sm tabular" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Invoice Prefix
              <input name="invoicePrefix" value="${esc(st.invoicePrefix)}" class="px-3 py-2 rounded-xl border text-sm" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)] sm:col-span-2">Receipt Footer Note
              <input name="receiptFooter" value="${esc(st.receiptFooter)}" class="px-3 py-2 rounded-xl border text-sm" />
            </label>
            <div class="sm:col-span-2 flex justify-end">
              <button type="submit" class="px-4 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-semibold cursor-pointer">Save Settings</button>
            </div>
          </form>
        </section>

        <section class="rounded-2xl p-4 bg-[var(--card)] border border-[var(--border)] space-y-3">
          <div>
            <h2 class="font-bold text-sm">Backup, Restore &amp; CSV Exports</h2>
            <p class="text-xs text-[var(--muted-foreground)] mt-0.5">All data is stored offline in your browser. Export regular JSON backups to keep your business records safe.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button onclick="exportJSONBackup()" class="px-3.5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer">${ICONS.download} Download Full Backup (JSON)</button>
            <label class="px-3.5 py-2.5 rounded-xl bg-[var(--secondary)] text-[var(--secondary-foreground)] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer">
              ${ICONS.upload} Restore Backup (JSON)
              <input type="file" accept=".json,application/json" onchange="importJSONBackup(event)" class="hidden" />
            </label>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            <button onclick="exportInventoryCSV()" class="px-2.5 py-2 rounded-xl border border-[var(--border)] text-xs font-semibold hover:bg-[var(--secondary)] cursor-pointer">Stock CSV</button>
            <button onclick="exportSalesCSV()" class="px-2.5 py-2 rounded-xl border border-[var(--border)] text-xs font-semibold hover:bg-[var(--secondary)] cursor-pointer">Sales CSV</button>
            <button onclick="exportExpensesCSV()" class="px-2.5 py-2 rounded-xl border border-[var(--border)] text-xs font-semibold hover:bg-[var(--secondary)] cursor-pointer">Expenses CSV</button>
            <button onclick="exportPartiesCSV()" class="px-2.5 py-2 rounded-xl border border-[var(--border)] text-xs font-semibold hover:bg-[var(--secondary)] cursor-pointer">Ledger CSV</button>
          </div>
        </section>

        <section class="rounded-2xl p-4 bg-[var(--card)] border border-[var(--error)]/30 space-y-2.5">
          <h2 class="font-bold text-sm text-[var(--error)]">Data Management</h2>
          <div class="flex flex-wrap gap-2">
            <button onclick="resetDemoData()" class="px-3.5 py-2 rounded-xl border border-[var(--border)] text-xs font-semibold hover:bg-[var(--secondary)] cursor-pointer">Reload Sample Demo Data</button>
            <button onclick="clearAllData()" class="px-3.5 py-2 rounded-xl bg-[var(--error)]/12 text-[var(--error)] text-xs font-semibold hover:bg-[var(--error)]/20 cursor-pointer">Start Fresh (Clear All Data)</button>
          </div>
        </section>`;
    }

    function saveSettings(ev) {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      state.data.settings = {
        ...state.data.settings,
        businessName: String(fd.get('businessName') || '').trim() || 'My Business',
        phone: String(fd.get('phone') || '').trim(),
        address: String(fd.get('address') || '').trim(),
        openingCash: num(fd.get('openingCash')),
        currencySymbol: String(fd.get('currencySymbol') || 'Rs.').trim() || 'Rs.',
        defaultTaxPct: Math.max(0, num(fd.get('defaultTaxPct'))),
        invoicePrefix: String(fd.get('invoicePrefix') || 'INV').trim() || 'INV',
        receiptFooter: String(fd.get('receiptFooter') || '').trim(),
      };
      saveData();
      render();
      showToast('Business settings saved');
    }

    // -------------------- Modal System --------------------
    function openModal(title, bodyHtml, footerHtml = '') {
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').innerHTML = bodyHtml;
      const foot = document.getElementById('modal-footer');
      if (footerHtml) {
        foot.innerHTML = footerHtml;
        foot.classList.remove('hidden');
      } else {
        foot.innerHTML = '';
        foot.classList.add('hidden');
      }
      document.getElementById('modal-backdrop').classList.remove('hidden');
    }
    function closeModal() {
      document.getElementById('modal-backdrop').classList.add('hidden');
      state.draft = null;
    }
    function handleBackdropClick(e) {
      if (e.target.id === 'modal-backdrop') closeModal();
    }

    // -------------------- Product Modals --------------------
    function openProductModal(id = null) {
      const p = id ? state.data.products.find(x => x.id === id) : null;
      const body = `
        <form id="product-form" onsubmit="saveProduct(event, ${id ? `'${id}'` : 'null'})" class="space-y-3 text-sm">
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Product Name *
            <input name="name" required value="${esc(p?.name || '')}" placeholder="e.g., Basmati Rice Super" class="px-3 py-2.5 rounded-xl border text-sm" />
          </label>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Category
              <input name="category" value="${esc(p?.category || '')}" placeholder="e.g., Grains" class="px-3 py-2 rounded-xl border text-sm" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Variant / Size
              <input name="variant" value="${esc(p?.variant || '')}" placeholder="e.g., 5kg Bag" class="px-3 py-2 rounded-xl border text-sm" />
            </label>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">SKU / Code
              <input name="sku" value="${esc(p?.sku || '')}" placeholder="Optional" class="px-3 py-2 rounded-xl border text-sm" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Unit
              <select name="unit" class="px-3 py-2 rounded-xl border text-sm">
                ${['pcs', 'bag', 'pack', 'box', 'carton', 'kg', 'ltr', 'tin', 'dozen'].map(u => `<option value="${u}" ${(p?.unit || 'pcs') === u ? 'selected' : ''}>${u}</option>`).join('')}
              </select>
            </label>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Purchase Cost (${esc(state.data.settings.currencySymbol)}) *
              <input name="purchasePrice" type="number" step="0.01" min="0" required value="${esc(p?.purchasePrice ?? '')}" class="px-3 py-2 rounded-xl border text-sm tabular" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Sale Price (${esc(state.data.settings.currencySymbol)}) *
              <input name="salePrice" type="number" step="0.01" min="0" required value="${esc(p?.salePrice ?? '')}" class="px-3 py-2 rounded-xl border text-sm tabular" />
            </label>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">${p ? 'Current Stock' : 'Opening Stock'}
              <input name="stock" type="number" step="0.01" min="0" value="${esc(p?.stock ?? 0)}" class="px-3 py-2 rounded-xl border text-sm tabular" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Low-Stock Alert At
              <input name="minStock" type="number" step="1" min="0" value="${esc(p?.minStock ?? 5)}" class="px-3 py-2 rounded-xl border text-sm tabular" />
            </label>
          </div>
        </form>`;
      const foot = `<button type="submit" form="product-form" class="w-full py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-bold cursor-pointer">${p ? 'Update Product' : 'Save Product'}</button>`;
      openModal(p ? 'Edit Product' : 'Add New Product', body, foot);
    }

    function saveProduct(ev, id) {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const item = {
        name: String(fd.get('name') || '').trim(),
        category: String(fd.get('category') || 'General').trim() || 'General',
        variant: String(fd.get('variant') || '').trim(),
        sku: String(fd.get('sku') || '').trim(),
        unit: String(fd.get('unit') || 'pcs'),
        purchasePrice: Math.max(0, num(fd.get('purchasePrice'))),
        salePrice: Math.max(0, num(fd.get('salePrice'))),
        stock: Math.max(0, num(fd.get('stock'))),
        minStock: Math.max(0, num(fd.get('minStock'))),
      };
      if (id) {
        const idx = state.data.products.findIndex(x => x.id === id);
        if (idx >= 0) state.data.products[idx] = { ...state.data.products[idx], ...item };
        showToast('Product updated');
      } else {
        state.data.products.unshift({ id: uid('p'), ...item, createdAt: new Date().toISOString() });
        showToast('Product added to stock');
      }
      saveData();
      closeModal();
      render();
    }

    function deleteProduct(id) {
      const p = state.data.products.find(x => x.id === id);
      if (!p) return;
      if (!confirm(`Delete "${p.name}" from inventory? Existing historical invoices will remain intact.`)) return;
      state.data.products = state.data.products.filter(x => x.id !== id);
      saveData();
      render();
      showToast('Product deleted');
    }

    function openStockAdjustModal(id) {
      const p = state.data.products.find(x => x.id === id);
      if (!p) return;
      const body = `
        <form id="adj-form" onsubmit="submitStockAdjust(event, '${id}')" class="space-y-3 text-sm">
          <div class="p-3 rounded-xl bg-[var(--secondary)]/60">
            <div class="font-bold">${esc(p.name)}</div>
            <div class="text-xs text-[var(--muted-foreground)]">Current Stock: <strong class="tabular text-[var(--foreground)]">${p.stock} ${esc(p.unit)}</strong></div>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Adjustment Type
              <select name="mode" class="px-3 py-2 rounded-xl border text-sm">
                <option value="add">Add Stock (+)</option>
                <option value="sub">Remove / Damaged (-)</option>
                <option value="set">Set Exact Count</option>
              </select>
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Quantity
              <input name="qty" type="number" step="0.01" min="0" required value="1" class="px-3 py-2 rounded-xl border text-sm tabular" />
            </label>
          </div>
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Reason
            <select name="reason" class="px-3 py-2 rounded-xl border text-sm">
              <option>Stock Count Correction</option>
              <option>Damaged / Expired</option>
              <option>Customer Return</option>
              <option>Opening Stock</option>
              <option>Personal Use</option>
            </select>
          </label>
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Notes
            <input name="notes" placeholder="Optional note" class="px-3 py-2 rounded-xl border text-sm" />
          </label>
        </form>`;
      openModal('Adjust Stock', body, `<button type="submit" form="adj-form" class="w-full py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-bold cursor-pointer">Apply Adjustment</button>`);
    }

    function submitStockAdjust(ev, id) {
      ev.preventDefault();
      const p = state.data.products.find(x => x.id === id);
      if (!p) return;
      const fd = new FormData(ev.target);
      const mode = fd.get('mode');
      const qty = Math.max(0, num(fd.get('qty')));
      const oldStock = num(p.stock);
      let newStock = oldStock;
      if (mode === 'add') newStock = oldStock + qty;
      else if (mode === 'sub') newStock = Math.max(0, oldStock - qty);
      else newStock = qty;
      p.stock = newStock;
      state.data.stockAdjustments.unshift({ id: uid('adj'), date: todayStr(), productId: p.id, productName: p.name, delta: newStock - oldStock, reason: String(fd.get('reason')), notes: String(fd.get('notes') || '') });
      saveData();
      closeModal();
      render();
      showToast(`Stock updated to ${newStock} ${p.unit}`);
    }

    // -------------------- Sale & Purchase Builder Modal --------------------
    function openSaleModal() {
      state.draft = {
        kind: 'sale',
        date: todayStr(),
        partyId: '',
        items: [],
        discount: 0,
        taxPct: num(state.data.settings.defaultTaxPct),
        paidMode: 'full', // full | credit | partial
        paidAmount: 0,
        paymentMethod: 'cash',
        notes: '',
      };
      renderDraftModal();
    }
    function openPurchaseModal() {
      state.draft = {
        kind: 'purchase',
        date: todayStr(),
        partyId: '',
        items: [],
        discount: 0,
        taxPct: 0,
        paidMode: 'full',
        paidAmount: 0,
        paymentMethod: 'cash',
        notes: '',
      };
      renderDraftModal();
    }

    function computeDraftTotals() {
      const d = state.draft;
      const subtotal = d.items.reduce((a, it) => a + num(it.qty) * num(it.unitPrice), 0);
      const discount = Math.min(subtotal, Math.max(0, num(d.discount)));
      const afterDisc = subtotal - discount;
      const taxAmount = d.kind === 'sale' ? (afterDisc * Math.max(0, num(d.taxPct))) / 100 : 0;
      const total = Math.round(afterDisc + taxAmount);
      const estProfit = d.kind === 'sale'
        ? afterDisc - d.items.reduce((a, it) => a + num(it.qty) * num(it.unitCost), 0)
        : 0;
      let paid = total;
      if (d.paidMode === 'credit') paid = 0;
      else if (d.paidMode === 'partial') paid = Math.min(total, Math.max(0, num(d.paidAmount)));
      const due = Math.max(0, total - paid);
      return { subtotal, discount, taxAmount: Math.round(taxAmount), total, estProfit, paid, due };
    }

    function renderDraftModal() {
      const d = state.draft;
      const isSale = d.kind === 'sale';
      const parties = state.data.parties.filter(p => p.type === (isSale ? 'customer' : 'supplier'));
      const t = computeDraftTotals();

      const body = `
        <div class="space-y-3 text-sm">
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Date
              <input type="date" value="${esc(d.date)}" onchange="state.draft.date=this.value" class="px-2.5 py-2 rounded-xl border text-xs" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">${isSale ? 'Customer' : 'Supplier'}
              <select onchange="state.draft.partyId=this.value" class="px-2.5 py-2 rounded-xl border text-xs">
                <option value="">${isSale ? 'Walk-in Cash Customer' : 'Cash Vendor'}</option>
                ${parties.map(p => `<option value="${p.id}" ${d.partyId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
              </select>
            </label>
          </div>

          <!-- Add Item Picker -->
          <div class="p-3 rounded-xl bg-[var(--secondary)]/50 border border-[var(--border)] space-y-2">
            <div class="text-xs font-bold">Add Product</div>
            <div class="flex gap-2">
              <select id="draft-prod-select" class="flex-1 min-w-0 px-2.5 py-2 rounded-xl border text-xs">
                <option value="">Select item from stock...</option>
                ${state.data.products.map(p => `<option value="${p.id}">${esc(p.name)}${p.variant ? ` (${esc(p.variant)})` : ''} — ${isSale ? fmtMoney(p.salePrice) : fmtMoney(p.purchasePrice)} [${p.stock} ${esc(p.unit)}]</option>`).join('')}
              </select>
              <button type="button" onclick="addDraftItem()" class="shrink-0 px-3 py-2 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-bold cursor-pointer">Add</button>
            </div>
          </div>

          <!-- Cart Items -->
          <div class="space-y-2">
            ${d.items.length === 0 ? `<div class="p-4 text-center text-xs text-[var(--muted-foreground)] border border-dashed border-[var(--border)] rounded-xl">No items added yet.</div>` :
            d.items.map((it, idx) => `
              <div class="p-2.5 rounded-xl border border-[var(--border)] space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="font-semibold text-xs truncate">${esc(it.name)}${it.variant ? ` · ${esc(it.variant)}` : ''}</div>
                    <div class="text-xs text-[var(--muted-foreground)]">${isSale ? `Stock: ${it.availStock} ${esc(it.unit)} · Cost ${fmtMoney(it.unitCost)}` : `Current stock: ${it.availStock} ${esc(it.unit)}`}</div>
                  </div>
                  <button onclick="removeDraftItem(${idx})" class="text-[var(--error)] p-1 cursor-pointer" title="Remove">${ICONS.trash}</button>
                </div>
                <div class="grid grid-cols-3 gap-2 items-center text-xs">
                  <label class="flex flex-col gap-0.5 text-[var(--muted-foreground)]">Qty
                    <input type="number" step="0.01" min="0.01" value="${it.qty}" onchange="updateDraftItem(${idx},'qty',this.value)" class="px-2 py-1.5 rounded-lg border text-xs tabular" />
                  </label>
                  <label class="flex flex-col gap-0.5 text-[var(--muted-foreground)]">Rate (${esc(state.data.settings.currencySymbol)})
                    <input type="number" step="0.01" min="0" value="${it.unitPrice}" onchange="updateDraftItem(${idx},'unitPrice',this.value)" class="px-2 py-1.5 rounded-lg border text-xs tabular" />
                  </label>
                  <div class="text-right">
                    <div class="text-[var(--muted-foreground)]">Amount</div>
                    <div class="font-bold tabular text-sm mt-0.5">${fmtMoney(num(it.qty) * num(it.unitPrice))}</div>
                  </div>
                </div>
              </div>`).join('')}
          </div>

          <!-- Totals & Discount / Tax -->
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Discount (${esc(state.data.settings.currencySymbol)})
              <input type="number" step="1" min="0" value="${d.discount}" onchange="state.draft.discount=num(this.value);renderDraftModal();" class="px-2.5 py-2 rounded-xl border text-xs tabular" />
            </label>
            ${isSale ? `
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Tax % (optional)
              <input type="number" step="0.5" min="0" max="50" value="${d.taxPct}" onchange="state.draft.taxPct=num(this.value);renderDraftModal();" class="px-2.5 py-2 rounded-xl border text-xs tabular" />
            </label>` : `
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Payment Method
              <select onchange="state.draft.paymentMethod=this.value" class="px-2.5 py-2 rounded-xl border text-xs">
                ${['cash', 'bank', 'easypaisa', 'jazzcash'].map(m => `<option value="${m}" ${d.paymentMethod === m ? 'selected' : ''}>${methodLabel(m)}</option>`).join('')}
              </select>
            </label>`}
          </div>

          <!-- Payment Mode -->
          <div class="p-3 rounded-xl bg-[var(--secondary)]/40 border border-[var(--border)] space-y-2">
            <div class="text-xs font-bold">Payment Status</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${[['full', 'Full Paid'], ['partial', 'Partial'], ['credit', 'Full Credit']].map(([k, lbl]) => `
                <button type="button" onclick="state.draft.paidMode='${k}';if('${k}'==='partial'&&!state.draft.paidAmount)state.draft.paidAmount=Math.round(${t.total}/2);renderDraftModal();" class="py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${d.paidMode === k ? 'chip-active' : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted-foreground)]'}">${lbl}</button>
              `).join('')}
            </div>
            <div class="grid grid-cols-2 gap-2">
              ${d.paidMode === 'partial' ? `
              <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Paid Now
                <input type="number" step="1" min="0" max="${t.total}" value="${d.paidAmount}" onchange="state.draft.paidAmount=num(this.value);renderDraftModal();" class="px-2.5 py-2 rounded-xl border text-xs tabular" />
              </label>` : `<div></div>`}
              ${d.paidMode !== 'credit' && isSale ? `
              <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Method
                <select onchange="state.draft.paymentMethod=this.value" class="px-2.5 py-2 rounded-xl border text-xs">
                  ${['cash', 'bank', 'easypaisa', 'jazzcash'].map(m => `<option value="${m}" ${d.paymentMethod === m ? 'selected' : ''}>${methodLabel(m)}</option>`).join('')}
                </select>
              </label>` : `<div></div>`}
            </div>
          </div>

          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Notes
            <input value="${esc(d.notes)}" onchange="state.draft.notes=this.value" placeholder="Optional memo..." class="px-3 py-2 rounded-xl border text-xs" />
          </label>
        </div>`;

      const foot = `
        <div class="space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="text-[var(--muted-foreground)]">Subtotal ${fmtMoney(t.subtotal)}${t.discount > 0 ? ` · Disc -${fmtMoney(t.discount)}` : ''}${t.taxAmount > 0 ? ` · Tax +${fmtMoney(t.taxAmount)}` : ''}</span>
            ${isSale ? `<span class="font-semibold tabular ${t.estProfit >= 0 ? 'text-[var(--success)]' : 'text-[var(--error)]'}">Profit ${fmtMoney(t.estProfit)}</span>` : ''}
          </div>
          <button type="button" onclick="saveDraftTransaction()" class="w-full py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-bold flex items-center justify-between px-4 cursor-pointer">
            <span>Save ${isSale ? 'Invoice' : 'Purchase Bill'}</span>
            <span class="tabular">${fmtMoney(t.total)}${t.due > 0 ? ` (Due ${fmtMoney(t.due)})` : ''}</span>
          </button>
        </div>`;
      openModal(isSale ? 'New Sale Invoice' : 'New Purchase (Stock In)', body, foot);
    }

    function addDraftItem() {
      const sel = document.getElementById('draft-prod-select');
      const pid = sel?.value;
      if (!pid) return;
      const p = state.data.products.find(x => x.id === pid);
      if (!p) return;
      const existing = state.draft.items.find(i => i.productId === p.id);
      if (existing) {
        existing.qty = num(existing.qty) + 1;
      } else {
        state.draft.items.push({
          productId: p.id,
          name: p.name,
          variant: p.variant || '',
          unit: p.unit || 'pcs',
          availStock: num(p.stock),
          qty: 1,
          unitPrice: state.draft.kind === 'sale' ? num(p.salePrice) : num(p.purchasePrice),
          unitCost: num(p.purchasePrice),
        });
      }
      renderDraftModal();
    }
    function updateDraftItem(idx, field, val) {
      if (!state.draft.items[idx]) return;
      state.draft.items[idx][field] = Math.max(field === 'qty' ? 0.01 : 0, num(val));
      renderDraftModal();
    }
    function removeDraftItem(idx) {
      state.draft.items.splice(idx, 1);
      renderDraftModal();
    }

    function saveDraftTransaction() {
      const d = state.draft;
      if (!d || d.items.length === 0) return showToast('Please add at least one product');
      const isSale = d.kind === 'sale';
      const t = computeDraftTotals();

      if (isSale) {
        // Check stock warning
        for (const it of d.items) {
          const p = state.data.products.find(x => x.id === it.productId);
          if (p && num(it.qty) > num(p.stock)) {
            if (!confirm(`${p.name} only has ${p.stock} ${p.unit} in stock. Sell ${it.qty} anyway?`)) return;
          }
        }
        const cust = d.partyId ? state.data.parties.find(x => x.id === d.partyId) : null;
        if (t.due > 0 && !cust) {
          return showToast('Select a customer for credit / partial payment');
        }
        // Deduct stock
        d.items.forEach(it => {
          const p = state.data.products.find(x => x.id === it.productId);
          if (p) p.stock = Math.max(0, num(p.stock) - num(it.qty));
        });
        const sale = {
          id: uid('sal'),
          invoiceNo: nextDocNo('sale'),
          date: d.date,
          createdAt: new Date().toISOString(),
          customerId: cust ? cust.id : null,
          customerName: cust ? cust.name : 'Walk-in Customer',
          items: d.items.map(it => ({
            productId: it.productId, name: it.name, variant: it.variant, unit: it.unit,
            qty: num(it.qty), salePrice: num(it.unitPrice), unitCost: num(it.unitCost),
            lineTotal: Math.round(num(it.qty) * num(it.unitPrice)),
          })),
          subtotal: Math.round(t.subtotal),
          discount: Math.round(t.discount),
          taxPct: num(d.taxPct),
          taxAmount: t.taxAmount,
          total: t.total,
          paidAmount: t.paid,
          dueAmount: t.due,
          paymentMethod: d.paidMode === 'credit' ? 'credit' : d.paymentMethod,
          notes: d.notes || '',
        };
        state.data.sales.unshift(sale);
        saveData();
        render();
        openReceiptModal('sale', sale.id);
        showToast(`Invoice ${sale.invoiceNo} saved`);
      } else {
        const sup = d.partyId ? state.data.parties.find(x => x.id === d.partyId) : null;
        if (t.due > 0 && !sup) {
          return showToast('Select a supplier for credit / partial purchase');
        }
        // Increase stock & update weighted-average cost
        d.items.forEach(it => {
          const p = state.data.products.find(x => x.id === it.productId);
          if (p) {
            const oldQty = Math.max(0, num(p.stock));
            const newQty = num(it.qty);
            const oldCost = num(p.purchasePrice);
            const newCost = num(it.unitPrice);
            if (oldQty + newQty > 0) {
              p.purchasePrice = Math.round(((oldQty * oldCost) + (newQty * newCost)) / (oldQty + newQty));
            }
            p.stock = oldQty + newQty;
          }
        });
        const pur = {
          id: uid('pur'),
          billNo: nextDocNo('purchase'),
          date: d.date,
          createdAt: new Date().toISOString(),
          supplierId: sup ? sup.id : null,
          supplierName: sup ? sup.name : 'Cash Vendor',
          items: d.items.map(it => ({
            productId: it.productId, name: it.name, variant: it.variant, unit: it.unit,
            qty: num(it.qty), purchasePrice: num(it.unitPrice),
            lineTotal: Math.round(num(it.qty) * num(it.unitPrice)),
          })),
          subtotal: Math.round(t.subtotal),
          discount: Math.round(t.discount),
          total: t.total,
          paidAmount: t.paid,
          dueAmount: t.due,
          paymentMethod: d.paidMode === 'credit' ? 'credit' : d.paymentMethod,
          notes: d.notes || '',
        };
        state.data.purchases.unshift(pur);
        saveData();
        render();
        openReceiptModal('purchase', pur.id);
        showToast(`Purchase ${pur.billNo} saved — stock updated`);
      }
    }

    // -------------------- Receipt / Invoice Modal + Print + WhatsApp --------------------
    function buildReceiptHTML(kind, doc) {
      const st = state.data.settings;
      const isSale = kind === 'sale';
      const docNo = isSale ? doc.invoiceNo : doc.billNo;
      const partyName = isSale ? doc.customerName : doc.supplierName;
      return `
        <div class="space-y-3 text-sm">
          <div class="text-center border-b border-dashed border-[var(--border)] pb-3">
            <div class="text-lg font-extrabold">${esc(st.businessName)}</div>
            ${st.address ? `<div class="text-xs text-[var(--muted-foreground)]">${esc(st.address)}</div>` : ''}
            ${st.phone ? `<div class="text-xs text-[var(--muted-foreground)]">Tel: ${esc(st.phone)}</div>` : ''}
            <div class="mt-2 inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-[var(--secondary)]">${isSale ? 'SALES INVOICE' : 'PURCHASE BILL'} · ${esc(docNo)}</div>
          </div>
          <div class="flex items-start justify-between text-xs gap-2">
            <div>
              <div class="text-[var(--muted-foreground)]">${isSale ? 'Bill To' : 'Supplier'}</div>
              <div class="font-bold text-sm">${esc(partyName)}</div>
            </div>
            <div class="text-right">
              <div class="text-[var(--muted-foreground)]">Date</div>
              <div class="font-semibold">${fmtDate(doc.date)}</div>
            </div>
          </div>
          <table class="w-full text-xs border-collapse">
            <thead>
              <tr class="border-y border-[var(--border)] text-[var(--muted-foreground)]">
                <th class="text-left py-1.5 font-semibold">Item</th>
                <th class="text-right py-1.5 font-semibold">Qty</th>
                <th class="text-right py-1.5 font-semibold">Rate</th>
                <th class="text-right py-1.5 font-semibold">Total</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border)]/60">
              ${(doc.items || []).map(it => `
                <tr>
                  <td class="py-2 pr-1 font-medium">${esc(it.name)}${it.variant ? `<div class="text-[var(--muted-foreground)]">${esc(it.variant)}</div>` : ''}</td>
                  <td class="py-2 text-right tabular">${it.qty} ${esc(it.unit)}</td>
                  <td class="py-2 text-right tabular">${fmtMoney(isSale ? it.salePrice : it.purchasePrice)}</td>
                  <td class="py-2 text-right font-semibold tabular">${fmtMoney(it.lineTotal)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
          <div class="border-t border-[var(--border)] pt-2.5 space-y-1 text-xs">
            <div class="flex justify-between"><span>Subtotal</span><span class="tabular">${fmtMoney(doc.subtotal)}</span></div>
            ${num(doc.discount) > 0 ? `<div class="flex justify-between"><span>Discount</span><span class="tabular">-${fmtMoney(doc.discount)}</span></div>` : ''}
            ${num(doc.taxAmount) > 0 ? `<div class="flex justify-between"><span>Tax (${doc.taxPct}%)</span><span class="tabular">+${fmtMoney(doc.taxAmount)}</span></div>` : ''}
            <div class="flex justify-between text-base font-extrabold pt-1 border-t border-dashed border-[var(--border)]">
              <span>Grand Total</span><span class="tabular">${fmtMoney(doc.total)}</span>
            </div>
            <div class="flex justify-between"><span>Paid (${esc(methodLabel(doc.paymentMethod))})</span><span class="tabular text-[var(--success)] font-semibold">${fmtMoney(doc.paidAmount)}</span></div>
            ${num(doc.dueAmount) > 0 ? `<div class="flex justify-between font-bold text-[var(--warning)]"><span>Balance Due</span><span class="tabular">${fmtMoney(doc.dueAmount)}</span></div>` : ''}
          </div>
          ${doc.notes ? `<div class="text-xs p-2 rounded-lg bg-[var(--secondary)]/50">Note: ${esc(doc.notes)}</div>` : ''}
          ${st.receiptFooter ? `<div class="text-center text-xs text-[var(--muted-foreground)] pt-2 border-t border-dashed border-[var(--border)]">${esc(st.receiptFooter)}</div>` : ''}
        </div>`;
    }

    function openReceiptModal(kind, id) {
      const doc = (kind === 'sale' ? state.data.sales : state.data.purchases).find(x => x.id === id);
      if (!doc) return;
      const isSale = kind === 'sale';
      const partyId = isSale ? doc.customerId : doc.supplierId;
      const party = partyId ? state.data.parties.find(p => p.id === partyId) : null;
      const waText = buildReceiptWhatsAppText(kind, doc);
      const waUrl = `https://wa.me/${cleanPhoneForWA(party?.phone || '')}?text=${encodeURIComponent(waText)}`;

      const foot = `
        <div class="grid grid-cols-3 gap-2">
          <button onclick="printReceipt('${kind}','${id}')" class="py-2 rounded-xl bg-[var(--secondary)] text-[var(--secondary-foreground)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer">${ICONS.printer} Print/PDF</button>
          <a href="${waUrl}" target="_blank" rel="noopener" class="py-2 rounded-xl bg-[var(--success)] text-white text-xs font-bold flex items-center justify-center gap-1.5">${ICONS.whatsapp} WhatsApp</a>
          <button onclick="deleteTransaction('${kind}','${id}')" class="py-2 rounded-xl bg-[var(--error)]/12 text-[var(--error)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer">${ICONS.trash} Delete</button>
        </div>`;
      openModal(isSale ? doc.invoiceNo : doc.billNo, buildReceiptHTML(kind, doc), foot);
    }

    function buildReceiptWhatsAppText(kind, doc) {
      const st = state.data.settings;
      const isSale = kind === 'sale';
      const lines = [
        `*${st.businessName}*`,
        `${isSale ? 'Invoice' : 'Purchase Bill'}: ${isSale ? doc.invoiceNo : doc.billNo}`,
        `Date: ${fmtDate(doc.date)}`,
        `${isSale ? 'Customer' : 'Supplier'}: ${isSale ? doc.customerName : doc.supplierName}`,
        `------------------`,
        ...(doc.items || []).map(it => `${it.name} (${it.qty} ${it.unit}) = ${fmtMoney(it.lineTotal)}`),
        `------------------`,
        ...(num(doc.discount) > 0 ? [`Discount: -${fmtMoney(doc.discount)}`] : []),
        ...(num(doc.taxAmount) > 0 ? [`Tax: +${fmtMoney(doc.taxAmount)}`] : []),
        `*Total: ${fmtMoney(doc.total)}*`,
        `Paid: ${fmtMoney(doc.paidAmount)}`,
        ...(num(doc.dueAmount) > 0 ? [`*Balance Due: ${fmtMoney(doc.dueAmount)}*`] : ['Status: PAID']),
        ``,
        st.receiptFooter || 'Thank you!',
      ];
      return lines.join('\n');
    }

    function printReceipt(kind, id) {
      const doc = (kind === 'sale' ? state.data.sales : state.data.purchases).find(x => x.id === id);
      if (!doc) return;
      document.getElementById('print-area').innerHTML = `<div style="max-width:420px;margin:0 auto;font-family:sans-serif;">${buildReceiptHTML(kind, doc)}</div>`;
      window.print();
    }

    function deleteTransaction(kind, id) {
      const isSale = kind === 'sale';
      const arr = isSale ? state.data.sales : state.data.purchases;
      const doc = arr.find(x => x.id === id);
      if (!doc) return;
      if (!confirm(`Delete ${isSale ? doc.invoiceNo : doc.billNo}? Stock quantities will be automatically reversed.`)) return;
      // Reverse stock
      (doc.items || []).forEach(it => {
        const p = state.data.products.find(x => x.id === it.productId);
        if (p) p.stock = isSale ? num(p.stock) + num(it.qty) : Math.max(0, num(p.stock) - num(it.qty));
      });
      if (isSale) state.data.sales = state.data.sales.filter(x => x.id !== id);
      else state.data.purchases = state.data.purchases.filter(x => x.id !== id);
      saveData();
      closeModal();
      render();
      showToast('Transaction deleted & stock reversed');
    }

    // -------------------- Party, Statement & Payment Modals --------------------
    function openPartyModal(type = 'customer', id = null) {
      const p = id ? state.data.parties.find(x => x.id === id) : null;
      const t = p?.type || type;
      const body = `
        <form id="party-form" onsubmit="saveParty(event, '${t}', ${id ? `'${id}'` : 'null'})" class="space-y-3 text-sm">
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">${t === 'customer' ? 'Customer' : 'Supplier'} Name *
            <input name="name" required value="${esc(p?.name || '')}" placeholder="e.g., Malik Traders" class="px-3 py-2.5 rounded-xl border text-sm" />
          </label>
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Phone / WhatsApp
            <input name="phone" value="${esc(p?.phone || '')}" placeholder="0300-1234567" class="px-3 py-2 rounded-xl border text-sm" />
          </label>
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Address
            <input name="address" value="${esc(p?.address || '')}" placeholder="Shop / city" class="px-3 py-2 rounded-xl border text-sm" />
          </label>
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Opening Balance (${esc(state.data.settings.currencySymbol)})
            <input name="openingBalance" type="number" step="1" value="${esc(p?.openingBalance ?? 0)}" class="px-3 py-2 rounded-xl border text-sm tabular" />
            <span class="text-xs text-[var(--muted-foreground)]">Previous ${t === 'customer' ? 'udhaar receivable from customer' : 'balance payable to supplier'}</span>
          </label>
        </form>`;
      openModal(p ? `Edit ${t === 'customer' ? 'Customer' : 'Supplier'}` : `Add ${t === 'customer' ? 'Customer' : 'Supplier'}`, body,
        `<button type="submit" form="party-form" class="w-full py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-bold cursor-pointer">Save</button>`);
    }

    function saveParty(ev, type, id) {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const item = {
        type,
        name: String(fd.get('name') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        address: String(fd.get('address') || '').trim(),
        openingBalance: num(fd.get('openingBalance')),
      };
      if (id) {
        const idx = state.data.parties.findIndex(x => x.id === id);
        if (idx >= 0) state.data.parties[idx] = { ...state.data.parties[idx], ...item };
      } else {
        state.data.parties.unshift({ id: uid(type === 'customer' ? 'c' : 's'), ...item });
      }
      saveData();
      closeModal();
      render();
      showToast('Party saved');
    }

    function openPartyStatement(partyId) {
      const p = state.data.parties.find(x => x.id === partyId);
      if (!p) return;
      const isCust = p.type === 'customer';
      const bal = getPartyBalance(p);

      const rows = [];
      if (num(p.openingBalance) !== 0) {
        rows.push({ date: '1970-01-01', label: 'Opening Balance', ref: '-', debit: isCust ? num(p.openingBalance) : 0, credit: !isCust ? num(p.openingBalance) : 0, displayDate: 'Opening' });
      }
      if (isCust) {
        state.data.sales.filter(s => s.customerId === p.id).forEach(s => {
          rows.push({ date: s.date, ts: s.createdAt || s.date, label: `Sale Invoice`, ref: s.invoiceNo, debit: num(s.total), credit: num(s.paidAmount), displayDate: fmtShortDate(s.date) });
        });
        state.data.ledgerPayments.filter(lp => lp.partyId === p.id && lp.direction === 'in').forEach(lp => {
          rows.push({ date: lp.date, ts: lp.createdAt || lp.date, label: `Payment Received (${methodLabel(lp.paymentMethod)})`, ref: lp.notes || 'Cash In', debit: 0, credit: num(lp.amount), displayDate: fmtShortDate(lp.date) });
        });
      } else {
        state.data.purchases.filter(x => x.supplierId === p.id).forEach(x => {
          rows.push({ date: x.date, ts: x.createdAt || x.date, label: `Purchase Bill`, ref: x.billNo, debit: num(x.paidAmount), credit: num(x.total), displayDate: fmtShortDate(x.date) });
        });
        state.data.ledgerPayments.filter(lp => lp.partyId === p.id && lp.direction === 'out').forEach(lp => {
          rows.push({ date: lp.date, ts: lp.createdAt || lp.date, label: `Payment Paid (${methodLabel(lp.paymentMethod)})`, ref: lp.notes || 'Cash Out', debit: num(lp.amount), credit: 0, displayDate: fmtShortDate(lp.date) });
        });
      }
      rows.sort((a, b) => String(a.ts || a.date).localeCompare(String(b.ts || b.date)));
      let running = 0;
      const ledgerRows = rows.map(r => {
        running += isCust ? (r.debit - r.credit) : (r.credit - r.debit);
        return { ...r, running };
      }).reverse();

      const waMsg = `Assalam-o-Alaikum ${p.name},\nThis is a friendly reminder from *${state.data.settings.businessName}*.\nYour current ${isCust ? 'pending balance' : 'account balance'} is *${fmtMoney(Math.abs(bal))}*.\nThank you!`;
      const waUrl = `https://wa.me/${cleanPhoneForWA(p.phone || '')}?text=${encodeURIComponent(waMsg)}`;

      const body = `
        <div class="space-y-3 text-sm">
          <div class="p-3.5 rounded-xl bg-[var(--secondary)]/60 flex items-center justify-between gap-2">
            <div>
              <div class="font-bold text-base">${esc(p.name)}</div>
              <div class="text-xs text-[var(--muted-foreground)]">${esc(p.phone || 'No phone')}${p.address ? ` · ${esc(p.address)}` : ''}</div>
            </div>
            <div class="text-right">
              <div class="text-xs text-[var(--muted-foreground)]">${isCust ? 'Receivable' : 'Payable'}</div>
              <div class="text-lg font-extrabold tabular ${bal > 0 ? (isCust ? 'text-[var(--success)]' : 'text-[var(--error)]') : ''}">${fmtMoney(Math.abs(bal))}</div>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="openPartyModal('${p.type}','${p.id}')" class="px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-semibold cursor-pointer">${ICONS.edit} Edit</button>
            <a href="${waUrl}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-[var(--success)] text-white text-xs font-semibold flex items-center gap-1">${ICONS.whatsapp} Remind</a>
            <button onclick="deleteParty('${p.id}')" class="px-3 py-1.5 rounded-lg bg-[var(--error)]/12 text-[var(--error)] text-xs font-semibold ml-auto cursor-pointer">${ICONS.trash} Delete</button>
          </div>
          <div class="border border-[var(--border)] rounded-xl divide-y divide-[var(--border)] max-h-72 overflow-y-auto">
            ${ledgerRows.length === 0 ? `<div class="p-4 text-center text-xs text-[var(--muted-foreground)]">No transactions yet.</div>` :
            ledgerRows.map(r => `
              <div class="px-3 py-2.5 flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0">
                  <div class="font-semibold truncate">${esc(r.label)}</div>
                  <div class="text-[var(--muted-foreground)]">${esc(r.displayDate)} · ${esc(r.ref)}</div>
                </div>
                <div class="text-right shrink-0 tabular">
                  <div>${r.debit > 0 ? `<span class="text-[var(--error)]">Dr ${fmtMoney(r.debit)}</span>` : ''} ${r.credit > 0 ? `<span class="text-[var(--success)]">Cr ${fmtMoney(r.credit)}</span>` : ''}</div>
                  <div class="font-bold text-[var(--foreground)]">Bal ${fmtMoney(r.running)}</div>
                </div>
              </div>`).join('')}
          </div>
        </div>`;
      const foot = `<button onclick="openPaymentModal('${p.id}')" class="w-full py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-bold cursor-pointer">${isCust ? 'Record Payment Received' : 'Record Payment Paid'}</button>`;
      openModal(`${isCust ? 'Customer' : 'Supplier'} Ledger`, body, foot);
    }

    function deleteParty(id) {
      const p = state.data.parties.find(x => x.id === id);
      if (!p) return;
      if (!confirm(`Delete "${p.name}"? Existing invoices remain saved.`)) return;
      state.data.parties = state.data.parties.filter(x => x.id !== id);
      saveData();
      closeModal();
      render();
      showToast('Party deleted');
    }

    function openPaymentModal(partyId = '') {
      const parties = state.data.parties;
      if (!parties.length) return showToast('Add a customer or supplier first');
      const selected = partyId ? parties.find(p => p.id === partyId) : parties[0];
      const bal = selected ? getPartyBalance(selected) : 0;
      const body = `
        <form id="pay-form" onsubmit="savePayment(event)" class="space-y-3 text-sm">
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Select Customer / Supplier *
            <select name="partyId" required class="px-3 py-2.5 rounded-xl border text-sm">
              ${parties.map(p => `<option value="${p.id}" ${p.id === selected?.id ? 'selected' : ''}>${esc(p.name)} (${p.type === 'customer' ? 'Customer' : 'Supplier'} · Bal ${fmtMoney(Math.abs(getPartyBalance(p)))})</option>`).join('')}
            </select>
          </label>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Amount (${esc(state.data.settings.currencySymbol)}) *
              <input name="amount" type="number" step="1" min="1" required value="${bal > 0 ? Math.round(bal) : ''}" placeholder="e.g., 5000" class="px-3 py-2 rounded-xl border text-sm tabular" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Date
              <input name="date" type="date" value="${todayStr()}" class="px-3 py-2 rounded-xl border text-sm" />
            </label>
          </div>
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Payment Method
            <select name="paymentMethod" class="px-3 py-2 rounded-xl border text-sm">
              <option value="cash">Cash</option>
              <option value="bank">Bank Transfer</option>
              <option value="easypaisa">Easypaisa</option>
              <option value="jazzcash">JazzCash</option>
            </select>
          </label>
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Notes
            <input name="notes" placeholder="Optional reference" class="px-3 py-2 rounded-xl border text-sm" />
          </label>
        </form>`;
      openModal('Record Udhaar / Ledger Payment', body, `<button type="submit" form="pay-form" class="w-full py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-bold cursor-pointer">Save Payment</button>`);
    }

    function savePayment(ev) {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const p = state.data.parties.find(x => x.id === fd.get('partyId'));
      if (!p) return;
      const amt = Math.max(1, num(fd.get('amount')));
      state.data.ledgerPayments.unshift({
        id: uid('lp'),
        date: String(fd.get('date') || todayStr()),
        createdAt: new Date().toISOString(),
        partyId: p.id,
        partyType: p.type,
        partyName: p.name,
        direction: p.type === 'customer' ? 'in' : 'out',
        amount: Math.round(amt),
        paymentMethod: String(fd.get('paymentMethod') || 'cash'),
        notes: String(fd.get('notes') || '').trim(),
      });
      saveData();
      closeModal();
      render();
      showToast(`${p.type === 'customer' ? 'Received' : 'Paid'} ${fmtMoney(amt)}`);
    }

    // -------------------- Expense Modal --------------------
    function openExpenseModal() {
      const cats = ['Rent', 'Salaries', 'Electricity & Utilities', 'Transport / Freight', 'Tea & Refreshments', 'Repairs & Maintenance', 'Marketing', 'Other'];
      const body = `
        <form id="exp-form" onsubmit="saveExpense(event)" class="space-y-3 text-sm">
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Expense Title *
            <input name="title" required placeholder="e.g., Shop electricity bill" class="px-3 py-2.5 rounded-xl border text-sm" />
          </label>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Category
              <select name="category" class="px-3 py-2 rounded-xl border text-sm">
                ${cats.map(c => `<option>${c}</option>`).join('')}
              </select>
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Amount (${esc(state.data.settings.currencySymbol)}) *
              <input name="amount" type="number" step="1" min="1" required class="px-3 py-2 rounded-xl border text-sm tabular" />
            </label>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Date
              <input name="date" type="date" value="${todayStr()}" class="px-3 py-2 rounded-xl border text-sm" />
            </label>
            <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Paid Via
              <select name="paymentMethod" class="px-3 py-2 rounded-xl border text-sm">
                <option value="cash">Cash</option>
                <option value="bank">Bank Transfer</option>
                <option value="easypaisa">Easypaisa</option>
                <option value="jazzcash">JazzCash</option>
              </select>
            </label>
          </div>
          <label class="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">Notes
            <input name="notes" placeholder="Optional" class="px-3 py-2 rounded-xl border text-sm" />
          </label>
        </form>`;
      openModal('Add Business Expense', body, `<button type="submit" form="exp-form" class="w-full py-2.5 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-bold cursor-pointer">Save Expense</button>`);
    }

    function saveExpense(ev) {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      state.data.expenses.unshift({
        id: uid('exp'),
        date: String(fd.get('date') || todayStr()),
        createdAt: new Date().toISOString(),
        category: String(fd.get('category') || 'Other'),
        title: String(fd.get('title') || '').trim(),
        amount: Math.round(Math.max(1, num(fd.get('amount')))),
        paymentMethod: String(fd.get('paymentMethod') || 'cash'),
        notes: String(fd.get('notes') || '').trim(),
      });
      saveData();
      closeModal();
      render();
      showToast('Expense added');
    }

    function deleteExpense(id) {
      if (!confirm('Delete this expense entry?')) return;
      state.data.expenses = state.data.expenses.filter(e => e.id !== id);
      saveData();
      render();
      showToast('Expense deleted');
    }

    // -------------------- Print P&L & Export / Backup --------------------
    function printPnL() {
      const b = getDateBounds();
      const s = calcSummary(b.from, b.to);
      document.getElementById('print-area').innerHTML = `
        <div style="max-width:680px;margin:0 auto;font-family:sans-serif;font-size:13px;">
          <h1 style="margin:0;font-size:20px;">${esc(state.data.settings.businessName)}</h1>
          <p style="margin:4px 0 12px;color:#555;">Profit &amp; Loss Statement · ${esc(b.label)} (${fmtDate(b.from === '1970-01-01' ? todayStr() : b.from)} to ${fmtDate(b.to === '2999-12-31' ? todayStr() : b.to)})</p>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:6px;border-bottom:1px solid #ddd;">Gross Sales Revenue</td><td style="padding:6px;border-bottom:1px solid #ddd;text-align:right;">${fmtMoney(s.grossSales)}</td></tr>
            <tr><td style="padding:6px;border-bottom:1px solid #ddd;">Discounts</td><td style="padding:6px;border-bottom:1px solid #ddd;text-align:right;">-${fmtMoney(s.discounts)}</td></tr>
            <tr style="font-weight:bold;"><td style="padding:6px;border-bottom:1px solid #ddd;">Net Revenue</td><td style="padding:6px;border-bottom:1px solid #ddd;text-align:right;">${fmtMoney(s.netRevenue)}</td></tr>
            <tr><td style="padding:6px;border-bottom:1px solid #ddd;">Cost of Goods Sold (COGS)</td><td style="padding:6px;border-bottom:1px solid #ddd;text-align:right;">-${fmtMoney(s.cogs)}</td></tr>
            <tr style="font-weight:bold;"><td style="padding:6px;border-bottom:1px solid #ddd;">Gross Profit (${s.grossMargin.toFixed(1)}%)</td><td style="padding:6px;border-bottom:1px solid #ddd;text-align:right;">${fmtMoney(s.grossProfit)}</td></tr>
            <tr><td style="padding:6px;border-bottom:1px solid #ddd;">Operating Expenses</td><td style="padding:6px;border-bottom:1px solid #ddd;text-align:right;">-${fmtMoney(s.totalExpenses)}</td></tr>
            <tr style="font-weight:bold;font-size:15px;"><td style="padding:10px 6px;border-top:2px solid #111;">Net ${s.netProfit >= 0 ? 'Profit' : 'Loss'} (${s.netMargin.toFixed(1)}%)</td><td style="padding:10px 6px;border-top:2px solid #111;text-align:right;">${fmtMoney(s.netProfit, true)}</td></tr>
          </table>
        </div>`;
      window.print();
    }

    function downloadFile(filename, content, mime = 'text/plain;charset=utf-8') {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }
    function csvCell(v) {
      const s = String(v ?? '');
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    }
    function exportJSONBackup() {
      state.data.settings.lastBackupAt = new Date().toISOString();
      saveData();
      downloadFile(`karobar-backup-${todayStr()}.json`, JSON.stringify(state.data, null, 2), 'application/json');
      renderChrome();
      showToast('Full JSON backup downloaded');
    }
    function importJSONBackup(ev) {
      const file = ev.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !parsed.settings || !Array.isArray(parsed.products)) throw new Error('Invalid backup format');
          if (!confirm(`Restore backup with ${parsed.products.length} products, ${(parsed.sales || []).length} sales, ${(parsed.parties || []).length} parties? This replaces current data.`)) return;
          state.data = { ...createEmptyData(), ...parsed };
          saveData();
          render();
          showToast('Backup restored successfully');
        } catch (err) {
          showToast('Could not read backup file');
        }
      };
      reader.readAsText(file);
      ev.target.value = '';
    }
    function exportInventoryCSV() {
      const header = ['Name', 'SKU', 'Category', 'Variant', 'Unit', 'Purchase Cost', 'Sale Price', 'Stock', 'Min Stock', 'Stock Value'];
      const rows = state.data.products.map(p => [p.name, p.sku, p.category, p.variant, p.unit, p.purchasePrice, p.salePrice, p.stock, p.minStock, Math.max(0, num(p.stock)) * num(p.purchasePrice)]);
      downloadFile(`inventory-${todayStr()}.csv`, [header, ...rows].map(r => r.map(csvCell).join(',')).join('\n'), 'text/csv');
      showToast('Inventory CSV exported');
    }
    function exportSalesCSV() {
      const header = ['Invoice #', 'Date', 'Customer', 'Subtotal', 'Discount', 'Tax', 'Total', 'Paid', 'Due', 'Method', 'COGS', 'Profit'];
      const rows = state.data.sales.map(s => {
        const cogs = (s.items || []).reduce((a, it) => a + num(it.qty) * num(it.unitCost), 0);
        return [s.invoiceNo, s.date, s.customerName, s.subtotal, s.discount, s.taxAmount, s.total, s.paidAmount, s.dueAmount, s.paymentMethod, cogs, (num(s.subtotal) - num(s.discount) - cogs)];
      });
      downloadFile(`sales-${todayStr()}.csv`, [header, ...rows].map(r => r.map(csvCell).join(',')).join('\n'), 'text/csv');
      showToast('Sales CSV exported');
    }
    function exportExpensesCSV() {
      const header = ['Date', 'Category', 'Title', 'Amount', 'Method', 'Notes'];
      const rows = state.data.expenses.map(e => [e.date, e.category, e.title, e.amount, e.paymentMethod, e.notes]);
      downloadFile(`expenses-${todayStr()}.csv`, [header, ...rows].map(r => r.map(csvCell).join(',')).join('\n'), 'text/csv');
      showToast('Expenses CSV exported');
    }
    function exportPartiesCSV() {
      const header = ['Type', 'Name', 'Phone', 'Address', 'Opening Balance', 'Current Balance'];
      const rows = state.data.parties.map(p => [p.type, p.name, p.phone, p.address, p.openingBalance, getPartyBalance(p)]);
      downloadFile(`udhaar-ledger-${todayStr()}.csv`, [header, ...rows].map(r => r.map(csvCell).join(',')).join('\n'), 'text/csv');
      showToast('Ledger CSV exported');
    }
    function exportPnLCSV() {
      const b = getDateBounds();
      const s = calcSummary(b.from, b.to);
      const rows = [
        ['Metric', `Amount (${state.data.settings.currencySymbol})`],
        ['Period', b.label],
        ['Gross Sales', s.grossSales],
        ['Discounts', -s.discounts],
        ['Net Revenue', s.netRevenue],
        ['COGS', -s.cogs],
        ['Gross Profit', s.grossProfit],
        ['Gross Margin %', s.grossMargin.toFixed(2)],
        ['Operating Expenses', -s.totalExpenses],
        ['Net Profit / Loss', s.netProfit],
        ['Net Margin %', s.netMargin.toFixed(2)],
      ];
      downloadFile(`profit-loss-${todayStr()}.csv`, rows.map(r => r.map(csvCell).join(',')).join('\n'), 'text/csv');
      showToast('P&L CSV exported');
    }
    function resetDemoData() {
      if (!confirm('Reload sample demo data? Your current entries will be replaced.')) return;
      state.data = createDemoData();
      saveData();
      render();
      showToast('Demo data loaded');
    }
    function clearAllData() {
      if (!confirm('Clear ALL products, sales, purchases, expenses, and parties to start fresh?')) return;
      state.data = createEmptyData();
      saveData();
      render();
      showToast('All data cleared — ready to start fresh');
    }

    // -------------------- Master Render --------------------
    function render() {
      renderChrome();
      const main = document.getElementById('main-content');
      if (state.tab === 'home') main.innerHTML = renderHome();
      else if (state.tab === 'stock') main.innerHTML = renderStock();
      else if (state.tab === 'tx') main.innerHTML = renderTx();
      else if (state.tab === 'ledger') main.innerHTML = renderLedger();
      else main.innerHTML = renderReports();
    }

    render();
