// Îmbunătățiri 2026-12: canvasuri cu nume accesibil în 8 limbi, carduri de start accesibile de la tastatură, inel de focalizare.
import {launch, check, summary} from "./_lib.mjs";
const LANGS = ["ro", "en", "fr", "it", "es", "pt", "de", "hu"];
for (const l of LANGS) {
  const {browser, page} = await launch({w: 1000, h: 900, init: (lg) => { try { localStorage.setItem("fsc_lang", lg); } catch (e) {} }});
  await page.evaluate((lg) => { localStorage.setItem("fsc_lang", lg); }, l);
  await page.reload();
  const r = await page.evaluate(() => {
    const out = {};
    for (const id of ["qrA", "qrR", "qrO", "cv"]) { const c = document.getElementById(id); out[id] = c && c.getAttribute("role") === "img" ? (c.getAttribute("aria-label") || "") : null; }
    return out;
  });
  check(l + ": canvasurile au nume accesibil", Object.values(r).every(v => v && v.length > 3), r);
  if (l !== "ro") check(l + ": numele QR este tradus", r.qrA !== "Cod QR pentru împerechere", r.qrA);
  await browser.close();
}
{
  const {browser, page} = await launch({w: 1000, h: 900});
  check("cardurile de start sunt butoane focalizabile", await page.evaluate(() => ["goHost", "goGuest"].every(i => { const e = document.getElementById(i); return e.getAttribute("role") === "button" && e.tabIndex === 0; })));
  await page.focus("#goGuest");
  const ol = await page.evaluate(() => getComputedStyle(document.getElementById("goGuest")).outlineStyle);
  check("card focalizat are contur vizibil", ol !== "none", ol);
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  check("Enter pe card deschide ecranul de alăturare", await page.evaluate(() => { const v = document.getElementById("join"); return !!v && (v.classList.contains("on") || getComputedStyle(v).display !== "none"); }));
  await browser.close();
}
summary();
