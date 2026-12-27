(() => {
  const root = document.documentElement, $ = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];
  const save = (k, v) => { try { localStorage[k] = v; } catch (e) { /* private mode */ } };
  const readings = [
    { a: 15.200002, b: 12.416576, en: "Alarming, and wrong. 2026 stops on 21 October, so a partial year is compared with a full one.", fr: "Alarmant, et faux. 2026 s\u2019arr\u00eate au 21 octobre : une ann\u00e9e partielle est compar\u00e9e \u00e0 une ann\u00e9e pleine." },
    { a: 11.712268, b: 12.416576, en: "Correct. Both years stop on the same day. The company does sell for more. But why?", fr: "Correct. Les deux ann\u00e9es s\u2019arr\u00eatent le m\u00eame jour. L\u2019entreprise vend bien pour plus cher. Mais pourquoi ?" },
    { a: 2.043984, b: 1.963167, en: "Fewer units are sold. Growth comes from price and mix, so the next price rise deserves a debate.", fr: "Moins d\u2019unit\u00e9s vendues. La hausse vient des prix et du mix : la prochaine augmentation m\u00e9rite un d\u00e9bat." }
  ];
  let current = 1;
  const show = (i) => {
    current = i;
    const r = readings[i], v = (r.b / r.a - 1) * 100, fr = root.lang === "fr", max = Math.max(r.a, r.b);
    const n = Math.abs(v).toFixed(1);
    $("#num").textContent = (v > 0 ? "+" : "\u2212") + (fr ? n.replace(".", ",") + "\u00a0%" : n + "%");
    $("#b0").style.transform = `scaleY(${r.a / max})`;
    $("#b1").style.transform = `scaleY(${r.b / max})`;
    $("#say").textContent = fr ? r.fr : r.en;
    all("[data-r]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.r === i)));
  };
  all("[data-r]").forEach((b) => b.addEventListener("click", () => show(+b.dataset.r)));
  const setLang = (l) => {
    root.lang = l; save("lang", l);
    $("#lang").textContent = l === "fr" ? "EN" : "FR";
    $("#lang").setAttribute("aria-label", l === "fr" ? "Switch to English" : "Passer en fran\u00e7ais");
    $("#theme").setAttribute("aria-label", l === "fr" ? "Changer de th\u00e8me" : "Change theme");
    show(current);
  };
  $("#lang").addEventListener("click", () => setLang(root.lang === "fr" ? "en" : "fr"));
  $("#theme").addEventListener("click", () => { const t = root.dataset.theme === "dark" ? "light" : "dark"; root.dataset.theme = t; save("theme", t); });
  all("[data-f]").forEach((b) => b.addEventListener("click", () => {
    const f = b.dataset.f;
    all("[data-f]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    all(".gallery li").forEach((li) => { li.hidden = !(f === "all" || li.dataset.k === f || li.dataset.d.split(" ").includes(f)); });
  }));
  const dialog = $("#zoom");
  all(".shot").forEach((b) => b.addEventListener("click", () => {
    const label = b.innerText.trim().replace(/\n+/g, " \u00b7 ");
    dialog.querySelector("img").src = b.querySelector("img").src;
    dialog.querySelector("img").alt = label;
    dialog.querySelector("p").textContent = label;
    dialog.showModal();
  }));
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  setLang(root.lang === "fr" ? "fr" : "en");
})();
