// A deterministic, browser-only example of a branching evaluation.
export function example(t) {
  const instruction=t(
    'Read this invoice. Return one JSON object with a single numeric key named "total". Use the amount due, including tax. Omit currency symbols and explanations.',
    'Faturayı oku. Yalnızca "total" anahtarını içeren bir JSON nesnesi döndür. Değeri, vergi dahil ödenecek tutarı gösteren bir sayı olsun. Para simgesi veya açıklama ekleme.'
  );
  return `<section class="experiment" hidden aria-labelledby="demo-title">
    <div>
      <div class="kicker">${t('Interactive example','Etkileşimli örnek')}</div>
      <h2 id="demo-title">${t('Test the response','Yanıtı sına')}</h2>
      <p>${t('Pick a sample response or edit one. The evaluator checks the format and the maths, then allows one retry. This runs locally without a model call.','Bir örnek seç veya yanıtı düzenle. Test, biçimi ve hesabı kontrol edip bir kez daha deneme hakkı veriyor. Tarayıcıda çalışıyor ve modele istek göndermiyor.')}</p>
      <blockquote>${instruction}</blockquote>
      <div class="receipt">${t('Subtotal $80 + Tax $16','Ara toplam 80 TL + Vergi 16 TL')}</div>
    </div>
    <form>
      <label for="reply">${t('Model response','Model yanıtı')}</label>
      <div class="samples">
        <button type="button" data-sample="${t('Total is $96','Toplam 96 TL')}">${t('Prose','Düz metin')}</button>
        <button type="button" data-sample='{ "total": 80 }'>${t('Before tax','Vergi hariç')}</button>
        <button type="button" data-sample='{ "total": 96 }'>${t('With tax','Vergi dahil')}</button>
      </div>
      <textarea spellcheck="false" maxlength="1024" required id="reply">${t('Total is $96','Toplam 96 TL')}</textarea>
      <div class="links"><button type="submit" class="btn pri">${t('Check','Kontrol et')}</button><button type="reset" class="textlink">${t('Reset','Sıfırla')}</button></div>
      <output aria-live="polite">${t('Attempt 1 of 2','Deneme 1 / 2')}</output>
    </form>
  </section>`;
}
