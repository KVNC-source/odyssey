export interface JourneyStop {
  id: string;
  order: number;
  title: string;
  epithet: string;
  years: string;
  description: string;
  keyCharacters: string[];
  significance: string;
}

export const journeyStops: JourneyStop[] = [
  {
    id: "troy",
    order: 1,
    title: "Troy",
    epithet: "Where the war ended, and the longer war began",
    years: "Year 0",
    description:
      "Ten years he fought beneath its walls, and it was his own device — a hollow horse, a gift that was not a gift — that finally opened them. When Troy fell, Odysseus believed the hardest part of his story was behind him. He did not yet know that Poseidon had been watching, and that the sea remembers an insult far longer than a man remembers a war.",
    keyCharacters: ["Odysseus", "Agamemnon", "Menelaus", "Helen"],
    significance:
      "The war's end is the story's true beginning — every mile from here is measured not in distance but in delay.",
  },
  {
    id: "cicones",
    order: 2,
    title: "The Cicones",
    epithet: "The first mistake of a proud captain",
    years: "Days 1–3",
    description:
      "Flush with victory, Odysseus and his men raided the Cicones at Ismarus. He urged his men to take the plunder and go; they lingered to feast instead. The Cicones returned with reinforcements, and the sea claimed the first of his crew before the voyage had properly begun.",
    keyCharacters: ["Odysseus", "The Cicones"],
    significance:
      "A small, human failure — greed, not divine malice — costs the first lives. Not every wound on this journey is the gods' doing.",
  },
  {
    id: "lotus-eaters",
    order: 3,
    title: "The Lotus Eaters",
    epithet: "The sweetness that makes a man forget his own name",
    years: "Week 2",
    description:
      "A storm drove them to a shore where the local people offered the lotus fruit to Odysseus's scouts. One taste and his men wept to stay forever, forgetting Ithaca, forgetting their own names. Odysseus dragged them back to the ships in chains, weeping and struggling against the very rescue that would return them home.",
    keyCharacters: ["Odysseus", "The Lotus Eaters"],
    significance:
      "The first proof that the greatest danger of the voyage will not always be monsters — sometimes it is simply the temptation to stop wanting to go home.",
  },
  {
    id: "cyclops",
    order: 4,
    title: "The Cyclops",
    epithet: "The cave, the ram, and the name that undid everything",
    years: "Weeks 3–4",
    description:
      "In the cave of Polyphemus, son of Poseidon, Odysseus and his men were trapped behind a boulder no ten men could move. He blinded the giant with a wine-dulled, fire-hardened stake, and escaped clinging beneath the bellies of the sheep. But pride made him call out his true name as he sailed away — and Polyphemus prayed to his father for vengeance.",
    keyCharacters: ["Odysseus", "Polyphemus", "Poseidon"],
    significance:
      "The hinge of the entire epic. Every storm, every wrecked ship, every extra year at sea traces back to this one moment of a hero unable to resist being known.",
  },
  {
    id: "aeolus",
    order: 5,
    title: "The Isle of Aeolus",
    epithet: "The wind bag opened one day too early",
    years: "Weeks 5–6",
    description:
      "Aeolus, keeper of the winds, gave Odysseus a leather bag containing every storm wind that might blow him off course, so that only the gentle west wind would carry him home. Within sight of Ithaca's smoke, his exhausted crew — believing it held hidden treasure — opened the bag. The winds roared out and swept them back to where they began.",
    keyCharacters: ["Odysseus", "Aeolus", "The crew"],
    significance:
      "The cruelest near-miss in the story: home is seen, then stolen, by simple human suspicion rather than any god's design.",
  },
  {
    id: "laestrygonians",
    order: 6,
    title: "The Laestrygonians",
    epithet: "The harbor that was a trap of stone",
    years: "Week 7",
    description:
      "Seeking harbor, eleven of Odysseus's twelve ships sailed into what looked like a sheltered cove. It was a trap: giant cannibals hurled boulders down from the cliffs, crushing ships and spearing men like fish. Only Odysseus's own ship, wisely moored outside the harbor's mouth, escaped.",
    keyCharacters: ["Odysseus", "The Laestrygonians", "The crew"],
    significance:
      "The fleet that left Troy twelve ships strong is reduced to one in a single afternoon — the story narrows from an army's homecoming to a single man's.",
  },
  {
    id: "circe",
    order: 7,
    title: "Circe's Island",
    epithet: "The witch who turned men to swine, and one man into an equal",
    years: "Year 2, one full year",
    description:
      "On Aeaea, the enchantress Circe turned Odysseus's scouting party into swine. Protected by an herb called moly, gifted by Hermes, Odysseus alone resisted her spell and forced her to restore his men. What began as a duel became, unexpectedly, a year of respite, and it was Circe who told him he must first sail to the edge of the world and speak with the dead.",
    keyCharacters: ["Odysseus", "Circe", "Hermes", "Eurylochus"],
    significance:
      "The only place in the voyage where Odysseus is neither fighting nor fleeing — and even here, home is the thing he eventually chooses to leave for.",
  },
  {
    id: "underworld",
    order: 8,
    title: "The Underworld",
    epithet: "Where the living speak with those who no longer wait",
    years: "Year 2",
    description:
      "At the world's western edge, Odysseus poured libations of milk, honey, wine, and blood to summon the dead. He spoke with the blind prophet Tiresias, who foretold his path home and warned him of the cattle of the sun. He met the shade of his own mother, who died of grief in his long absence, and the ghosts of comrades lost at Troy.",
    keyCharacters: ["Odysseus", "Tiresias", "Anticlea", "Achilles", "Agamemnon"],
    significance:
      "The story's coldest, quietest chapter. Odysseus learns that even a triumphant homecoming carries a debt already paid by those who could not wait for him.",
  },
  {
    id: "sirens",
    order: 9,
    title: "The Sirens",
    epithet: "The song that promises to tell you everything",
    years: "Year 2",
    description:
      "Forewarned by Circe, Odysseus stopped his crew's ears with wax and had himself bound to the mast, so that he alone could hear the Sirens' song and survive it. Their voices promised not pleasure but knowledge — perfect memory of the Trojan War and every man's own story — and still he strained against the ropes to go to them.",
    keyCharacters: ["Odysseus", "The Sirens", "The crew"],
    significance:
      "The one temptation in the whole journey aimed not at his body but at his mind — proof that even the wisest man needs to be bound, sometimes, to keep his own promises.",
  },
  {
    id: "scylla",
    order: 10,
    title: "Scylla",
    epithet: "The narrow strait where a captain must choose which loss he can bear",
    years: "Year 2",
    description:
      "Between the six-headed monster Scylla and the deadly whirlpool Charybdis, there was no path that cost nothing. Odysseus chose to sail close to Scylla's cliff, and watched — helpless, forbidden even to fight — as she seized six of his men from the deck, one in each mouth.",
    keyCharacters: ["Odysseus", "Scylla"],
    significance:
      "A command decision with a guaranteed price. Leadership, here, is not heroism — it is choosing which grief you will carry for the rest of your life.",
  },
  {
    id: "charybdis",
    order: 11,
    title: "Charybdis",
    epithet: "The whirlpool that swallows the sea itself, three times a day",
    years: "Year 2 (return passage)",
    description:
      "On his second, solitary pass through the strait — his ship and crew already destroyed on Thrinacia — Odysseus survived Charybdis by clinging to a fig tree above the strait until the wreckage of his own ship was spat back up from the depths, then rode it to safety.",
    keyCharacters: ["Odysseus", "Charybdis"],
    significance:
      "The moment he has nothing left — no ship, no crew, no plan — and survives on patience alone. A rehearsal for the twenty years still ahead.",
  },
  {
    id: "helios",
    order: 12,
    title: "The Cattle of Helios",
    epithet: "The one warning every man forgot",
    years: "Year 2",
    description:
      "Warned by both Tiresias and Circe never to touch the sacred cattle of the sun god, Odysseus's starving men slaughtered them anyway while he slept. Helios demanded justice from Zeus, who split their ship with a thunderbolt. Every man aboard drowned. Only Odysseus survived, clinging to the broken mast.",
    keyCharacters: ["Odysseus", "Helios", "Zeus", "The crew"],
    significance:
      "The last of his men die here, not at a monster's hands but through their own hunger and a broken promise. From this point on, he sails entirely alone.",
  },
  {
    id: "calypso",
    order: 13,
    title: "Calypso's Isle",
    epithet: "Seven years offered as a paradise, and refused as a cage",
    years: "Years 3–9",
    description:
      "Washed ashore on Ogygia, Odysseus was kept by the nymph Calypso, who loved him and offered him immortality itself if he would stay. He wept daily on the shore, looking toward a home he could not reach, until Hermes arrived with Zeus's command: release him. Calypso obeyed, though it broke her heart to do it.",
    keyCharacters: ["Odysseus", "Calypso", "Hermes", "Zeus"],
    significance:
      "The longest single stop in the entire odyssey — seven years — and the clearest proof that what Odysseus wants is not comfort, not safety, not even a goddess's love. It is one particular woman, in one particular house, on one particular island.",
  },
  {
    id: "phaeacia",
    order: 14,
    title: "Phaeacia",
    epithet: "Where a shipwrecked stranger finally tells his own story",
    years: "Year 10, final weeks",
    description:
      "Shipwrecked again and found on the beach by the princess Nausicaa, Odysseus was welcomed by King Alcinous's court. There, at last, he revealed his name and told the long tale of his wanderings aloud — the first time in ten years anyone had heard the whole of it. The Phaeacians, moved, gave him a ship and safe passage home.",
    keyCharacters: ["Odysseus", "Nausicaa", "Alcinous", "Arete"],
    significance:
      "The place where Odysseus becomes, briefly, the narrator of his own myth — and where a kingdom of strangers succeeds in kindness where no god had yet succeeded in mercy.",
  },
  {
    id: "ithaca",
    order: 15,
    title: "Ithaca",
    epithet: "The kingdom that was never the point",
    years: "Year 10, homecoming",
    description:
      "He returned disguised as a beggar, unknown to all but his old dog Argos and his faithful nurse. He strung the great bow no suitor could bend, loosed an arrow through twelve axe-heads in a row, and reclaimed his house. But the throne was never truly what he crossed the world for. It was the woman who had waited at her loom for twenty years, unraveling by night what she wove by day, refusing every suitor, refusing to believe he would not come home.",
    keyCharacters: ["Odysseus", "Penelope", "Telemachus", "Argos", "Eurycleia"],
    significance:
      "The destination reframes the entire journey. Every monster, every delay, every year stolen by gods and men was never an obstacle between Odysseus and a kingdom. It was the distance between two people who refused to stop waiting for each other.",
  },
];
