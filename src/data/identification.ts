import type { TopicId } from "./notes"
import { LAB_ID_RAW } from "./lab"

/** Type-the-answer identification items. The first answer is the one shown as correct. */
export type IdItem = { id: string; topic: TopicId; prompt: string; answers: string[] }

const I = (topic: TopicId, prompt: string, ...answers: string[]) => ({ topic, prompt, answers })

const RAW: Omit<IdItem, "id">[] = [
  // Intro to Parasitology
  I("intro", "Area of biology concerned with the dependence of one living organism on another.", "Parasitology"),
  I("intro", "The living together of two different species of organisms.", "Symbiosis"),
  I("intro", "One organism gains; the other is neither harmed nor benefited.", "Commensalism"),
  I("intro", "Type of commensalism in which one organism uses another for transport.", "Phoresy", "Phoresis"),
  I("intro", "Type of commensalism in which one organism uses another for housing or shelter.", "Inquilinism"),
  I("intro", "Reciprocal benefit between two organisms.", "Mutualism"),
  I("intro", "One organism gains food and shelter from another, which suffers from the relationship.", "Parasitism"),
  I("intro", "Parasite that lives inside the body of the host.", "Endoparasite"),
  I("intro", "Parasite that lives outside the body of the host.", "Ectoparasite"),
  I("intro", "Term associated with ectoparasites (endoparasites cause an infection).", "Infestation"),
  I("intro", "Parasite that needs a host at some stage of its life cycle to complete development.", "Obligate parasite", "Obligate"),
  I("intro", "Parasite that may be free-living but becomes parasitic when the need arises.", "Facultative parasite", "Facultative"),
  I("intro", "Parasite that establishes itself in a host where it does not ordinarily live.", "Accidental parasite", "Incidental parasite", "Accidental", "Incidental"),
  I("intro", "Free-living organism that passes through the digestive tract without infecting the host.", "Spurious parasite", "Spurious"),
  I("intro", "Parasite that remains on the host for life.", "Permanent parasite", "Permanent"),
  I("intro", "Host in which the adult or sexually mature stage of the parasite lives.", "Definitive host", "Final host", "Definitive"),
  I("intro", "Host in which the parasite lives during its larval or asexual development.", "Intermediate host", "Intermediate"),
  I("intro", "Host that transmits the parasite without the parasite developing inside it.", "Paratenic host", "Paratenic"),
  I("intro", "Host that allows the life cycle to continue and is an additional source of human infection.", "Reservoir host", "Reservoir"),
  I("intro", "Living invertebrate carrier that transmits a pathogen from an infected to a noninfected host.", "Vector"),
  I("intro", "Vector in which the parasite undergoes further development.", "Biologic vector", "Biological vector"),
  I("intro", "Vector that merely transfers the parasite using its appendages.", "Mechanical vector"),
  I("intro", "Process of inoculating an infective agent.", "Exposure"),
  I("intro", "Establishment of an infective agent inside the host.", "Infection"),
  I("intro", "Period between infection and the appearance of symptoms.", "Incubation period", "Incubation"),
  I("intro", "Period between infection and the demonstration of the infection.", "Pre-patent period", "Prepatent period", "Pre-patent", "Prepatent"),
  I("intro", "The infected person becomes their own direct source of infection.", "Autoinfection"),
  I("intro", "Further infection with the same species, leading to massive infection.", "Hyperinfection", "Superinfection"),
  I("intro", "Immune evasion shown by surface protein variation in T. gambiense.", "Antigenic variation"),
  I("intro", "Immune evasion shown by E. granulosus carrying blood group antigen.", "Host mimicry"),
  I("intro", "Immune evasion shown by T. gondii multiplying inside macrophages.", "Intracellular sequestration"),
  I("intro", "Effect on the host shown by Diphyllobothrium latum competing for vitamin B12.", "Nutrient deprivation"),
  I("intro", "Motile, feeding, reproducing stage of a protozoan.", "Trophozoite"),
  I("intro", "Nonmotile, thick-walled stage that survives in the environment.", "Cyst"),
  I("intro", "Name for non-flagellated forms of protozoa.", "Amastigote", "Amastigotes"),
  I("intro", "Increase in eosinophils seen in helminth infections, especially migrating larvae.", "Eosinophilia"),
  I("intro", "Class of flatworms commonly called flukes.", "Trematoda", "Trematodes"),
  I("intro", "Class of flatworms commonly called tapeworms.", "Cestoda", "Cestodes"),
  I("intro", "Phylum name for roundworms used in your handout.", "Nemathelminthes", "Nematoda", "Nematodes"),
  // Protozoology
  I("proto", "Study of microscopic, single-celled eukaryotic organisms called protozoa.", "Protozoology"),
  I("proto", "Protozoan organelle that regulates water balance.", "Contractile vacuole", "Contractile vacuoles"),
  I("proto", "Organelle that digests ingested material.", "Food vacuole", "Food vacuoles"),
  I("proto", "Structures amoebae use to move.", "Pseudopodia", "Pseudopods", "Pseudopod", "Pseudopodium"),
  I("proto", "Release of the active form from a cyst.", "Excystation"),
  I("proto", "Formation of a cyst.", "Encystation"),
  I("proto", "Presence or concentration of parasites in the blood.", "Parasitemia", "Parasitaemia"),
  I("proto", "Amoeba that causes amebiasis; mature cyst has four nuclei.", "Entamoeba histolytica", "E. histolytica"),
  I("proto", "Pear-shaped flagellate with two nuclei and a ventral adhesive disc.", "Giardia duodenalis", "Giardia lamblia", "Giardia intestinalis", "Giardia", "G. lamblia", "G. duodenalis"),
  I("proto", "Flagellated protozoan with no cyst stage that causes a sexually transmitted infection.", "Trichomonas vaginalis", "T. vaginalis", "Trichomonas"),
  I("proto", "Rod-like supporting structure of Trichomonas vaginalis.", "Axostyle"),
  I("proto", "Wave-like membrane along the side of Trichomonas vaginalis.", "Undulating membrane"),
  I("proto", "Mosquito genus that transmits malaria (the infected females).", "Anopheles", "Female Anopheles", "Anopheles mosquito"),
  I("proto", "Plasmodium species associated with the most severe malaria.", "Plasmodium falciparum", "P. falciparum", "Falciparum"),
  I("proto", "Stage of Plasmodium injected by the mosquito.", "Sporozoite", "Sporozoites"),
  I("proto", "Plasmodium stage that a mosquito ingests, where sexual reproduction begins.", "Gametocyte", "Gametocytes"),
  I("proto", "Blood smear that is more sensitive for detecting malaria parasites.", "Thick smear", "Thick blood smear", "Thick film"),
  I("proto", "Blood smear that helps identify the Plasmodium species.", "Thin smear", "Thin blood smear", "Thin film"),
  I("proto", "Definitive host of Toxoplasma gondii.", "Cat", "Cats", "Felids", "Felines"),
  I("proto", "Rapidly multiplying form of Toxoplasma gondii.", "Tachyzoite", "Tachyzoites"),
  I("proto", "Toxoplasma form found inside tissue cysts.", "Bradyzoite", "Bradyzoites"),
  I("proto", "Congenital toxoplasmosis effect involving inflammation of the retina and choroid.", "Chorioretinitis"),
  I("proto", "Congenital toxoplasmosis effect with fluid build-up in the brain.", "Hydrocephalus"),
  I("proto", "Ciliate with a kidney-shaped macronucleus that infects the large intestine.", "Balantidium coli", "Balantioides coli", "B. coli", "Balantidium"),
  I("proto", "Important reservoir of Balantidium coli.", "Pig", "Pigs", "Swine"),
  I("proto", "Test generally more sensitive than wet mount for trichomoniasis.", "NAAT", "Nucleic acid amplification test"),
  I("proto", "Established treatment for symptomatic pregnant women with trichomoniasis.", "Metronidazole"),
  // Mycology & Virology
  I("myco", "Study of fungi.", "Mycology"),
  I("myco", "Most common cause of vulvovaginal candidiasis.", "Candida albicans", "C. albicans", "Candida"),
  I("myco", "White patches on a newborn's tongue, cheeks or palate caused by Candida.", "Oral thrush", "Thrush", "Oral candidiasis"),
  I("myco", "Fungi that infect keratin in skin, hair and nails.", "Dermatophytes", "Dermatophyte"),
  I("myco", "Common name for tinea.", "Ringworm"),
  I("myco", "Protein coat that surrounds a virus's genetic material.", "Capsid"),
  I("myco", "Lipid layer around some viruses.", "Envelope", "Viral envelope"),
  I("myco", "Acronym for the group of congenital infections: Toxoplasmosis, Other, Rubella, CMV, Herpes.", "TORCH"),
  I("myco", "Mosquito that transmits dengue.", "Aedes", "Aedes aegypti", "Aedes mosquito"),
  I("myco", "Virus that causes congenital rubella syndrome.", "Rubella", "Rubella virus"),
]

export const ID_ITEMS: IdItem[] = [...RAW, ...LAB_ID_RAW].map((r, i) => ({ ...r, id: `id${i + 1}` }))

/* ---------- answer checking ---------- */

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\b(the|a|an)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim()

function distance(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
  return d[a.length][b.length]
}

export type CheckResult = "exact" | "close" | "wrong"

/** Exact match, a small spelling slip ("close"), or wrong. */
export function checkAnswer(input: string, answers: string[]): CheckResult {
  const x = norm(input)
  if (!x) return "wrong"
  for (const a of answers) {
    const y = norm(a)
    if (x === y) return "exact"
    const allowed = y.length <= 4 ? 0 : y.length <= 8 ? 1 : y.length <= 14 ? 2 : 3
    if (distance(x, y) <= allowed) return "close"
  }
  return "wrong"
}
