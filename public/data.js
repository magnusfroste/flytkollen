/* Flytkollen – data. Flyter eller sjunker? NO åk 1–3 (5–8 år). */
window.FLYT = {
  NIVAER: [
    { n: 1, intro: "Flyter det eller sjunker det? Titta och tryck." },
    { n: 2, intro: "Nu kommer fler saker. Flyter det eller sjunker det?" },
    { n: 3, intro: "Nu blir det klurigt. Tänk efter först." }
  ],
  UPPGIFTER: [
    { niva: 1, namn: "sten", rit: "sten", flyter: false,
      forklaring: "Stenen sjunker. Den är tyngre än vattnet." },
    { niva: 1, namn: "mynt", rit: "mynt", flyter: false,
      forklaring: "Myntet sjunker. Metall är tungt." },
    { niva: 1, namn: "kork", rit: "kork", flyter: true,
      forklaring: "Korken flyter. Den är lätt och full av luft." },
    { niva: 1, namn: "boll", rit: "boll", flyter: true,
      forklaring: "Bollen flyter. Det finns luft inuti den." },
    { niva: 1, namn: "träkloss", rit: "kloss", flyter: true,
      forklaring: "Träklossen flyter. Trä är lättare än vatten." },

    { niva: 2, namn: "äpple", rit: "apple", flyter: true,
      forklaring: "Äpplet flyter. Det är lättare än vattnet." },
    { niva: 2, namn: "ägg", rit: "agg", flyter: false,
      forklaring: "Ett färskt ägg sjunker. Det är tyngre än vattnet." },
    { niva: 2, namn: "isbit", rit: "isbit", flyter: true,
      forklaring: "Isbiten flyter. Is är lättare än flytande vatten." },
    { niva: 2, namn: "apelsin med skal", rit: "apelsin", flyter: true,
      forklaring: "Apelsinen flyter. Skalet har små luftfickor." },
    { niva: 2, namn: "gem", rit: "gem", flyter: false,
      forklaring: "Gemmet sjunker. Det är gjort av metall." },

    { niva: 3, namn: "apelsin utan skal", rit: "apelsin_utan", flyter: false,
      forklaring: "Utan skal sjunker apelsinen. Skalet höll kvar luften." },
    { niva: 3, namn: "folieboll", rit: "folie", flyter: true,
      forklaring: "Foliebollen flyter. Det finns luft inuti den." },
    { niva: 3, namn: "burk med lock", rit: "burk", flyter: true,
      forklaring: "Locket håller kvar luften, så burken flyter." },
    { niva: 3, namn: "träsked", rit: "tradske", flyter: true,
      forklaring: "Träskeden flyter. Trä är lättare än vatten." },
    { niva: 3, namn: "druva", rit: "druva", flyter: false,
      forklaring: "Druvan sjunker. Den är tyngre än vattnet." }
  ],
  RATT: "Rätt!",
  FEL1: "Nästan. Prova igen.",
  FEL2: "Titta på den gröna knappen.",
  NIVA_KLAR: "Snyggt! Nivån är klar.",
  ALLA_KLARA: "Alla nivåer är klara!",
  SLUT_RAD: "Du kan berätta vad som flyter och vad som sjunker."
};
