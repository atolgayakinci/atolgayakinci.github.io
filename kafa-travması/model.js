// Şimşek O. ve ark., Balkan Med J 2011;28:375-379, Model 1 (GKÖ içeren).
// Katsayılar: yaş 0,053; GKÖ -0,535; diğer değişkenler grup ağırlığıyla çarpılmış olarak seçeneklerin value değerinde.
// Sabit, "yok / her iki tarafta pozitif / Grup 1" seçeneklerinin ağırlıklarını da içerir.
const al = id => document.getElementById(id);
function hesapla() {
  const yas = al('yas'), gko = al('gko'), out = al('sonuc');
  if (yas.value === '' || gko.value === '' || !yas.checkValidity() || !gko.checkValidity() || gko.value % 1) {
    out.textContent = 'Yaşı ve 3-15 arasındaki GKÖ puanını kontrol edin.';
    return;
  }
  const z = -0.723 + 0.053 * yas.value - 0.535 * gko.value +
    ['tg', 'pr', 'ck', 'sak', 'od'].reduce((t, id) => t + Number(al(id).value), 0);
  out.textContent = 'Tahmin Değeri: ' + (1 / (1 + Math.exp(-z))).toFixed(4);
}
document.querySelector('.s-model').addEventListener('input', hesapla);
hesapla();
