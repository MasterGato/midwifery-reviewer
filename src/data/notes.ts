import { LAB_NOTES } from "./lab"

export type TopicId = "intro" | "proto" | "myco" | "lab"

export const TOPICS: { id: TopicId; title: string; short: string; source: string }[] = [
  { id: "intro", title: "Introduction to Medical Parasitology", short: "Intro to Parasitology", source: "Medical Parasitology handout" },
  { id: "proto", title: "Protozoology in Midwifery", short: "Protozoology", source: "Protozoology in Midwifery slides" },
  { id: "myco", title: "Mycology & Virology", short: "Mycology & Virology", source: "Infographic" },
  { id: "lab", title: "Lab Manual: Finals (Ex. 9–12)", short: "Lab Manual", source: "MICRO 101 Lab Manual, Exercises 9–12" },
]

export type NoteSection = {
  id: string
  topic: TopicId
  title: string
  text?: string
  table?: { head: string[]; rows: string[][] }
  table2?: { head: string[]; rows: string[][] }
  bullets?: string[]
  tip?: string
}

const BASE_NOTES: NoteSection[] = [
  {
    id: "relationships", topic: "intro", title: "Biological relationships (symbiosis)",
    text: "Parasitology is the area of biology concerned with the dependence of one living organism on another. Symbiosis is the living together of two different species of organisms.",
    table: { head: ["Relationship", "Meaning"], rows: [
      ["Commensalism", "One organism gains; the other is neither harmed nor benefited."],
      ["Phoresy", "Commensalism where one organism uses another for transport."],
      ["Inquilinism", "Commensalism where one organism uses another for housing or shelter."],
      ["Mutualism", "Reciprocal benefit between two organisms."],
      ["Parasitism", "The parasite gains food and shelter; the host suffers."],
    ] },
    tip: "Phoresy = a free ride (transport). Inquilinism = living in someone's house (shelter).",
  },
  {
    id: "parasite-types", topic: "intro", title: "Types of parasites",
    table: { head: ["Basis", "Type", "Key point"], rows: [
      ["Location", "Endoparasite", "Lives inside the host; found in excreta; term: infection. e.g. Plasmodium, Giardia, Taenia, Ascaris"],
      ["Location", "Ectoparasite", "Lives outside the host; term: infestation. e.g. mites, lice, ticks"],
      ["Host relationship", "Obligate", "Needs a host at some stage to complete development and propagation."],
      ["Host relationship", "Facultative", "Can be free-living; becomes parasitic when the need arises."],
      ["Site", "Accidental / incidental", "Establishes in a host where it does not ordinarily live."],
      ["Duration", "Permanent", "Remains on the host for life."],
      ["Duration", "Temporary", "Lives on the host for a short time."],
      ["Site", "Spurious", "Free-living organism that passes through the digestive tract without infecting."],
    ] },
  },
  {
    id: "hosts-vectors", topic: "intro", title: "Types of hosts and vectors",
    table: { head: ["Host", "Definition"], rows: [
      ["Definitive / final", "The adult or sexually mature stage lives here."],
      ["Intermediate", "The larval or asexual stage lives here."],
      ["Paratenic", "Transmits the parasite without the parasite developing inside it."],
      ["Reservoir", "Keeps the life cycle going; an additional source of human infection."],
    ] },
    table2: { head: ["Vector type", "Meaning"], rows: [
      ["Biologic vector", "Harbors the parasite internally, where it develops further."],
      ["Mechanical vector", "Only transfers the parasite on its appendages; no development."],
    ] },
    text: "A vector is a living invertebrate carrier (e.g. an arthropod) that transmits a pathogen from an infected to a noninfected host.",
    tip: "From the slides: cats are the definitive host of Toxoplasma gondii; pigs are the reservoir of Balantidium coli.",
  },
  {
    id: "exposure", topic: "intro", title: "Exposure, infection and special infections",
    table: { head: ["Term", "Definition"], rows: [
      ["Exposure", "Process of inoculating an infective agent."],
      ["Infection", "Establishment of the infective agent inside the host."],
      ["Incubation period (clinical)", "From infection to the appearance of symptoms."],
      ["Pre-patent period (biological)", "From infection to the demonstration of the infection."],
      ["Autoinfection", "The infected person becomes their own direct source of infection."],
      ["Hyperinfection / superinfection", "Further infection with the same species, leading to massive infection."],
    ] },
    tip: "Incubation = symptoms (clinical). Pre-patent = proof in the lab (biological).",
  },
  {
    id: "effects", topic: "intro", title: "Effects on the host and immune evasion",
    table: { head: ["Effect on host", "Example"], rows: [
      ["Enzymatic interference", "E. histolytica trophozoites secrete cysteine proteases."],
      ["Invasion and destruction", "Plasmodium invades and ruptures red blood cells."],
      ["Nutrient deprivation", "Diphyllobothrium latum competes for vitamin B12."],
    ] },
    table2: { head: ["Immune evasion", "Example"], rows: [
      ["Immune suppression", "E. histolytica suppressor factor inhibits monocyte movement."],
      ["Antigenic variation", "Surface protein variation in T. gambiense."],
      ["Host mimicry", "E. granulosus carries blood group antigen."],
      ["Intracellular sequestration", "T. gondii multiplies inside macrophages."],
    ] },
  },
  {
    id: "transmission", topic: "intro", title: "Modes of transmission",
    table: { head: ["Mode", "Examples"], rows: [
      ["Contact-transmitted", "Enterobius vermicularis, Trichomonas vaginalis, Sarcoptes scabiei, Pediculus capitis"],
      ["Soil-transmitted", "Ascaris lumbricoides, Trichuris trichiura, Ancylostoma duodenale, Necator americanus, Strongyloides stercoralis"],
      ["Arthropod-transmitted", "Plasmodium spp., Wuchereria, Trypanosoma"],
      ["Snail-transmitted", "Schistosoma, Echinostoma"],
      ["Food/animal-transmitted", "Trichinella spiralis, Taenia solium, Capillaria philippinensis, Paragonimus westermani"],
      ["Water-transmitted", "Giardia lamblia, Entamoeba histolytica"],
      ["Sexual intercourse", "Trichomonas vaginalis"],
      ["Congenital (mother to child)", "Toxoplasma gondii"],
      ["Other routes", "Inhalation of airborne eggs; skin penetration"],
    ] },
  },
  {
    id: "lifecycle", topic: "intro", title: "Life-cycle terms, helminths and classification",
    table: { head: ["Trophozoite", "Cyst"], rows: [
      ["Motile", "Nonmotile"],
      ["Feeding", "Nonmetabolizing"],
      ["Reproducing form", "Nonreproducing form"],
      ["Flexible cell membrane", "Thick wall"],
      ["Active stage", "Survives in the environment; often involved in transmission"],
    ] },
    bullets: [
      "Flagellated forms: promastigotes or trypomastigotes. Non-flagellated forms: amastigotes.",
      "Helminth life cycle: egg → larva → adult.",
      "Stool exam for O&P: ova = eggs; parasite = larval or adult stage.",
      "Eosinophilia goes with helminth infections, especially migrating roundworm larvae (Ascaris, Strongyloides, Trichina, Toxocara), hookworms (Necator, Ancylostoma) and the fluke Schistosoma.",
    ],
    table2: { head: ["Group", "Subgroups"], rows: [
      ["Protozoa", "Sarcodina (amoebas), Sporozoa (sporozoans), Mastigophora (flagellates), Ciliata (ciliates)"],
      ["Metazoa (helminths)", "Platyhelminthes (flatworms): Trematoda (flukes), Cestoda (tapeworms). Nemathelminthes (roundworms)"],
    ] },
  },
  {
    id: "characteristics", topic: "proto", title: "General characteristics and cell structures",
    text: "Protozoology is the study of protozoa: microscopic, single-celled eukaryotic organisms. Some are free-living; others are human parasites. They are unicellular, eukaryotic (true nucleus and membrane-bound organelles), usually seen with a light microscope, and feed by engulfing, absorbing or taking nutrients from a host.",
    table: { head: ["Structure", "Function"], rows: [
      ["Nucleus", "Contains genetic material; controls cell activities"],
      ["Cytoplasm", "Supports cellular processes; contains organelles"],
      ["Cell membrane", "Regulates movement of substances in and out"],
      ["Food vacuoles", "Digest ingested material"],
      ["Contractile vacuoles", "Regulate water balance"],
      ["Mitochondria", "Produce energy"],
    ] },
  },
  {
    id: "forms", topic: "proto", title: "Trophozoite and cyst",
    bullets: [
      "Trophozoite: active, feeding, growing stage; often motile.",
      "Cyst: resistant stage formed to survive unfavorable conditions; commonly the infective stage of intestinal protozoa.",
      "Not all protozoa form cysts: Trichomonas vaginalis has no recognized cyst stage.",
      "Excystation: release of the active form from a cyst. Encystation: formation of a cyst.",
    ],
  },
  {
    id: "classification", topic: "proto", title: "Traditional classification (by locomotion)",
    table: { head: ["Group", "Moves by", "Examples"], rows: [
      ["Sarcodina (amoebae)", "Pseudopodia", "Entamoeba histolytica"],
      ["Mastigophora (flagellates)", "Flagella", "Giardia duodenalis, Trichomonas vaginalis"],
      ["Ciliophora (ciliates)", "Cilia", "Balantidium coli"],
      ["Sporozoa / Apicomplexa", "Complex life cycles", "Plasmodium, Toxoplasma"],
    ] },
    tip: "These are traditional teaching groups; modern taxonomy uses evolutionary relationships.",
  },
  {
    id: "diagnosis", topic: "proto", title: "Laboratory diagnosis",
    table: { head: ["Specimen", "Method", "For"], rows: [
      ["Stool", "Microscopy, concentration, antigen, DFA, PCR", "Intestinal protozoa"],
      ["Blood", "Thick and thin films, rapid diagnostic tests", "Malaria"],
      ["Vaginal / urogenital", "Wet mount, NAAT", "Trichomonas vaginalis"],
      ["Blood serology", "IgG, IgM, avidity", "Toxoplasma"],
      ["Amniotic fluid", "PCR (selected cases)", "Congenital toxoplasmosis"],
    ] },
    table2: { head: ["Thick smear", "Thin smear"], rows: [
      ["Larger blood volume; more sensitive for detecting parasites", "Preserves red-cell shape; identifies the Plasmodium species"],
    ] },
  },
  {
    id: "prevention", topic: "proto", title: "Prevention and the midwife's role",
    bullets: [
      "Hand hygiene after toileting, before food preparation, after handling soil or raw meat.",
      "Food safety: wash produce, cook meat thoroughly, prevent cross-contamination.",
      "Safe water: boil or treat water when safety is uncertain.",
      "Mosquito control: insecticide-treated nets, protective clothing, repellents suitable for pregnancy.",
      "Sexual health: condoms, testing, timely treatment and partner treatment for trichomoniasis.",
      "Cat litter: avoid when possible; if unavoidable, wear gloves and clean it daily. Wear gloves when gardening.",
    ],
    table: { head: ["Clinical case", "Think of", "Action"], rows: [
      ["28 weeks, fever and chills, malaria-risk area", "Malaria", "Thick and thin smear; prompt assessment and referral"],
      ["Itching, dysuria, foul-smelling discharge", "Trichomoniasis", "NAAT or wet mount; partner treatment"],
      ["12 weeks, undercooked meat, gardens without gloves", "Toxoplasmosis", "Prevention teaching; prompt evaluation if recent infection suspected"],
      ["Greasy stools after untreated water", "Giardiasis", "Stool tests; watch for dehydration and malabsorption"],
    ] },
    tip: "Midwife's role: Educate, Recognize (never diagnose from symptoms alone), Monitor, Refer, Coordinate.",
  },
  {
    id: "mycology", topic: "myco", title: "Mycology",
    bullets: [
      "Mycology is the study of fungi: eukaryotes with a cell wall of chitin and glucans. Forms: yeasts, molds, dimorphic fungi.",
      "Vulvovaginal candidiasis: Candida albicans; itching, burning, thick white curd-like discharge; diagnosed by exam, KOH microscopy, culture.",
      "Predisposing factors: pregnancy, diabetes, antibiotics, immunosuppression, high estrogen, warm moist environment.",
      "Oral thrush in newborns: white patches on tongue, cheeks or palate; feeding difficulty. Prevent with hand hygiene and clean feeding equipment.",
      "Dermatophytosis (tinea / ringworm): dermatophytes infect keratin in skin, hair and nails.",
      "Opportunistic fungal infections: candidiasis, cryptococcosis, aspergillosis, especially in immunocompromised people (e.g. HIV).",
    ],
  },
  {
    id: "virology", topic: "myco", title: "Virology",
    bullets: [
      "Viruses are smaller than bacteria and are obligate intracellular parasites: DNA or RNA inside a protein coat (capsid), sometimes with a lipid envelope.",
      "Vertical transmission: during pregnancy (placenta), during labor and delivery, and after birth (breastfeeding, close contact).",
      "TORCH: Toxoplasmosis, Other infections, Rubella, Cytomegalovirus, Herpes simplex.",
    ],
    table: { head: ["Virus", "Key point"], rows: [
      ["Rubella", "Congenital rubella syndrome: heart defects, cataracts, hearing loss. Vaccinate before pregnancy."],
      ["CMV", "Hearing loss, neurologic problems, growth restriction. Hygiene around young children."],
      ["HSV", "Painful vesicles; severe neonatal infection (skin, eye, brain)."],
      ["VZV", "Chickenpox; risk of pneumonia; congenital or neonatal varicella."],
      ["HIV", "Perinatal transmission; testing, antiretroviral therapy, breastfeeding guidance."],
      ["HBV", "Risk of chronic infection; screening, newborn vaccine + HBIG when indicated."],
      ["HCV", "Blood-borne; screening; no vaccine."],
      ["HPV", "Genital warts, cervical cancer (high-risk types 16 & 18); vaccination and screening."],
      ["Influenza / COVID-19", "Higher risk of severe illness; vaccination."],
      ["Dengue", "Aedes mosquito; fever, bleeding risk; mosquito control."],
    ] },
  },
]

export const NOTES: NoteSection[] = [...BASE_NOTES, ...LAB_NOTES]

export type Organism = {
  id: string
  name: string
  aka?: string
  group: string
  image?: string
  facts: [string, string][]
}

export const ORGANISMS: Organism[] = [
  { id: "entamoeba", name: "Entamoeba histolytica", group: "Amoeba (Sarcodina)", facts: [
    ["Disease", "Amebiasis"], ["Habitat", "Large intestine"], ["Trophozoite", "May contain ingested RBCs"],
    ["Infective stage", "Mature cyst with 4 nuclei"], ["Transmission", "Fecal–oral (food, water)"],
    ["Disease range", "None to bloody diarrhea, ulcers, liver abscess"],
    ["Diagnosis", "Stool microscopy, antigen, PCR (microscopy can't tell it from E. dispar)"] ] },
  { id: "giardia", name: "Giardia duodenalis", aka: "G. lamblia, G. intestinalis", group: "Flagellate (Mastigophora)", image: "giardia", facts: [
    ["Habitat", "Small intestine"], ["Trophozoite", "Pear-shaped, 2 nuclei, multiple flagella, ventral adhesive disc"],
    ["Cyst", "Oval, thick-walled, 4 nuclei"], ["Reproduction", "Binary fission"],
    ["Symptoms", "Greasy, foul-smelling diarrhea, bloating, cramps, weight loss"],
    ["Concern", "Dehydration and malabsorption"], ["Diagnosis", "Stool microscopy, antigen, DFA, molecular tests"] ] },
  { id: "trichomonas", name: "Trichomonas vaginalis", group: "Flagellate (Mastigophora)", image: "trichomonas", facts: [
    ["Disease", "Trichomoniasis (sexually transmitted)"], ["Stages", "Trophozoite only — no cyst stage"],
    ["Structures", "Anterior flagella, undulating membrane, one nucleus, axostyle"],
    ["Symptoms", "Itching, burning, dysuria, unpleasant-smelling discharge (or none)"],
    ["Pregnancy", "Premature rupture of membranes, preterm delivery"],
    ["Diagnosis", "Wet mount; NAAT is more sensitive"], ["Treatment", "Metronidazole (provider-directed); treat partners"] ] },
  { id: "plasmodium", name: "Plasmodium spp. (malaria)", group: "Sporozoa / Apicomplexa", image: "plasmodium", facts: [
    ["Vector", "Infected female Anopheles mosquito"], ["Species", "P. falciparum (most severe), P. vivax, P. malariae, P. ovale, P. knowlesi"],
    ["Cycle", "Sporozoites → liver → merozoites → RBCs (ring → trophozoite → schizont) → gametocytes → mosquito"],
    ["Symptoms", "Fever, chills, sweating, headache, anemia"],
    ["Pregnancy", "Maternal anemia, placental infection, growth restriction, preterm birth, low birth weight"],
    ["Diagnosis", "Thick smear detects; thin smear identifies species and parasitemia; RDT"] ] },
  { id: "toxoplasma", name: "Toxoplasma gondii", group: "Sporozoa / Apicomplexa", image: "toxoplasma", facts: [
    ["Definitive host", "Cats and other felids"], ["Infection", "Undercooked meat (tissue cysts); oocysts in soil, food, water; congenital"],
    ["Forms", "Tachyzoites (rapid), bradyzoites (tissue cysts), oocysts"],
    ["Fetal effects", "Chorioretinitis, hydrocephalus, intracranial calcifications, seizures"],
    ["Timing", "Transmission risk rises with gestational age; severe disease more likely after early infection"],
    ["Diagnosis", "IgG/IgM with avidity; IgM alone cannot date infection; amniotic fluid PCR if indicated"] ] },
  { id: "balantidium", name: "Balantidium coli", aka: "Balantioides coli", group: "Ciliate (Ciliophora)", facts: [
    ["Habitat", "Large intestine"], ["Trophozoite", "Large, oval, covered with cilia; kidney-shaped macronucleus"],
    ["Infective stage", "Cyst (fecal–oral)"], ["Reservoir", "Pigs"],
    ["Symptoms", "Diarrhea, abdominal pain, weight loss, sometimes bloody stools or ulcers"] ] },
]
