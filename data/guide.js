// Reference content from the "French for the Road" handbook (July 2026).

export const pronunciationRules = [
  { sound: "ou",             rule: "sounds like 'oo' in food",                              example: "vous = voo, bonjour = bohn-zhoor" },
  { sound: "eu",             rule: "sounds like 'uh' (lips round)",                         example: "peur = puhr, bleu = bluh" },
  { sound: "u",              rule: "no English equivalent — say 'ee' but push lips forward", example: "tu = tyoo, rue = ryoo" },
  { sound: "oi",             rule: "sounds like 'wah'",                                     example: "moi = mwah, voiture = vwah-tyoor" },
  { sound: "an / en",        rule: "nasal 'awn' sound",                                     example: "enfant = awn-fawn, Biarritz = byah-reets" },
  { sound: "in / ain",       rule: "nasal 'an' sound",                                      example: "vin = vahn, pain = pahn" },
  { sound: "ch",             rule: "sounds like 'sh'",                                      example: "chaud = shoh, cherche = shehrsh" },
  { sound: "j / g",          rule: "sounds like 'zh' (treasure)",                           example: "je = zhuh, bonjour = bohn-ZHOOR" },
  { sound: "gn",             rule: "sounds like 'ny'",                                      example: "magnifique = mah-nyee-feek" },
  { sound: "r",              rule: "guttural, back of throat — gargle lightly",             example: "rouge = roozh" },
  { sound: "silent letters", rule: "final consonants usually silent",                       example: "vous (voo), Paris (pah-ree), beaucoup (boh-koo)" },
  { sound: "é",              rule: "sounds like 'ay' in say",                               example: "café = kah-FAY" },
  { sound: "è / ê",          rule: "sounds like 'eh' in bed",                               example: "être = ehtruh" },
];

export const grammarNotes = [
  { topic: "Gender",     note: "Every noun is masculine (le) or feminine (la). No logic. Just memorize." },
  { topic: "Tu vs Vous", note: "Tu = informal (friends, young people). Vous = formal (strangers, older, drivers). Use vous by default." },
  { topic: "Negation",   note: "Wrap the verb: je suis → je NE suis PAS. The 'ne' is often dropped in speech → 'je suis pas'." },
  { topic: "Liaison",    note: "When a word ends in a consonant and the next starts with a vowel, link them: vous avez = voo-zah-vay." },
  { topic: "Filler",     note: "'Euh' is the French 'um/uh'. 'Alors' (so/well) and 'bon' (well) are common starters." },
];

export const numbers = [
  { fr: "un / une", value: 1,  ph: "uhn / oon" },
  { fr: "deux",     value: 2,  ph: "duh" },
  { fr: "trois",    value: 3,  ph: "trwah" },
  { fr: "quatre",   value: 4,  ph: "katr" },
  { fr: "cinq",     value: 5,  ph: "sank" },
  { fr: "six",      value: 6,  ph: "sees" },
  { fr: "sept",     value: 7,  ph: "set" },
  { fr: "huit",     value: 8,  ph: "weet" },
  { fr: "neuf",     value: 9,  ph: "nuhf" },
  { fr: "dix",      value: 10, ph: "dees" },
];
