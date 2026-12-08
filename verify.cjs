#!/usr/bin/env node
/* verify.cjs – kontrollerar Flytkollens data, regler, röst och faktakopplingar. Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
global.window = {};
require("./public/data.js");
const D = window.FLYT;
const app = fs.readFileSync(path.join(__dirname, "public/app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "public/index.html"), "utf8");
let fel = [];
const ok = (c, m) => { if (!c) fel.push(m); };

ok(Array.isArray(D.UPPGIFTER) && D.UPPGIFTER.length === 15, "ska vara 15 uppgifter");
ok(D.NIVAER.length === 3, "ska vara 3 nivåer");
for (let n = 1; n <= 3; n++) {
  const i = D.UPPGIFTER.filter(u => u.niva === n);
  ok(i.length === 5, "nivå " + n + " ska ha 5 uppgifter, har " + i.length);
}
const sedda = new Set();
const namn = new Set();
for (const u of D.UPPGIFTER) {
  ok(typeof u.namn === "string" && u.namn.length > 2, "namn saknas: " + u.rit);
  ok(!namn.has(u.namn), "dubbelt namn: " + u.namn);
  namn.add(u.namn);
  ok(typeof u.flyter === "boolean", "flyter måste vara true/false: " + u.namn);
  ok(app.includes("    " + u.rit + ": function"), "ritning saknas i app.js: " + u.rit);
  ok(typeof u.forklaring === "string" && u.forklaring.length > 30, "förklaringen för kort: " + u.namn);
  ok(!sedda.has(u.forklaring), "dubbel förklaring: " + u.namn);
  sedda.add(u.forklaring);
}
/* varje ritning i app.js ska användas av en uppgift */
const ritningar = [...app.matchAll(/^    ([a-z_]+): function/gm)].map(m => m[1]);
for (const r of ritningar) ok(D.UPPGIFTER.some(u => u.rit === r), "ritning utan uppgift: " + r);
/* rimlig balans: både flyter och sjunker i varje nivå */
for (let n = 1; n <= 3; n++) {
  const i = D.UPPGIFTER.filter(u => u.niva === n);
  ok(i.some(u => u.flyter) && i.some(u => !u.flyter), "nivå " + n + " måste ha både flyter och sjunker");
}
/* röst: varje replik appen säger ska ha en mp3 */
const fraga = u => u.namn[0].toUpperCase() + u.namn.slice(1) + ". Flyter den eller sjunker den?";
const lines = {};
try {
  const src = fs.readFileSync(path.join(__dirname, "public/ljud/lines.js"), "utf8");
  const sandbox = { window: {} };
  new Function("window", src)(sandbox.window);
  Object.assign(lines, sandbox.window.__ROST || {});
} catch (e) { fel.push("ljud/lines.js kan inte läsas: " + e.message); }
const sagt = [];
for (const n of D.NIVAER) sagt.push(n.intro);
for (const u of D.UPPGIFTER) { sagt.push(fraga(u)); sagt.push(D.RATT + " " + u.forklaring); }
sagt.push(D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.ALLA_KLARA + " " + D.SLUT_RAD);
const unikaSagt = [...new Set(sagt)];
const utan = unikaSagt.filter(t => !lines[t]);
ok(utan.length === 0, "repliker utan mp3 (" + utan.length + "): " + utan.slice(0, 3).join(" | "));
for (const [t, f] of Object.entries(lines)) {
  ok(fs.existsSync(path.join(__dirname, "public/ljud", f + ".mp3")), "mp3 saknas för fil-id " + f);
}
/* ingen talsyntes någonstans i appens kod */
for (const f of ["public/app.js", "public/data.js", "public/ljud/rosten.js"]) {
  ok(!fs.readFileSync(path.join(__dirname, f), "utf8").includes("speechSynthesis"), "talsyntes i " + f);
}
/* läroplanen: citaten ska stå ordagrant i index.html */
const citat = [
  "Hur material kan sorteras efter några egenskaper, till exempel utseende, om de är magnetiska och om de flyter eller sjunker i vatten. Hur materialen kan återvinnas.",
  "Enkla fältstudier, observationer och experiment. Utförande och dokumentation av undersökningarna med ord, bilder och digitala verktyg."
];
for (const c of citat) ok(html.includes(c), "Lgr22-citatet står inte ordagrant: " + c.slice(0, 50) + "…");
/* fakta: de kluriga fallen måste ha sin förklaring */
const fakta = D.UPPGIFTER.map(u => u.forklaring).join(" ");
for (const k of ["luft", "lättare än vatten", "metall"]) {
  ok(fakta.includes(k), "saknad faktauppgift: " + k);
}
ok(!/alltid|aldrig|100 %/.test(fakta), "inga orimliga absoluta påståenden");
/* regler */
ok(app.includes('skicka("round_start")') && app.includes("round_done"), "kodsnuttens events saknas");
ok(app.includes('skicka("hint")') && app.includes('skicka("sound_off")') && app.includes('skicka("level"'), "fler events saknas");
ok(!/game ?over|förlorade liv/i.test(app), "inga liv som tar slut");
ok(html.includes('lang="sv"') && html.includes('viewport-fit=cover'), "svenska och viewport-fit krävs");
ok(!/<a [^>]*href="http/.test(html), "inga länkar ut");
ok(html.includes("kotten.js"), "kodsnutten kotten.js saknas");
ok(!/00:\d\d/.test(app), "ingen klocka i barnets vy");

if (fel.length) { console.log("FEL:"); fel.forEach(f => console.log(" - " + f)); process.exit(1); }
console.log("OK: " + D.UPPGIFTER.length + " uppgifter, " + unikaSagt.length + " röstade repliker, " +
  Object.keys(lines).length + " mp3, Lgr22-citat ordagranna.");
