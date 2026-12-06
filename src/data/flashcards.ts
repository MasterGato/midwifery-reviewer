import type { TopicId } from "./notes"
import { LAB_FLASHCARDS } from "./lab"

export type Flashcard = { id: string; topic: TopicId; term: string; def: string; image?: string }

const BASE_FLASHCARDS: Flashcard[] = [
 {
  "id": "c1",
  "topic": "intro",
  "term": "Parasitology",
  "def": "Area of biology concerned with the dependence of one living organism on another."
 },
 {
  "id": "c2",
  "topic": "intro",
  "term": "Symbiosis",
  "def": "Living together of two different species of organisms."
 },
 {
  "id": "c3",
  "topic": "intro",
  "term": "Commensalism",
  "def": "One organism gains; the other is neither harmed nor benefited."
 },
 {
  "id": "c4",
  "topic": "intro",
  "term": "Phoresy",
  "def": "Commensalism where one organism uses another for TRANSPORT."
 },
 {
  "id": "c5",
  "topic": "intro",
  "term": "Inquilinism",
  "def": "Commensalism where one organism uses another for HOUSING / SHELTER."
 },
 {
  "id": "c6",
  "topic": "intro",
  "term": "Mutualism",
  "def": "Reciprocal benefit between two organisms."
 },
 {
  "id": "c7",
  "topic": "intro",
  "term": "Parasitism",
  "def": "Parasite gains food and shelter; the host suffers."
 },
 {
  "id": "c8",
  "topic": "intro",
  "term": "Endoparasite",
  "def": "Lives INSIDE the host; detected in excreta; term = infection. e.g. Plasmodium, Giardia, Taenia, Ascaris"
 },
 {
  "id": "c9",
  "topic": "intro",
  "term": "Ectoparasite",
  "def": "Lives OUTSIDE the host; term = infestation. e.g. mites, lice, ticks"
 },
 {
  "id": "c10",
  "topic": "intro",
  "term": "Obligate parasite",
  "def": "Needs a host at some stage to complete development and propagation."
 },
 {
  "id": "c11",
  "topic": "intro",
  "term": "Facultative parasite",
  "def": "Free-living but becomes parasitic when the need arises."
 },
 {
  "id": "c12",
  "topic": "intro",
  "term": "Accidental / incidental parasite",
  "def": "Establishes in a host where it does not ordinarily live."
 },
 {
  "id": "c13",
  "topic": "intro",
  "term": "Spurious parasite",
  "def": "Free-living organism that passes through the digestive tract without infecting."
 },
 {
  "id": "c14",
  "topic": "intro",
  "term": "Permanent vs temporary parasite",
  "def": "Permanent: on the host for life. Temporary: on the host for a short time."
 },
 {
  "id": "c15",
  "topic": "intro",
  "term": "Definitive / final host",
  "def": "Host where the adult or sexually mature stage lives."
 },
 {
  "id": "c16",
  "topic": "intro",
  "term": "Intermediate host",
  "def": "Host where the larval or asexual stage lives."
 },
 {
  "id": "c17",
  "topic": "intro",
  "term": "Paratenic host",
  "def": "Transmits the parasite without the parasite developing inside it."
 },
 {
  "id": "c18",
  "topic": "intro",
  "term": "Reservoir host",
  "def": "Keeps the life cycle going; an additional source of human infection."
 },
 {
  "id": "c19",
  "topic": "intro",
  "term": "Vector",
  "def": "Living invertebrate carrier (e.g. arthropod) that transmits a pathogen from infected to noninfected host."
 },
 {
  "id": "c20",
  "topic": "intro",
  "term": "Biologic vs mechanical vector",
  "def": "Biologic: parasite develops inside it. Mechanical: only carries it on its appendages."
 },
 {
  "id": "c21",
  "topic": "intro",
  "term": "Exposure",
  "def": "Process of inoculating an infective agent."
 },
 {
  "id": "c22",
  "topic": "intro",
  "term": "Infection",
  "def": "Establishment of an infective agent inside the host."
 },
 {
  "id": "c23",
  "topic": "intro",
  "term": "Incubation period",
  "def": "(Clinical) infection → appearance of symptoms."
 },
 {
  "id": "c24",
  "topic": "intro",
  "term": "Pre-patent period",
  "def": "(Biological) infection → demonstration of the infection."
 },
 {
  "id": "c25",
  "topic": "intro",
  "term": "Autoinfection",
  "def": "Infected person becomes their own direct source of infection."
 },
 {
  "id": "c26",
  "topic": "intro",
  "term": "Hyperinfection / superinfection",
  "def": "Further infection with the same species → massive infection."
 },
 {
  "id": "c27",
  "topic": "intro",
  "term": "Enzymatic interference (example)",
  "def": "E. histolytica trophozoites secrete cysteine proteases."
 },
 {
  "id": "c28",
  "topic": "intro",
  "term": "Nutrient deprivation (example)",
  "def": "Diphyllobothrium latum competes for vitamin B12."
 },
 {
  "id": "c29",
  "topic": "intro",
  "term": "Antigenic variation (example)",
  "def": "Surface protein variation in T. gambiense."
 },
 {
  "id": "c30",
  "topic": "intro",
  "term": "Host mimicry (example)",
  "def": "E. granulosus carries blood group antigen."
 },
 {
  "id": "c31",
  "topic": "intro",
  "term": "Intracellular sequestration (example)",
  "def": "T. gondii multiplies inside macrophages."
 },
 {
  "id": "c32",
  "topic": "intro",
  "term": "Immune suppression (example)",
  "def": "E. histolytica suppressor factor inhibits monocyte movement."
 },
 {
  "id": "c33",
  "topic": "intro",
  "term": "Soil-transmitted helminths",
  "def": "Ascaris, Trichuris, Ancylostoma, Necator, Strongyloides"
 },
 {
  "id": "c34",
  "topic": "intro",
  "term": "Snail-transmitted parasites",
  "def": "Schistosoma, Echinostoma"
 },
 {
  "id": "c35",
  "topic": "intro",
  "term": "Water-transmitted protozoa",
  "def": "Giardia lamblia, Entamoeba histolytica"
 },
 {
  "id": "c36",
  "topic": "intro",
  "term": "Congenital transmission example",
  "def": "Toxoplasma gondii (mother → child)"
 },
 {
  "id": "c37",
  "topic": "intro",
  "term": "Trophozoite (4 features)",
  "def": "Motile • feeding • reproducing • flexible membrane (active stage)"
 },
 {
  "id": "c38",
  "topic": "intro",
  "term": "Cyst (4 features)",
  "def": "Nonmotile • nonmetabolizing • nonreproducing • thick wall (survives environment, transmission)"
 },
 {
  "id": "c39",
  "topic": "intro",
  "term": "Amastigote",
  "def": "Non-flagellated form (promastigote/trypomastigote = flagellated forms)."
 },
 {
  "id": "c40",
  "topic": "intro",
  "term": "O&P",
  "def": "Stool exam for Ova (eggs) and Parasites (larva/adult)."
 },
 {
  "id": "c41",
  "topic": "intro",
  "term": "Eosinophilia",
  "def": "Associated with helminth infections, especially migrating roundworm larvae."
 },
 {
  "id": "c42",
  "topic": "intro",
  "term": "Trematoda / Cestoda / Nemathelminthes",
  "def": "Flukes / Tapeworms / Roundworms"
 },
 {
  "id": "c43",
  "topic": "proto",
  "term": "Protozoology",
  "def": "Study of protozoa: microscopic, single-celled eukaryotic organisms."
 },
 {
  "id": "c44",
  "topic": "proto",
  "term": "Eukaryotic",
  "def": "Has a true nucleus and membrane-bound organelles."
 },
 {
  "id": "c45",
  "topic": "proto",
  "term": "Contractile vacuole",
  "def": "Regulates water balance."
 },
 {
  "id": "c46",
  "topic": "proto",
  "term": "Food vacuole",
  "def": "Digests ingested material."
 },
 {
  "id": "c47",
  "topic": "proto",
  "term": "Sarcodina moves by…",
  "def": "Pseudopodia (amoebae) — e.g. Entamoeba histolytica"
 },
 {
  "id": "c48",
  "topic": "proto",
  "term": "Mastigophora moves by…",
  "def": "Flagella — e.g. Giardia, Trichomonas"
 },
 {
  "id": "c49",
  "topic": "proto",
  "term": "Ciliophora moves by…",
  "def": "Cilia — e.g. Balantidium coli"
 },
 {
  "id": "c50",
  "topic": "proto",
  "term": "Sporozoa / Apicomplexa examples",
  "def": "Plasmodium and Toxoplasma"
 },
 {
  "id": "c51",
  "topic": "proto",
  "term": "Excystation",
  "def": "Release of the active form (trophozoite) from a cyst."
 },
 {
  "id": "c52",
  "topic": "proto",
  "term": "Encystation",
  "def": "Formation of a cyst."
 },
 {
  "id": "c53",
  "topic": "proto",
  "term": "Parasitemia",
  "def": "Presence or concentration of parasites in blood."
 },
 {
  "id": "c54",
  "topic": "proto",
  "term": "E. histolytica disease & habitat",
  "def": "Amebiasis; large intestine"
 },
 {
  "id": "c55",
  "topic": "proto",
  "term": "E. histolytica mature cyst has…",
  "def": "4 nuclei"
 },
 {
  "id": "c56",
  "topic": "proto",
  "term": "E. histolytica trophozoite may contain…",
  "def": "Ingested red blood cells"
 },
 {
  "id": "c57",
  "topic": "proto",
  "term": "Why can't microscopy alone confirm E. histolytica?",
  "def": "It looks like E. dispar; use antigen tests or PCR."
 },
 {
  "id": "c58",
  "topic": "proto",
  "term": "Giardia other names",
  "def": "Giardia lamblia, Giardia intestinalis"
 },
 {
  "id": "c59",
  "topic": "proto",
  "term": "Giardia habitat",
  "def": "Small intestine"
 },
 {
  "id": "c60",
  "topic": "proto",
  "term": "Giardia trophozoite features",
  "def": "Pear-shaped, 2 nuclei, multiple flagella, ventral adhesive disc"
 },
 {
  "id": "c61",
  "topic": "proto",
  "term": "Giardia stool description",
  "def": "Greasy, foul-smelling diarrhea"
 },
 {
  "id": "c62",
  "topic": "proto",
  "term": "Giardia reproduces by…",
  "def": "Binary fission"
 },
 {
  "id": "c63",
  "topic": "proto",
  "term": "Trichomonas vaginalis cyst stage?",
  "def": "None — trophozoite only"
 },
 {
  "id": "c64",
  "topic": "proto",
  "term": "Trichomonas structures",
  "def": "Anterior flagella, undulating membrane, one nucleus, axostyle"
 },
 {
  "id": "c65",
  "topic": "proto",
  "term": "Most sensitive test for trichomoniasis",
  "def": "NAAT (better than wet mount)"
 },
 {
  "id": "c66",
  "topic": "proto",
  "term": "Trichomoniasis pregnancy risks",
  "def": "Premature rupture of membranes, preterm delivery"
 },
 {
  "id": "c67",
  "topic": "proto",
  "term": "Trichomoniasis treatment",
  "def": "Metronidazole (provider-directed) + partner treatment"
 },
 {
  "id": "c68",
  "topic": "proto",
  "term": "Malaria vector",
  "def": "Infected female Anopheles mosquito"
 },
 {
  "id": "c69",
  "topic": "proto",
  "term": "Most severe malaria species",
  "def": "Plasmodium falciparum"
 },
 {
  "id": "c70",
  "topic": "proto",
  "term": "Malaria: first organ infected",
  "def": "Liver (then red blood cells)"
 },
 {
  "id": "c71",
  "topic": "proto",
  "term": "Malaria RBC stages",
  "def": "Ring → trophozoite → schizont"
 },
 {
  "id": "c72",
  "topic": "proto",
  "term": "Where does malaria sexual reproduction occur?",
  "def": "In the mosquito (it ingests gametocytes)"
 },
 {
  "id": "c73",
  "topic": "proto",
  "term": "Thick smear purpose",
  "def": "More sensitive; detects parasites"
 },
 {
  "id": "c74",
  "topic": "proto",
  "term": "Thin smear purpose",
  "def": "Species identification and parasitemia estimate"
 },
 {
  "id": "c75",
  "topic": "proto",
  "term": "Malaria in pregnancy",
  "def": "Maternal anemia, placental infection, FGR, preterm birth, low birth weight"
 },
 {
  "id": "c76",
  "topic": "proto",
  "term": "Toxoplasma definitive host",
  "def": "Cats and other felids"
 },
 {
  "id": "c77",
  "topic": "proto",
  "term": "Tachyzoite vs bradyzoite",
  "def": "Tachyzoite: rapidly multiplying. Bradyzoite: inside tissue cysts."
 },
 {
  "id": "c78",
  "topic": "proto",
  "term": "Congenital toxoplasmosis effects",
  "def": "Chorioretinitis, hydrocephalus, intracranial calcifications, seizures"
 },
 {
  "id": "c79",
  "topic": "proto",
  "term": "Toxo timing rule",
  "def": "Transmission ↑ later in pregnancy; severe fetal disease more likely with early infection"
 },
 {
  "id": "c80",
  "topic": "proto",
  "term": "Can IgM alone date toxo infection?",
  "def": "No — interpret IgG/IgM carefully; avidity helps."
 },
 {
  "id": "c81",
  "topic": "proto",
  "term": "Balantidium coli features",
  "def": "Large, oval, ciliated; kidney-shaped macronucleus"
 },
 {
  "id": "c82",
  "topic": "proto",
  "term": "Balantidium reservoir",
  "def": "Pigs"
 },
 {
  "id": "c83",
  "topic": "proto",
  "term": "Balantidium habitat",
  "def": "Large intestine"
 },
 {
  "id": "c84",
  "topic": "proto",
  "term": "Midwife's role (5)",
  "def": "Educate, Recognize, Monitor, Refer, Coordinate"
 },
 {
  "id": "c85",
  "topic": "myco",
  "term": "Fungal cell wall contains…",
  "def": "Chitin and glucans"
 },
 {
  "id": "c86",
  "topic": "myco",
  "term": "Forms of fungi",
  "def": "Yeasts, molds, dimorphic fungi"
 },
 {
  "id": "c87",
  "topic": "myco",
  "term": "Most common cause of vulvovaginal candidiasis",
  "def": "Candida albicans"
 },
 {
  "id": "c88",
  "topic": "myco",
  "term": "Candidiasis discharge",
  "def": "Thick, white, curd-like"
 },
 {
  "id": "c89",
  "topic": "myco",
  "term": "Lab test for candida",
  "def": "Microscopy (KOH), culture, clinical exam"
 },
 {
  "id": "c90",
  "topic": "myco",
  "term": "Oral thrush in newborn",
  "def": "White patches on tongue/cheeks/palate; feeding difficulty"
 },
 {
  "id": "c91",
  "topic": "myco",
  "term": "Dermatophytes infect…",
  "def": "Keratin in skin, hair, nails (tinea / ringworm)"
 },
 {
  "id": "c92",
  "topic": "myco",
  "term": "Opportunistic fungal infections",
  "def": "Candidiasis, cryptococcosis, aspergillosis"
 },
 {
  "id": "c93",
  "topic": "myco",
  "term": "Virus structure",
  "def": "DNA or RNA in a protein coat (capsid), sometimes with a lipid envelope"
 },
 {
  "id": "c94",
  "topic": "myco",
  "term": "Viruses are obligate…",
  "def": "Intracellular parasites"
 },
 {
  "id": "c95",
  "topic": "myco",
  "term": "TORCH",
  "def": "Toxoplasmosis, Other, Rubella, CMV, Herpes simplex"
 },
 {
  "id": "c96",
  "topic": "myco",
  "term": "Rubella fetal effect",
  "def": "Congenital rubella syndrome: heart defects, cataracts, hearing loss"
 },
 {
  "id": "c97",
  "topic": "myco",
  "term": "CMV fetal effect",
  "def": "Hearing loss, neurologic problems, growth restriction"
 },
 {
  "id": "c98",
  "topic": "myco",
  "term": "HPV high-risk types",
  "def": "16 and 18 (cervical cancer)"
 },
 {
  "id": "c99",
  "topic": "myco",
  "term": "HBV newborn prevention",
  "def": "Newborn vaccination + HBIG when indicated"
 },
 {
  "id": "c100",
  "topic": "myco",
  "term": "HCV vaccine?",
  "def": "None — prevention by screening"
 },
 {
  "id": "c101",
  "topic": "myco",
  "term": "Dengue vector",
  "def": "Aedes mosquito"
 }
]

export const FLASHCARDS: Flashcard[] = [...BASE_FLASHCARDS, ...LAB_FLASHCARDS]
