export type GodEffect =
  | "athena"
  | "poseidon"
  | "hermes"
  | "zeus"
  | "aphrodite"
  | "hestia"
  | "apollo"
  | "artemis"
  | "none";

export interface Olympian {
  id: string;
  order: number;
  name: string;
  epithet: string;
  domain: string;
  symbols: string[];
  sacredAnimal: string;
  personality: string;
  powers: string;
  relationshipWithOdysseus: string;
  influenceDuringOdyssey: string;
  effect: GodEffect;
}

export const olympians: Olympian[] = [
  {
    id: "zeus",
    order: 1,
    name: "Zeus",
    epithet: "Father of Gods and Men, Keeper of Guests",
    domain: "Sky, thunder, law, hospitality, and the fates of mortals",
    symbols: ["The thunderbolt", "The eagle", "The oak"],
    sacredAnimal: "Eagle",
    personality:
      "Weary of squabbling among his own family, Zeus governs the Odyssey less as an actor than as an arbiter — the one god whose word, once given, even Poseidon must eventually obey.",
    powers: "Command over storm and lightning, and final authority over every other god's will.",
    relationshipWithOdysseus:
      "Zeus never loves Odysseus the way Athena does, but he respects the older law he governs: a guest must be protected, a home must be defended, and a man who has suffered enough has earned his release.",
    influenceDuringOdyssey:
      "It is Zeus who finally orders Calypso to free Odysseus after seven years, Zeus who sends the thunderbolt that ends the last of his crew for defying the gods, and Zeus who, at the very end, must restrain both sides of Ithaca's civil war before it consumes the island entirely.",
    effect: "zeus",
  },
  {
    id: "hera",
    order: 2,
    name: "Hera",
    epithet: "Queen of Olympus, Guardian of Marriage",
    domain: "Marriage, fidelity, and the sanctity of the household",
    symbols: ["The peacock", "The diadem", "The pomegranate"],
    sacredAnimal: "Peacock",
    personality:
      "Hera rarely appears directly in this story, and perhaps that is fitting — she governs the very vow that Penelope keeps unbroken for twenty years without ever needing to intervene.",
    powers: "Dominion over the sacred bond of marriage and the loyalty it demands of both husband and wife.",
    relationshipWithOdysseus:
      "Odysseus never prays to her directly, yet the entire second half of his story is, in effect, a test of the very institution she presides over.",
    influenceDuringOdyssey:
      "Her presence is felt not in intervention but in absence — the marriage bed carved from a living olive tree, immovable, is as close as the epic comes to an altar in her name.",
    effect: "none",
  },
  {
    id: "poseidon",
    order: 3,
    name: "Poseidon",
    epithet: "Earth-Shaker, God of the Restless Sea",
    domain: "The sea, earthquakes, and horses",
    symbols: ["The trident", "The horse", "The dolphin"],
    sacredAnimal: "Horse",
    personality:
      "Proud and unforgiving, Poseidon does not forget an insult to his blood — and Odysseus blinded his son Polyphemus, then boasted his own name into the wind.",
    powers: "Mastery over every wave, current, and storm across the whole of the wine-dark sea.",
    relationshipWithOdysseus:
      "The single greatest obstacle standing between Odysseus and Ithaca. Every wrecked ship, every year added to the ten-year voyage, traces back to this one god's wrath.",
    influenceDuringOdyssey:
      "Poseidon wrecks Odysseus's raft off Scheria, stirs the storms that scatter his fleet, and can only be overruled — never appeased — by Zeus's higher law of hospitality toward a suffering guest.",
    effect: "poseidon",
  },
  {
    id: "demeter",
    order: 4,
    name: "Demeter",
    epithet: "Lady of the Harvest, Mother of Grain",
    domain: "Agriculture, the harvest, and the changing seasons",
    symbols: ["The wheat sheaf", "The torch", "The cornucopia"],
    sacredAnimal: "Serpent",
    personality:
      "Gentle and grieving by nature — her own myth is one of searching for a lost daughter — Demeter's quiet sorrow echoes every mother and wife in the Odyssey who waits without knowing.",
    powers: "Command over the fertility of the earth, the turning of the seasons, and the harvest that feeds mortal life.",
    relationshipWithOdysseus:
      "She takes no direct part in his voyage, but Ithaca's fields, untended by absent men for ten years, stand as her quiet reminder of what a long war costs a home.",
    influenceDuringOdyssey:
      "Her domain frames the world Odysseus is trying to return to — not a throne, but a working farm, an orchard, a hearth that needs its master back.",
    effect: "none",
  },
  {
    id: "athena",
    order: 5,
    name: "Athena",
    epithet: "Grey-Eyed Goddess, Odysseus's Constant Ally",
    domain: "Wisdom, strategy, and righteous warfare",
    symbols: ["The owl", "The olive branch", "The aegis"],
    sacredAnimal: "Owl",
    personality:
      "Clever, patient, and fiercely loyal to those who share her love of cunning over brute force — which is precisely why she favors Odysseus above every other mortal.",
    powers: "Mastery of strategy and disguise, and the ability to move unseen among gods and mortals alike.",
    relationshipWithOdysseus:
      "Athena is his truest ally among the Olympians. She admires the very quality — resourcefulness — that defines him, and shepherds both him and his son Telemachus through the entire epic.",
    influenceDuringOdyssey:
      "She appears in disguise to guide Telemachus's search for news of his father, calms the seas around Phaeacia, disguises Odysseus as a beggar so he may test his own house unrecognized, and stands beside him, unseen, as he restrings his bow.",
    effect: "athena",
  },
  {
    id: "apollo",
    order: 6,
    name: "Apollo",
    epithet: "Lord of Light, God of the Bow",
    domain: "The sun, music, prophecy, and archery",
    symbols: ["The lyre", "The laurel", "The bow"],
    sacredAnimal: "Swan",
    personality:
      "Radiant and precise, Apollo governs the clean, exact things — a true note, a true arrow, a prophecy that always comes to pass exactly as spoken.",
    powers: "Command of light and music, and unerring skill with the bow.",
    relationshipWithOdysseus:
      "A distant but fitting patron for the story's climax — it is on Apollo's own feast day that Odysseus finally strings his great bow and reclaims his hall.",
    influenceDuringOdyssey:
      "The slaughter of the suitors unfolds on the day sacred to Apollo, the god of archery himself, as if the sun had chosen to watch this one arrow fly true.",
    effect: "apollo",
  },
  {
    id: "artemis",
    order: 7,
    name: "Artemis",
    epithet: "Lady of the Moon and the Hunt",
    domain: "The wilderness, the hunt, and the moon",
    symbols: ["The bow", "The crescent moon", "The stag"],
    sacredAnimal: "Deer",
    personality:
      "Fierce and untamed, yet Homer reserves her name for a moment of pure grace — comparing the young princess Nausicaa's beauty among her handmaidens to Artemis moving among her nymphs.",
    powers: "Command of the wild places and creatures untouched by mortal hands, and of the moon's cold, clear light.",
    relationshipWithOdysseus:
      "She never intervenes on his behalf, but her likeness is the highest compliment the poem pays to any woman who helps him — Nausicaa included.",
    influenceDuringOdyssey:
      "Her light silvers every night scene of the poem — Penelope's sleepless weeping, Odysseus washed ashore, the long watches of women waiting for word.",
    effect: "artemis",
  },
  {
    id: "ares",
    order: 8,
    name: "Ares",
    epithet: "God of War, Bringer of Slaughter",
    domain: "War, violence, and bloodshed",
    symbols: ["The spear", "The helmet", "The vulture"],
    sacredAnimal: "Vulture",
    personality:
      "Loud and unloved even among his own family, Ares represents the raw violence of Troy that Odysseus spends the whole of his journey trying to leave behind him.",
    powers: "Dominion over the chaos and fury of open battle.",
    relationshipWithOdysseus:
      "Odysseus is a soldier of Athena's cunning, not Ares's fury — his triumphs come from patience and disguise, not the god of war's brute slaughter.",
    influenceDuringOdyssey:
      "His only true appearance is in the final battle in the great hall, when twenty years of restraint finally give way to violence — and even then, it is Athena, not Ares, who oversees the ending.",
    effect: "none",
  },
  {
    id: "aphrodite",
    order: 9,
    name: "Aphrodite",
    epithet: "Golden Goddess of Love and Longing",
    domain: "Love, beauty, and desire",
    symbols: ["The rose", "The dove", "The seashell"],
    sacredAnimal: "Dove",
    personality:
      "Aphrodite governs both the giddy passions of the young and the quieter, more stubborn love of two people who have grown old apart and refused to stop belonging to each other.",
    powers: "The power to kindle longing in any heart, mortal or divine.",
    relationshipWithOdysseus:
      "She takes no direct hand in his fate, but her domain is the very thing the entire epic is secretly about — not conquest, not glory, but the unbroken pull between a husband and a wife.",
    influenceDuringOdyssey:
      "Her presence is felt most near Penelope — in the ache of twenty years' faithfulness, in a marriage bed rooted like a living tree, in a longing that outlasts every suitor's gift.",
    effect: "aphrodite",
  },
  {
    id: "hermes",
    order: 10,
    name: "Hermes",
    epithet: "Messenger of the Gods, Guide of Travelers",
    domain: "Travel, communication, cunning, and boundaries",
    symbols: ["The winged sandals", "The caduceus", "The winged helm"],
    sacredAnimal: "Hawk",
    personality:
      "Quick, clever, and equally at home among gods and mortals, Hermes is the great go-between of the Odyssey — the one deity who moves as easily as Odysseus himself.",
    powers: "Instantaneous travel between worlds, and mastery of persuasion, trickery, and hidden paths.",
    relationshipWithOdysseus:
      "A practical ally rather than an emotional one — Hermes intervenes exactly twice, and both times it changes everything.",
    influenceDuringOdyssey:
      "He gifts Odysseus the herb moly to resist Circe's magic, and years later descends to Ogygia to deliver Zeus's command that Calypso release him at last.",
    effect: "hermes",
  },
  {
    id: "hestia",
    order: 11,
    name: "Hestia",
    epithet: "Keeper of the Hearth",
    domain: "Home, hearth, and the sacred fire of every household",
    symbols: ["The hearth fire", "The kettle", "The hearth-stone"],
    sacredAnimal: "None — she is honored by the fire itself",
    personality:
      "The gentlest and least demanding of the Olympians, Hestia asks for no great temples, no dramatic myths — only that a fire be kept burning for those who are trying to find their way home.",
    powers: "The eternal hearth-flame at the center of every home and every temple in the Greek world.",
    relationshipWithOdysseus:
      "She is the quiet god of the entire second half of the poem — every hall Odysseus enters, every fire he is welcomed to sit beside, is under her unspoken protection.",
    influenceDuringOdyssey:
      "It is a hearth-fire, not a battlefield, that Odysseus is ultimately fighting his way back to — and Penelope, spinning by that same fire for twenty years, is Hestia's truest disciple in the poem.",
    effect: "hestia",
  },
  {
    id: "dionysus",
    order: 12,
    name: "Dionysus",
    epithet: "God of Wine and Festival",
    domain: "Wine, ecstasy, festivity, and transformation",
    symbols: ["The grapevine", "The thyrsus", "The wine cup"],
    sacredAnimal: "Panther",
    personality:
      "Wine runs through the whole of the Odyssey — as comfort, as ritual, as the very drink used to blind the Cyclops — and Dionysus's spirit lingers at the edges of nearly every feast in the poem.",
    powers: "Command over the vine, the wine it yields, and the ecstatic release it grants mortals from sorrow.",
    relationshipWithOdysseus:
      "Never his ally, never his enemy — Dionysus is simply present, in every cup shared at Phaeacia's feasts and every jar Odysseus carries as both gift and weapon.",
    influenceDuringOdyssey:
      "It is wine, his own sacred gift, that Odysseus uses to dull Polyphemus's wits before blinding him — transformation and release turned, for once, into a hero's tool of survival.",
    effect: "none",
  },
];
