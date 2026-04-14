function pesanSekarang() {
    alert("Silakan pilih menu favoritmu!");
}

function wa() {
    let nomor = "6287766278156"; // ganti nomor kamu
    let pesan = "Halo, saya ingin memesan kopi latte";
    window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`, "_blank");
}