(() => {
  const data = window.ChanduProducts;
  const params = new URLSearchParams(location.search);
  const category = params.get('category') || 'chains';
  const set = data.categories[category];
  const item = set && set.items.find(([name]) => data.slug(name) === params.get('product'));
  if (!item) {
    document.getElementById('missing').hidden = false;
    return;
  }
  const [name, image] = item;
  const info = data.details(category, name);
  const list = document.querySelector('#detail ul');
  list.replaceChildren(...[
    'Product code: ' + info.code,
    'Weight: ' + (info.weight || 'Confirm with store'),
    'Purity: ' + (info.purity || 'Confirm with store'),
    'Stock: ' + (info.stock || 'Confirm with store')
  ].map(value => { const li = document.createElement('li'); li.textContent = value; return li; }));
  document.title = name + ' | Chandu Jewellery';
  document.querySelector('meta[name="description"]').content = 'Enquire about ' + name + ' at Chandu Jewellery, Vizianagaram.';
  document.getElementById('name').textContent = name;
  const summary = document.querySelector('#detail > div > p');
  if (summary && item[3]) summary.textContent = item[3];
  document.getElementById('category').textContent = set.title;
  const photo = document.getElementById('photo');
  photo.src = 'assets/' + image; photo.alt = name;
  const braceletPhotos = category === 'bracelets' && /bracelet/i.test(name)
    ? [image.replace(/-2\.png$/, '-1.png'), image.replace(/-2\.png$/, '-3.png'), image.replace(/-2\.png$/, '-4.png')]
    : [];
  const bowlPhotos = /bowl/i.test(name) && /_1\.png$/.test(image)
    ? [image.replace(/_1\.png$/, '_2.png'), image.replace(/_1\.png$/, '_3.png'), image.replace(/_1\.png$/, '_4.png')]
    : [];
  const standPhotos = /flower stand/i.test(name) && /_2\.png$/.test(image)
    ? [image.replace(/_2\.png$/, '_1.png'), image.replace(/_2\.png$/, '_3.png'), image.replace(/_2\.png$/, '_4.png')]
    : [];
  const kalashPhotos = /kalash|lota/i.test(name) && /_1\.png$/.test(image)
    ? [image.replace(/_1\.png$/, '_2.png'), image.replace(/_1\.png$/, '_3.png'), image.replace(/_1\.png$/, '_4.png')]
    : [];
  const platePhotos = /thambulam plate/i.test(name) && /_1\.png$/.test(image)
    ? [image.replace(/_1\.png$/, '_2.png'), image.replace(/_1\.png$/, '_3.png'), image.replace(/_1\.png$/, '_4.png')]
    : [];
  const galleryPhotos = info.photos?.length ? info.photos : (braceletPhotos.length ? braceletPhotos : (bowlPhotos.length ? bowlPhotos : (standPhotos.length ? standPhotos : (kalashPhotos.length ? kalashPhotos : platePhotos))));
  if (galleryPhotos.length) {
    const gallery = document.createElement('div');
    gallery.className = 'photo-thumbs';
    [image, ...galleryPhotos].forEach((file, index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.title = 'View photo ' + (index + 1);
      button.innerHTML = '<img src="assets/' + file + '" alt="Photo ' + (index + 1) + '">';
      button.onclick = () => { photo.src = 'assets/' + file; };
      gallery.appendChild(button);
    });
    const frame = document.createElement('div'); frame.className = 'photo-gallery';
    photo.before(frame); frame.append(photo, gallery);
  }
  document.getElementById('back').href = 'catalogue.html?category=' + encodeURIComponent(category);
  document.getElementById('enquire').href = data.whatsapp(data.enquiry(category, [name]));

  const shareButton = document.getElementById('share-product');
  const shareStatus = document.getElementById('share-status');
  const productUrl = new URL(location.href);
  productUrl.hash = '';
  const setShareStatus = message => {
    if (shareStatus) shareStatus.textContent = message;
  };
  const copyProductLink = async () => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(productUrl.href);
        return true;
      } catch (error) { /* Use the input fallback below. */ }
    }
    const input = document.createElement('input');
    input.value = productUrl.href;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed'; input.style.opacity = '0';
    document.body.appendChild(input); input.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (error) { /* Clipboard is unavailable. */ }
    input.remove();
    return copied;
  };
  shareButton?.addEventListener('click', async () => {
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({title: name + ' | Chandu Jewellery', text: 'View this silver product from Chandu Jewellery.', url: productUrl.href});
        setShareStatus('Share sheet opened.');
      } else if (await copyProductLink()) {
        setShareStatus('Product link copied.');
      } else {
        setShareStatus('Copy this link: ' + productUrl.href);
      }
    } catch (error) {
      if (error?.name !== 'AbortError') setShareStatus('Could not share. Please copy the page link.');
    }
  });

  const relatedGrid = document.getElementById('related-grid');
  const relatedSection = document.getElementById('related-products');
  if (relatedGrid && relatedSection) {
    const related = [];
    const seen = new Set([category + '/' + name]);
    const addRelated = (relatedCategory, relatedItem) => {
      const relatedName = relatedItem[0];
      const key = relatedCategory + '/' + relatedName;
      if (related.length >= 3 || seen.has(key)) return;
      seen.add(key);
      related.push({category: relatedCategory, set: data.categories[relatedCategory], name: relatedName, image: relatedItem[1]});
    };
    (set.items || []).forEach(item => addRelated(category, item));
    Object.entries(data.categories).forEach(([relatedCategory, relatedSet]) => {
      if (relatedCategory !== category) (relatedSet.items || []).forEach(item => addRelated(relatedCategory, item));
    });
    related.forEach(({category: relatedCategory, set: relatedSet, name: relatedName, image: relatedImage}) => {
      const card = document.createElement('a');
      card.className = 'related-card';
      card.href = data.link(relatedCategory, relatedName);
      const image = document.createElement('img');
      image.src = 'assets/' + relatedImage;
      image.alt = relatedName;
      image.loading = 'lazy';
      const body = document.createElement('span'); body.className = 'related-card-body';
      const categoryLabel = document.createElement('span'); categoryLabel.className = 'related-card-category'; categoryLabel.textContent = relatedSet.title;
      const title = document.createElement('h3'); title.textContent = relatedName;
      const weight = document.createElement('span'); weight.className = 'related-card-weight';
      const relatedWeight = relatedName.match(/([\d.]+)\s*g/i)?.[1];
      weight.textContent = 'Weight: ' + (data.details(relatedCategory, relatedName).weight || (relatedWeight ? relatedWeight + ' grams' : 'Confirm with store'));
      body.append(categoryLabel, title, weight); card.append(image, body); relatedGrid.appendChild(card);
    });
    relatedSection.hidden = related.length === 0;
  }
  document.getElementById('detail').hidden = false;
})();
