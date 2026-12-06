import type { TopicId } from "./notes"
import { LAB_QUESTIONS } from "./lab"

export type Question = { id: string; topic: TopicId; q: string; options: string[]; answer: number; why: string }

const BASE_QUESTIONS: Question[] = [
 {
  "id": "q1",
  "topic": "intro",
  "q": "A type of commensalism in which one organism uses another for transport is:",
  "options": [
   "Inquilinism",
   "Phoresy",
   "Mutualism",
   "Parasitism"
  ],
  "answer": 1,
  "why": "Phoresy = transport; inquilinism = shelter."
 },
 {
  "id": "q2",
  "topic": "intro",
  "q": "A type of commensalism in which one organism uses another for shelter is:",
  "options": [
   "Phoresy",
   "Mutualism",
   "Inquilinism",
   "Symbiosis"
  ],
  "answer": 2,
  "why": "Inquilinism = housing/shelter."
 },
 {
  "id": "q3",
  "topic": "intro",
  "q": "Reciprocal benefit between two organisms is called:",
  "options": [
   "Commensalism",
   "Parasitism",
   "Mutualism",
   "Phoresy"
  ],
  "answer": 2,
  "why": "Both organisms benefit in mutualism."
 },
 {
  "id": "q4",
  "topic": "intro",
  "q": "The term 'infestation' is associated with:",
  "options": [
   "Endoparasites",
   "Ectoparasites",
   "Protozoa only",
   "Spurious parasites"
  ],
  "answer": 1,
  "why": "Ectoparasites live outside the host → infestation."
 },
 {
  "id": "q5",
  "topic": "intro",
  "q": "Which is an ectoparasite?",
  "options": [
   "Ascaris",
   "Plasmodium",
   "Lice",
   "Giardia"
  ],
  "answer": 2,
  "why": "Mites, lice, and ticks are ectoparasites."
 },
 {
  "id": "q6",
  "topic": "intro",
  "q": "A parasite that can live freely but becomes parasitic when the need arises is:",
  "options": [
   "Obligate",
   "Facultative",
   "Permanent",
   "Accidental"
  ],
  "answer": 1,
  "why": "Facultative parasites can exist in a free-living state."
 },
 {
  "id": "q7",
  "topic": "intro",
  "q": "A free-living organism that passes through the digestive tract without infecting the host is:",
  "options": [
   "Spurious parasite",
   "Accidental parasite",
   "Temporary parasite",
   "Obligate parasite"
  ],
  "answer": 0,
  "why": "Spurious = passes through without infecting."
 },
 {
  "id": "q8",
  "topic": "intro",
  "q": "A parasite that establishes itself in a host where it does not ordinarily live is:",
  "options": [
   "Permanent",
   "Incidental/accidental",
   "Facultative",
   "Temporary"
  ],
  "answer": 1,
  "why": "Accidental or incidental parasite."
 },
 {
  "id": "q9",
  "topic": "intro",
  "q": "The host in which the adult or sexually mature stage of the parasite lives is the:",
  "options": [
   "Intermediate host",
   "Paratenic host",
   "Definitive host",
   "Reservoir host"
  ],
  "answer": 2,
  "why": "Definitive (final) host."
 },
 {
  "id": "q10",
  "topic": "intro",
  "q": "A host that transmits the parasite without the parasite undergoing development is the:",
  "options": [
   "Paratenic host",
   "Reservoir host",
   "Definitive host",
   "Intermediate host"
  ],
  "answer": 0,
  "why": "Paratenic host = no development."
 },
 {
  "id": "q11",
  "topic": "intro",
  "q": "The host in which larval or asexual development occurs:",
  "options": [
   "Definitive",
   "Intermediate",
   "Paratenic",
   "Final"
  ],
  "answer": 1,
  "why": "Intermediate host."
 },
 {
  "id": "q12",
  "topic": "intro",
  "q": "A vector that merely transfers the parasite by its appendages is a:",
  "options": [
   "Biologic vector",
   "Mechanical vector",
   "Paratenic host",
   "Reservoir"
  ],
  "answer": 1,
  "why": "Mechanical vector – no development inside."
 },
 {
  "id": "q13",
  "topic": "intro",
  "q": "The period between infection and the appearance of symptoms is the:",
  "options": [
   "Pre-patent period",
   "Incubation period",
   "Exposure",
   "Latent stage"
  ],
  "answer": 1,
  "why": "Incubation period is clinical (symptoms)."
 },
 {
  "id": "q14",
  "topic": "intro",
  "q": "The period between infection and the demonstration of infection is the:",
  "options": [
   "Incubation period",
   "Pre-patent period",
   "Exposure period",
   "Window of symptoms"
  ],
  "answer": 1,
  "why": "Pre-patent period is biological (lab demonstration)."
 },
 {
  "id": "q15",
  "topic": "intro",
  "q": "An infected individual who becomes their own direct source of infection shows:",
  "options": [
   "Hyperinfection",
   "Superinfection",
   "Autoinfection",
   "Exposure"
  ],
  "answer": 2,
  "why": "Autoinfection."
 },
 {
  "id": "q16",
  "topic": "intro",
  "q": "Plasmodium invading and rupturing red blood cells is an example of:",
  "options": [
   "Enzymatic interference",
   "Invasion and destruction",
   "Nutrient deprivation",
   "Host mimicry"
  ],
  "answer": 1,
  "why": "Invasion and destruction."
 },
 {
  "id": "q17",
  "topic": "intro",
  "q": "Diphyllobothrium latum competing for vitamin B12 is an example of:",
  "options": [
   "Nutrient deprivation",
   "Immune suppression",
   "Antigenic variation",
   "Enzymatic interference"
  ],
  "answer": 0,
  "why": "Nutrient deprivation."
 },
 {
  "id": "q18",
  "topic": "intro",
  "q": "Surface protein variation in T. gambiense is an example of:",
  "options": [
   "Host mimicry",
   "Antigenic variation",
   "Intracellular sequestration",
   "Immune suppression"
  ],
  "answer": 1,
  "why": "Antigenic variation."
 },
 {
  "id": "q19",
  "topic": "intro",
  "q": "T. gondii multiplying inside macrophages is an example of:",
  "options": [
   "Intracellular sequestration",
   "Host mimicry",
   "Antigenic variation",
   "Enzymatic interference"
  ],
  "answer": 0,
  "why": "Intracellular sequestration."
 },
 {
  "id": "q20",
  "topic": "intro",
  "q": "E. granulosus carrying blood group antigen is an example of:",
  "options": [
   "Immune suppression",
   "Host mimicry",
   "Antigenic variation",
   "Invasion"
  ],
  "answer": 1,
  "why": "Host mimicry."
 },
 {
  "id": "q21",
  "topic": "intro",
  "q": "Which is a soil-transmitted helminth?",
  "options": [
   "Schistosoma",
   "Ascaris lumbricoides",
   "Giardia lamblia",
   "Trichomonas vaginalis"
  ],
  "answer": 1,
  "why": "Ascaris, Trichuris, hookworms, Strongyloides are soil-transmitted."
 },
 {
  "id": "q22",
  "topic": "intro",
  "q": "Schistosoma is transmitted through a:",
  "options": [
   "Snail intermediate host",
   "Mosquito",
   "Contaminated soil",
   "Sexual contact"
  ],
  "answer": 0,
  "why": "Snail-transmitted."
 },
 {
  "id": "q23",
  "topic": "intro",
  "q": "The parasite given as an example of congenital transmission:",
  "options": [
   "Giardia lamblia",
   "Toxoplasma gondii",
   "Ascaris",
   "Taenia solium"
  ],
  "answer": 1,
  "why": "Toxoplasma gondii – mother to child."
 },
 {
  "id": "q24",
  "topic": "intro",
  "q": "Which is NOT a feature of a cyst?",
  "options": [
   "Nonmotile",
   "Thick wall",
   "Reproducing form",
   "Survives in the environment"
  ],
  "answer": 2,
  "why": "Trophozoites reproduce; cysts are nonreproducing."
 },
 {
  "id": "q25",
  "topic": "intro",
  "q": "Non-flagellated forms are called:",
  "options": [
   "Promastigotes",
   "Trypomastigotes",
   "Amastigotes",
   "Trophozoites"
  ],
  "answer": 2,
  "why": "Amastigotes."
 },
 {
  "id": "q26",
  "topic": "intro",
  "q": "In O&P, 'ova' refers to:",
  "options": [
   "Larvae",
   "Adults",
   "Eggs",
   "Cysts"
  ],
  "answer": 2,
  "why": "Ova = eggs."
 },
 {
  "id": "q27",
  "topic": "intro",
  "q": "Eosinophilia is especially associated with:",
  "options": [
   "Migrating roundworm larvae",
   "Viral infection",
   "Fungal infection",
   "Trichomonas"
  ],
  "answer": 0,
  "why": "Eosinophils defend against helminths, especially migrating larvae."
 },
 {
  "id": "q28",
  "topic": "intro",
  "q": "Cestoda are commonly called:",
  "options": [
   "Flukes",
   "Tapeworms",
   "Roundworms",
   "Amoebas"
  ],
  "answer": 1,
  "why": "Trematoda = flukes; Cestoda = tapeworms."
 },
 {
  "id": "q29",
  "topic": "intro",
  "q": "Trichinella spiralis and Taenia solium are transmitted through:",
  "options": [
   "Water",
   "Food/animal flesh",
   "Snails",
   "Sexual contact"
  ],
  "answer": 1,
  "why": "Food/animal-transmitted."
 },
 {
  "id": "q30",
  "topic": "proto",
  "q": "Protozoa are best described as:",
  "options": [
   "Multicellular prokaryotes",
   "Unicellular eukaryotes",
   "Unicellular prokaryotes",
   "Acellular particles"
  ],
  "answer": 1,
  "why": "Single-celled with a true nucleus."
 },
 {
  "id": "q31",
  "topic": "proto",
  "q": "Which structure regulates water balance in some protozoa?",
  "options": [
   "Food vacuole",
   "Nucleus",
   "Contractile vacuole",
   "Mitochondria"
  ],
  "answer": 2,
  "why": "Contractile vacuoles."
 },
 {
  "id": "q32",
  "topic": "proto",
  "q": "Amoebae (Sarcodina) move by means of:",
  "options": [
   "Flagella",
   "Cilia",
   "Pseudopodia",
   "Undulating membrane"
  ],
  "answer": 2,
  "why": "Pseudopodia."
 },
 {
  "id": "q33",
  "topic": "proto",
  "q": "Balantidium coli belongs to which group?",
  "options": [
   "Sarcodina",
   "Mastigophora",
   "Ciliophora",
   "Sporozoa"
  ],
  "answer": 2,
  "why": "It moves by cilia."
 },
 {
  "id": "q34",
  "topic": "proto",
  "q": "Which pair belongs to Sporozoa/Apicomplexa?",
  "options": [
   "Giardia & Trichomonas",
   "Plasmodium & Toxoplasma",
   "Entamoeba & Balantidium",
   "Giardia & Entamoeba"
  ],
  "answer": 1,
  "why": "Plasmodium and Toxoplasma."
 },
 {
  "id": "q35",
  "topic": "proto",
  "q": "The mature cyst of Entamoeba histolytica typically has:",
  "options": [
   "1 nucleus",
   "2 nuclei",
   "4 nuclei",
   "8 nuclei"
  ],
  "answer": 2,
  "why": "Four nuclei."
 },
 {
  "id": "q36",
  "topic": "proto",
  "q": "The infective stage of E. histolytica is the:",
  "options": [
   "Trophozoite",
   "Mature cyst",
   "Sporozoite",
   "Merozoite"
  ],
  "answer": 1,
  "why": "Ingestion of mature cysts."
 },
 {
  "id": "q37",
  "topic": "proto",
  "q": "Why can stool microscopy alone be inconclusive for E. histolytica?",
  "options": [
   "It has no cyst",
   "It looks like E. dispar",
   "It is too large",
   "It stains poorly"
  ],
  "answer": 1,
  "why": "Antigen detection or PCR distinguishes them."
 },
 {
  "id": "q38",
  "topic": "proto",
  "q": "Excystation of E. histolytica occurs in the:",
  "options": [
   "Stomach",
   "Small intestine",
   "Large intestine",
   "Liver"
  ],
  "answer": 1,
  "why": "Trophozoites are released in the small intestine."
 },
 {
  "id": "q39",
  "topic": "proto",
  "q": "Which feature belongs to the Giardia trophozoite?",
  "options": [
   "Kidney-shaped macronucleus",
   "Ventral adhesive disc",
   "Axostyle and undulating membrane",
   "Ingested RBCs"
  ],
  "answer": 1,
  "why": "Pear-shaped, 2 nuclei, flagella, ventral adhesive disc."
 },
 {
  "id": "q40",
  "topic": "proto",
  "q": "Giardia mainly inhabits the:",
  "options": [
   "Large intestine",
   "Small intestine",
   "Liver",
   "Vagina"
  ],
  "answer": 1,
  "why": "Small intestine."
 },
 {
  "id": "q41",
  "topic": "proto",
  "q": "Greasy, foul-smelling diarrhea after drinking untreated water suggests:",
  "options": [
   "Amebiasis",
   "Giardiasis",
   "Malaria",
   "Trichomoniasis"
  ],
  "answer": 1,
  "why": "Classic giardiasis."
 },
 {
  "id": "q42",
  "topic": "proto",
  "q": "Trichomonas vaginalis is unique among these because it:",
  "options": [
   "Has 4-nucleated cysts",
   "Has no recognized cyst stage",
   "Is ciliated",
   "Lives in RBCs"
  ],
  "answer": 1,
  "why": "Trophozoite only."
 },
 {
  "id": "q43",
  "topic": "proto",
  "q": "The most sensitive test for trichomoniasis is:",
  "options": [
   "Wet mount",
   "NAAT",
   "Stool exam",
   "Thick smear"
  ],
  "answer": 1,
  "why": "A negative wet mount doesn't exclude infection."
 },
 {
  "id": "q44",
  "topic": "proto",
  "q": "Trichomoniasis in pregnancy is associated with:",
  "options": [
   "Hydrocephalus",
   "Premature rupture of membranes and preterm delivery",
   "Chorioretinitis",
   "Liver abscess"
  ],
  "answer": 1,
  "why": "PROM and preterm delivery."
 },
 {
  "id": "q45",
  "topic": "proto",
  "q": "Malaria is transmitted by:",
  "options": [
   "Male Anopheles",
   "Female Anopheles",
   "Aedes",
   "Culex"
  ],
  "answer": 1,
  "why": "Infected female Anopheles mosquito."
 },
 {
  "id": "q46",
  "topic": "proto",
  "q": "Which Plasmodium species causes particularly severe disease?",
  "options": [
   "P. vivax",
   "P. malariae",
   "P. falciparum",
   "P. ovale"
  ],
  "answer": 2,
  "why": "P. falciparum."
 },
 {
  "id": "q47",
  "topic": "proto",
  "q": "In malaria, the parasite first develops in:",
  "options": [
   "Red blood cells",
   "Liver cells",
   "Placenta",
   "Spleen"
  ],
  "answer": 1,
  "why": "Liver stage first, then RBCs."
 },
 {
  "id": "q48",
  "topic": "proto",
  "q": "The correct order of blood stages is:",
  "options": [
   "Schizont → ring → trophozoite",
   "Ring → trophozoite → schizont",
   "Trophozoite → ring → schizont",
   "Gametocyte → ring → schizont"
  ],
  "answer": 1,
  "why": "Ring → trophozoite → schizont."
 },
 {
  "id": "q49",
  "topic": "proto",
  "q": "The thin blood smear is mainly used to:",
  "options": [
   "Detect low parasite numbers",
   "Identify the species",
   "Detect antigen",
   "Measure IgM"
  ],
  "answer": 1,
  "why": "Thin smear preserves RBC morphology for species ID."
 },
 {
  "id": "q50",
  "topic": "proto",
  "q": "The thick smear is preferred because it is:",
  "options": [
   "Better for species ID",
   "More sensitive for detection",
   "Faster to stain",
   "An antigen test"
  ],
  "answer": 1,
  "why": "Examines a larger volume of blood."
 },
 {
  "id": "q51",
  "topic": "proto",
  "q": "The definitive host of Toxoplasma gondii is the:",
  "options": [
   "Dog",
   "Pig",
   "Cat",
   "Mosquito"
  ],
  "answer": 2,
  "why": "Cats and other felids."
 },
 {
  "id": "q52",
  "topic": "proto",
  "q": "The rapidly multiplying form of Toxoplasma is the:",
  "options": [
   "Bradyzoite",
   "Tachyzoite",
   "Oocyst",
   "Sporozoite"
  ],
  "answer": 1,
  "why": "Tachyzoite."
 },
 {
  "id": "q53",
  "topic": "proto",
  "q": "Which is a congenital effect of toxoplasmosis?",
  "options": [
   "Cataracts",
   "Chorioretinitis",
   "Genital warts",
   "Liver abscess"
  ],
  "answer": 1,
  "why": "Also hydrocephalus, intracranial calcifications, seizures."
 },
 {
  "id": "q54",
  "topic": "proto",
  "q": "Regarding congenital toxoplasmosis, which is TRUE?",
  "options": [
   "Transmission risk decreases with gestational age",
   "Severe fetal disease is more likely after early infection",
   "IgM alone reliably dates infection",
   "Only cats are infected"
  ],
  "answer": 1,
  "why": "Transmission ↑ later; severity ↑ early."
 },
 {
  "id": "q55",
  "topic": "proto",
  "q": "The best advice on cat litter for a pregnant woman is:",
  "options": [
   "Change it weekly",
   "Avoid it; if unavoidable, use gloves and clean daily",
   "No precautions needed",
   "Only wash hands after"
  ],
  "answer": 1,
  "why": "From the prevention slide."
 },
 {
  "id": "q56",
  "topic": "proto",
  "q": "The important reservoir of Balantidium coli is the:",
  "options": [
   "Cat",
   "Pig",
   "Snail",
   "Mosquito"
  ],
  "answer": 1,
  "why": "Pigs."
 },
 {
  "id": "q57",
  "topic": "proto",
  "q": "A large, oval, ciliated trophozoite with a kidney-shaped macronucleus is:",
  "options": [
   "Giardia",
   "Balantidium coli",
   "Entamoeba",
   "Trichomonas"
  ],
  "answer": 1,
  "why": "Balantidium coli."
 },
 {
  "id": "q58",
  "topic": "proto",
  "q": "Which specimen is used for Trichomonas vaginalis?",
  "options": [
   "Stool",
   "Blood film",
   "Vaginal/urogenital specimen",
   "CSF"
  ],
  "answer": 2,
  "why": "Wet mount or NAAT."
 },
 {
  "id": "q59",
  "topic": "proto",
  "q": "A pregnant woman at 28 weeks in a malaria-risk area has fever and chills. The best midwifery action:",
  "options": [
   "Treat from symptoms alone",
   "Arrange prompt assessment and thick/thin smear testing",
   "Reassure and send home",
   "Request stool exam"
  ],
  "answer": 1,
  "why": "Don't diagnose from symptoms alone; facilitate testing and referral."
 },
 {
  "id": "q60",
  "topic": "proto",
  "q": "The midwife's role includes all EXCEPT:",
  "options": [
   "Educate",
   "Refer",
   "Diagnose from symptoms alone",
   "Monitor"
  ],
  "answer": 2,
  "why": "Recognize — do not diagnose from symptoms alone."
 },
 {
  "id": "q61",
  "topic": "proto",
  "q": "Release of the active form from a cyst is called:",
  "options": [
   "Encystation",
   "Excystation",
   "Binary fission",
   "Sporogony"
  ],
  "answer": 1,
  "why": "Excystation."
 },
 {
  "id": "q62",
  "topic": "myco",
  "q": "The fungal cell wall contains:",
  "options": [
   "Peptidoglycan",
   "Chitin and glucans",
   "Cellulose only",
   "Capsid"
  ],
  "answer": 1,
  "why": "Chitin and glucans."
 },
 {
  "id": "q63",
  "topic": "myco",
  "q": "The most common cause of vulvovaginal candidiasis is:",
  "options": [
   "Candida albicans",
   "Aspergillus",
   "Cryptococcus",
   "Trichomonas"
  ],
  "answer": 0,
  "why": "C. albicans."
 },
 {
  "id": "q64",
  "topic": "myco",
  "q": "White patches on an infant's tongue and palate suggest:",
  "options": [
   "Tinea",
   "Oral thrush",
   "Rubella",
   "Herpes"
  ],
  "answer": 1,
  "why": "Oral candidiasis (thrush)."
 },
 {
  "id": "q65",
  "topic": "myco",
  "q": "Dermatophytes infect:",
  "options": [
   "Red blood cells",
   "Keratin in skin, hair, nails",
   "Liver cells",
   "Nerve cells"
  ],
  "answer": 1,
  "why": "Tinea / ringworm."
 },
 {
  "id": "q66",
  "topic": "myco",
  "q": "Which is NOT part of TORCH?",
  "options": [
   "Toxoplasmosis",
   "Rubella",
   "Cytomegalovirus",
   "Candidiasis"
  ],
  "answer": 3,
  "why": "TORCH = Toxo, Other, Rubella, CMV, Herpes."
 },
 {
  "id": "q67",
  "topic": "myco",
  "q": "Congenital rubella syndrome includes:",
  "options": [
   "Heart defects, cataracts, hearing loss",
   "Hydrocephalus only",
   "Genital warts",
   "Liver abscess"
  ],
  "answer": 0,
  "why": "Prevent with vaccination before pregnancy."
 },
 {
  "id": "q68",
  "topic": "myco",
  "q": "HPV high-risk types linked to cervical cancer:",
  "options": [
   "6 and 11",
   "16 and 18",
   "1 and 2",
   "31 only"
  ],
  "answer": 1,
  "why": "HPV 16 & 18."
 },
 {
  "id": "q69",
  "topic": "myco",
  "q": "Dengue virus is transmitted by:",
  "options": [
   "Anopheles",
   "Aedes",
   "Culex",
   "Sandfly"
  ],
  "answer": 1,
  "why": "Aedes mosquito."
 },
 {
  "id": "q70",
  "topic": "myco",
  "q": "Newborn prevention for hepatitis B:",
  "options": [
   "No intervention",
   "Newborn vaccination + HBIG when indicated",
   "Antibiotics",
   "Avoid breastfeeding always"
  ],
  "answer": 1,
  "why": "Vaccine + HBIG."
 }
]

export const QUESTIONS: Question[] = [...BASE_QUESTIONS, ...LAB_QUESTIONS]
