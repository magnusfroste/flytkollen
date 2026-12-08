# Flytkollen – flyter eller sjunker?

**Mål (en sak):** barnet sorterar vardagliga saker efter egenskapen *flyter* eller *sjunker* i vatten.
**Målgrupp:** 5–8 år (förskoleklass–åk 2), NO/fysik åk 1–3.
**Kärnmekanik (touch först):** en sak hänger ovanför en vattenbalja. Två stora bildknappar: bollen som
vilar på vattenytan (*flyter*) och bollen med pil nedåt (*sjunker*). Ett tryck och saken faller, stänker
och lägger sig antingen på ytan och guppar eller sjunker till botten. Förklaringen sägs högt.
**Session:** 3 nivåer × 5 saker = 15 tryck, ca 3–5 minuter.
**Belöning barnet kan berätta om:** stjärnor (bara vid rätt på första försöket) och att det kan säga
varför – korken är full av luft, myntet är av metall, apelsinen flyter med skal och sjunker utan.
**Vad barnet lär:** att observera ett utfall och koppla det till material och luft, inte att räkna densitet.
**Lgr22 (ordagrant):**
- FY.1-3.4.1 ”Hur material kan sorteras efter några egenskaper, till exempel utseende, om de är
  magnetiska och om de flyter eller sjunker i vatten. Hur materialen kan återvinnas.”
- FY.1-3.5.1 ”Enkla fältstudier, observationer och experiment. Utförande och dokumentation av
  undersökningarna med ord, bilder och digitala verktyg.”
**Varför iPad:** två tumstora knappar, ingen text på spelplanen, ingen klocka, inget som tar slut.
**Nivåer:** 1 sten, mynt, kork, boll, träkloss · 2 äpple, ägg, isbit, apelsin med skal, gem ·
3 apelsin utan skal, folieboll, burk med lock, träsked, druva (där utfallet inte syns på föremålet).

## Testplan (mätbar)
1. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` vid 1024×768, 768×1024,
   390×844, 1440×900.
2. Spelbart med bara fingrar: hela sessionen med `Input.dispatchTouchEvent`; 15/15 rätt → 15 stjärnor.
3. Återkoppling utan ord: fel knapp skakar, andra felet pulsar rätt knapp; rätt knapp blir grön och
   föremålet rör sig till ytan/botten (`transform` ≈ 20 respektive 141).
4. Röst: varje replik har en mp3 (38 filer), `grep -c speechSynthesis` = 0.
5. Fakta: sten/mynt/gem/druva sjunker, kork/boll/trä/is/äpple/apelsin med skal flyter, apelsin utan
   skal sjunker, folieboll och stängd burk flyter (luft). Kontrollerbart i en hink vatten.
6. Kotten: inget läsbart i 80×80-rutan uppe till vänster, på start, i spel och på slutet.

## Validering
Egen hård genomgång före bygge: (a) ett barn trycker 15 gånger utan att kunna läsa – ja, allt är bild
och röst; (b) träffar FY.1-3.4.1 ordagrant – ja, det är exakt den punkten; (c) teknisk risk låg –
ingen fysikmotor, bara rAF mot fasta y-lägen, och utfallet är deterministiskt. Go.
