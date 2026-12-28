/* Shared catalogue data. Product URLs remain stable within each category. */
window.ChanduProducts = (() => {
  const categories = {
    chains: {title:'Chains & Lockets', te:'చెయిన్లు & లాకెట్లు', items:[['Classic Silver Chain','classic-chain-final.webp','క్లాసిక్ వెండి చైన్'],['Silver Pendant Locket','locket.webp','వెండి పెండెంట్ లాకెట్'],['Silver Heart Locket','heart-locket.webp','వెండి హార్ట్ లాకెట్']]},
    anklets: {title:'Silver Anklets', te:'వెండి పట్టీలు', items:[['Traditional Silver Anklets','commons-anklets.webp','సాంప్రదాయ వెండి పట్టీలు'],['Designer Payal','gallery-anklets.webp','డిజైనర్ పాయల్'],['Bell Anklets','gallery-ornament-3.avif','గంటల పట్టీలు']]},
    gifts: {title:'Silver Gifts', te:'వెండి బహుమతులు', items:[['Silver Bowl Gift','baby-bowl.webp','వెండి గిన్నె బహుమతి'],['Silver Glass Gift','baby-glass.webp','వెండి గ్లాసు బహుమతి'],['Silver Kundulu Gift','kundulu.webp','వెండి కుండ బహుమతి']]},
    women: {title:'Women’s Jewellery', te:'మహిళల ఆభరణాలు', items:[['Daily Wear Silver Chain','gallery-chain.webp','రోజువారీ వెండి చైన్'],['Women’s Silver Locket','locket.webp','మహిళల వెండి లాకెట్'],['Traditional Silver Anklet','gallery-anklets.webp','సాంప్రదాయ వెండి పట్టీ']]},
    bracelets: {title:'Silver Bracelets', te:'వెండి బ్రేస్‌లెట్లు', items:[
      ['Women’s Sterling Silver Bracelet · 7.44g','bracelets/Bracelet_7.44g-2.png','మహిళల వెండి బ్రేస్‌లెట్ · 7.44 గ్రాములు','A graceful sterling silver bracelet with a delicate two-tone finish. Designed for comfortable everyday wear and easy styling. A thoughtful choice for gifting or personal collections.'],
      ['Women’s Sterling Silver Bracelet · 8.20g','bracelets/Bracelet_8.20g-2.png','మహిళల వెండి బ్రేస్‌లెట్ · 8.20 గ్రాములు','A refined sterling silver bracelet with a balanced, elegant pattern. Lightweight styling makes it easy to wear from day to evening. Finished to complement traditional and modern looks.'],
      ['Women’s Sterling Silver Bracelet · 21.83g','bracelets/Bracelet_21.83g-2.png','మహిళల వెండి బ్రేస్‌లెట్ · 21.83 గ్రాములు','A premium sterling silver bracelet with a distinctive linked design. Its polished finish brings a subtle statement to every occasion. Ideal for festive dressing and special gifting.'],
      ['Gents Silver Bracelet · 32.80g','bracelets/Bracelet_32.80g-2.png','జెంట్స్ వెండి బ్రేస్‌లెట్ · 32.80 గ్రాములు','A bold silver bracelet with a strong, structured link pattern. Created for a confident look with everyday durability in mind. A versatile accessory for casual and occasion wear.'],
      ['Gents Silver Bracelet · 13.69g','bracelets/Gents_Bracelet_13.69g-2.png','జెంట్స్ వెండి బ్రేస్‌లెట్ · 13.69 గ్రాములు','A classic silver bracelet with clean links and a comfortable profile. Easy to pair with everyday outfits and traditional styling. A dependable choice for understated elegance.'],
      ['Gents Silver Bracelet · 17.28g','bracelets/Gents_Bracelet_17.28g-2.png','జెంట్స్ వెండి బ్రేస్‌లెట్ · 17.28 గ్రాములు','A refined silver bracelet with a polished, contemporary pattern. The balanced design adds character without feeling heavy. Suitable for daily wear, celebrations and meaningful gifts.']
    ]},
    gents: {title:'Gents Jewellery', te:'జెంట్స్ ఆభరణాలు', items:[
      ['Premium Gents Kada · 14.81g','kadas/Premium_Gents_Kada_Bracelet_14.81g-2.png','ప్రీమియం జెంట్స్ కడా · 14.81 గ్రాములు','A premium silver kada with a bold, polished design for men.'],
      ['Premium Gents Kada · 16.80g','kadas/Premium_Gents_Kada_Bracelet_16.80g-2.png','ప్రీమియం జెంట్స్ కడా · 16.80 గ్రాములు','A refined silver kada designed for confident everyday and occasion wear.'],
      ['Premium Gents Kada · 16.88g','kadas/Premium_Gents_Kada_Bracelet_16.88g-2.png','ప్రీమియం జెంట్స్ కడా · 16.88 గ్రాములు','A strong silver kada with a clean finish and contemporary character.'],
      ['Premium Gents Kada · 27.55g','kadas/Premium_Gents_Kada_Bracelet_27.55g-2.png','ప్రీమియం జెంట్స్ కడా · 27.55 గ్రాములు','A substantial silver kada that makes a distinguished statement.'],
      ['Premium Gents Kada · 30.95g','kadas/Premium_Gents_Kada_Bracelet_30.95g-2.png','ప్రీమియం జెంట్స్ కడా · 30.95 గ్రాములు','A premium-weight silver kada with a timeless masculine look.'],
      ['Gents Silver Bracelet · 32.80g','bracelets/Bracelet_32.80g-1.png','జెంట్స్ వెండి బ్రేస్‌లెట్ · 32.80 గ్రాములు'],
      ['Gents Silver Bracelet · 13.69g','bracelets/Gents_Bracelet_13.69g-1.png','జెంట్స్ వెండి బ్రేస్‌లెట్ · 13.69 గ్రాములు'],
      ['Gents Silver Bracelet · 17.28g','bracelets/Gents_Bracelet_17.28g-1.png','జెంట్స్ వెండి బ్రేస్‌లెట్ · 17.28 గ్రాములు']
    ]},
    'premium-gents-kada': {title:'Premium Gents Kada', te:'ప్రీమియం జెంట్స్ కడా', items:[
      ['Premium Gents Kada · 27.55g','kadas/Premium_Gents_Kada_Bracelet_27.55g-2.png','ప్రీమియం జెంట్స్ కడా · 27.55 గ్రాములు','A substantial silver kada that makes a distinguished statement.'],
      ['Premium Gents Kada · 30.95g','kadas/Premium_Gents_Kada_Bracelet_30.95g-2.png','ప్రీమియం జెంట్స్ కడా · 30.95 గ్రాములు','A premium-weight silver kada with a timeless masculine look.'],
      ['Premium Gents Kada · 14.81g','kadas/Premium_Gents_Kada_Bracelet_14.81g-2.png','ప్రీమియం జెంట్స్ కడా · 14.81 గ్రాములు','A premium silver kada with a bold, polished design for men.'],
      ['Premium Gents Kada · 16.80g','kadas/Premium_Gents_Kada_Bracelet_16.80g-2.png','ప్రీమియం జెంట్స్ కడా · 16.80 గ్రాములు','A refined silver kada designed for confident everyday and occasion wear.'],
      ['Premium Gents Kada · 16.88g','kadas/Premium_Gents_Kada_Bracelet_16.88g-2.png','ప్రీమియం జెంట్స్ కడా · 16.88 గ్రాములు','A strong silver kada with a clean finish and contemporary character.'],
      ['Premium Gents Kada · 16.88g','kadas/Premium_Gents_Kada_Bracelet_16.88g-2.png','ప్రీమియం జెంట్స్ కడా · 16.88 గ్రాములు','A strong silver kada with a clean finish and contemporary character.']
    ]},
    'panchamukhi-deepam-stands': {title:'Panchamukhi Deepam Stands', te:'పంచముఖి దీపం స్టాండ్లు', items:[['Deepam Stand · 20.70g','deepam-stands/Deepam_Stands_20.70g_2.png','దీపం స్టాండ్ · 20.70 గ్రాములు','A graceful silver deepam stand with a balanced traditional design for pooja and festive décor.'],['Deepam Stand · 22.16g','deepam-stands/Deepam_Stands_22.16g_2.png','దీపం స్టాండ్ · 22.16 గ్రాములు','A beautifully finished silver deepam stand made for auspicious home rituals and gifting.'],['Deepam Stand · 24.06g','deepam-stands/Deepam_Stands_24.06g_2.png','దీపం స్టాండ్ · 24.06 గ్రాములు','A refined silver lamp stand that adds elegance to daily pooja and special occasions.'],['Deepam Stand · 58.78g','deepam-stands/Deepam_Stands_58.78g_2.png','దీపం స్టాండ్ · 58.78 గ్రాములు','A substantial silver deepam stand with a traditional presence for meaningful celebrations.'],['Panchamukhi Deepam · 59.57g','deepam-stands/Panchamukhi_Deepam_59.57g_2.png','పంచముఖి దీపం · 59.57 గ్రాములు','A classic five-faced silver deepam for auspicious pooja, festivals and memorable gifting.']]},
    wedding: {title:'Wedding Gifts', te:'వివాహ బహుమతులు', items:[['Wedding Silver Gift Set','kundulu.webp','వివాహ వెండి బహుమతి సెట్'],['Silver Couple Rings','couple-rings.webp','వెండి జంట ఉంగరాలు'],['Traditional Wedding Silver Bowl','baby-bowl.webp','సాంప్రదాయ వివాహ వెండి గిన్నె']]},
    baby: {title:'Baby Gifts', te:'బేబీ బహుమతులు', items:[['Baby Silver Bowl','baby-bowl.webp','బేబీ వెండి గిన్నె'],['Baby Silver Glass','baby-glass.webp','బేబీ వెండి గ్లాసు'],['Baby Function Gift','kundulu.webp','బేబీ ఫంక్షన్ బహుమతి']]},
    articles: {title:'Silver Articles', te:'వెండి వస్తువులు', items:[['Silver Glass · 28.10g','glasses/Glasses_28.10g/Glasses_28.10g_2.png','వెండి గ్లాసు · 28.10 గ్రాములు','A polished silver glass for pooja, gifting and graceful everyday use.'],['Silver Glass · 41.19g','glasses/Glasses_41.19g/Glasses_41.19g_2.png','వెండి గ్లాసు · 41.19 గ్రాములు','A beautifully finished silver glass for auspicious occasions and thoughtful gifting.'],['Silver Glass · 41.85g','glasses/Glasses_41.85g/Glasses_41.85g_2.png','వెండి గ్లాసు · 41.85 గ్రాములు','A substantial silver glass for traditional celebrations and home rituals.'],['Silver Bowl','baby-bowl.webp','వెండి గిన్నె'],['Silver Kundulu','kundulu.webp','వెండి కుండ']]},
    'silver-glasses': {title:'Silver Glasses', te:'వెండి గ్లాసులు', items:[['Silver Glass · 28.10g','glasses/Glasses_28.10g/Glasses_28.10g_2.png','వెండి గ్లాసు · 28.10 గ్రాములు','A polished silver glass for pooja, gifting and graceful everyday use.'],['Silver Glass · 41.19g','glasses/Glasses_41.19g/Glasses_41.19g_2.png','వెండి గ్లాసు · 41.19 గ్రాములు','A beautifully finished silver glass, ideal for auspicious occasions and thoughtful gifting.'],['Silver Glass · 41.85g','glasses/Glasses_41.85g/Glasses_41.85g_2.png','వెండి గ్లాసు · 41.85 గ్రాములు','A substantial silver glass with an elegant finish for traditional celebrations and home rituals.']]},
    orders: {title:'Special Orders', te:'ప్రత్యేక ఆర్డర్లు', items:[['Wedding Silver Gift Set','couple-rings.webp','వివాహ వెండి బహుమతి సెట్'],['Baby Silver Gift Set','baby-bowl.webp','బేబీ వెండి బహుమతి సెట్'],['Pooja Silver Kundulu','kundulu.webp','పూజ వెండి కుండ']]}
  };
  const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  // Fill these only from the shop's verified inventory. Null means unconfirmed.
  const inventory = window.CHANDU_INVENTORY || {};
  const details = (category, name) => ({
    code: category.toUpperCase() + '-' + slug(name).toUpperCase(),
    weight: null, purity: null, stock: null, photos: [],
    ...(inventory[category + '/' + slug(name)] || (category === 'premium-gents-kada' ? inventory['gents/' + slug(name)] : {}) || (category === 'articles' ? inventory['silver-glasses/' + slug(name)] : {}))
  });
  const link = (category, name) => {
    const url = new URL('product.html', document.baseURI);
    url.searchParams.set('category', category);
    url.searchParams.set('product', slug(name));
    return url.href;
  };
  const whatsapp = message => 'https://wa.me/918328634845?text=' + encodeURIComponent(message);
  const enquiry = (category, names) => 'Hello Chandu Jewellery, I want to enquire about:\n\n' + names.map(name => '• ' + name + '\nProduct link: ' + link(category, name)).join('\n\n') + '\n\nPlease share current price, weight and availability.';
  return {categories, slug, link, whatsapp, enquiry, details};
})();
