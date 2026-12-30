// Penyesuaian khusus APK. Di browser biasa file ini tidak melakukan apa-apa.
(function () {
  const cap = window.Capacitor;
  if (!cap || !cap.isNativePlatform()) return;
  const { Filesystem, Share, App } = cap.Plugins;

  // WebView tidak bisa mengunduh blob, jadi file disimpan lalu dibuka lewat menu Bagikan.
  const blobs = new Map();
  const createURL = URL.createObjectURL.bind(URL);
  URL.createObjectURL = (obj) => {
    const url = createURL(obj);
    if (obj instanceof Blob) blobs.set(url, obj);
    return url;
  };

  const toBase64 = (blob) => new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result.split(',')[1]);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

  async function shareFile(blob, name) {
    try {
      const { uri } = await Filesystem.writeFile({
        path: name, data: await toBase64(blob), directory: 'CACHE'
      });
      await Share.share({ title: name, files: [uri] });
    } catch (err) {
      if (!/cancel/i.test(err && err.message)) alert('Gagal menyimpan file: ' + err.message);
    }
  }

  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    const blob = this.download && blobs.get(this.href);
    if (!blob) return click.call(this);
    blobs.delete(this.href);
    shareFile(blob, this.download);
  };

  // Tombol Cetak: kirim struk sebagai PDF ke aplikasi printer / penampil PDF.
  window.print = () => shareOrDownloadReceipt('pdf');

  // Tombol Kembali Android: tutup jendela/menu dulu, baru keluar.
  App.addListener('backButton', () => {
    const open = (id) => !document.getElementById(id).classList.contains('hidden');
    if (open('receipt-modal')) return closeReceiptModal();
    if (open('product-modal')) return closeProductModal();
    if (open('settings-modal')) return closeSettingsModal();
    if (open('sidebar-overlay')) return toggleSidebar();
    App.exitApp();
  });
})();
