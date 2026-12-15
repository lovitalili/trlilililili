function doGet(e) {
  const halaman = e.parameter.page;

  if (halaman === 'pemilik') {
    return HtmlService.createTemplateFromFile('pemilik')
      .evaluate()
      .setTitle('Dapur Manis - Halaman Pemilik')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }

  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('Dapur Manis - Pemesanan Kue')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}