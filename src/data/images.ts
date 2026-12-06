import type { TopicId } from "./notes"

export const img = (key: string) => `/images/${key}.jpg`

export type Specimen = { key: string; name: string; topic: TopicId; source: string; hint: string }

/** Pictures taken from the slides and the Mycology & Virology infographic. */
export const SPECIMENS: Specimen[] = [
  { key: "giardia", name: "Giardia duodenalis (lamblia)", topic: "proto", source: "Slides 11–12", hint: "Pear shape, two 'eyes' (nuclei), many flagella" },
  { key: "trichomonas", name: "Trichomonas vaginalis", topic: "proto", source: "Slide 29", hint: "One nucleus, undulating membrane, axostyle" },
  { key: "plasmodium", name: "Plasmodium falciparum (in RBCs)", topic: "proto", source: "Slides 15–16", hint: "Rings inside red blood cells" },
  { key: "toxoplasma", name: "Toxoplasma gondii (tachyzoites)", topic: "proto", source: "Slides 17–18", hint: "Crescent / banana-shaped forms" },
  { key: "candida", name: "Candida (yeast cells)", topic: "myco", source: "Infographic", hint: "Budding yeast with pseudohyphae" },
  { key: "aspergillus", name: "Aspergillus (mold)", topic: "myco", source: "Infographic", hint: "Conidiophore with a brush-like head" },
  { key: "cryptococcus", name: "Cryptococcus (encapsulated yeast)", topic: "myco", source: "Infographic", hint: "Round yeast with a clear halo (capsule)" },
  { key: "tinea", name: "Tinea corporis (ringworm)", topic: "myco", source: "Infographic", hint: "Ring-shaped red lesion with clearer center" },
  { key: "thrush", name: "Oral thrush (Candida) in an infant", topic: "myco", source: "Infographic", hint: "White patches on the tongue" },
  { key: "aedes", name: "Aedes mosquito", topic: "myco", source: "Infographic", hint: "Black with white markings; dengue vector" },
  { key: "virus", name: "Enveloped virus (general structure)", topic: "myco", source: "Infographic", hint: "Spikes on an envelope around a capsid" },
  { key: "rubella", name: "Rubella rash", topic: "myco", source: "Infographic", hint: "Fine pink rash on the face" },
  { key: "vzv", name: "Varicella (chickenpox) rash", topic: "myco", source: "Infographic", hint: "Scattered vesicles on the skin" },
  { key: "hiv", name: "HIV (electron micrograph)", topic: "myco", source: "Infographic", hint: "Shown on the HIV panel" },
  { key: "hbv", name: "Hepatitis B virus", topic: "myco", source: "Infographic", hint: "Shown on the HBV panel" },
  { key: "hcv", name: "Hepatitis C virus", topic: "myco", source: "Infographic", hint: "Shown on the HCV panel" },
  { key: "sars", name: "SARS-CoV-2", topic: "myco", source: "Infographic", hint: "Crown of red spike proteins" },
]

export type LabelPin = { x: number; y: number; label: string }
export type LabelItem = { key: string; short: string; title: string; note: string; pins: LabelPin[] }

/** Pin positions are percentages of the picture's width and height. */
export const LABEL_ITEMS: LabelItem[] = [
  { key: "giardia", short: "Giardia", title: "Giardia duodenalis trophozoite", note: "Pear-shaped trophozoite: 2 nuclei, multiple flagella, ventral adhesive disc.",
    pins: [{ x: 35, y: 26, label: "Nuclei (2)" }, { x: 52, y: 50, label: "Ventral adhesive disc / body" }, { x: 30, y: 80, label: "Flagella" }] },
  { key: "trichomonas", short: "Trichomonas", title: "Trichomonas vaginalis trophozoite", note: "One nucleus, anterior flagella, undulating membrane, axostyle. No cyst stage.",
    pins: [{ x: 56, y: 44, label: "Nucleus (single)" }, { x: 75, y: 22, label: "Anterior flagella" }, { x: 36, y: 52, label: "Undulating membrane" }, { x: 8, y: 79, label: "Axostyle (posterior end)" }] },
  { key: "virus", short: "Enveloped virus", title: "General structure of an enveloped virus", note: "Genetic material (DNA or RNA) inside a protein capsid, wrapped in a lipid envelope with spikes.",
    pins: [{ x: 61, y: 9, label: "Spike" }, { x: 24, y: 50, label: "Envelope" }, { x: 62, y: 80, label: "Capsid" }, { x: 55, y: 40, label: "Genetic material (DNA or RNA)" }] },
  { key: "plasmodium", short: "Plasmodium", title: "Plasmodium falciparum in blood", note: "Merozoites invade RBCs and develop as ring → trophozoite → schizont. The thin smear identifies the species.",
    pins: [{ x: 82, y: 25, label: "Ring-stage parasite" }, { x: 18, y: 85, label: "Red blood cell (host cell)" }] },
]

export const ALL_LABELS = [...new Set(LABEL_ITEMS.flatMap((i) => i.pins.map((p) => p.label)))]
