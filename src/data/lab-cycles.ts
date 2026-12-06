/* MICRO 101 Lab Manual (Finals), Exercises 11–12: life-cycle sequencing. */

/* ---------------- Life-cycle sequencing (Ex. 11 Part A, Ex. 12) ---------------- */

export type LifeCycle = {
  id: string
  exercise: "Ex. 11" | "Ex. 12"
  parasite: string
  steps: Record<string, string>
  /** Accepted order. For cyclic life cycles any starting point is accepted. */
  answer: string[]
  cyclic: boolean
  infective: string
  diagnostic: string
}

const lc = (exercise: LifeCycle["exercise"], parasite: string, steps: string[], answer: string, cyclic: boolean, infective: string, diagnostic: string): LifeCycle => ({
  id: parasite.toLowerCase().replace(/[^a-z]+/g, "-"),
  exercise, parasite, cyclic, infective, diagnostic,
  steps: Object.fromEntries(steps.map((s, i) => [String.fromCharCode(65 + i), s])),
  answer: answer.split(""),
})

export const LIFE_CYCLES: LifeCycle[] = [
  lc("Ex. 11", "Entamoeba histolytica", ["Trophozoite multiplies in the large intestine.", "Mature cyst is ingested through contaminated food or water.", "Cysts or trophozoites are passed in feces.", "Excystation occurs in the small intestine, releasing trophozoites."], "BDAC", true, "Mature quadrinucleate cyst", "Cysts and trophozoites in stool"),
  lc("Ex. 11", "Giardia duodenalis", ["Trophozoites multiply in the small intestine.", "Cysts are passed through feces.", "Mature cysts are ingested through contaminated water or food.", "Encystation occurs as parasites move toward the colon."], "CADB", true, "Mature cyst", "Cysts and trophozoites in stool"),
  lc("Ex. 11", "Plasmodium spp.", ["Sporozoites enter the human bloodstream during an infected mosquito bite.", "Gametocytes are taken up by another female Anopheles mosquito.", "Parasites undergo asexual multiplication in the liver and subsequently in red blood cells.", "Sexual reproduction occurs in the mosquito, producing sporozoites that migrate to its salivary glands."], "ACBD", true, "Sporozoite", "Asexual blood stages and gametocytes"),
  lc("Ex. 11", "Ascaris lumbricoides", ["Eggs are passed in human feces.", "Larvae hatch in the intestine and migrate through the liver and lungs.", "Embryonated eggs are ingested through contaminated food or soil.", "Larvae are swallowed and develop into adult worms in the small intestine."], "CBDA", true, "Embryonated egg", "Eggs in stool"),
  lc("Ex. 11", "Hookworms (Ancylostoma / Necator)", ["Eggs are passed in human feces.", "Filariform larvae penetrate the skin.", "Eggs hatch in the soil, releasing rhabditiform larvae.", "Larvae migrate through the bloodstream to the lungs, ascend the respiratory tract, and are swallowed.", "Adult worms develop in the small intestine and produce eggs."], "ACBDE", true, "Filariform larva (L3)", "Eggs in stool"),
  lc("Ex. 11", "Enterobius vermicularis", ["Adult worms inhabit the large intestine.", "Eggs are deposited around the perianal region.", "Infective eggs are ingested or inhaled.", "Larvae hatch in the small intestine and mature in the large intestine."], "CDAB", true, "Embryonated egg", "Eggs from the perianal region (tape test)"),
  lc("Ex. 11", "Trichuris trichiura", ["Eggs are passed in human feces.", "Embryonated eggs are ingested through contaminated food or soil.", "Larvae hatch in the small intestine and migrate to the large intestine.", "Adult worms mature in the cecum and colon and produce eggs."], "BCDA", true, "Embryonated egg", "Eggs in stool"),
  lc("Ex. 11", "Strongyloides stercoralis", ["Rhabditiform larvae are passed in feces.", "Filariform larvae penetrate the skin.", "Adult female worms establish themselves in the small intestine.", "Rhabditiform larvae develop into infective filariform larvae in the soil or undergo autoinfection."], "BCAD", true, "Filariform larva (L3)", "Rhabditiform larvae in stool"),
  lc("Ex. 11", "Trichomonas vaginalis", ["Trophozoites multiply in the urogenital tract.", "Trophozoites are transmitted during sexual contact.", "Trophozoites may be detected in vaginal or urethral secretions."], "BAC", true, "Trophozoite", "Trophozoites in vaginal or urethral secretions"),
  lc("Ex. 11", "Toxoplasma gondii", ["Humans ingest tissue cysts in undercooked meat or sporulated oocysts from contaminated sources.", "Parasites invade tissues and multiply as tachyzoites.", "Bradyzoites form tissue cysts in organs such as the brain and muscles.", "Cats shed unsporulated oocysts in their feces, which sporulate in the environment."], "DABC", false, "Sporulated oocyst or tissue cyst with bradyzoites", "Tachyzoites, tissue cysts, or antibodies"),
  lc("Ex. 12", "Taenia solium", ["Adult tapeworm develops in the human small intestine.", "Eggs or gravid proglottids are released through human feces.", "Cysticerci develop in the muscles of pigs after ingestion of eggs.", "Humans acquire intestinal infection by eating undercooked pork containing cysticerci."], "BCDA", true, "Cysticercus in pork (taeniasis); egg (cysticercosis)", "Eggs or proglottids in stool"),
  lc("Ex. 12", "Taenia saginata", ["Adult tapeworm develops in the human small intestine.", "Cattle ingest eggs or gravid proglottids from contaminated vegetation.", "Cysticerci develop in the muscles of cattle.", "Humans acquire infection by consuming undercooked beef containing cysticerci."], "BCDA", true, "Cysticercus in beef", "Eggs or proglottids in stool"),
  lc("Ex. 12", "Diphyllobothrium spp.", ["Eggs are released into freshwater through human feces.", "Coracidia hatch and are ingested by small crustaceans called copepods.", "Procercoid larvae develop inside copepods.", "Fish ingest infected copepods, and plerocercoid larvae develop in their tissues.", "Humans become infected by eating raw or undercooked fish containing plerocercoids."], "ABCDE", true, "Plerocercoid larva", "Eggs or proglottids in stool"),
  lc("Ex. 12", "Hymenolepis nana", ["Adult worms develop in the small intestine.", "Embryonated eggs are passed in human feces.", "Humans ingest infective eggs through contaminated food or hands.", "Oncospheres hatch, penetrate intestinal villi, and develop into cysticercoid larvae.", "Cysticercoid larvae return to the intestinal lumen and develop into adult worms."], "CDEAB", true, "Embryonated egg", "Eggs in stool"),
  lc("Ex. 12", "Echinococcus granulosus", ["Dogs pass parasite eggs through their feces.", "Humans accidentally ingest eggs from contaminated food, water, or hands.", "Oncospheres hatch and migrate through the bloodstream to organs.", "Hydatid cysts develop in organs such as the liver and lungs.", "Dogs become infected by consuming organs of intermediate hosts containing hydatid cysts."], "ABCDE", true, "Egg", "Hydatid cysts in tissue (imaging, lab tests)"),
  lc("Ex. 12", "Fasciola hepatica", ["Eggs are passed in the feces of infected humans or other definitive hosts.", "Miracidia hatch and penetrate freshwater snails.", "Larval development occurs inside the snail, producing cercariae.", "Cercariae leave the snail and encyst as metacercariae on aquatic vegetation.", "Humans become infected by eating contaminated aquatic plants."], "ABCDE", true, "Metacercaria", "Eggs in stool or bile"),
  lc("Ex. 12", "Fasciolopsis buski", ["Adult flukes develop in the small intestine.", "Eggs are passed through feces into freshwater.", "Miracidia hatch and infect freshwater snails.", "Cercariae leave the snail and encyst as metacercariae on aquatic plants.", "Humans acquire infection by eating contaminated aquatic plants."], "BCDEA", true, "Metacercaria", "Eggs in stool"),
  lc("Ex. 12", "Paragonimus westermani", ["Eggs are released through sputum or feces into the environment.", "Miracidia hatch and infect freshwater snails.", "Cercariae leave the snail and penetrate freshwater crabs or crayfish.", "Metacercariae develop in the tissues of crustaceans.", "Humans become infected after consuming raw or undercooked infected crustaceans."], "ABCDE", true, "Metacercaria", "Eggs in sputum or stool"),
  lc("Ex. 12", "Schistosoma japonicum", ["Adult male and female worms live in the mesenteric veins.", "Eggs are passed in human feces and reach freshwater.", "Miracidia hatch and penetrate freshwater snails.", "Cercariae are released into the water by infected snails.", "Cercariae penetrate human skin during contact with contaminated freshwater."], "BCDEA", true, "Cercaria", "Eggs in stool"),
  lc("Ex. 12", "Schistosoma haematobium", ["Adult worms inhabit the venous plexus of the urinary bladder.", "Eggs are released in urine and reach freshwater.", "Miracidia hatch and penetrate freshwater snails.", "Cercariae are released into freshwater by infected snails.", "Cercariae penetrate human skin during contact with contaminated water."], "BCDEA", true, "Cercaria", "Eggs in urine"),
]

/** True when `order` matches the answer, allowing any starting point for cyclic life cycles. */
export function isCorrectOrder(cycle: LifeCycle, order: string[]): boolean {
  const a = cycle.answer
  if (order.length !== a.length) return false
  if (!cycle.cyclic) return order.join("") === a.join("")
  const start = a.indexOf(order[0])
  return order.every((x, i) => a[(start + i) % a.length] === x)
}
