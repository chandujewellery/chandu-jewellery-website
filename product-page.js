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
  document.getElementById('detail').hidden = false;
})();
