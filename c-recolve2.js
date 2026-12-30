
(function () {
  if (window.__test3_loaded) return;
  window.__test3_loaded = true;

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  function setValue(el, value) {
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype, "value"
    ).set;

    el.focus();
    setter.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function findButton(text) {
    return [...document.querySelectorAll("button")]
      .find(b => b.innerText.includes(text));
  }

  async function runTest3(resiText, delay = 1800) {
    const resis = resiText.split(/\r?\n/)
      .map(x => x.trim())
      .filter(Boolean);

    let success = 0;
    let skipped = 0;

    console.log(`🚀 TEST3 | ${resis.length} resi | Delay ${delay}ms`);

    for (let i = 0; i < resis.length; i++) {
      const resi = resis[i];

      console.log(`📦 ${i + 1}/${resis.length}: ${resi}`);

      const input = [...document.querySelectorAll("input")]
        .find(el =>
          el.getAttribute("placeholder") === "Scan or Input" &&
          el.offsetWidth > 0 &&
          el.offsetHeight > 0
        );

      if (!input) {
        console.error("❌ Input tidak ditemukan. Proses dihentikan.");
        break;
      }

      setValue(input, "");
      setValue(input, resi);

      input.dispatchEvent(new KeyboardEvent("keydown", {
        key: "Enter",
        code: "Enter",
        keyCode: 13,
        which: 13,
        bubbles: true
      }));

      await sleep(1200);

      const offlineBtn = findButton("Offline Resolve");

      if (!offlineBtn) {
        console.warn(`⏭️ SKIP ${resi}: Offline Resolve tidak ditemukan`);
        skipped++;
        await sleep(delay);
        continue;
      }

      offlineBtn.click();
      console.log("🖱 Offline Resolve diklik");

      await sleep(1000);

      const confirmBtn = findButton("Konfirmasi");

      if (!confirmBtn) {
        console.warn(`⏭️ SKIP ${resi}: Konfirmasi tidak ditemukan`);
        skipped++;
        await sleep(delay);
        continue;
      }

      confirmBtn.click();

      success++;
      console.log(`✅ Selesai: ${resi}`);

      await sleep(delay);
    }

    console.log("🏁 TEST3 SELESAI");
    console.log(`✅ Berhasil: ${success}`);
    console.log(`⏭️ Skip: ${skipped}`);
    console.log(`📦 Total: ${resis.length}`);
  }

  window.runTest3 = runTest3;
})();
