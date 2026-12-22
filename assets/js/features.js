/**
 * IRON AND STEEL - Advanced Interactive Features
 * Handles: Advanced Weight Calculator, Instant Quotation + PDF,
 * Product Specs & Comparison, Order Tracking, Tamil/English Toggle,
 * and WhatsApp Quick Enquiry Assistant.
 */

document.addEventListener('DOMContentLoaded', () => {
  initProductCatalogData();
  initAdvancedWeightCalculator();
  initInstantQuotation();
  initProductSpecsAndCompare();
  initOrderTracker();
  initCatalogueDownload();
  initLanguageToggle();
  initWhatsAppQuickPanel();
  initProductsPageFilter();
  initDetailedCalculatorPage();
});

const STEEL_CATALOG = {
  'TMT Bars': {
    stock: 'In Stock',
    stockClass: 'bg-success',
    qty: '120+ Tons Ready',
    sizes: '8mm, 10mm, 12mm, 16mm, 20mm, 25mm, 32mm',
    thickness: '8 mm – 32 mm Dia (12 m standard length)',
    grade: 'Fe 500 / Fe 500D / Fe 550D',
    weightPerUnit: '0.395 – 6.31 kg/m',
    manufacturer: 'SAIL & Confirmed Primary Mills',
    ratePerTon: 58500,
    specs: 'High-ductility thermo-mechanically treated ribbed bars with superior bendability, weldability, and seismic resistance.'
  },
  'GP Sheets': {
    stock: 'In Stock',
    stockClass: 'bg-success',
    qty: '45+ Tons Ready',
    sizes: '1250 x 2500 mm, 1220 x 2440 mm',
    thickness: '0.40 mm – 2.00 mm',
    grade: 'IS 277 GP (Z120 / Z180 / Z275)',
    weightPerUnit: '9.8 – 49.0 kg/sheet (1250x2500)',
    manufacturer: 'SAIL & Confirmed Mills',
    ratePerTon: 74000,
    specs: 'Uniform zinc-coated plain steel sheets with smooth spangle finish for ducting, panels, and precision fabrication.'
  },
  'GC Sheets': {
    stock: 'In Stock',
    stockClass: 'bg-success',
    qty: '38+ Tons Ready',
    sizes: 'Width 800–910 mm, Length 6–12 ft',
    thickness: '0.35 mm – 0.80 mm',
    grade: 'IS 277 Galvanised Corrugated',
    weightPerUnit: '8.5 – 22.0 kg/sheet',
    manufacturer: 'Confirmed Primary & Secondary Mills',
    ratePerTon: 75500,
    specs: 'Rigid sinusoidal corrugated galvanised roofing sheets engineered for weatherproof sheds and warehouses.'
  },
  'MS Angles': {
    stock: 'In Stock',
    stockClass: 'bg-success',
    qty: '65+ Tons Ready',
    sizes: '25x25x3 mm up to 100x100x10 mm',
    thickness: '3 mm – 10 mm',
    grade: 'IS 2062 E250',
    weightPerUnit: '1.1 – 14.9 kg/m',
    manufacturer: 'SAIL / Nezone & Confirmed Mills',
    ratePerTon: 61000,
    specs: 'Equal and unequal L-shaped structural mild steel angles for trusses, towers, and industrial frames.'
  },
  'MS Channels': {
    stock: 'Limited Stock',
    stockClass: 'bg-warning text-dark',
    qty: '22 Tons Ready',
    sizes: 'ISMC 75, 100, 125, 150, 200, 250',
    thickness: '4.4 mm – 7.1 mm Web',
    grade: 'IS 2062 E250',
    weightPerUnit: '7.14 – 30.6 kg/m',
    manufacturer: 'SAIL & Confirmed Mills',
    ratePerTon: 62500,
    specs: 'Heavy-duty U-shaped mild steel structural channels for machinery bases, purlins, and support beams.'
  },
  'MS Plates': {
    stock: 'In Stock',
    stockClass: 'bg-success',
    qty: '80+ Tons Ready',
    sizes: '1250 x 2500 mm, 1500 x 6000 mm',
    thickness: '5 mm – 40 mm',
    grade: 'IS 2062 E250 / E350',
    weightPerUnit: '122.6 – 981 kg/plate (1250x2500)',
    manufacturer: 'SAIL & Confirmed Mills',
    ratePerTon: 62000,
    specs: 'Flat mild steel plates with dependable weldability and machinability for base plates and heavy fabrication.'
  },
  'CR Plates': {
    stock: 'In Stock',
    stockClass: 'bg-success',
    qty: '35+ Tons Ready',
    sizes: '1250 x 2500 mm',
    thickness: '0.50 mm – 3.00 mm',
    grade: 'IS 513 CRCA (D / DD / EDD)',
    weightPerUnit: '12.2 – 73.6 kg/sheet',
    manufacturer: 'SAIL & Confirmed Mills',
    ratePerTon: 69000,
    specs: 'Smooth cold-rolled sheets & plates with tight dimensional tolerances for cabinets, enclosures, and forming.'
  },
  'HR Plates': {
    stock: 'In Stock',
    stockClass: 'bg-success',
    qty: '70+ Tons Ready',
    sizes: '1250 x 2500 mm, 1500 x 3000 mm',
    thickness: '2.0 mm – 25.0 mm',
    grade: 'IS 2062 / IS 10748',
    weightPerUnit: '49.0 – 613 kg/plate (1250x2500)',
    manufacturer: 'SAIL & Confirmed Mills',
    ratePerTon: 60500,
    specs: 'Tough hot-rolled steel plates suited for heavy structural work, tanks, and industrial fabrication.'
  },
  'GI Products': {
    stock: 'In Stock',
    stockClass: 'bg-success',
    qty: '40+ Tons Ready',
    sizes: '15 mm – 150 mm NB Pipes & Sections',
    thickness: '1.6 mm – 4.8 mm',
    grade: 'IS 1239 / IS 3589 GI',
    weightPerUnit: '1.2 – 18.5 kg/m',
    manufacturer: 'Nezone & Confirmed Mills',
    ratePerTon: 73500,
    specs: 'Hot-dip galvanised pipes, tubes, and sections built for outdoor durability, plumbing, and structural frames.'
  },
  'Colour-Coated Sheets': {
    stock: 'Limited Stock',
    stockClass: 'bg-warning text-dark',
    qty: '18 Tons Ready (Multiple Colours)',
    sizes: 'Width 1060 mm (Cover 1000 mm), Custom Length',
    thickness: '0.35 mm – 0.60 mm',
    grade: 'PPGI / PPGL (AZ150)',
    weightPerUnit: '3.2 – 5.4 kg/m',
    manufacturer: 'Confirmed Colour-Coating Mills',
    ratePerTon: 89000,
    specs: 'UV-resistant pre-painted roofing profiles in multiple colours for industrial sheds and commercial buildings.'
  },
  'Steel Coils': {
    stock: 'Available on Order',
    stockClass: 'bg-info text-dark',
    qty: 'Mill-Direct & Slit Coils',
    sizes: 'Width 1000–1500 mm, Coil Weight 5–18 MT',
    thickness: '0.40 mm – 12.0 mm',
    grade: 'HR / CR / GP / PPGL Coils',
    weightPerUnit: '5,000 – 18,000 kg/coil',
    manufacturer: 'SAIL & Confirmed Mills',
    ratePerTon: 64000,
    specs: 'Full-spectrum coil trading for roll-forming, slitting, stamping, and heavy industrial processing.'
  }
};

function initProductCatalogData() {
  const cards = document.querySelectorAll('.product-card[data-product-name]');
  cards.forEach((card) => {
    const name = card.getAttribute('data-product-name');
    const data = STEEL_CATALOG[name];
    if (!data) return;

    const imgWrap = card.querySelector('.product-img-wrap');
    if (imgWrap && !imgWrap.querySelector('.stock-pill')) {
      const pill = document.createElement('span');
      pill.className = `stock-pill badge ${data.stockClass}`;
      pill.textContent = data.stock;
      imgWrap.appendChild(pill);
    }
  });
}

/* 3. Advanced Steel Weight Calculator */
function initAdvancedWeightCalculator() {
  const form = document.getElementById('weightEstimatorForm');
  const productEl = document.getElementById('estProduct');
  const dim1El = document.getElementById('estDim1');
  const dim2El = document.getElementById('estDim2');
  const dim3El = document.getElementById('estDim3');
  const qtyEl = document.getElementById('estQuantity');
  const lbl1 = document.getElementById('estDim1Label');
  const lbl2 = document.getElementById('estDim2Label');
  const lbl3 = document.getElementById('estDim3Label');
  const wrap2 = document.getElementById('estDim2Wrap');
  const wrap3 = document.getElementById('estDim3Wrap');
  const clearBtn = document.getElementById('estClearBtn');
  const resultEl = document.getElementById('estResult');

  if (!form || !productEl || !dim1El || !qtyEl || !resultEl) return;

  const updateLabels = () => {
    const type = productEl.value;
    if (type === 'TMT Bars') {
      lbl1.textContent = 'Diameter (mm)';
      dim1El.placeholder = 'e.g. 12';
      lbl2.textContent = 'Length (m)';
      dim2El.value = '12';
      wrap2.classList.remove('d-none');
      wrap3.classList.add('d-none');
    } else if (type === 'Steel Coils') {
      lbl1.textContent = 'Thickness (mm)';
      dim1El.placeholder = 'e.g. 1.6';
      lbl2.textContent = 'Width (mm)';
      dim2El.value = '1250';
      lbl3.textContent = 'Coil Length (m)';
      dim3El.value = '200';
      wrap2.classList.remove('d-none');
      wrap3.classList.remove('d-none');
    } else if (type === 'MS Angles / Channels') {
      lbl1.textContent = 'Unit Weight (kg/m)';
      dim1El.placeholder = 'e.g. 4.5';
      lbl2.textContent = 'Length (m)';
      dim2El.value = '6';
      wrap2.classList.remove('d-none');
      wrap3.classList.add('d-none');
    } else if (type === 'Steel Pipes') {
      lbl1.textContent = 'Outer Dia (mm)';
      dim1El.placeholder = 'e.g. 48.3';
      lbl2.textContent = 'Wall Thick (mm)';
      dim2El.value = '3.2';
      lbl3.textContent = 'Length (m)';
      dim3El.value = '6';
      wrap2.classList.remove('d-none');
      wrap3.classList.remove('d-none');
    } else {
      // MS Plate / HR / CR / GP Sheet
      lbl1.textContent = 'Thickness (mm)';
      dim1El.placeholder = 'e.g. 1.2';
      lbl2.textContent = 'Width (mm)';
      dim2El.value = '1250';
      lbl3.textContent = 'Length (mm)';
      dim3El.value = '2500';
      wrap2.classList.remove('d-none');
      wrap3.classList.remove('d-none');
    }
  };

  productEl.addEventListener('change', updateLabels);
  updateLabels();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = productEl.value;
    const d1 = parseFloat(dim1El.value);
    const d2 = parseFloat(dim2El.value);
    const d3 = parseFloat(dim3El.value);
    const qty = parseInt(qtyEl.value, 10);

    if (isNaN(d1) || d1 <= 0 || isNaN(qty) || qty <= 0) {
      resultEl.classList.remove('d-none');
      resultEl.innerHTML = '<i class="bi bi-exclamation-triangle text-warning me-2"></i>Please enter valid positive dimensions and quantity.';
      return;
    }

    let unitKg = 0;
    if (type === 'TMT Bars') {
      const len = isNaN(d2) || d2 <= 0 ? 12 : d2;
      unitKg = ((d1 * d1) / 162.2) * len;
    } else if (type === 'Steel Coils') {
      const widthM = (isNaN(d2) || d2 <= 0 ? 1250 : d2) / 1000;
      const lenM = isNaN(d3) || d3 <= 0 ? 200 : d3;
      unitKg = widthM * lenM * d1 * 7.85;
    } else if (type === 'MS Angles / Channels') {
      const lenM = isNaN(d2) || d2 <= 0 ? 6 : d2;
      unitKg = d1 * lenM;
    } else if (type === 'Steel Pipes') {
      const wt = isNaN(d2) || d2 <= 0 ? 3.2 : d2;
      const lenM = isNaN(d3) || d3 <= 0 ? 6 : d3;
      unitKg = (d1 - wt) * wt * 0.02466 * lenM;
    } else {
      const wM = (isNaN(d2) || d2 <= 0 ? 1250 : d2) / 1000;
      const lM = (isNaN(d3) || d3 <= 0 ? 2500 : d3) / 1000;
      unitKg = wM * lM * d1 * 7.85;
    }

    const totalKg = unitKg * qty;
    const totalTons = totalKg / 1000;

    resultEl.classList.remove('d-none');
    resultEl.innerHTML = `
      <i class="bi bi-calculator text-warning me-2"></i>
      <strong>${type} (${qty} pcs/units):</strong>
      <span class="text-warning fw-bold">${totalKg.toFixed(2)} kg</span>
      (${totalTons.toFixed(3)} Metric Tons)
      <span class="opacity-75 ms-1">&bull; ${unitKg.toFixed(2)} kg/unit</span>
    `;
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      form.reset();
      updateLabels();
      resultEl.classList.add('d-none');
      resultEl.innerHTML = '';
    });
  }
}

/* 2. Instant Price Quotation & PDF Download */
function initInstantQuotation() {
  const form = document.getElementById('instantQuoteForm');
  if (!form) return;

  const productEl = document.getElementById('iqProduct');
  const unitEl = document.getElementById('iqUnit');
  const qtyEl = document.getElementById('iqQty');
  const transportEl = document.getElementById('iqTransport');
  const outBox = document.getElementById('iqResultBox');
  const pdfBtn = document.getElementById('iqDownloadPdfBtn');

  let lastQuote = null;

  const calculate = () => {
    const product = productEl.value;
    const data = STEEL_CATALOG[product];
    const qty = parseFloat(qtyEl.value);
    const unit = unitEl.value;
    const transport = parseFloat(transportEl.value) || 0;

    if (!data || isNaN(qty) || qty <= 0) {
      outBox.classList.add('d-none');
      pdfBtn.disabled = true;
      return;
    }

    const rateTon = data.ratePerTon;
    const rateKg = rateTon / 1000;
    let baseAmount = 0;
    let unitLabel = '';

    if (unit === 'ton') {
      baseAmount = qty * rateTon;
      unitLabel = `${qty} Ton(s) @ INR ${rateTon.toLocaleString('en-IN')}/ton`;
    } else if (unit === 'kg') {
      baseAmount = qty * rateKg;
      unitLabel = `${qty} kg @ INR ${rateKg.toFixed(2)}/kg`;
    } else {
      // Piece estimate (~25 kg avg piece)
      const estPieceRate = rateKg * 25;
      baseAmount = qty * estPieceRate;
      unitLabel = `${qty} Piece(s) (est. ~25 kg/pc @ INR ${estPieceRate.toFixed(0)}/pc)`;
    }

    const gst = baseAmount * 0.18;
    const total = baseAmount + gst + transport;

    lastQuote = {
      product,
      unitLabel,
      baseAmount,
      gst,
      transport,
      total,
      date: new Date().toLocaleDateString('en-IN')
    };

    document.getElementById('iqBaseVal').textContent = `INR ${baseAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    document.getElementById('iqGstVal').textContent = `INR ${gst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    document.getElementById('iqTransVal').textContent = `INR ${transport.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    document.getElementById('iqTotalVal').textContent = `INR ${total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    document.getElementById('iqSummaryText').textContent = unitLabel;

    outBox.classList.remove('d-none');
    pdfBtn.disabled = false;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    calculate();
  });

  if (pdfBtn) {
    pdfBtn.addEventListener('click', () => {
      if (!lastQuote) return;
      const win = window.open('', '_blank', 'width=800,height=700');
      if (!win) return;
      win.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Quotation - IRON AND STEEL</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 36px; color: #0F172A; }
            .header { border-bottom: 3px solid #0B2241; padding-bottom: 14px; margin-bottom: 24px; display: flex; justify-content: space-between; }
            h1 { margin: 0; color: #0B2241; font-size: 24px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #CBD5E1; padding: 10px 12px; text-align: left; }
            th { background: #F1F5F9; color: #0B2241; }
            .total-row td { font-weight: bold; background: #0B2241; color: #fff; }
            .note { font-size: 12px; color: #475569; margin-top: 24px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <h1>IRON AND STEEL</h1>
              <div>Est. 2006 &bull; Supply Across Tamil Nadu</div>
            </div>
            <div>
              <strong>ESTIMATED QUOTATION</strong><br>
              Date: ${lastQuote.date}
            </div>
          </div>
          <table>
            <tr><th>Product</th><td>${lastQuote.product}</td></tr>
            <tr><th>Quantity &amp; Indicative Rate</th><td>${lastQuote.unitLabel}</td></tr>
            <tr><th>Material Value</th><td>INR ${lastQuote.baseAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td></tr>
            <tr><th>GST (18%)</th><td>INR ${lastQuote.gst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td></tr>
            <tr><th>Estimated Transportation</th><td>INR ${lastQuote.transport.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td></tr>
            <tr class="total-row"><td>Total Estimated Cost</td><td>INR ${lastQuote.total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td></tr>
          </table>
          <p class="note">* This is an indicative online estimate. Final pricing, grade availability, and freight charges are confirmed upon formal order enquiry.</p>
          <script>window.print();<\/script>
        </body>
        </html>
      `);
      win.document.close();
    });
  }
}

/* 5 & A. Product Specifications Modal + Compare Products */
function initProductSpecsAndCompare() {
  const specsModalEl = document.getElementById('productSpecsModal');
  const specsModal = specsModalEl && typeof bootstrap !== 'undefined' ? new bootstrap.Modal(specsModalEl) : null;

  document.querySelectorAll('.js-view-specs').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-product');
      const data = STEEL_CATALOG[name];
      if (!data || !specsModal) return;

      document.getElementById('specModalTitle').textContent = name;
      document.getElementById('specStockBadge').textContent = `${data.stock} (${data.qty})`;
      document.getElementById('specStockBadge').className = `badge ${data.stockClass}`;
      document.getElementById('specDimensions').textContent = data.sizes;
      document.getElementById('specThickness').textContent = data.thickness;
      document.getElementById('specGrade').textContent = data.grade;
      document.getElementById('specWeight').textContent = data.weightPerUnit;
      document.getElementById('specManufacturer').textContent = data.manufacturer;
      document.getElementById('specNotes').textContent = data.specs;
      document.getElementById('specEnquireBtn').href = `contact.html?product=${encodeURIComponent(name)}#product-enquiry`;
      specsModal.show();
    });
  });

  // Product Comparison
  const compareSelectA = document.getElementById('compareProdA');
  const compareSelectB = document.getElementById('compareProdB');
  const compareTableBody = document.getElementById('compareTableBody');

  if (!compareSelectA || !compareSelectB || !compareTableBody) return;

  const renderComparison = () => {
    const a = STEEL_CATALOG[compareSelectA.value];
    const b = STEEL_CATALOG[compareSelectB.value];
    if (!a || !b) return;

    const rows = [
      ['Stock Status', `<span class="badge ${a.stockClass}">${a.stock}</span>`, `<span class="badge ${b.stockClass}">${b.stock}</span>`],
      ['Material Grade', a.grade, b.grade],
      ['Thickness / Dia', a.thickness, b.thickness],
      ['Available Dimensions', a.sizes, b.sizes],
      ['Unit Weight', a.weightPerUnit, b.weightPerUnit],
      ['Indicative Rate', `INR ${a.ratePerTon.toLocaleString('en-IN')} / ton`, `INR ${b.ratePerTon.toLocaleString('en-IN')} / ton`]
    ];

    compareTableBody.innerHTML = rows
      .map(([label, valA, valB]) => `<tr><th class="text-navy">${label}</th><td>${valA}</td><td>${valB}</td></tr>`)
      .join('');
  };

  compareSelectA.addEventListener('change', renderComparison);
  compareSelectB.addEventListener('change', renderComparison);
  renderComparison();
}

/* 4. Order Tracking System */
function initOrderTracker() {
  const form = document.getElementById('orderTrackForm');
  const input = document.getElementById('orderTrackInput');
  const result = document.getElementById('orderTrackResult');
  if (!form || !input || !result) return;

  const SAMPLE_ORDERS = {
    'IS-2026-1042': { stage: 4, item: 'TMT Bars & MS Plates (18 Tons)', dest: 'Coimbatore, Tamil Nadu', eta: 'In Transit' },
    'IS-2026-1088': { stage: 2, item: 'CR Plates & GP Sheets (8.5 Tons)', dest: 'Chennai, Tamil Nadu', eta: 'Processing at Yard' },
    'IS-2026-1015': { stage: 5, item: 'Colour-Coated Sheets (12 Tons)', dest: 'Madurai, Tamil Nadu', eta: 'Delivered' }
  };

  const STAGES = [
    'Order Confirmed',
    'Material Processing',
    'Ready for Dispatch',
    'Dispatched',
    'Delivered'
  ];

  const renderTrack = (orderId) => {
    const key = orderId.trim().toUpperCase();
    const order = SAMPLE_ORDERS[key];

    if (!order) {
      result.classList.remove('d-none');
      result.innerHTML = `
        <div class="alert alert-warning mb-0">
          <i class="bi bi-info-circle me-2"></i>
          Order ID <strong>${key || 'N/A'}</strong> not found in sample tracker. Try <code>IS-2026-1042</code>, <code>IS-2026-1088</code>, or <code>IS-2026-1015</code>.
        </div>
      `;
      return;
    }

    const stepsHtml = STAGES.map((label, idx) => {
      const stepNum = idx + 1;
      const done = stepNum <= order.stage;
      return `
        <div class="track-step ${done ? 'done' : ''}">
          <div class="track-dot">${done ? '<i class="bi bi-check-lg"></i>' : stepNum}</div>
          <div class="track-label">${label}</div>
        </div>
      `;
    }).join('');

    result.classList.remove('d-none');
    result.innerHTML = `
      <div class="p-3 p-md-4 bg-white rounded-3 border mt-3">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div>
            <span class="badge bg-navy mb-1">${key}</span>
            <h4 class="h6 fw-bold text-navy mb-0">${order.item}</h4>
          </div>
          <div class="text-md-end small text-steel">
            <div><i class="bi bi-geo-alt me-1"></i>${order.dest}</div>
            <div class="fw-semibold text-navy">${order.eta}</div>
          </div>
        </div>
        <div class="track-steps-wrap">${stepsHtml}</div>
      </div>
    `;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    renderTrack(input.value);
  });

  document.querySelectorAll('.js-sample-order').forEach((btn) => {
    btn.addEventListener('click', () => {
      input.value = btn.textContent.trim();
      renderTrack(input.value);
    });
  });
}

/* Download Catalogue PDF (Printable Summary) */
function initCatalogueDownload() {
  const btn = document.getElementById('downloadCatalogueBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const rows = Object.entries(STEEL_CATALOG)
      .map(
        ([name, d]) =>
          `<tr><td><strong>${name}</strong></td><td>${d.grade}</td><td>${d.thickness}</td><td>${d.sizes}</td><td>${d.stock}</td></tr>`
      )
      .join('');

    const win = window.open('', '_blank', 'width=900,height=750');
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Product Catalogue - IRON AND STEEL</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 32px; color: #0F172A; }
          h1 { color: #0B2241; margin-bottom: 4px; }
          table { width: 100%; border-collapse: collapse; margin-top: 18px; font-size: 13px; }
          th, td { border: 1px solid #CBD5E1; padding: 8px 10px; text-align: left; }
          th { background: #0B2241; color: #fff; }
        </style>
      </head>
      <body>
        <h1>IRON AND STEEL — Product Catalogue</h1>
        <p>Established in 2006 &bull; Supplying Iron, Steel, Hardware &amp; Aluminium Across Tamil Nadu</p>
        <table>
          <thead><tr><th>Product</th><th>Grade</th><th>Thickness / Dia</th><th>Standard Sizes</th><th>Availability</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <script>window.print();<\/script>
      </body>
      </html>
    `);
    win.document.close();
  });
}

/* E. English / Tamil Language Support */
function initLanguageToggle() {
  const toggleBtn = document.getElementById('langToggleBtn');
  if (!toggleBtn) return;

  const TRANSLATIONS = {
    ta: {
      navHome: 'முகப்பு',
      navAbout: 'எங்களை பற்றி',
      navGallery: 'படத்தொகுப்பு',
      navContact: 'தொடர்பு கொள்ள',
      heroTitle: 'இரும்பு மற்றும் எஃகு துறையில் உங்கள் நம்பகமான கூட்டாளர்.',
      heroSub: 'தரமான எஃகு பொருட்கள். நம்பகமான பிராண்டுகள். தமிழ்நாடு முழுவதும் உறுதியான விநியோகம்.',
      productsTitle: 'முழுமையான இரும்பு மற்றும் எஃகு பொருட்கள்',
      toolsTitle: 'உடனடி விலை மதிப்பீடு மற்றும் ஆர்டர் கண்காணிப்பு'
    },
    en: {
      navHome: 'Home',
      navAbout: 'About Us',
      navGallery: 'Gallery',
      navContact: 'Contact Us',
      heroTitle: 'Your Trusted Partner in Iron & Steel.',
      heroSub: 'Quality Steel Products. Trusted Brands. Reliable Supply Across Tamil Nadu.',
      productsTitle: 'Comprehensive Iron & Steel Products',
      toolsTitle: 'Instant Quotation, Comparison & Order Tracking'
    }
  };

  let current = 'en';
  toggleBtn.addEventListener('click', () => {
    current = current === 'en' ? 'ta' : 'en';
    const dict = TRANSLATIONS[current];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    toggleBtn.textContent = current === 'en' ? 'தமிழ்' : 'English';
  });
}

/* 6. WhatsApp Quick Action Integration */
function initWhatsAppQuickPanel() {
  const launcher = document.getElementById('steelChatLauncher');
  if (!launcher || document.getElementById('whatsappFloatBtn')) return;

  const waBtn = document.createElement('button');
  waBtn.id = 'whatsappFloatBtn';
  waBtn.type = 'button';
  waBtn.className = 'whatsapp-float-btn';
  waBtn.setAttribute('aria-label', 'WhatsApp Steel Enquiry');
  waBtn.innerHTML = '<i class="bi bi-whatsapp"></i>';
  launcher.appendChild(waBtn);

  waBtn.addEventListener('click', () => {
    const chatBox = document.getElementById('steelChatBox');
    const messagesEl = document.getElementById('steelChatMessages');
    if (chatBox) {
      chatBox.classList.add('open');
      if (messagesEl) {
        const msg = document.createElement('div');
        msg.className = 'steel-msg steel-msg-bot';
        msg.innerHTML =
          '<strong>WhatsApp &amp; Quick Support:</strong> Select an option below or submit your requirement on <a href="contact.html#product-enquiry" class="fw-bold text-navy">Contact &amp; Enquiry</a> for instant assistance.';
        messagesEl.appendChild(msg);
        messagesEl.scrollTop = messagesEl.scrollHeight;
      }
    }
  });
}

/* Dedicated Products Page: Search & Filter */
function initProductsPageFilter() {
  const searchInput = document.getElementById('productSearchInput');
  const catSelect = document.getElementById('productCategorySelect');
  const stockSelect = document.getElementById('productStockSelect');
  const resetBtn = document.getElementById('resetProductFilters');
  const countEl = document.getElementById('productResultCount');
  const emptyEl = document.getElementById('productEmptyState');
  const items = document.querySelectorAll('.product-filter-item');

  if (!items.length || !searchInput || !catSelect || !stockSelect) return;

  const applyFilter = () => {
    const query = searchInput.value.trim().toLowerCase();
    const cat = catSelect.value;
    const stock = stockSelect.value;
    let visible = 0;

    items.forEach((item) => {
      const itemCat = item.getAttribute('data-category');
      const itemStock = item.getAttribute('data-stock');
      const itemSearch = (item.getAttribute('data-search') || '').toLowerCase();

      const matchQuery = !query || itemSearch.includes(query);
      const matchCat = cat === 'all' || itemCat === cat;
      const matchStock = stock === 'all' || itemStock === stock;

      const show = matchQuery && matchCat && matchStock;
      item.classList.toggle('d-none', !show);
      if (show) visible += 1;
    });

    if (countEl) countEl.textContent = `Showing ${visible} product${visible === 1 ? '' : 's'}`;
    if (emptyEl) emptyEl.classList.toggle('d-none', visible > 0);
  };

  searchInput.addEventListener('input', applyFilter);
  catSelect.addEventListener('change', applyFilter);
  stockSelect.addEventListener('change', applyFilter);

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      searchInput.value = '';
      catSelect.value = 'all';
      stockSelect.value = 'all';
      applyFilter();
    });
  }
}

/* Dedicated Detailed Weight Calculator Page */
function initDetailedCalculatorPage() {
  const forms = document.querySelectorAll('.js-detailed-calc');
  const outEl = document.getElementById('detailedCalcOutput');
  if (!forms.length || !outEl) return;

  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const type = form.getAttribute('data-calc-type');
      let unitKg = 0;
      let qty = 1;
      let label = '';

      if (type === 'plate') {
        const t = parseFloat(form.thickness.value);
        const w = parseFloat(form.width.value) / 1000;
        const l = parseFloat(form.length.value) / 1000;
        const d = parseFloat(form.density.value) || 7.85;
        qty = parseInt(form.qty.value, 10);
        unitKg = w * l * t * d;
        label = `MS Plate / Sheet (${t} mm)`;
      } else if (type === 'tmt') {
        const dia = parseFloat(form.dia.value);
        const len = parseFloat(form.length.value);
        qty = parseInt(form.qty.value, 10);
        unitKg = ((dia * dia) / 162.2) * len;
        label = `TMT Bars (${dia} mm x ${len} m)`;
      } else if (type === 'coil') {
        const t = parseFloat(form.thickness.value);
        const w = parseFloat(form.width.value) / 1000;
        const len = parseFloat(form.length.value);
        qty = parseInt(form.qty.value, 10);
        unitKg = w * len * t * 7.85;
        label = `Steel Coil (${t} mm x ${form.width.value} mm)`;
      } else if (type === 'section') {
        const kgPerM = parseFloat(form.preset.value);
        const len = parseFloat(form.length.value);
        qty = parseInt(form.qty.value, 10);
        unitKg = kgPerM * len;
        label = `MS Angle / Channel (${len} m)`;
      } else if (type === 'pipe') {
        const od = parseFloat(form.od.value);
        const wt = parseFloat(form.wt.value);
        const len = parseFloat(form.length.value);
        qty = parseInt(form.qty.value, 10);
        unitKg = (od - wt) * wt * 0.02466 * len;
        label = `Steel / GI Pipe (${od} mm OD x ${wt} mm)`;
      }

      if (isNaN(unitKg) || unitKg <= 0 || isNaN(qty) || qty <= 0) return;

      const totalKg = unitKg * qty;
      const totalMt = totalKg / 1000;

      outEl.innerHTML = `
        <div class="mb-3">
          <div class="small text-info fw-semibold">${label}</div>
          <div class="display-6 fw-bold">${totalKg.toFixed(2)} kg</div>
          <div class="h5 text-warning mb-0">${totalMt.toFixed(3)} Metric Tons</div>
        </div>
        <div class="small border-top border-light border-opacity-25 pt-2">
          <div>Unit Weight: <strong>${unitKg.toFixed(2)} kg / piece</strong></div>
          <div>Quantity: <strong>${qty} piece(s)</strong></div>
        </div>
      `;
    });
  });
}
