// Set the store's GA4 Measurement ID after configuring consent requirements.
window.CHANDU_GA_ID = 'G-23NP0VM28G';
window.CHANDU_MAPS_URL = 'https://www.google.com/maps/place/Chandu+Jewellery/@18.1172852,83.4079057,17z/data=!4m6!3m5!1s0x3a3be5b0349fc177:0xace2765cdeaebe1f!8m2!3d18.1170403!4d83.4071335!16s%2Fg%2F11w3h18v3_?entry=ttu';
window.CHANDU_REVIEWS_URL = ''; // Paste the shop's Google review link.
(() => {
  document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('offer-styles')) { const style = document.createElement('style'); style.id = 'offer-styles'; style.textContent = '.offer-badge{display:inline-block;margin:0 0 8px;padding:5px 9px;border-radius:999px;background:#8f2948;color:#fff1e7;font:800 10px Manrope,Arial,sans-serif;letter-spacing:.5px}.offer-note{display:inline-block;margin:8px 0 14px;padding:8px 11px;border:1px solid #d8a66f;background:#492735;color:#ffe0b8;border-radius:999px;font-size:12px;font-weight:700}.product-meta{display:block;margin-top:8px;color:#f6d4a1;font-size:11px;line-height:1.5}.pricing-info{color:#f6d4a1}.price-selector{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0;padding:12px;border:1px solid #d8a66f66;border-radius:12px;background:#281b23}.price-selector label{display:grid;gap:5px;color:#f6d4a1;font-size:12px;font-weight:700}.price-selector select{padding:9px;border:1px solid #d8a66f;background:#21151c;color:#fff8f1;border-radius:8px}.calculated-price{grid-column:1/-1;color:#ffe0b8;font-size:15px}@media(max-width:600px){.price-selector{grid-template-columns:1fr}}'; document.head.appendChild(style); }
    const productName = document.querySelector('#name');
    if (productName && productName.textContent.trim() === 'Silver Kundulu Gift') {
      const details = document.querySelector('#detail');
      const list = details?.querySelector('ul');
      if (list && !details.querySelector('.live-price-box')) {
        const box = document.createElement('li');
        box.className = 'live-price-box';
        box.innerHTML = '<strong>Offer: 10% discount · Stock: Available</strong><br><label>Choose weight: <select class="weight-choice">' + [15,20,25,30,35,40,45,50].map(w => '<option value="' + w + '">' + w + ' grams</option>').join('') + '</select></label><br><span class="price-result"></span>';
        list.appendChild(box);
        const select = box.querySelector('.weight-choice'), result = box.querySelector('.price-result');
        const update = () => { const weight = Number(select.value), total = weight * 157 + 100, offer = total * .9; result.textContent = '₹157/g × ' + weight + 'g + ₹100 making = ₹' + total.toFixed(0) + ' · Offer price: ₹' + offer.toFixed(0); };
        select.addEventListener('change', update); update();
      }
    }
    if (window.CHANDU_MAPS_URL) document.querySelectorAll('a[href*="google.com/maps"]').forEach(a => { a.href = window.CHANDU_MAPS_URL; });
    const removeDuplicateProductDetails = () => document.querySelectorAll('.product-hover-details, .product-details-toggle').forEach(el => el.remove());
    removeDuplicateProductDetails();
    new MutationObserver(removeDuplicateProductDetails).observe(document.body, {childList:true, subtree:true});
    if (location.pathname.endsWith('/index.html') || location.pathname.endsWith('/chandu-jewellery-website/') || location.pathname.endsWith('/chandu-jewellery-website')) {
      const hero = document.querySelector('.hero-art');
      if (hero) { hero.style.backgroundImage = "url('assets/bracelets/Bracelet_7.44g-2.png?v=hero-final')"; hero.style.backgroundSize = 'cover'; hero.style.backgroundPosition = 'center'; }
    }
    const oldAddress = 'Polyester House Area, Veedhi,';
    document.querySelectorAll('.contact-card, .detail').forEach(el => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let node;
      while ((node = walker.nextNode())) if (node.nodeValue.includes(oldAddress)) node.nodeValue = node.nodeValue.replace(oldAddress, 'SKP Temple Area, Veedhi, Santha Pet,');
    });
    if (window.CHANDU_REVIEWS_URL) document.querySelectorAll('#reviews a').forEach(a => { a.href = window.CHANDU_REVIEWS_URL; });
    const category = new URLSearchParams(location.search).get('category') || 'chains';
    document.querySelectorAll('#grid .product').forEach(card => {
      const name = card.querySelector('h2')?.textContent.trim();
      if (!name || !window.ChanduProducts) return;
      const info = ChanduProducts.details(category, name);
      const badge = card.querySelector('.product-badge');
      if (badge) badge.textContent = info.stock || 'Confirm availability';
      const weight = card.querySelector('.product-weight');
      const titleWeight = name.match(/([\d.]+)\s*g/i)?.[1];
      if (weight) weight.textContent = 'Weight: ' + (info.weight || (titleWeight ? titleWeight + ' grams' : (category === 'anklets' ? '40–100 grams' : '15–50 grams')));
      card.querySelector('.product-meta')?.remove();
      if (!card.querySelector('.offer-badge')) { const offer = document.createElement('span'); offer.className = 'offer-badge'; offer.textContent = '10% OFFER'; card.querySelector('.body')?.prepend(offer); }
    });
    document.querySelectorAll('#detail').forEach(detail => {
      if (!detail.querySelector('.offer-note')) { const note = document.createElement('div'); note.className = 'offer-note'; note.textContent = '10% offer available · Final price confirmed on WhatsApp'; detail.querySelector('p')?.after(note); }
      const weightItem = [...detail.querySelectorAll('li')].find(item => item.textContent.toLowerCase().startsWith('weight:'));
      const pageInfo = window.ChanduProducts?.details(category, productName?.textContent.trim());
      const pageTitleWeight = productName?.textContent.match(/([\d.]+)\s*g/i)?.[1];
      if (weightItem) weightItem.textContent = 'Weight: ' + (pageInfo?.weight || (pageTitleWeight ? pageTitleWeight + ' grams' : (category === 'anklets' ? '40–100 grams' : '15–50 grams')));
      detail.querySelectorAll('li').forEach(item => { if (/^Purity:/i.test(item.textContent)) item.textContent = 'Purity: 70%'; if (/^Stock:/i.test(item.textContent)) item.textContent = 'Stock: Available'; });
      const list = detail.querySelector('ul');
      detail.querySelector('.pricing-info')?.remove();
      if (list && !detail.querySelector('.price-selector')) {
        const box = document.createElement('div'); box.className = 'price-selector';
        const fixedWeight = pageInfo?.weight ? Number.parseFloat(pageInfo.weight) : null;
        const weights = fixedWeight ? [fixedWeight] : (category === 'anklets' ? [40,50,60,70,80,90,100] : [15,20,25,30,35,40,45,50]);
        box.innerHTML = '<label>Choose weight <select class="weight-choice">' + weights.map(w => '<option value="' + w + '">' + w + ' grams</option>').join('') + '</select></label><label class="apply-discount"><input type="checkbox" class="discount-choice"> <span>Apply discount</span></label><div class="price-breakdown"><div>Product amount <span class="base-price"></span></div><div>Making charges <span>₹100</span></div><div class="discount-row">Discount <span class="discount-amount"></span></div><hr><strong>Total amount <span class="calculated-price"></span></strong><em class="saving-message"></em></div>';
        detail.querySelector('p')?.after(box);
        const weight = box.querySelector('.weight-choice'), apply = box.querySelector('.discount-choice'), base = box.querySelector('.base-price'), discountAmount = box.querySelector('.discount-amount'), total = box.querySelector('.calculated-price'), saving = box.querySelector('.saving-message'), enquiry = detail.querySelector('#enquire');
        const updatePrice = () => { const grams = Number(weight.value), rate = 157, making = 100, productAmount = Math.round(grams * rate), subtotal = productAmount + making, percent = category === 'anklets' ? (grams > 80 ? 15 : 10) : (grams > 40 ? 15 : 10), discount = apply.checked ? Math.round(subtotal * percent / 100) : 0, final = subtotal - discount, product = productName.textContent.trim(), code = category.toUpperCase() + '-' + product.toUpperCase().replace(/[^A-Z0-9]+/g,'-').replace(/^-|-$/g,''), link = location.href.split('&v=')[0]; base.textContent = '₹' + productAmount; discountAmount.textContent = discount ? '−₹' + discount + ' (' + percent + '%)' : 'Apply ' + percent + '% offer'; total.textContent = '₹' + final; saving.textContent = discount ? 'You’ll save ₹' + discount + ' on this order!' : 'Select Apply discount to see your offer'; if (enquiry) enquiry.href = 'https://wa.me/918328634845?text=' + encodeURIComponent('Hello Chandu Jewellery, I want to enquire about this product:\n\nProduct: ' + product + '\nProduct code: ' + code + '\nProduct link: ' + link + '\nCategory: ' + category + '\nWeight: ' + grams + ' grams\nPurity: 70%\nRate: ₹' + rate + '/g\nProduct amount: ₹' + productAmount + '\nMaking charges: ₹' + making + '\nSubtotal: ₹' + subtotal + '\nDiscount: ' + (apply.checked ? percent + '% (−₹' + discount + ')' : 'Not applied') + '\nFinal amount: ₹' + final + '\nStock: Available'); };
        weight.addEventListener('change', updatePrice); apply.addEventListener('change', updatePrice); updatePrice();
      }
    });
    document.querySelectorAll('#new-arrivals .status').forEach(badge => { badge.textContent = 'Design reference'; });
  });
  const id = window.CHANDU_GA_ID;
  if (/^G-[A-Z0-9]+$/.test(id)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', id, {send_page_view:true});
    const script = document.createElement('script');
    script.async = true; script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  window.addEventListener('click', event => {
    const a = event.target.closest('a[href]');
    if (a && /wa\.me\//.test(a.href)) window.gtag?.('event', 'enquiry_click', {channel:'whatsapp'});
    if (a && /product\.html/.test(a.href)) window.gtag?.('event', 'view_product_link', {product:new URL(a.href).searchParams.get('product') || ''});
    if (event.target.closest('#send')) window.gtag?.('event', 'enquiry_click', {channel:'catalogue'});
  }, true);
  document.addEventListener('submit', event => {
    if (event.target.matches('#enquiry-form, .form')) window.gtag?.('event', 'enquiry_submit', {channel:'form'});
  });
})();

// The catalogue already has a dedicated “View product details” link.
// Remove the duplicate injected accordion so each card stays clean.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#grid .product-more').forEach((details) => details.remove());
});

// Add a visible light streak to every product/gallery image wrapper.
document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('#grid .product img, .card img, .category img, .collection-card img, .gallery-card img, .premium-gallery-card img, .new-card img, .extra-card img');
  images.forEach((img) => {
    const parent = img.parentElement;
    if (!parent || parent.querySelector('.image-shine')) return;
    parent.classList.add('shine-image-wrap');
    const shine = document.createElement('span');
    shine.className = 'image-shine';
    shine.setAttribute('aria-hidden', 'true');
    parent.appendChild(shine);
  });
});

// Small scroll-reveal pass inspired by the local reference site.
document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll('main > section, main > .section, .card, .category, .feature-box, .new-card, .review-card, .enquiry-card, .premium-gallery-card, .product-card');
  if (!targets.length || !('IntersectionObserver' in window)) return;
  targets.forEach((el, index) => { el.classList.add('motion-reveal'); el.style.transitionDelay = Math.min(index % 4, 3) * 70 + 'ms'; });
  const observer = new IntersectionObserver((entries) => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: .12, rootMargin: '0px 0px -30px' });
  targets.forEach(el => observer.observe(el));
});

// Keep newly added catalogue sections available in the category selector.
document.addEventListener('DOMContentLoaded', () => {
  const select = document.querySelector('.product-controls select');
  if (!select) return;
  [['bracelets', 'Silver Bracelets'], ['gents', 'Gents Jewellery'], ['premium-gents-kada', 'Premium Gents Kada'], ['panchamukhi-deepam-stands', 'Panchamukhi Deepam Stands'], ['silver-glasses', 'Silver Glasses']].forEach(([value, label]) => {
    if (!select.querySelector(`option[value="${value}"]`)) select.add(new Option(label, value));
  });
});

// Women’s bracelets use the women’s rate; gents bracelets retain ₹157/g.
document.addEventListener('DOMContentLoaded', () => {
  const product = document.querySelector('#name')?.textContent.trim() || '';
  if (!/bracelet/i.test(product) || /gents/i.test(product)) return;
  const box = document.querySelector('.price-selector');
  if (!box) return;
  const weight = box.querySelector('.weight-choice');
  const discount = box.querySelector('.discount-choice');
  const base = box.querySelector('.base-price');
  const disc = box.querySelector('.discount-amount');
  const total = box.querySelector('.calculated-price');
  const saving = box.querySelector('.saving-message');
  const update = () => {
    const grams = Number(weight.value), subtotal = Math.round(grams * 350) + 100;
    const percent = grams > 40 ? 15 : 10, amount = discount.checked ? Math.round(subtotal * percent / 100) : 0;
    base.textContent = '₹' + Math.round(grams * 350);
    disc.textContent = amount ? '−₹' + amount + ' (' + percent + '%)' : 'Apply ' + percent + '% offer';
    total.textContent = '₹' + (subtotal - amount);
    saving.textContent = amount ? 'You’ll save ₹' + amount + ' on this order!' : 'Select Apply discount to see your offer';
  };
  discount.addEventListener('change', update); weight.addEventListener('change', update); update();
});

// Fixed-weight products should not show the future weight-variation selector.
document.addEventListener('DOMContentLoaded', () => {
  const title = document.querySelector('#name')?.textContent || '';
  const grams = title.match(/([\d.]+)\s*g/i)?.[1];
  const box = document.querySelector('.price-selector');
  if (!grams || !box) return;
  const select = box.querySelector('.weight-choice');
  if (select) {
    select.innerHTML = '<option value="' + grams + '">' + grams + ' grams</option>';
    select.value = grams;
    select.closest('label')?.setAttribute('hidden', '');
    select.dispatchEvent(new Event('change', {bubbles:true}));
  }
});
