async function scan() {
    const Camera = window.Capacitor?.Plugins?.Camera;

    if (!Camera) {
        alert("silahkan gunakan aplikasi Android");
        return;
    }

    try {
        const izin = await Camera.requestPermissions({
            permissions: ["camera"]
        });

        if (izin.camera !== 'granted') {
            alert('akses kamera ditolak');
            return;
        }

        const gambar = await Camera.takePhoto({
            quality: 90,
            saveToGallery: true
        });
        const foto = document.getElementById("foto");

        foto.src = gambar.webPath;
        foto.hidden = false;

        document.getElementById('status').innerText =
            gambar.saved
            ? 'foto berhasil disimpan ke galeri!'
            : 'foto belum tersimpan ke galeri.'
        
    } catch (error) {
        alert(error.message);
    }
}
function breed() {
    alert("jenis kucing: persia, anggora, mainecoon, siamese, bengal, sphynx, savannah");
}
function disease() {
    alert("Contoh gejala: demam, muntah, diare, batuk, pilek, lesu, nafsu makan menurun, gatal-gatal kulit kemerahan, bengkak pada tubuh");
}
function food() {
    alert("makanan kucing dan air bersih");
}