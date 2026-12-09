/* ============================== DATA ============================== */
const THEMES = [
  { id:'midnight', name:'Midnight', bg:'#0B0B12', bg2:'#1D1B33', accent:'#8B6BFF', text:'#FFFFFF', muted:'#9E9EB8' },
  { id:'sunrise',  name:'Sunrise',  bg:'#FFF3E4', bg2:'#FFD9B8', accent:'#FF5F2E', text:'#1A0F08', muted:'#8A6A52' },
  { id:'forest',   name:'Forest',   bg:'#06231C', bg2:'#0E4032', accent:'#3DDC97', text:'#EAFFF6', muted:'#8FC4AE' },
  { id:'ocean',    name:'Ocean',    bg:'#031A31', bg2:'#0B3A61', accent:'#38BDF8', text:'#EAF7FF', muted:'#8CB6D6' },
  { id:'paper',    name:'Paper',    bg:'#F8F6F0', bg2:'#E9E4D8', accent:'#111111', text:'#141414', muted:'#6F6A5B' },
  { id:'bloom',    name:'Bloom',    bg:'#28082C', bg2:'#4E1256', accent:'#FF4D8D', text:'#FFF0F6', muted:'#C99BB6' },
  { id:'mono',     name:'Mono',     bg:'#0E0E0E', bg2:'#202020', accent:'#FFFFFF', text:'#FFFFFF', muted:'#9A9A9A' }
];
const FONTS = [
  { id:'grotesk',   name:'Grotesk',   display:'"Space Grotesk", sans-serif', body:'"Inter", sans-serif' },
  { id:'editorial', name:'Editorial', display:'"Playfair Display", serif',   body:'"Inter", sans-serif' },
  { id:'clean',     name:'Clean',     display:'"Inter", sans-serif',         body:'"Inter", sans-serif' }
];
const LAYOUTS = [
  { id:'hero',    name:'Hero' },
  { id:'split',   name:'Split' },
  { id:'stat',    name:'Stat' },
  { id:'minimal', name:'Minimal' }
];
const RATIOS = [
  { id:'1:1',  w:1080, h:1080, name:'Square' },
  { id:'4:5',  w:1080, h:1350, name:'Portrait' },
  { id:'9:16', w:1080, h:1920, name:'Story' },
  { id:'16:9', w:1200, h:675,  name:'Wide' }
];
const FACTS = [
  {
    "id": 24,
    "cat": "Environment",
    "stat": "75%",
    "text": "In a 2023 UK study, vegan diets had an estimated 75% lower greenhouse gas footprint than high-meat diets (at least 100 g meat/day).",
    "source": "Scarborough et al. · 2023",
    "url": "https://doi.org/10.1038/s43016-023-00795-w",
    "scope": "UK dietary cohort; compared with ≥100 g meat/day",
    "note": "Modelled dietary footprint; estimates vary with production and sourcing.",
    "checked": "2026-12-09"
  },
  {
    "id": 25,
    "cat": "Environment",
    "stat": "75%",
    "text": "In a 2023 UK study, vegan diets used an estimated 75% less agricultural land than high-meat diets (at least 100 g meat/day).",
    "source": "Scarborough et al. · 2023",
    "url": "https://doi.org/10.1038/s43016-023-00795-w",
    "scope": "UK dietary cohort; compared with ≥100 g meat/day",
    "note": "Modelled dietary footprint; estimates vary with production and sourcing.",
    "checked": "2026-12-09"
  },
  {
    "id": 26,
    "cat": "Environment",
    "stat": "54%",
    "text": "In a 2023 UK study, vegan diets had an estimated 54% lower agricultural water use than high-meat diets (at least 100 g meat/day).",
    "source": "Scarborough et al. · 2023",
    "url": "https://doi.org/10.1038/s43016-023-00795-w",
    "scope": "UK dietary cohort; compared with ≥100 g meat/day",
    "note": "Modelled dietary footprint; estimates vary with production and sourcing.",
    "checked": "2026-12-09"
  },
  {
    "id": 27,
    "cat": "Environment",
    "stat": "73%",
    "text": "In a 2023 UK study, vegan diets had an estimated 73% lower eutrophication potential than high-meat diets (at least 100 g meat/day).",
    "source": "Scarborough et al. · 2023",
    "url": "https://doi.org/10.1038/s43016-023-00795-w",
    "scope": "UK dietary cohort; compared with ≥100 g meat/day",
    "note": "Modelled dietary footprint; estimates vary with production and sourcing.",
    "checked": "2026-12-09"
  },
  {
    "id": 28,
    "cat": "Environment",
    "stat": "66%",
    "text": "In a 2023 UK study, vegan diets had an estimated 66% lower land-based vertebrate biodiversity impact than high-meat diets (at least 100 g meat/day).",
    "source": "Scarborough et al. · 2023",
    "url": "https://doi.org/10.1038/s43016-023-00795-w",
    "scope": "UK dietary cohort; compared with ≥100 g meat/day",
    "note": "Modelled dietary footprint; estimates vary with production and sourcing.",
    "checked": "2026-12-09"
  },
  {
    "id": 29,
    "cat": "Deforestation",
    "stat": "38.5%",
    "text": "Livestock grazing accounted for 38.5% of global deforestation between 2000 and 2018.",
    "source": "FAO · 2022",
    "url": "https://www.fao.org/forest-resources-assessment/remote-sensing/remote-sensing-survey/en",
    "scope": "Global, 2000–2018",
    "note": "Remote sensing survey estimate.",
    "checked": "2026-12-09"
  },
  {
    "id": 30,
    "cat": "Deforestation",
    "stat": "~90%",
    "text": "Agricultural expansion drove nearly 90% of global deforestation between 2000 and 2018.",
    "source": "FAO · 2022",
    "url": "https://www.fao.org/forest-resources-assessment/remote-sensing/remote-sensing-survey/en",
    "scope": "Global, 2000–2018",
    "note": "Includes cropland and livestock grazing; not all attributable to animals.",
    "checked": "2026-12-09"
  },
  {
    "id": 40,
    "cat": "Animal consciousness",
    "stat": "",
    "text": "The 2024 New York Declaration identifies strong scientific support for conscious experience in non-human mammals and birds.",
    "source": "New York Declaration · 2024",
    "url": "https://sites.google.com/nyu.edu/nydeclaration/declaration",
    "scope": "Scientific declaration; signatories in personal capacity",
    "note": "Statement of scientific support, not a claim that all experiences are identical.",
    "checked": "2026-12-09"
  },
  {
    "id": 41,
    "cat": "Animal consciousness",
    "stat": "",
    "text": "The 2024 New York Declaration identifies a realistic possibility of consciousness in fish, reptiles and amphibians.",
    "source": "New York Declaration · 2024",
    "url": "https://sites.google.com/nyu.edu/nydeclaration/declaration",
    "scope": "Scientific declaration; signatories in personal capacity",
    "note": "Possibility is not certainty.",
    "checked": "2026-12-09"
  },
  {
    "id": 42,
    "cat": "Animal consciousness",
    "stat": "",
    "text": "The 2024 New York Declaration identifies a realistic possibility of consciousness in insects, decapod crustaceans and cephalopods.",
    "source": "New York Declaration · 2024",
    "url": "https://sites.google.com/nyu.edu/nydeclaration/declaration",
    "scope": "Scientific declaration; signatories in personal capacity",
    "note": "Possibility is not certainty.",
    "checked": "2026-12-09"
  },
  {
    "id": 43,
    "cat": "Animal testing",
    "stat": "2004",
    "text": "The EU ban on animal testing of finished cosmetic products began in September 2004.",
    "source": "European Commission · Cosmetics regulation",
    "url": "https://single-market-economy.ec.europa.eu/sectors/cosmetics/ban-animal-testing_en",
    "scope": "European Union",
    "note": "Applies to cosmetics testing under the relevant regulation.",
    "checked": "2026-12-09"
  },
  {
    "id": 44,
    "cat": "Animal testing",
    "stat": "2009",
    "text": "The EU cosmetics animal-testing ban extended to ingredients in March 2009.",
    "source": "European Commission · Cosmetics regulation",
    "url": "https://single-market-economy.ec.europa.eu/sectors/cosmetics/ban-animal-testing_en",
    "scope": "European Union",
    "note": "Cosmetics-specific rules; not a ban on all animal research.",
    "checked": "2026-12-09"
  },
  {
    "id": 45,
    "cat": "Animal testing",
    "stat": "2013",
    "text": "The final phase of the EU cosmetics marketing ban took effect in March 2013.",
    "source": "European Commission · Cosmetics regulation",
    "url": "https://single-market-economy.ec.europa.eu/sectors/cosmetics/ban-animal-testing_en",
    "scope": "European Union",
    "note": "Cosmetics-specific rules; other chemical safety obligations may apply.",
    "checked": "2026-12-09"
  },
  {
    "id": 46,
    "cat": "Vegan history",
    "stat": "1944",
    "text": "The Vegan Society was founded in November 1944.",
    "source": "The Vegan Society · History",
    "url": "https://www.vegansociety.com/about-us/history",
    "scope": "United Kingdom; organizational history",
    "note": "Modern organized movement; animal avoidance predates it.",
    "checked": "2026-12-09"
  },
  {
    "id": 114,
    "cat": "Deforestation",
    "stat": "7%",
    "text": "Oil palm cultivation accounted for 7% of global deforestation in 2000–2018.",
    "source": "FAO · 2022",
    "url": "https://www.fao.org/forest-resources-assessment/remote-sensing/remote-sensing-survey/en",
    "scope": "Global, 2000–2018",
    "note": "Plant agriculture also has environmental impacts.",
    "checked": "2026-12-09"
  },
  {
    "id": 115,
    "cat": "Deforestation",
    "stat": "~50%",
    "text": "Cropland expansion accounted for approximately half of global deforestation in 2000–2018.",
    "source": "FAO · 2022",
    "url": "https://www.fao.org/forest-resources-assessment/remote-sensing/remote-sensing-survey/en",
    "scope": "Global, 2000–2018",
    "note": "Includes crops grown for multiple purposes.",
    "checked": "2026-12-09"
  },
  {
    "id": 216,
    "cat": "Nutrition",
    "stat": "",
    "text": "Vitamin C improves absorption of nonheme iron, the form found in plant foods.",
    "source": "NIH Office of Dietary Supplements",
    "url": "https://ods.od.nih.gov/factsheets/iron-HealthProfessional/",
    "scope": "Human nutrition",
    "note": "Iron absorption also depends on iron status and meal composition.",
    "checked": "2026-12-09"
  },
  {
    "id": 217,
    "cat": "Nutrition",
    "stat": "",
    "text": "Vegetarian diets generally have lower iron bioavailability than mixed diets.",
    "source": "NIH Office of Dietary Supplements",
    "url": "https://ods.od.nih.gov/factsheets/iron-HealthProfessional/",
    "scope": "Human nutrition",
    "note": "Lower absorption does not by itself establish iron deficiency.",
    "checked": "2026-12-09"
  },
  {
    "id": 218,
    "cat": "Nutrition",
    "stat": "",
    "text": "Flaxseed, chia seeds and walnuts supply the omega-3 fatty acid ALA.",
    "source": "NIH Office of Dietary Supplements",
    "url": "https://ods.od.nih.gov/factsheets/omega3fattyacids-healthprofessional/",
    "scope": "Food composition",
    "note": "ALA is distinct from EPA and DHA.",
    "checked": "2026-12-09"
  },
  {
    "id": 219,
    "cat": "Nutrition",
    "stat": "5.06 g",
    "text": "One ounce of chia seeds contains about 5.06 grams of ALA.",
    "source": "NIH Office of Dietary Supplements",
    "url": "https://ods.od.nih.gov/factsheets/omega3fattyacids-healthprofessional/",
    "scope": "Food composition table",
    "note": "Actual amounts vary by product.",
    "checked": "2026-12-09"
  },
  {
    "id": 220,
    "cat": "Nutrition",
    "stat": "",
    "text": "Algal oil provides an alternative to fish-derived omega-3 supplements.",
    "source": "NIH Office of Dietary Supplements",
    "url": "https://ods.od.nih.gov/factsheets/Omega3FattyAcids-Consumer/",
    "scope": "Dietary supplements",
    "note": "Check the product for EPA/DHA content and animal-derived capsule ingredients.",
    "checked": "2026-12-09"
  },
  {
    "id": 221,
    "cat": "Environment",
    "stat": "12%",
    "text": "FAO estimated livestock agrifood systems accounted for approximately 12% of human-caused greenhouse gas emissions in 2015.",
    "source": "FAO · Pathways towards lower emissions · 2023",
    "url": "https://openknowledge.fao.org/3/cc9029en/cc9029en.pdf",
    "scope": "Global; 2015 reference year",
    "note": "Life-cycle model; not directly comparable to earlier FAO estimates.",
    "checked": "2026-12-09"
  },
  {
    "id": 222,
    "cat": "Environment",
    "stat": "62%",
    "text": "Cattle accounted for approximately 62% of livestock-system greenhouse gas emissions in FAO’s 2015 estimate.",
    "source": "FAO · Pathways towards lower emissions · 2023",
    "url": "https://openknowledge.fao.org/3/cc9029en/cc9029en.pdf",
    "scope": "Global livestock systems; 2015",
    "note": "Share of livestock-system emissions, not all global emissions.",
    "checked": "2026-12-09"
  },
  {
    "id": 223,
    "cat": "Dairy",
    "stat": "Respiratory disorders",
    "text": "EFSA identified respiratory disorders among the most frequent welfare consequences across calf husbandry systems.",
    "source": "EFSA · 2023",
    "url": "https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.7896",
    "scope": "European calf husbandry systems; scientific opinion",
    "note": "EFSA identifies welfare risks across systems; prevalence varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 224,
    "cat": "Dairy",
    "stat": "Foraging",
    "text": "EFSA identified restricted exploration and foraging among the most frequent welfare consequences across calf husbandry systems.",
    "source": "EFSA · 2023",
    "url": "https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.7896",
    "scope": "European calf husbandry systems; scientific opinion",
    "note": "EFSA identifies welfare risks across systems; prevalence varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 225,
    "cat": "Dairy",
    "stat": "Digestive disorders",
    "text": "EFSA identified gastrointestinal disorders among the most frequent welfare consequences across calf husbandry systems.",
    "source": "EFSA · 2023",
    "url": "https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.7896",
    "scope": "European calf husbandry systems; scientific opinion",
    "note": "EFSA identifies welfare risks across systems; prevalence varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 226,
    "cat": "Dairy",
    "stat": "Group stress",
    "text": "EFSA identified group stress among the most frequent welfare consequences across calf husbandry systems.",
    "source": "EFSA · 2023",
    "url": "https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.7896",
    "scope": "European calf husbandry systems; scientific opinion",
    "note": "EFSA identifies welfare risks across systems; prevalence varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 227,
    "cat": "Dairy",
    "stat": "Space",
    "text": "EFSA recommends increasing the space available to farmed calves to improve welfare.",
    "source": "EFSA · 2023",
    "url": "https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.7896",
    "scope": "European calf husbandry systems; scientific opinion",
    "note": "EFSA identifies welfare risks across systems; prevalence varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 228,
    "cat": "Dairy",
    "stat": "Social housing",
    "text": "EFSA recommends housing calves in stable groups from an early age.",
    "source": "EFSA · 2023",
    "url": "https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.7896",
    "scope": "European calf husbandry systems; scientific opinion",
    "note": "EFSA identifies welfare risks across systems; prevalence varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 229,
    "cat": "Dairy",
    "stat": "Milk",
    "text": "EFSA recommends increasing milk allowances for dairy calves to improve welfare.",
    "source": "EFSA · 2023",
    "url": "https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2023.7896",
    "scope": "European calf husbandry systems; scientific opinion",
    "note": "EFSA identifies welfare risks across systems; prevalence varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 230,
    "cat": "Public health",
    "stat": "Resistance",
    "text": "High antibiotic use in food-producing animals contributes to the emergence of resistant bacteria.",
    "source": "WHO · 2017",
    "url": "https://www.who.int/news-room/questions-and-answers/item/antimicrobial-resistance-in-the-food-chain",
    "scope": "Food-producing animals; global public health",
    "note": "Risk varies with antimicrobial use and exposure.",
    "checked": "2026-12-09"
  },
  {
    "id": 231,
    "cat": "Public health",
    "stat": "Transmission",
    "text": "Resistant bacteria can spread from animals to humans through direct contact, food or environmental pathways.",
    "source": "WHO · 2017",
    "url": "https://www.who.int/news-room/questions-and-answers/item/antimicrobial-resistance-in-the-food-chain",
    "scope": "Food-producing animals; global public health",
    "note": "Risk varies with antimicrobial use and exposure.",
    "checked": "2026-12-09"
  },
  {
    "id": 232,
    "cat": "Public health",
    "stat": "Growth promotion",
    "text": "WHO recommends ending routine use of medically important antibiotics for growth promotion in food-producing animals.",
    "source": "WHO · 2017",
    "url": "https://www.who.int/publications/i/item/9789241550130",
    "scope": "Global WHO guidelines",
    "note": "These are recommendations, not a universal legal prohibition; treatment of sick animals is distinct.",
    "checked": "2026-12-09"
  },
  {
    "id": 233,
    "cat": "Public health",
    "stat": "Prevention",
    "text": "WHO recommends against routine use of medically important antibiotics to prevent disease in healthy food-producing animals.",
    "source": "WHO · 2017",
    "url": "https://www.who.int/publications/i/item/9789241550130",
    "scope": "Global WHO guidelines",
    "note": "These are recommendations, not a universal legal prohibition; treatment of sick animals is distinct.",
    "checked": "2026-12-09"
  },
  {
    "id": 234,
    "cat": "Pigs",
    "stat": "Exploration",
    "text": "Exploring their surroundings is an inherent behavioral need of pigs.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7421",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "EFSA identifies appropriate enrichment as a way to meet this need.",
    "checked": "2026-12-09"
  },
  {
    "id": 235,
    "cat": "Pigs",
    "stat": "Confinement",
    "text": "Farrowing crates restrict the welfare of mother pigs, including when used temporarily.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7421",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "EFSA recommends pens instead of crates.",
    "checked": "2026-12-09"
  },
  {
    "id": 236,
    "cat": "Pigs",
    "stat": "Nest building",
    "text": "Straw, hay and haylage are suitable materials for nest building by pregnant pigs.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7421",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "EFSA assessment relies partly on expert judgment.",
    "checked": "2026-12-09"
  },
  {
    "id": 237,
    "cat": "Pigs",
    "stat": "Tooth clipping",
    "text": "Clipping piglets’ teeth is inherently injurious.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7421",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "EFSA distinguishes clipping from correctly performed grinding.",
    "checked": "2026-12-09"
  },
  {
    "id": 238,
    "cat": "Pigs",
    "stat": "Tail biting",
    "text": "Tail biting in pigs is an abnormal behavior associated with unmet welfare needs.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7421",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "Risk factors include housing, diet and health.",
    "checked": "2026-12-09"
  },
  {
    "id": 239,
    "cat": "Pigs",
    "stat": "Litter size",
    "text": "Breeding pigs for litters larger than the mother’s functional teat count hinders welfare improvements.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7421",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "EFSA assessment of breeding goals.",
    "checked": "2026-12-09"
  },
  {
    "id": 240,
    "cat": "Chickens",
    "stat": "Crowding",
    "text": "EFSA identifies high stocking density as a risk factor for impaired movement and heat discomfort in broiler chickens.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7788",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "Risk varies with housing conditions.",
    "checked": "2026-12-09"
  },
  {
    "id": 241,
    "cat": "Chickens",
    "stat": "11 kg/m²",
    "text": "EFSA recommends a maximum stocking density of 11 kg/m² for fast-growing broilers.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7788",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "Scientific recommendation, not a universal legal limit.",
    "checked": "2026-12-09"
  },
  {
    "id": 242,
    "cat": "Chickens",
    "stat": "48 hours",
    "text": "EFSA concludes that withholding feed from newly hatched chicks for over 48 hours causes prolonged hunger.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7788",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "This is not a claim that shorter deprivation is harmless.",
    "checked": "2026-12-09"
  },
  {
    "id": 243,
    "cat": "Chickens",
    "stat": "15 ppm",
    "text": "EFSA concludes that ammonia concentrations above 15 ppm impair broiler welfare.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7788",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "Concentration in housing air.",
    "checked": "2026-12-09"
  },
  {
    "id": 244,
    "cat": "Chickens",
    "stat": "Growth",
    "text": "EFSA identifies selection for rapid growth as a major welfare hazard in broiler production.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7788",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "Risk depends on genetics and management.",
    "checked": "2026-12-09"
  },
  {
    "id": 245,
    "cat": "Chickens",
    "stat": "Hunger",
    "text": "Restricting feed in broiler breeding chickens causes prolonged hunger.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7788",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "Applies to breeding birds under feed restriction.",
    "checked": "2026-12-09"
  },
  {
    "id": 246,
    "cat": "Chickens",
    "stat": "Litter",
    "text": "Dry, loose litter enables broilers to forage and perform comfort behaviors.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7788",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "EFSA assessment of housing requirements.",
    "checked": "2026-12-09"
  },
  {
    "id": 247,
    "cat": "Chickens",
    "stat": "Platforms",
    "text": "Accessible raised platforms can reduce movement-related problems and promote rest in broilers.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7788",
    "scope": "EFSA scientific opinion on European farm husbandry systems",
    "note": "Benefits depend on accessibility and design.",
    "checked": "2026-12-09"
  },
  {
    "id": 248,
    "cat": "Eggs",
    "stat": "Bone injuries",
    "text": "EFSA identified bone injuries as a major welfare concern for laying hens across housing systems.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7789",
    "scope": "European laying-hen husbandry; EFSA 2023",
    "note": "Risk varies with genetics, nutrition and housing.",
    "checked": "2026-12-09"
  },
  {
    "id": 249,
    "cat": "Eggs",
    "stat": "Exercise",
    "text": "Poor bone strength linked to insufficient exercise increases the risk of bone injuries in laying hens.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7789",
    "scope": "European laying-hen husbandry; EFSA 2023",
    "note": "Other risk factors include genetics and nutrition.",
    "checked": "2026-12-09"
  },
  {
    "id": 250,
    "cat": "Eggs",
    "stat": "Dustbathing",
    "text": "Cage housing can prevent hens from completing normal dustbathing behavior.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7789",
    "scope": "European laying-hen husbandry; EFSA 2023",
    "note": "Suitable loose litter and adequate space are needed.",
    "checked": "2026-12-09"
  },
  {
    "id": 251,
    "cat": "Eggs",
    "stat": "Wing movement",
    "text": "Most current cage designs physically restrict wing flapping and stretching in hens.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7789",
    "scope": "European laying-hen husbandry; EFSA 2023",
    "note": "The assessment concerns European housing systems.",
    "checked": "2026-12-09"
  },
  {
    "id": 252,
    "cat": "Eggs",
    "stat": "Foraging",
    "text": "Severely restricted foraging opportunities can cause stress and frustration in laying hens.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7789",
    "scope": "European laying-hen husbandry; EFSA 2023",
    "note": "Severity depends on housing and access to suitable substrate.",
    "checked": "2026-12-09"
  },
  {
    "id": 253,
    "cat": "Eggs",
    "stat": "Social isolation",
    "text": "Individual cages for layer breeders restrict social interaction and can cause stress.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7789",
    "scope": "European laying-hen husbandry; EFSA 2023",
    "note": "Applies specifically to individually housed breeding birds.",
    "checked": "2026-12-09"
  },
  {
    "id": 254,
    "cat": "Eggs",
    "stat": "Beak trimming",
    "text": "EFSA identifies adverse welfare effects from beak trimming in laying hens.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7789",
    "scope": "European laying-hen husbandry; EFSA 2023",
    "note": "The procedure is used to reduce damage from injurious pecking.",
    "checked": "2026-12-09"
  },
  {
    "id": 255,
    "cat": "Dairy",
    "stat": "Lameness",
    "text": "Lameness in dairy cows is a major welfare problem often involving pain and impaired natural behavior.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7993",
    "scope": "European dairy cow housing; EFSA 2023",
    "note": "Not all cows are affected; causes vary.",
    "checked": "2026-12-09"
  },
  {
    "id": 256,
    "cat": "Dairy",
    "stat": "Multiple causes",
    "text": "Dairy cow foot and leg disorders arise from interacting factors including nutrition, management, genetics and housing.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7993",
    "scope": "European dairy cow housing; EFSA 2023",
    "note": "EFSA found no housing system consistently superior for reducing lameness.",
    "checked": "2026-12-09"
  },
  {
    "id": 257,
    "cat": "Dairy",
    "stat": "Pasture access",
    "text": "Temporary pasture access is associated with fewer skin and body-surface injuries in dairy cows than zero-grazing systems.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7993",
    "scope": "European dairy cow housing; EFSA 2023",
    "note": "Association; EFSA certainty range 66–100%.",
    "checked": "2026-12-09"
  },
  {
    "id": 258,
    "cat": "Dairy",
    "stat": "Bedding",
    "text": "Shallow-bedded cubicles are associated with more lameness than pasture-based systems.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7993",
    "scope": "European dairy cow housing; EFSA 2023",
    "note": "EFSA comparison includes shallow bedding on concrete or mats.",
    "checked": "2026-12-09"
  },
  {
    "id": 259,
    "cat": "Dairy",
    "stat": "Mastitis",
    "text": "Poor hygiene in open-bedded dairy housing can contribute to mastitis risk.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7993",
    "scope": "European dairy cow housing; EFSA 2023",
    "note": "Risk depends on bedding management and cleanliness.",
    "checked": "2026-12-09"
  },
  {
    "id": 260,
    "cat": "Dairy",
    "stat": "Shelter",
    "text": "Lack of shelter during extreme weather is a welfare hazard for dairy cows with outdoor access.",
    "source": "EFSA AHAW Panel · 2023",
    "url": "https://doi.org/10.2903/j.efsa.2023.7993",
    "scope": "European dairy cow housing; EFSA 2023",
    "note": "Outdoor access alone does not guarantee welfare.",
    "checked": "2026-12-09"
  },
  {
    "id": 261,
    "cat": "Transport",
    "stat": "4.3 million",
    "text": "Around 4.3 million cattle were transported annually between EU member states in 2019–2021.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7442",
    "scope": "Cattle road transport; EFSA 2022",
    "note": "TRACES records; excludes domestic journeys.",
    "checked": "2026-12-09"
  },
  {
    "id": 262,
    "cat": "Transport",
    "stat": "25°C",
    "text": "EFSA estimated 25°C as the upper critical temperature for cattle inside transport vehicles.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7442",
    "scope": "Cattle road transport; EFSA 2022",
    "note": "A welfare recommendation, not a universal legal limit.",
    "checked": "2026-12-09"
  },
  {
    "id": 263,
    "cat": "Transport",
    "stat": "Motion stress",
    "text": "Moving vehicles expose cattle to motion-related stress that can contribute to fatigue.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7442",
    "scope": "Cattle road transport; EFSA 2022",
    "note": "Severity depends on journey conditions.",
    "checked": "2026-12-09"
  },
  {
    "id": 264,
    "cat": "Transport",
    "stat": "9 hours",
    "text": "Cattle transported for nine hours without effective water access can show physiological signs of thirst.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7442",
    "scope": "Cattle road transport; EFSA 2022",
    "note": "Not a threshold below which thirst is absent.",
    "checked": "2026-12-09"
  },
  {
    "id": 265,
    "cat": "Transport",
    "stat": "12 hours",
    "text": "Physiological signs of hunger can occur in cattle after 12 hours of transport without feed.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7442",
    "scope": "Cattle road transport; EFSA 2022",
    "note": "Timing varies with prior feeding and conditions.",
    "checked": "2026-12-09"
  },
  {
    "id": 266,
    "cat": "Transport",
    "stat": "Rest",
    "text": "Difficulty resting during cattle transport can worsen as journeys lengthen.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7442",
    "scope": "Cattle road transport; EFSA 2022",
    "note": "Vehicle conditions and available space influence severity.",
    "checked": "2026-12-09"
  },
  {
    "id": 267,
    "cat": "Transport",
    "stat": "Water access",
    "text": "Cattle may drink less during transport than on farms, even when vehicles have drinkers.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7442",
    "scope": "Cattle road transport; EFSA 2022",
    "note": "EFSA notes limited studies.",
    "checked": "2026-12-09"
  },
  {
    "id": 268,
    "cat": "Transport",
    "stat": "Handling",
    "text": "Unfamiliar handling during loading and unloading can cause fear and distress in sheep.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7404",
    "scope": "Sheep road transport; EFSA 2022",
    "note": "Risk varies with habituation and handling methods.",
    "checked": "2026-12-09"
  },
  {
    "id": 269,
    "cat": "Transport",
    "stat": "Cortisol",
    "text": "Studies of sheep transport have reported increased plasma cortisol, a physiological indicator of stress.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7404",
    "scope": "Sheep road transport; EFSA 2022",
    "note": "Cortisol does not identify the specific cause of stress.",
    "checked": "2026-12-09"
  },
  {
    "id": 270,
    "cat": "Transport",
    "stat": "12 hours",
    "text": "Sheep can show physiological signs associated with thirst after 12 hours of transport.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7404",
    "scope": "Sheep road transport; EFSA 2022",
    "note": "Not a guaranteed safe duration; water access and conditions matter.",
    "checked": "2026-12-09"
  },
  {
    "id": 271,
    "cat": "Transport",
    "stat": "Heat",
    "text": "High temperatures and insufficient space are among the major welfare hazards for sheep in transit.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7404",
    "scope": "Sheep road transport; EFSA 2022",
    "note": "Severity depends on journey conditions.",
    "checked": "2026-12-09"
  },
  {
    "id": 272,
    "cat": "Transport",
    "stat": "Predation stress",
    "text": "EFSA identified predation-related stress as a relevant welfare concern during sheep loading and unloading.",
    "source": "EFSA AHAW Panel · 2022",
    "url": "https://doi.org/10.2903/j.efsa.2022.7404",
    "scope": "Sheep road transport; EFSA 2022",
    "note": "Risk depends on handling practices and circumstances.",
    "checked": "2026-12-09"
  },
  {
    "id": 273,
    "cat": "Slaughter",
    "stat": "40 hazards",
    "text": "EFSA identified 40 potential welfare hazards in cattle slaughter.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6275",
    "scope": "Cattle slaughter; EFSA 2020",
    "note": "Hazard count, not prevalence.",
    "checked": "2026-12-09"
  },
  {
    "id": 274,
    "cat": "Slaughter",
    "stat": "39 of 40",
    "text": "EFSA identified staff-related factors as an origin of 39 of 40 cattle slaughter hazards.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6275",
    "scope": "Cattle slaughter; EFSA 2020",
    "note": "Includes inadequate skills and fatigue; not a measure of individual blame.",
    "checked": "2026-12-09"
  },
  {
    "id": 275,
    "cat": "Slaughter",
    "stat": "Cumulative harm",
    "text": "Injuries sustained before unloading can make subsequent unloading more painful for cattle.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6275",
    "scope": "Cattle slaughter; EFSA 2020",
    "note": "Severity depends on injury and handling.",
    "checked": "2026-12-09"
  },
  {
    "id": 276,
    "cat": "Slaughter",
    "stat": "Water and rest",
    "text": "Insufficient drinking water or resting space in slaughterhouse holding pens can hinder cattle recovery from transport.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6275",
    "scope": "Cattle slaughter; EFSA 2020",
    "note": "Risk depends on holding conditions.",
    "checked": "2026-12-09"
  },
  {
    "id": 277,
    "cat": "Slaughter",
    "stat": "Painful handling",
    "text": "EFSA considers painful handling stimuli such as electric goads a serious cattle welfare concern.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6275",
    "scope": "Cattle slaughter; EFSA 2020",
    "note": "Assessment concerns the use of painful stimuli.",
    "checked": "2026-12-09"
  },
  {
    "id": 278,
    "cat": "Slaughter",
    "stat": "Failed stunning",
    "text": "Cattle that remain conscious during bleeding after ineffective stunning can experience severe suffering.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6275",
    "scope": "Cattle slaughter; EFSA 2020",
    "note": "Does not establish the frequency of stunning failure.",
    "checked": "2026-12-09"
  },
  {
    "id": 279,
    "cat": "Slaughter",
    "stat": "30 hazards",
    "text": "EFSA identified 30 potential welfare hazards during pig slaughter.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6148",
    "scope": "Pig slaughter; EFSA 2020",
    "note": "Hazard count, not prevalence.",
    "checked": "2026-12-09"
  },
  {
    "id": 280,
    "cat": "Slaughter",
    "stat": "29 of 30",
    "text": "Staff-related factors were identified as an origin of 29 of 30 pig slaughter hazards.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6148",
    "scope": "Pig slaughter; EFSA 2020",
    "note": "Includes inadequate skills and fatigue.",
    "checked": "2026-12-09"
  },
  {
    "id": 281,
    "cat": "Slaughter",
    "stat": "High CO₂",
    "text": "EFSA concluded that exposing pigs to carbon dioxide concentrations above 80% causes pain, fear and breathing distress before unconsciousness.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6148",
    "scope": "Pig slaughter; EFSA 2020",
    "note": "Applies to the specified high-concentration method.",
    "checked": "2026-12-09"
  },
  {
    "id": 282,
    "cat": "Slaughter",
    "stat": "Delayed unconsciousness",
    "text": "Controlled-atmosphere stunning does not make pigs unconscious immediately.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6148",
    "scope": "Pig slaughter; EFSA 2020",
    "note": "Time varies with the method and gas mixture.",
    "checked": "2026-12-09"
  },
  {
    "id": 283,
    "cat": "Slaughter",
    "stat": "Restraint",
    "text": "Restraint for electrical or mechanical stunning can cause pigs additional suffering before unconsciousness.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6148",
    "scope": "Pig slaughter; EFSA 2020",
    "note": "Depends on restraint method; EFSA excludes firearms from this restraint statement.",
    "checked": "2026-12-09"
  },
  {
    "id": 284,
    "cat": "Slaughter",
    "stat": "Recovery",
    "text": "Pigs that regain consciousness during bleeding can experience severe pain and fear.",
    "source": "EFSA AHAW Panel · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.6148",
    "scope": "Pig slaughter; EFSA 2020",
    "note": "Does not quantify how often recovery occurs.",
    "checked": "2026-12-09"
  },
  {
    "id": 285,
    "cat": "Fishing",
    "stat": "1.1–2.2 trillion",
    "text": "Researchers estimated that global fisheries caught 1.1–2.2 trillion wild finfish per year on average from 2000 to 2019.",
    "source": "Mood & Brooke · 2024",
    "url": "https://doi.org/10.1017/awf.2024.7",
    "scope": "Global recorded wild finfish capture; 2000–2019",
    "note": "Estimated from landed weight and individual fish weights; excludes unrecorded catches.",
    "checked": "2026-12-09"
  },
  {
    "id": 286,
    "cat": "Fishing",
    "stat": "77 million tonnes",
    "text": "Recorded wild finfish catches averaged 77 million tonnes annually from 2000 to 2019.",
    "source": "Mood & Brooke · 2024",
    "url": "https://doi.org/10.1017/awf.2024.7",
    "scope": "Global recorded wild finfish capture; 2000–2019",
    "note": "Weight rather than individual count.",
    "checked": "2026-12-09"
  },
  {
    "id": 287,
    "cat": "Fishing",
    "stat": "28%",
    "text": "Anchoveta accounted for an estimated 28% of wild finfish caught by number during 2000–2019.",
    "source": "Mood & Brooke · 2024",
    "url": "https://doi.org/10.1017/awf.2024.7",
    "scope": "Global recorded wild finfish capture; 2000–2019",
    "note": "Midpoint of estimated ranges.",
    "checked": "2026-12-09"
  },
  {
    "id": 288,
    "cat": "Fishing",
    "stat": "56%",
    "text": "Researchers estimated that 56% of wild finfish caught in 2010 by number were used to produce fishmeal and oil.",
    "source": "Mood & Brooke · 2024",
    "url": "https://doi.org/10.1017/awf.2024.7",
    "scope": "Global recorded wild finfish capture; 2000–2019",
    "note": "Midpoint estimate for 2010, not a current share.",
    "checked": "2026-12-09"
  },
  {
    "id": 289,
    "cat": "Fishing",
    "stat": "87.5%",
    "text": "Wild-caught finfish represented an estimated 87.5% of vertebrates killed for food or feed in 2019.",
    "source": "Mood & Brooke · 2024",
    "url": "https://doi.org/10.1017/awf.2024.7",
    "scope": "Global recorded wild finfish capture; 2000–2019",
    "note": "Based on recorded and estimated FAO figures; excludes hunted terrestrial animals.",
    "checked": "2026-12-09"
  },
  {
    "id": 290,
    "cat": "Aquaculture",
    "stat": "94.4 million tonnes",
    "text": "Aquaculture produced 94.4 million tonnes of aquatic animals globally in 2022.",
    "source": "FAO · 2024",
    "url": "https://digitallibrary.un.org/record/4050926/files/1408750-EN.pdf#page=34",
    "scope": "Global aquatic animal production; 2022",
    "note": "Live-weight equivalent; excludes algae.",
    "checked": "2026-12-09"
  },
  {
    "id": 291,
    "cat": "Aquaculture",
    "stat": "51%",
    "text": "In 2022, aquaculture supplied about 51% of global aquatic animal production, surpassing capture fisheries for the first time.",
    "source": "FAO · 2024",
    "url": "https://digitallibrary.un.org/record/4050926/files/1408750-EN.pdf#page=34",
    "scope": "Global aquatic animal production; 2022",
    "note": "Share by weight, not individual animals.",
    "checked": "2026-12-09"
  },
  {
    "id": 292,
    "cat": "Aquaculture",
    "stat": "91 million tonnes",
    "text": "Capture fisheries produced 91 million tonnes of aquatic animals globally in 2022.",
    "source": "FAO · 2024",
    "url": "https://digitallibrary.un.org/record/4050926/files/1408750-EN.pdf#page=34",
    "scope": "Global aquatic animal production; 2022",
    "note": "Live-weight equivalent; excludes algae.",
    "checked": "2026-12-09"
  },
  {
    "id": 293,
    "cat": "Aquaculture",
    "stat": "59.1 million tonnes",
    "text": "Inland aquaculture produced 59.1 million tonnes of aquatic animals globally in 2022.",
    "source": "FAO · 2024",
    "url": "https://digitallibrary.un.org/record/4050926/files/1408750-EN.pdf#page=34",
    "scope": "Global aquatic animal production; 2022",
    "note": "Live-weight equivalent; excludes algae.",
    "checked": "2026-12-09"
  },
  {
    "id": 294,
    "cat": "Aquaculture",
    "stat": "20.8 million tonnes",
    "text": "In 2022, 20.8 million tonnes of aquatic animal production went to non-food uses globally.",
    "source": "FAO · 2024",
    "url": "https://digitallibrary.un.org/record/4050926/files/1408750-EN.pdf#page=34",
    "scope": "Global aquatic animal production; 2022",
    "note": "FAO utilization estimate; includes uses beyond fishmeal.",
    "checked": "2026-12-09"
  },
  {
    "id": 295,
    "cat": "Aquatic sentience",
    "stat": "Octopuses",
    "text": "A 2026 scientific review found strong evidence that octopuses are sentient.",
    "source": "Schnell et al. · 2026",
    "url": "https://doi.org/10.1002/brv.70125",
    "scope": "Octopuses",
    "note": "Six of eight criteria met with high or very high confidence; not a direct measurement of subjective experience.",
    "checked": "2026-12-09"
  },
  {
    "id": 296,
    "cat": "Aquatic sentience",
    "stat": "Cuttlefish",
    "text": "A 2026 scientific review found strong evidence of sentience in cuttlefish.",
    "source": "Schnell et al. · 2026",
    "url": "https://doi.org/10.1002/brv.70125",
    "scope": "Cuttlefish",
    "note": "Six of eight criteria met with high or very high confidence.",
    "checked": "2026-12-09"
  },
  {
    "id": 297,
    "cat": "Aquatic sentience",
    "stat": "Squid",
    "text": "A 2026 scientific review found substantial evidence of sentience in squid.",
    "source": "Schnell et al. · 2026",
    "url": "https://doi.org/10.1002/brv.70125",
    "scope": "Squid",
    "note": "Five of eight criteria met with high or very high confidence.",
    "checked": "2026-12-09"
  },
  {
    "id": 298,
    "cat": "Aquatic sentience",
    "stat": "True crabs",
    "text": "A 2021 scientific review found strong evidence of sentience in true crabs.",
    "source": "Birch et al. · 2021",
    "url": "https://www.lse.ac.uk/News/News-Assets/PDFs/2021/Sentience-in-Cephalopod-Molluscs-and-Decapod-Crustaceans-Final-Report-November-2021.pdf#page=79",
    "scope": "Brachyura",
    "note": "Evidence grading applies to the specified taxonomic group; research coverage varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 299,
    "cat": "Aquatic sentience",
    "stat": "Hermit crab relatives",
    "text": "A 2021 scientific review found substantial evidence of sentience in anomuran crabs.",
    "source": "Birch et al. · 2021",
    "url": "https://www.lse.ac.uk/News/News-Assets/PDFs/2021/Sentience-in-Cephalopod-Molluscs-and-Decapod-Crustaceans-Final-Report-November-2021.pdf#page=79",
    "scope": "Anomura",
    "note": "Evidence grading applies to the specified taxonomic group; research coverage varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 300,
    "cat": "Aquatic sentience",
    "stat": "Lobsters and crayfish",
    "text": "A 2021 scientific review found substantial evidence of sentience in astacid lobsters and crayfish.",
    "source": "Birch et al. · 2021",
    "url": "https://www.lse.ac.uk/News/News-Assets/PDFs/2021/Sentience-in-Cephalopod-Molluscs-and-Decapod-Crustaceans-Final-Report-November-2021.pdf#page=79",
    "scope": "Astacidea",
    "note": "Evidence grading applies to the specified taxonomic group; research coverage varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 301,
    "cat": "Aquatic sentience",
    "stat": "Caridean shrimp",
    "text": "A 2021 scientific review found substantial evidence of sentience in caridean shrimp.",
    "source": "Birch et al. · 2021",
    "url": "https://www.lse.ac.uk/News/News-Assets/PDFs/2021/Sentience-in-Cephalopod-Molluscs-and-Decapod-Crustaceans-Final-Report-November-2021.pdf#page=79",
    "scope": "Caridea",
    "note": "Evidence grading applies to the specified taxonomic group; research coverage varies.",
    "checked": "2026-12-09"
  },
  {
    "id": 302,
    "cat": "Fish sentience",
    "stat": "Nociceptors",
    "text": "Researchers identified sensory receptors in rainbow trout that detect potentially damaging mechanical, thermal and chemical stimuli.",
    "source": "Sneddon et al. · 2003",
    "url": "https://pubmed.ncbi.nlm.nih.gov/12816648/",
    "scope": "Rainbow trout; controlled experimental research",
    "note": "Nociception alone does not establish subjective pain.",
    "checked": "2026-12-09"
  },
  {
    "id": 303,
    "cat": "Fish sentience",
    "stat": "Delayed feeding",
    "text": "Rainbow trout exposed to a noxious stimulus at the lips took longer to resume feeding than controls.",
    "source": "Sneddon et al. · 2003",
    "url": "https://pubmed.ncbi.nlm.nih.gov/12816648/",
    "scope": "Rainbow trout; controlled experimental research",
    "note": "Experimental finding in rainbow trout, not a universal estimate for fish.",
    "checked": "2026-12-09"
  },
  {
    "id": 304,
    "cat": "Fish sentience",
    "stat": "Pain-related behavior",
    "text": "Rainbow trout exposed to a noxious chemical displayed unusual rocking and rubbed their lips against surfaces.",
    "source": "Sneddon · 2003",
    "url": "https://www.sciencedirect.com/science/article/pii/S0168159103001138",
    "scope": "Rainbow trout; controlled experimental research",
    "note": "Behavioral evidence consistent with discomfort; subjective experience cannot be directly measured.",
    "checked": "2026-12-09"
  },
  {
    "id": 305,
    "cat": "Fish sentience",
    "stat": "Analgesic response",
    "text": "Morphine reduced pain-related behavior and elevated ventilation rates in experimentally stimulated rainbow trout.",
    "source": "Sneddon · 2003",
    "url": "https://www.sciencedirect.com/science/article/pii/S0168159103001138",
    "scope": "Rainbow trout; controlled experimental research",
    "note": "Supports the interpretation of pain-related responses in this species; not a treatment recommendation.",
    "checked": "2026-12-09"
  },
  {
    "id": 306,
    "cat": "Animal cognition",
    "stat": "Quantity",
    "text": "Experiments reviewed in 2017 indicate that chickens can distinguish quantities.",
    "source": "Marino · 2017",
    "url": "https://doi.org/10.1007/s10071-016-1064-4",
    "scope": "Domestic chickens; peer-reviewed review, 2017",
    "note": "Performance depends on the experimental task.",
    "checked": "2026-12-09"
  },
  {
    "id": 307,
    "cat": "Animal cognition",
    "stat": "Self-control",
    "text": "Domestic chickens have demonstrated self-control in behavioral experiments.",
    "source": "Marino · 2017",
    "url": "https://doi.org/10.1007/s10071-016-1064-4",
    "scope": "Domestic chickens; peer-reviewed review, 2017",
    "note": "This does not establish human-like self-awareness.",
    "checked": "2026-12-09"
  },
  {
    "id": 308,
    "cat": "Animal cognition",
    "stat": "Communication",
    "text": "Chicken calls can convey information about external events.",
    "source": "Marino · 2017",
    "url": "https://doi.org/10.1007/s10071-016-1064-4",
    "scope": "Domestic chickens; peer-reviewed review, 2017",
    "note": "Referential signaling does not establish human-like language.",
    "checked": "2026-12-09"
  },
  {
    "id": 309,
    "cat": "Animal cognition",
    "stat": "Inference",
    "text": "Chickens have demonstrated simple transitive inference in experimental tasks.",
    "source": "Marino · 2017",
    "url": "https://doi.org/10.1007/s10071-016-1064-4",
    "scope": "Domestic chickens; peer-reviewed review, 2017",
    "note": "The underlying cognitive mechanism is not necessarily the same as in humans.",
    "checked": "2026-12-09"
  },
  {
    "id": 310,
    "cat": "Animal cognition",
    "stat": "Time perception",
    "text": "Chickens can discriminate between time intervals.",
    "source": "Marino · 2017",
    "url": "https://doi.org/10.1007/s10071-016-1064-4",
    "scope": "Domestic chickens; peer-reviewed review, 2017",
    "note": "This does not establish human-like planning.",
    "checked": "2026-12-09"
  },
  {
    "id": 311,
    "cat": "Animal cognition",
    "stat": "Social learning",
    "text": "Chickens can acquire information through observing other individuals.",
    "source": "Marino · 2017",
    "url": "https://doi.org/10.1007/s10071-016-1064-4",
    "scope": "Domestic chickens; peer-reviewed review, 2017",
    "note": "Learning depends on context and task.",
    "checked": "2026-12-09"
  },
  {
    "id": 312,
    "cat": "Animal cognition",
    "stat": "Individual differences",
    "text": "Studies of male chickens document individual differences in boldness, exploration and vigilance.",
    "source": "Marino · 2017",
    "url": "https://doi.org/10.1007/s10071-016-1064-4",
    "scope": "Domestic chickens; peer-reviewed review, 2017",
    "note": "These traits were assessed in specific behavioral settings.",
    "checked": "2026-12-09"
  },
  {
    "id": 313,
    "cat": "Animal cognition",
    "stat": "Face recognition",
    "text": "Eight sheep learned to distinguish photographs of four previously unfamiliar people from other faces.",
    "source": "Knolle et al. · 2017",
    "url": "https://pubmed.ncbi.nlm.nih.gov/29291109/",
    "scope": "Eight sheep; controlled photographic recognition experiment, 2017",
    "note": "Small experimental sample; recognition was tested after training.",
    "checked": "2026-12-09"
  },
  {
    "id": 314,
    "cat": "Animal cognition",
    "stat": "New viewpoints",
    "text": "Sheep recognized learned human faces even when shown from a different angle.",
    "source": "Knolle et al. · 2017",
    "url": "https://pubmed.ncbi.nlm.nih.gov/29291109/",
    "scope": "Eight sheep; controlled photographic recognition experiment, 2017",
    "note": "Accuracy declined with the changed viewpoint.",
    "checked": "2026-12-09"
  },
  {
    "id": 315,
    "cat": "Animal cognition",
    "stat": "Familiar humans",
    "text": "Sheep identified a familiar handler from a photograph in approximately 72% of trials without prior training on that face.",
    "source": "Knolle et al. · 2017",
    "url": "https://pubmed.ncbi.nlm.nih.gov/29291109/",
    "scope": "Eight sheep; controlled photographic recognition experiment, 2017",
    "note": "Result from eight sheep in a controlled two-choice task.",
    "checked": "2026-12-09"
  },
  {
    "id": 316,
    "cat": "Animal emotions",
    "stat": "Play",
    "text": "Pigs showed play behavior during rewarding experimental experiences.",
    "source": "Reimert et al. · 2013",
    "url": "https://pubmed.ncbi.nlm.nih.gov/23159725/",
    "scope": "Controlled domestic pig experiment, 2013",
    "note": "Play is a behavioral indicator, not a direct measurement of subjective experience.",
    "checked": "2026-12-09"
  },
  {
    "id": 317,
    "cat": "Animal emotions",
    "stat": "Stress responses",
    "text": "Pigs exposed to an aversive experimental situation showed behaviors such as escape attempts and freezing.",
    "source": "Reimert et al. · 2013",
    "url": "https://pubmed.ncbi.nlm.nih.gov/23159725/",
    "scope": "Controlled domestic pig experiment, 2013",
    "note": "The treatment combined isolation and unpredictable negative interventions.",
    "checked": "2026-12-09"
  },
  {
    "id": 318,
    "cat": "Animal emotions",
    "stat": "Emotional contagion",
    "text": "Behavioral changes in pigs accompanying treated pen mates supported emotional contagion, particularly during negative experiences.",
    "source": "Reimert et al. · 2015",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4320767/",
    "scope": "Controlled domestic pig experiment, 2015",
    "note": "The findings do not establish complex perspective-taking empathy.",
    "checked": "2026-12-09"
  },
  {
    "id": 319,
    "cat": "Animal emotions",
    "stat": "Lingering effects",
    "text": "On the second test day, pigs rested more and explored less after a negative treatment than after a positive one.",
    "source": "Reimert et al. · 2017",
    "url": "https://www.sciencedirect.com/science/article/pii/S0168159117300990",
    "scope": "Controlled study of 96 pigs, 2017",
    "note": "Behavior was observed for five minutes after returning to the home pen.",
    "checked": "2026-12-09"
  },
  {
    "id": 320,
    "cat": "Animal emotions",
    "stat": "Group effects",
    "text": "Untreated pen mates also rested more and walked less after other pigs experienced the negative treatment on the second test day.",
    "source": "Reimert et al. · 2017",
    "url": "https://www.sciencedirect.com/science/article/pii/S0168159117300990",
    "scope": "Controlled study of 96 pigs, 2017",
    "note": "This supports an emotional carryover interpretation but does not directly measure feelings.",
    "checked": "2026-12-09"
  },
  {
    "id": 321,
    "cat": "Animal emotions",
    "stat": "Social contact",
    "text": "Untreated pigs made more nose-to-nose contact after their pen mates received a positive rather than negative treatment on both observation days.",
    "source": "Reimert et al. · 2017",
    "url": "https://www.sciencedirect.com/science/article/pii/S0168159117300990",
    "scope": "Controlled study of 96 pigs, 2017",
    "note": "This is a context-specific behavioral result, not proof of lasting social bonds.",
    "checked": "2026-12-09"
  },
  {
    "id": 322,
    "cat": "Fur farming",
    "stat": "Restricted movement",
    "text": "EFSA identified restricted movement as a major welfare issue in conventional cages for all five fur-farmed species assessed.",
    "source": "EFSA AHAW Panel · 2025",
    "url": "https://doi.org/10.2903/j.efsa.2025.9519",
    "scope": "2025 scientific opinion on conventional cage systems for American mink, red and Arctic foxes, raccoon dogs and chinchillas",
    "note": "Assessment of specified cage systems, not a prevalence estimate or an assessment of all alternative systems; killing was outside its scope.",
    "checked": "2026-12-09"
  },
  {
    "id": 323,
    "cat": "Fur farming",
    "stat": "Exploration",
    "text": "EFSA found that conventional fur-farm cages limit opportunities to explore and search for food across all five species assessed.",
    "source": "EFSA AHAW Panel · 2025",
    "url": "https://doi.org/10.2903/j.efsa.2025.9519",
    "scope": "2025 scientific opinion on conventional cage systems for American mink, red and Arctic foxes, raccoon dogs and chinchillas",
    "note": "Assessment of specified cage systems, not a prevalence estimate or an assessment of all alternative systems; killing was outside its scope.",
    "checked": "2026-12-09"
  },
  {
    "id": 324,
    "cat": "Fur farming",
    "stat": "Sensory environment",
    "text": "EFSA identified too little or too much sensory stimulation as a major welfare concern across the five assessed fur-farmed species.",
    "source": "EFSA AHAW Panel · 2025",
    "url": "https://doi.org/10.2903/j.efsa.2025.9519",
    "scope": "2025 scientific opinion on conventional cage systems for American mink, red and Arctic foxes, raccoon dogs and chinchillas",
    "note": "Assessment of specified cage systems, not a prevalence estimate or an assessment of all alternative systems; killing was outside its scope.",
    "checked": "2026-12-09"
  },
  {
    "id": 325,
    "cat": "Fur farming",
    "stat": "Mink injuries",
    "text": "EFSA identified skin and soft-tissue injuries as a major welfare concern for farmed American mink.",
    "source": "EFSA AHAW Panel · 2025",
    "url": "https://doi.org/10.2903/j.efsa.2025.9519",
    "scope": "2025 scientific opinion on conventional cage systems for American mink, red and Arctic foxes, raccoon dogs and chinchillas",
    "note": "Assessment of specified cage systems, not a prevalence estimate or an assessment of all alternative systems; killing was outside its scope.",
    "checked": "2026-12-09"
  },
  {
    "id": 326,
    "cat": "Fur farming",
    "stat": "Handling stress",
    "text": "EFSA identified stress during handling as a major welfare concern for farmed mink and foxes.",
    "source": "EFSA AHAW Panel · 2025",
    "url": "https://doi.org/10.2903/j.efsa.2025.9519",
    "scope": "2025 scientific opinion on conventional cage systems for American mink, red and Arctic foxes, raccoon dogs and chinchillas",
    "note": "Assessment of specified cage systems, not a prevalence estimate or an assessment of all alternative systems; killing was outside its scope.",
    "checked": "2026-12-09"
  },
  {
    "id": 327,
    "cat": "Fur farming",
    "stat": "Arctic fox mobility",
    "text": "EFSA identified movement disorders as a major welfare concern for farmed Arctic foxes.",
    "source": "EFSA AHAW Panel · 2025",
    "url": "https://doi.org/10.2903/j.efsa.2025.9519",
    "scope": "2025 scientific opinion on conventional cage systems for American mink, red and Arctic foxes, raccoon dogs and chinchillas",
    "note": "Assessment of specified cage systems, not a prevalence estimate or an assessment of all alternative systems; killing was outside its scope.",
    "checked": "2026-12-09"
  },
  {
    "id": 328,
    "cat": "Fur farming",
    "stat": "Red fox social stress",
    "text": "EFSA identified stress associated with proximity to other foxes as a major welfare concern for farmed red foxes.",
    "source": "EFSA AHAW Panel · 2025",
    "url": "https://doi.org/10.2903/j.efsa.2025.9519",
    "scope": "2025 scientific opinion on conventional cage systems for American mink, red and Arctic foxes, raccoon dogs and chinchillas",
    "note": "Assessment of specified cage systems, not a prevalence estimate or an assessment of all alternative systems; killing was outside its scope.",
    "checked": "2026-12-09"
  },
  {
    "id": 329,
    "cat": "Fur farming",
    "stat": "Raccoon dog isolation",
    "text": "EFSA identified social isolation stress as a major welfare concern for farmed raccoon dogs.",
    "source": "EFSA AHAW Panel · 2025",
    "url": "https://doi.org/10.2903/j.efsa.2025.9519",
    "scope": "2025 scientific opinion on conventional cage systems for American mink, red and Arctic foxes, raccoon dogs and chinchillas",
    "note": "Assessment of specified cage systems, not a prevalence estimate or an assessment of all alternative systems; killing was outside its scope.",
    "checked": "2026-12-09"
  },
  {
    "id": 330,
    "cat": "Fur farming",
    "stat": "Chinchilla grooming",
    "text": "EFSA identified restricted opportunities for comfort behaviors, including fur care, as a major welfare concern for farmed chinchillas.",
    "source": "EFSA AHAW Panel · 2025",
    "url": "https://doi.org/10.2903/j.efsa.2025.9519",
    "scope": "2025 scientific opinion on conventional cage systems for American mink, red and Arctic foxes, raccoon dogs and chinchillas",
    "note": "Assessment of specified cage systems, not a prevalence estimate or an assessment of all alternative systems; killing was outside its scope.",
    "checked": "2026-12-09"
  },
  {
    "id": 331,
    "cat": "Fur farming",
    "stat": "Cage limitations",
    "text": "EFSA concluded that most of the identified welfare problems cannot be prevented or substantially reduced within the conventional fur-farm cage systems assessed.",
    "source": "EFSA AHAW Panel · 2025",
    "url": "https://doi.org/10.2903/j.efsa.2025.9519",
    "scope": "2025 scientific opinion on conventional cage systems for American mink, red and Arctic foxes, raccoon dogs and chinchillas",
    "note": "Assessment of specified cage systems, not a prevalence estimate or an assessment of all alternative systems; killing was outside its scope.",
    "checked": "2026-12-09"
  },
  {
    "id": 332,
    "cat": "Wool and sheep welfare",
    "stat": "Shearing risks",
    "text": "Shearing sheep in severe cold or wet weather can compromise thermal welfare.",
    "source": "EFSA AHAW Panel · 2014",
    "url": "https://doi.org/10.2903/j.efsa.2014.3933",
    "scope": "Scientific assessment of sheep farmed for wool, meat and milk; 2014",
    "note": "Risk depends on weather and shelter; see page 97.",
    "checked": "2026-12-09"
  },
  {
    "id": 333,
    "cat": "Wool and sheep welfare",
    "stat": "Delayed shearing",
    "text": "Delayed shearing was identified as a thermal stress risk in intensive and semi-intensive sheep farming.",
    "source": "EFSA AHAW Panel · 2014",
    "url": "https://doi.org/10.2903/j.efsa.2014.3933",
    "scope": "Scientific assessment of sheep farmed for wool, meat and milk; 2014",
    "note": "Risk assessment, not a prevalence estimate; see page 119.",
    "checked": "2026-12-09"
  },
  {
    "id": 334,
    "cat": "Wool and sheep welfare",
    "stat": "Tail docking",
    "text": "Tail docking is a management procedure identified as a source of pain in sheep.",
    "source": "EFSA AHAW Panel · 2014",
    "url": "https://doi.org/10.2903/j.efsa.2014.3933",
    "scope": "Scientific assessment of sheep farmed for wool, meat and milk; 2014",
    "note": "Methods and pain mitigation vary; see page 100.",
    "checked": "2026-12-09"
  },
  {
    "id": 335,
    "cat": "Wool and sheep welfare",
    "stat": "Mulesing",
    "text": "EFSA identifies mulesing as a procedure that can cause pain in sheep.",
    "source": "EFSA AHAW Panel · 2014",
    "url": "https://doi.org/10.2903/j.efsa.2014.3933",
    "scope": "Scientific assessment of sheep farmed for wool, meat and milk; 2014",
    "note": "Not practiced on all wool farms; see pages 100 and 122.",
    "checked": "2026-12-09"
  },
  {
    "id": 336,
    "cat": "Wool and sheep welfare",
    "stat": "Lamb welfare",
    "text": "Pain from husbandry procedures was among the principal welfare concerns identified for lambs.",
    "source": "EFSA AHAW Panel · 2014",
    "url": "https://doi.org/10.2903/j.efsa.2014.3933",
    "scope": "Scientific assessment of sheep farmed for wool, meat and milk; 2014",
    "note": "Assessment spans multiple production types, not wool alone.",
    "checked": "2026-12-09"
  },
  {
    "id": 337,
    "cat": "Wool and sheep welfare",
    "stat": "Ewe welfare",
    "text": "Temperature stress, lameness and udder inflammation were ranked among the principal welfare concerns for adult female sheep.",
    "source": "EFSA AHAW Panel · 2014",
    "url": "https://doi.org/10.2903/j.efsa.2014.3933",
    "scope": "Scientific assessment of sheep farmed for wool, meat and milk; 2014",
    "note": "Relative importance varies by management system.",
    "checked": "2026-12-09"
  },
  {
    "id": 338,
    "cat": "Wool and sheep welfare",
    "stat": "24–48 hours",
    "text": "A 2007 review reported that the stress response following traditional mulesing lasted 24–48 hours.",
    "source": "Lee & Fisher · 2007",
    "url": "https://pubmed.ncbi.nlm.nih.gov/17359305/",
    "scope": "Review of mulesing welfare consequences in sheep, 2007",
    "note": "Historical review; not a claim about all current procedures or analgesia protocols.",
    "checked": "2026-12-09"
  },
  {
    "id": 339,
    "cat": "Wool and sheep welfare",
    "stat": "14 days",
    "text": "The same review reported that reduced weight gain after mulesing could persist for 14 days.",
    "source": "Lee & Fisher · 2007",
    "url": "https://pubmed.ncbi.nlm.nih.gov/17359305/",
    "scope": "Review of mulesing welfare consequences in sheep, 2007",
    "note": "Possible duration, not a universal outcome.",
    "checked": "2026-12-09"
  },
  {
    "id": 340,
    "cat": "Wool and sheep welfare",
    "stat": "Pain behavior",
    "text": "The review reported behavioral signs of pain after mulesing that resolved within 24 hours, with discomfort signs resolving within 48 hours.",
    "source": "Lee & Fisher · 2007",
    "url": "https://pubmed.ncbi.nlm.nih.gov/17359305/",
    "scope": "Review of mulesing welfare consequences in sheep, 2007",
    "note": "Behavioral observations do not establish the exact duration of subjective pain.",
    "checked": "2026-12-09"
  },
  {
    "id": 341,
    "cat": "Rabbit welfare",
    "stat": "Breeding rabbits",
    "text": "EFSA concluded that breeding female rabbits likely experience poorer welfare in conventional cages than in the five other housing systems assessed.",
    "source": "EFSA · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.5944",
    "scope": "EU rabbit production systems; EFSA scientific opinion, 2020",
    "note": "66–90% certainty based on expert judgement.",
    "checked": "2026-12-09"
  },
  {
    "id": 342,
    "cat": "Rabbit welfare",
    "stat": "Growing rabbits",
    "text": "EFSA assessed conventional cages as likely to extremely likely to provide poorer welfare for growing rabbits than the other systems examined.",
    "source": "EFSA · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.5944",
    "scope": "EU rabbit production systems; EFSA scientific opinion, 2020",
    "note": "66–99% certainty; expert-based comparison.",
    "checked": "2026-12-09"
  },
  {
    "id": 343,
    "cat": "Rabbit welfare",
    "stat": "Movement",
    "text": "Limited mobility was the highest-scoring welfare concern for growing rabbits in conventional cages.",
    "source": "EFSA · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.5944",
    "scope": "EU rabbit production systems; EFSA scientific opinion, 2020",
    "note": "Relative welfare impact score, not measured prevalence.",
    "checked": "2026-12-09"
  },
  {
    "id": 344,
    "cat": "Rabbit welfare",
    "stat": "Gnawing",
    "text": "Limited opportunities to gnaw contributed substantially to poorer welfare scores for growing rabbits in conventional cages.",
    "source": "EFSA · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.5944",
    "scope": "EU rabbit production systems; EFSA scientific opinion, 2020",
    "note": "Expert assessment of the housing systems studied.",
    "checked": "2026-12-09"
  },
  {
    "id": 345,
    "cat": "Rabbit welfare",
    "stat": "Rest",
    "text": "Difficulty resting contributed to the welfare burden of growing rabbits in conventional cages.",
    "source": "EFSA · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.5944",
    "scope": "EU rabbit production systems; EFSA scientific opinion, 2020",
    "note": "Assessment does not imply every individual experiences this problem.",
    "checked": "2026-12-09"
  },
  {
    "id": 346,
    "cat": "Rabbit welfare",
    "stat": "Social contact",
    "text": "Conventional housing can prevent breeding female rabbits from interacting with other adults between litters.",
    "source": "EFSA · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.5944",
    "scope": "EU rabbit production systems; EFSA scientific opinion, 2020",
    "note": "Applies to the conventional system described in the assessment.",
    "checked": "2026-12-09"
  },
  {
    "id": 347,
    "cat": "Rabbit welfare",
    "stat": "Outdoor risks",
    "text": "EFSA identified heat stress, cold stress and neonatal disorders as major contributors to poorer welfare of young rabbits in outdoor systems.",
    "source": "EFSA · 2020",
    "url": "https://doi.org/10.2903/j.efsa.2020.5944",
    "scope": "EU rabbit production systems; EFSA scientific opinion, 2020",
    "note": "Expert-based comparison; outdoor conditions vary.",
    "checked": "2026-12-09"
  },
  {
    "id": 348,
    "cat": "Insect sentience",
    "stat": "Object play",
    "text": "In a 2022 experiment, buff-tailed bumblebees repeatedly rolled wooden balls without an immediate food reward.",
    "source": "Galpayage Dona et al. · 2022",
    "url": "https://doi.org/10.1016/j.anbehav.2022.08.013",
    "scope": "Bombus terrestris; controlled laboratory experiments, 2022",
    "note": "The researchers judged the behavior consistent with established criteria for play.",
    "checked": "2026-12-09"
  },
  {
    "id": 349,
    "cat": "Insect sentience",
    "stat": "Reward learning",
    "text": "Bumblebees preferred a chamber color previously associated with movable balls in a laboratory choice test.",
    "source": "Galpayage Dona et al. · 2022",
    "url": "https://doi.org/10.1016/j.anbehav.2022.08.013",
    "scope": "Bombus terrestris; controlled laboratory experiments, 2022",
    "note": "This supports a rewarding effect of ball rolling, not direct proof of subjective pleasure.",
    "checked": "2026-12-09"
  },
  {
    "id": 350,
    "cat": "Insect sentience",
    "stat": "Age differences",
    "text": "Younger bumblebees rolled more balls than older bees in a 2022 laboratory study.",
    "source": "Galpayage Dona et al. · 2022",
    "url": "https://doi.org/10.1016/j.anbehav.2022.08.013",
    "scope": "Bombus terrestris; controlled laboratory experiments, 2022",
    "note": "The finding concerns the tested species and experimental conditions.",
    "checked": "2026-12-09"
  },
  {
    "id": 351,
    "cat": "Insect sentience",
    "stat": "Sex differences",
    "text": "Male bumblebees rolled individual balls for longer than females in a 2022 experiment.",
    "source": "Galpayage Dona et al. · 2022",
    "url": "https://doi.org/10.1016/j.anbehav.2022.08.013",
    "scope": "Bombus terrestris; controlled laboratory experiments, 2022",
    "note": "The cause of the difference was not established.",
    "checked": "2026-12-09"
  },
  {
    "id": 352,
    "cat": "Insect sentience",
    "stat": "Heat avoidance",
    "text": "Bumblebees were less likely to avoid heated feeders when the available unheated feeders offered less concentrated sugar solutions.",
    "source": "Gibbons et al. · 2022",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9351458/",
    "scope": "Bombus terrestris; controlled laboratory experiments, 2022",
    "note": "The behavioral trade-off is consistent with pain capacity but does not prove subjective pain.",
    "checked": "2026-12-09"
  },
  {
    "id": 353,
    "cat": "Insect sentience",
    "stat": "Learned cues",
    "text": "Bumblebees used learned visual or spatial cues when choosing between feeders with different sugar concentrations and temperatures.",
    "source": "Gibbons et al. · 2022",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9351458/",
    "scope": "Bombus terrestris; controlled laboratory experiments, 2022",
    "note": "The experiment supports context-dependent processing rather than a purely peripheral reflex.",
    "checked": "2026-12-09"
  },
  {
    "id": 354,
    "cat": "Beekeeping",
    "stat": "53%",
    "text": "In a 2017 review, 53% of studies examining competition from managed bees reported adverse effects on wild bees; 28% found none and 19% found mixed effects.",
    "source": "Mallinger et al. · 2017",
    "url": "https://doi.org/10.1371/journal.pone.0189268",
    "scope": "2017 systematic review of managed honey bees and bumblebees",
    "note": "Study percentages are not percentages of wild bee populations affected.",
    "checked": "2026-12-09"
  },
  {
    "id": 355,
    "cat": "Beekeeping",
    "stat": "58% vs 37%",
    "text": "In the 2017 review, adverse competitive effects were reported more often for managed bees outside their native range (58% of studies) than within it (37%).",
    "source": "Mallinger et al. · 2017",
    "url": "https://doi.org/10.1371/journal.pone.0189268",
    "scope": "2017 systematic review of managed honey bees and bumblebees",
    "note": "Comparison across studies, not a controlled estimate of causal risk.",
    "checked": "2026-12-09"
  },
  {
    "id": 356,
    "cat": "Beekeeping",
    "stat": "Mixed plant effects",
    "text": "A 2017 review found equal proportions of studies reporting beneficial and adverse effects of managed bees on native plant communities (36% each).",
    "source": "Mallinger et al. · 2017",
    "url": "https://doi.org/10.1371/journal.pone.0189268",
    "scope": "2017 systematic review of managed honey bees and bumblebees",
    "note": "Results vary by location and species.",
    "checked": "2026-12-09"
  },
  {
    "id": 357,
    "cat": "Beekeeping",
    "stat": "66%",
    "text": "A 2022 review reported adverse effects in 66% of papers examining competition involving managed or introduced bees.",
    "source": "Updated systematic review · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/36003276/",
    "scope": "2022 systematic review of managed and introduced bees",
    "note": "Most studies examined flower visits or foraging rather than population decline.",
    "checked": "2026-12-09"
  },
  {
    "id": 358,
    "cat": "Beekeeping",
    "stat": "78%",
    "text": "Among the few experiments assessing wild bee reproduction in a 2022 review, 78% found adverse effects from managed or introduced bees.",
    "source": "Updated systematic review · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/36003276/",
    "scope": "2022 systematic review of managed and introduced bees",
    "note": "Few experiments measured reproduction; not a universal effect.",
    "checked": "2026-12-09"
  },
  {
    "id": 359,
    "cat": "Beekeeping",
    "stat": "79%",
    "text": "In a 2022 review, 79% of pathogen studies reported potential harm to wild bees from managed or introduced bees.",
    "source": "Updated systematic review · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/36003276/",
    "scope": "2022 systematic review of managed and introduced bees",
    "note": "Potential harm does not establish actual population losses.",
    "checked": "2026-12-09"
  },
  {
    "id": 360,
    "cat": "Land use and food systems",
    "stat": "83%",
    "text": "A 2018 global analysis estimated that meat, farmed fish, eggs and dairy occupied approximately 83% of agricultural land.",
    "source": "Poore & Nemecek · Science · 2018",
    "url": "https://doi.org/10.1126/science.aaq0216",
    "scope": "Global life-cycle analysis; 2010 reference year",
    "note": "Includes grazing and feed production.",
    "checked": "2026-12-09"
  },
  {
    "id": 361,
    "cat": "Land use and food systems",
    "stat": "18%",
    "text": "Animal foods supplied about 18% of global dietary calories in a 2018 analysis.",
    "source": "Poore & Nemecek · Science · 2018",
    "url": "https://doi.org/10.1126/science.aaq0216",
    "scope": "Global life-cycle analysis; 2010 reference year",
    "note": "Historical global estimate, not a current census.",
    "checked": "2026-12-09"
  },
  {
    "id": 362,
    "cat": "Land use and food systems",
    "stat": "37%",
    "text": "Animal foods supplied about 37% of global dietary protein in a 2018 analysis.",
    "source": "Poore & Nemecek · Science · 2018",
    "url": "https://doi.org/10.1126/science.aaq0216",
    "scope": "Global life-cycle analysis; 2010 reference year",
    "note": "Protein quantity is not a measure of individual dietary adequacy.",
    "checked": "2026-12-09"
  },
  {
    "id": 363,
    "cat": "Land use and food systems",
    "stat": "76%",
    "text": "A global scenario excluding animal foods estimated a 76% reduction in land needed for food production.",
    "source": "Poore & Nemecek · Science · 2018",
    "url": "https://doi.org/10.1126/science.aaq0216",
    "scope": "Global life-cycle analysis; 2010 reference year",
    "note": "Modelled scenario, not an observed change.",
    "checked": "2026-12-09"
  },
  {
    "id": 364,
    "cat": "Land use and food systems",
    "stat": "19%",
    "text": "The same global dietary scenario estimated a 19% reduction in arable land requirements.",
    "source": "Poore & Nemecek · Science · 2018",
    "url": "https://doi.org/10.1126/science.aaq0216",
    "scope": "Global life-cycle analysis; 2010 reference year",
    "note": "Modelled scenario; excludes pasture from the arable land metric.",
    "checked": "2026-12-09"
  },
  {
    "id": 365,
    "cat": "Land use and food systems",
    "stat": "49%",
    "text": "A global diet without animal products was estimated to reduce food-related greenhouse gas emissions by 49%.",
    "source": "Poore & Nemecek · Science · 2018",
    "url": "https://doi.org/10.1126/science.aaq0216",
    "scope": "Global life-cycle analysis; 2010 reference year",
    "note": "Modelled scenario, not a reduction in all global emissions.",
    "checked": "2026-12-09"
  },
  {
    "id": 366,
    "cat": "Land use and food systems",
    "stat": "50%",
    "text": "A global diet excluding animal foods was estimated to halve food-related terrestrial acidification.",
    "source": "Poore & Nemecek · Science · 2018",
    "url": "https://doi.org/10.1126/science.aaq0216",
    "scope": "Global life-cycle analysis; 2010 reference year",
    "note": "Modelled environmental impact.",
    "checked": "2026-12-09"
  },
  {
    "id": 367,
    "cat": "Land use and food systems",
    "stat": "49%",
    "text": "A global diet excluding animal foods was estimated to reduce food-related eutrophication by 49%.",
    "source": "Poore & Nemecek · Science · 2018",
    "url": "https://doi.org/10.1126/science.aaq0216",
    "scope": "Global life-cycle analysis; 2010 reference year",
    "note": "Modelled environmental impact.",
    "checked": "2026-12-09"
  },
  {
    "id": 368,
    "cat": "Land use and food systems",
    "stat": "19%",
    "text": "A global diet excluding animal foods was estimated to reduce scarcity-weighted freshwater withdrawals by 19%.",
    "source": "Poore & Nemecek · Science · 2018",
    "url": "https://doi.org/10.1126/science.aaq0216",
    "scope": "Global life-cycle analysis; 2010 reference year",
    "note": "Modelled range: a 5% increase to a 32% decrease; not total water consumption.",
    "checked": "2026-12-09"
  },
  {
    "id": 369,
    "cat": "Biodiversity",
    "stat": "1 million",
    "text": "The 2019 IPBES assessment estimated that roughly one million animal and plant species faced extinction risk.",
    "source": "IPBES · Global Assessment · 2019",
    "url": "https://files.ipbes.net/ipbes-web-prod-public-files/2020-02/ipbes_global_assessment_report_summary_for_policymakers_en.pdf#page=14",
    "scope": "Global assessment, published 2019",
    "note": "An estimate, not a count of confirmed extinctions.",
    "checked": "2026-12-09"
  },
  {
    "id": 370,
    "cat": "Biodiversity",
    "stat": "Land-use change",
    "text": "Since 1970, land-use change was assessed as the leading direct driver of damage to terrestrial and freshwater nature.",
    "source": "IPBES · Global Assessment · 2019",
    "url": "https://files.ipbes.net/ipbes-web-prod-public-files/2020-02/ipbes_global_assessment_report_summary_for_policymakers_en.pdf#page=14",
    "scope": "Global assessment, published 2019",
    "note": "Global ranking; local drivers vary.",
    "checked": "2026-12-09"
  },
  {
    "id": 371,
    "cat": "Biodiversity",
    "stat": "Fishing",
    "text": "Direct exploitation, predominantly fishing, ranked as the largest direct driver of marine biodiversity impacts in the 2019 assessment.",
    "source": "IPBES · Global Assessment · 2019",
    "url": "https://files.ipbes.net/ipbes-web-prod-public-files/2020-02/ipbes_global_assessment_report_summary_for_policymakers_en.pdf#page=14",
    "scope": "Global assessment, published 2019",
    "note": "Does not imply fishing is the only driver.",
    "checked": "2026-12-09"
  },
  {
    "id": 372,
    "cat": "Biodiversity",
    "stat": "Agricultural expansion",
    "text": "IPBES identified agricultural expansion as the most widespread form of land-use change.",
    "source": "IPBES · Global Assessment · 2019",
    "url": "https://files.ipbes.net/ipbes-web-prod-public-files/2020-02/ipbes_global_assessment_report_summary_for_policymakers_en.pdf#page=14",
    "scope": "Global assessment, published 2019",
    "note": "Includes both crop and livestock agriculture.",
    "checked": "2026-12-09"
  },
  {
    "id": 373,
    "cat": "Biodiversity",
    "stat": "75%",
    "text": "By the 2019 assessment, human activity had substantially altered three quarters of Earth’s land surface.",
    "source": "IPBES · Global Assessment · 2019",
    "url": "https://files.ipbes.net/ipbes-web-prod-public-files/2020-02/ipbes_global_assessment_report_summary_for_policymakers_en.pdf#page=26",
    "scope": "Global assessment, published 2019",
    "note": "All human drivers combined; not solely animal agriculture.",
    "checked": "2026-12-09"
  },
  {
    "id": 374,
    "cat": "Biodiversity",
    "stat": "87%",
    "text": "Only about 13% of the wetland area present in 1700 remained in 2000.",
    "source": "IPBES · Global Assessment · 2019",
    "url": "https://files.ipbes.net/ipbes-web-prod-public-files/2020-02/ipbes_global_assessment_report_summary_for_policymakers_en.pdf#page=26",
    "scope": "Global assessment, published 2019",
    "note": "Historical global estimate; not attributable solely to agriculture.",
    "checked": "2026-12-09"
  },
  {
    "id": 375,
    "cat": "Biodiversity",
    "stat": "30%",
    "text": "Human-driven habitat degradation and loss had reduced global terrestrial habitat integrity by about 30% relative to an undisturbed baseline.",
    "source": "IPBES · Global Assessment · 2019",
    "url": "https://files.ipbes.net/ipbes-web-prod-public-files/2020-02/ipbes_global_assessment_report_summary_for_policymakers_en.pdf#page=26",
    "scope": "Global assessment, published 2019",
    "note": "Modelled global indicator; multiple human drivers.",
    "checked": "2026-12-09"
  },
  {
    "id": 376,
    "cat": "Biodiversity",
    "stat": "500,000+",
    "text": "IPBES estimated that over half a million terrestrial species lacked sufficient habitat for long-term survival unless habitat was restored.",
    "source": "IPBES · Global Assessment · 2019",
    "url": "https://files.ipbes.net/ipbes-web-prod-public-files/2020-02/ipbes_global_assessment_report_summary_for_policymakers_en.pdf#page=26",
    "scope": "Global assessment, published 2019",
    "note": "Estimate conditional on habitat restoration; not confirmed extinctions.",
    "checked": "2026-12-09"
  },
  {
    "id": 377,
    "cat": "Nutrition",
    "stat": "299 mg",
    "text": "One cup of calcium-fortified soy milk provides about 299 mg of calcium in the NIH reference table.",
    "source": "NIH ODS · Calcium",
    "url": "https://ods.od.nih.gov/factsheets/calcium-HealthProfessional/",
    "scope": "NIH calcium fact sheet; food composition and absorption",
    "note": "Amounts vary by brand and fortification.",
    "checked": "2026-12-09"
  },
  {
    "id": 378,
    "cat": "Nutrition",
    "stat": "253 mg",
    "text": "Half a cup of firm tofu prepared with calcium sulfate provides about 253 mg of calcium.",
    "source": "NIH ODS · Calcium",
    "url": "https://ods.od.nih.gov/factsheets/calcium-HealthProfessional/",
    "scope": "NIH calcium fact sheet; food composition and absorption",
    "note": "Tofu made with other coagulants may contain much less.",
    "checked": "2026-12-09"
  },
  {
    "id": 379,
    "cat": "Nutrition",
    "stat": "Calcium absorption",
    "text": "Calcium from broccoli, kale and cabbage can have absorption comparable to calcium from milk.",
    "source": "NIH ODS · Calcium",
    "url": "https://ods.od.nih.gov/factsheets/calcium-HealthProfessional/",
    "scope": "NIH calcium fact sheet; food composition and absorption",
    "note": "Calcium per serving can be lower; total intake matters.",
    "checked": "2026-12-09"
  },
  {
    "id": 380,
    "cat": "Nutrition",
    "stat": "5%",
    "text": "Only about 5% of calcium in spinach is absorbed, according to the NIH fact sheet.",
    "source": "NIH ODS · Calcium",
    "url": "https://ods.od.nih.gov/factsheets/calcium-HealthProfessional/",
    "scope": "NIH calcium fact sheet; food composition and absorption",
    "note": "Oxalate limits absorption; this is not representative of all leafy greens.",
    "checked": "2026-12-09"
  },
  {
    "id": 381,
    "cat": "Nutrition",
    "stat": "Fortified foods",
    "text": "Many soy, almond and oat beverages are fortified with vitamin D.",
    "source": "NIH ODS · Vitamin D",
    "url": "https://ods.od.nih.gov/factsheets/VITAMIND-Consumer/",
    "scope": "NIH vitamin D consumer fact sheet; US food supply",
    "note": "Check the label; not every product is fortified.",
    "checked": "2026-12-09"
  },
  {
    "id": 382,
    "cat": "Nutrition",
    "stat": "UV exposure",
    "text": "Ultraviolet treatment can increase the vitamin D content of mushrooms.",
    "source": "NIH ODS · Vitamin D",
    "url": "https://ods.od.nih.gov/factsheets/VITAMIND-Consumer/",
    "scope": "NIH vitamin D consumer fact sheet; US food supply",
    "note": "Content varies by product and treatment.",
    "checked": "2026-12-09"
  },
  {
    "id": 383,
    "cat": "Nutrition",
    "stat": "78 mcg",
    "text": "A quarter teaspoon of iodized table salt provides about 78 micrograms of iodine in the NIH reference table.",
    "source": "NIH ODS · Iodine",
    "url": "https://ods.od.nih.gov/factsheets/Iodine-HealthProfessional/?redirect=false",
    "scope": "NIH iodine fact sheet; US reference food composition",
    "note": "Salt iodine content varies; this is not a recommendation to increase sodium intake.",
    "checked": "2026-12-09"
  },
  {
    "id": 384,
    "cat": "Nutrition",
    "stat": "Variable iodine",
    "text": "Commercial seaweed samples have shown iodine concentrations ranging from 16 to 2,984 micrograms per gram.",
    "source": "NIH ODS · Iodine",
    "url": "https://ods.od.nih.gov/factsheets/Iodine-HealthProfessional/?redirect=false",
    "scope": "NIH iodine fact sheet; US reference food composition",
    "note": "Seaweed can provide excessive iodine; amounts vary widely.",
    "checked": "2026-12-09"
  },
  {
    "id": 385,
    "cat": "Nutrition",
    "stat": "Plant beverages",
    "text": "Unfortified plant-based milk substitutes generally contain little iodine.",
    "source": "NIH ODS · Iodine",
    "url": "https://ods.od.nih.gov/factsheets/Iodine-HealthProfessional/?redirect=false",
    "scope": "NIH iodine fact sheet; US reference food composition",
    "note": "Iodine-fortified products may differ; check labels.",
    "checked": "2026-12-09"
  },
  {
    "id": 386,
    "cat": "Nutrition",
    "stat": "Plant sources",
    "text": "Beans, nuts and whole grains supply dietary zinc.",
    "source": "NIH ODS · Zinc",
    "url": "https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/?c=MY2024",
    "scope": "NIH zinc fact sheet; dietary sources",
    "note": "Total intake and absorption matter.",
    "checked": "2026-12-09"
  },
  {
    "id": 387,
    "cat": "Nutrition",
    "stat": "Phytate",
    "text": "Phytates in plant foods can bind zinc and reduce its absorption.",
    "source": "NIH ODS · Zinc",
    "url": "https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/?c=MY2024",
    "scope": "NIH zinc fact sheet; dietary sources",
    "note": "This does not mean zinc from plants is unavailable.",
    "checked": "2026-12-09"
  },
  {
    "id": 388,
    "cat": "Nutrition",
    "stat": "2.4 mcg",
    "text": "The US recommended daily allowance for vitamin B12 is 2.4 micrograms for adults.",
    "source": "NIH ODS · Vitamin B12",
    "url": "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/",
    "scope": "US dietary reference intakes and NIH food composition table",
    "note": "Pregnancy and lactation have different requirements; this is not a supplement dose.",
    "checked": "2026-12-09"
  },
  {
    "id": 389,
    "cat": "Nutrition",
    "stat": "2.6 mcg",
    "text": "The US recommended daily allowance for vitamin B12 during pregnancy is 2.6 micrograms.",
    "source": "NIH ODS · Vitamin B12",
    "url": "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/",
    "scope": "US dietary reference intakes and NIH food composition table",
    "note": "Individual medical needs may differ.",
    "checked": "2026-12-09"
  },
  {
    "id": 390,
    "cat": "Nutrition",
    "stat": "2.8 mcg",
    "text": "The US recommended daily allowance for vitamin B12 during lactation is 2.8 micrograms.",
    "source": "NIH ODS · Vitamin B12",
    "url": "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/",
    "scope": "US dietary reference intakes and NIH food composition table",
    "note": "Individual medical needs may differ.",
    "checked": "2026-12-09"
  },
  {
    "id": 391,
    "cat": "Nutrition",
    "stat": "Fortified yeast",
    "text": "The NIH reference table lists 8.3 to 24 micrograms of B12 per approximately quarter cup of fortified nutritional yeast.",
    "source": "NIH ODS · Vitamin B12",
    "url": "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/",
    "scope": "US dietary reference intakes and NIH food composition table",
    "note": "Amounts differ by brand; unfortified yeast is not equivalent.",
    "checked": "2026-12-09"
  },
  {
    "id": 392,
    "cat": "Nutrition",
    "stat": "Absorption",
    "text": "Vitamin B12 deficiency can occur despite sufficient intake when absorption is impaired.",
    "source": "NIH ODS · Vitamin B12",
    "url": "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/",
    "scope": "US dietary reference intakes and NIH food composition table",
    "note": "This is not exclusive to vegan diets.",
    "checked": "2026-12-09"
  },
  {
    "id": 393,
    "cat": "Nutrition",
    "stat": "Protein",
    "text": "Average protein intake in the reviewed plant-based diet groups was lower than in meat eaters but within recommended levels.",
    "source": "Neufingerl & Eilander · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35010904/",
    "scope": "Systematic review of 141 adult studies published from 2000 to January 2020",
    "note": "Group averages do not establish adequacy for every individual.",
    "checked": "2026-12-09"
  },
  {
    "id": 394,
    "cat": "Nutrition",
    "stat": "Fiber",
    "text": "The review found higher fiber intake in plant-based diet groups than in meat eaters.",
    "source": "Neufingerl & Eilander · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35010904/",
    "scope": "Systematic review of 141 adult studies published from 2000 to January 2020",
    "note": "Diet composition varies; the review includes vegetarian and vegan groups.",
    "checked": "2026-12-09"
  },
  {
    "id": 395,
    "cat": "Nutrition",
    "stat": "Nutrient adequacy",
    "text": "The review identified risks of inadequate nutrient intake across vegan, vegetarian and meat-based dietary patterns.",
    "source": "Neufingerl & Eilander · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35010904/",
    "scope": "Systematic review of 141 adult studies published from 2000 to January 2020",
    "note": "Different dietary patterns have different nutritional risks.",
    "checked": "2026-12-09"
  },
  {
    "id": 396,
    "cat": "Nutrition",
    "stat": "B12 status",
    "text": "Adult vegans had lower serum vitamin B12 than omnivores in the meta-analysis.",
    "source": "Vitamin B12 meta-analysis · 2024",
    "url": "https://pubmed.ncbi.nlm.nih.gov/39373282/",
    "scope": "Meta-analysis of adult vegan vitamin B12 biomarkers; 17 studies",
    "note": "Group differences do not establish deficiency in every vegan.",
    "checked": "2026-12-09"
  },
  {
    "id": 397,
    "cat": "Nutrition",
    "stat": "Supplementation",
    "text": "Vegan participants using B12 supplements had better B12 biomarker results than unsupplemented vegan participants in subgroup analyses.",
    "source": "Vitamin B12 meta-analysis · 2024",
    "url": "https://pubmed.ncbi.nlm.nih.gov/39373282/",
    "scope": "Meta-analysis of adult vegan vitamin B12 biomarkers; 17 studies",
    "note": "The comparison does not establish an optimal supplement dose.",
    "checked": "2026-12-09"
  },
  {
    "id": 398,
    "cat": "Human health",
    "stat": "−4.1 kg",
    "text": "Compared with control diets, vegan diets reduced body weight by 4.1 kg on average in the pooled trials.",
    "source": "Vegan diets and cardiometabolic health · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35672940/",
    "scope": "2022 meta-analysis of 11 randomized trials, 796 participants with overweight or type 2 diabetes; vegan diets for at least 12 weeks versus controls",
    "note": "Results apply to the studied populations; energy intake and diet composition may contribute.",
    "checked": "2026-12-09"
  },
  {
    "id": 399,
    "cat": "Human health",
    "stat": "−1.38 kg/m²",
    "text": "Compared with control diets, vegan diets reduced BMI by 1.38 kg/m² on average in the pooled trials.",
    "source": "Vegan diets and cardiometabolic health · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35672940/",
    "scope": "2022 meta-analysis of 11 randomized trials, 796 participants with overweight or type 2 diabetes; vegan diets for at least 12 weeks versus controls",
    "note": "Results apply to the studied populations; energy intake and diet composition may contribute.",
    "checked": "2026-12-09"
  },
  {
    "id": 400,
    "cat": "Human health",
    "stat": "−0.18 points",
    "text": "Compared with control diets, vegan diets reduced HbA1c by 0.18 percentage points on average in the pooled trials.",
    "source": "Vegan diets and cardiometabolic health · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35672940/",
    "scope": "2022 meta-analysis of 11 randomized trials, 796 participants with overweight or type 2 diabetes; vegan diets for at least 12 weeks versus controls",
    "note": "Results apply to the studied populations; energy intake and diet composition may contribute.",
    "checked": "2026-12-09"
  },
  {
    "id": 401,
    "cat": "Human health",
    "stat": "−0.30 mmol/L",
    "text": "Compared with control diets, vegan diets reduced total cholesterol by 0.30 mmol/L on average in the pooled trials.",
    "source": "Vegan diets and cardiometabolic health · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35672940/",
    "scope": "2022 meta-analysis of 11 randomized trials, 796 participants with overweight or type 2 diabetes; vegan diets for at least 12 weeks versus controls",
    "note": "Results apply to the studied populations; energy intake and diet composition may contribute.",
    "checked": "2026-12-09"
  },
  {
    "id": 402,
    "cat": "Human health",
    "stat": "−0.24 mmol/L",
    "text": "Compared with control diets, vegan diets reduced LDL cholesterol by 0.24 mmol/L on average in the pooled trials.",
    "source": "Vegan diets and cardiometabolic health · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35672940/",
    "scope": "2022 meta-analysis of 11 randomized trials, 796 participants with overweight or type 2 diabetes; vegan diets for at least 12 weeks versus controls",
    "note": "Results apply to the studied populations; energy intake and diet composition may contribute.",
    "checked": "2026-12-09"
  },
  {
    "id": 403,
    "cat": "Human health",
    "stat": "No clear effect",
    "text": "The vegan diet meta-analysis detected no significant effect on blood pressure.",
    "source": "Vegan diets and cardiometabolic health · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35672940/",
    "scope": "2022 meta-analysis of 11 randomized trials, 796 participants with overweight or type 2 diabetes; vegan diets for at least 12 weeks versus controls",
    "note": "Absence of a detected effect does not establish equivalence.",
    "checked": "2026-12-09"
  },
  {
    "id": 404,
    "cat": "Human health",
    "stat": "No clear effect",
    "text": "The vegan diet meta-analysis detected no significant effect on HDL cholesterol.",
    "source": "Vegan diets and cardiometabolic health · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35672940/",
    "scope": "2022 meta-analysis of 11 randomized trials, 796 participants with overweight or type 2 diabetes; vegan diets for at least 12 weeks versus controls",
    "note": "Absence of a detected effect does not establish equivalence.",
    "checked": "2026-12-09"
  },
  {
    "id": 405,
    "cat": "Human health",
    "stat": "No clear effect",
    "text": "The vegan diet meta-analysis detected no significant effect on triglycerides.",
    "source": "Vegan diets and cardiometabolic health · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35672940/",
    "scope": "2022 meta-analysis of 11 randomized trials, 796 participants with overweight or type 2 diabetes; vegan diets for at least 12 weeks versus controls",
    "note": "Absence of a detected effect does not establish equivalence.",
    "checked": "2026-12-09"
  },
  {
    "id": 406,
    "cat": "Human health",
    "stat": "−6.6 mg/dL",
    "text": "Vegetarian dietary interventions reduced LDL cholesterol by 6.6 mg/dL versus comparison diets.",
    "source": "Wang et al. · JAMA Network Open · 2023",
    "url": "https://doi.org/10.1001/jamanetworkopen.2023.25658",
    "scope": "20 randomized trials, 1878 participants with or at high risk of cardiovascular disease; average intervention 25.4 weeks",
    "note": "Moderate certainty overall; includes non-vegan vegetarian diets.",
    "checked": "2026-12-09"
  },
  {
    "id": 407,
    "cat": "Human health",
    "stat": "−0.24 points",
    "text": "Vegetarian dietary interventions reduced HbA1c by 0.24 percentage points versus comparison diets.",
    "source": "Wang et al. · JAMA Network Open · 2023",
    "url": "https://doi.org/10.1001/jamanetworkopen.2023.25658",
    "scope": "20 randomized trials, 1878 participants with or at high risk of cardiovascular disease; average intervention 25.4 weeks",
    "note": "Moderate certainty overall; not evidence of a cure.",
    "checked": "2026-12-09"
  },
  {
    "id": 408,
    "cat": "Human health",
    "stat": "−0.26 points",
    "text": "The vegan subgroup showed a 0.26 percentage point reduction in HbA1c.",
    "source": "Wang et al. · JAMA Network Open · 2023",
    "url": "https://doi.org/10.1001/jamanetworkopen.2023.25658",
    "scope": "20 randomized trials, 1878 participants with or at high risk of cardiovascular disease; average intervention 25.4 weeks",
    "note": "Subgroup estimate; confidence interval −0.44 to −0.08 percentage points.",
    "checked": "2026-12-09"
  },
  {
    "id": 409,
    "cat": "Human health",
    "stat": "−0.40 points",
    "text": "Vegetarian dietary patterns likely reduced HbA1c by 0.40 percentage points compared with nonvegetarian patterns.",
    "source": "Vegetarian and vegan dietary patterns in type 2 diabetes · 2024",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11540868/",
    "scope": "Systematic review of seven randomized trials involving 770 adults with type 2 diabetes",
    "note": "Moderate certainty; includes vegan and vegetarian diets.",
    "checked": "2026-12-09"
  },
  {
    "id": 410,
    "cat": "Human health",
    "stat": "−0.96 kg/m²",
    "text": "Vegetarian dietary patterns likely reduced BMI by 0.96 kg/m² compared with nonvegetarian patterns.",
    "source": "Vegetarian and vegan dietary patterns in type 2 diabetes · 2024",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11540868/",
    "scope": "Systematic review of seven randomized trials involving 770 adults with type 2 diabetes",
    "note": "Moderate certainty; not a universal individual outcome.",
    "checked": "2026-12-09"
  },
  {
    "id": 411,
    "cat": "Human health",
    "stat": "No clear effect",
    "text": "The review detected no effect on fasting blood glucose, fasting insulin or LDL cholesterol.",
    "source": "Vegetarian and vegan dietary patterns in type 2 diabetes · 2024",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11540868/",
    "scope": "Systematic review of seven randomized trials involving 770 adults with type 2 diabetes",
    "note": "Specific to this review; other populations and reviews may differ.",
    "checked": "2026-12-09"
  },
  {
    "id": 412,
    "cat": "Cancer research",
    "stat": "Group 1",
    "text": "IARC classified processed meat as carcinogenic to humans.",
    "source": "IARC · Monographs 114",
    "url": "https://www.iarc.who.int/wp-content/uploads/2018/11/Monographs-QA_Vol114.pdf#page=2",
    "scope": "IARC evaluation of red and processed meat; 2015 assessment",
    "note": "Classification indicates evidence strength, not risk magnitude.",
    "checked": "2026-12-09"
  },
  {
    "id": 413,
    "cat": "Cancer research",
    "stat": "Group 2A",
    "text": "IARC classified red meat as probably carcinogenic to humans.",
    "source": "IARC · Monographs 114",
    "url": "https://www.iarc.who.int/wp-content/uploads/2018/11/Monographs-QA_Vol114.pdf#page=2",
    "scope": "IARC evaluation of red and processed meat; 2015 assessment",
    "note": "Human evidence was limited; mechanistic evidence was strong.",
    "checked": "2026-12-09"
  },
  {
    "id": 414,
    "cat": "Cancer research",
    "stat": "18%",
    "text": "An analysis cited by IARC estimated an 18% increase in colorectal cancer relative risk per 50 g of processed meat consumed daily.",
    "source": "IARC · Monographs 114",
    "url": "https://www.iarc.who.int/wp-content/uploads/2018/11/Monographs-QA_Vol114.pdf#page=3",
    "scope": "IARC evaluation of red and processed meat; 2015 assessment",
    "note": "Relative risk, not absolute probability; estimate from ten studies.",
    "checked": "2026-12-09"
  },
  {
    "id": 415,
    "cat": "Cancer research",
    "stat": "Colorectal cancer",
    "text": "IARC found sufficient human evidence that processed meat causes colorectal cancer.",
    "source": "IARC · Monographs 114",
    "url": "https://www.iarc.who.int/wp-content/uploads/2018/11/Monographs-QA_Vol114.pdf#page=2",
    "scope": "IARC evaluation of red and processed meat; 2015 assessment",
    "note": "Individual risk varies with exposure and baseline risk.",
    "checked": "2026-12-09"
  },
  {
    "id": 416,
    "cat": "Cancer research",
    "stat": "Stomach cancer",
    "text": "IARC observed an association between processed meat and stomach cancer.",
    "source": "IARC · Monographs 114",
    "url": "https://www.iarc.who.int/wp-content/uploads/2018/11/Monographs-QA_Vol114.pdf#page=2",
    "scope": "IARC evaluation of red and processed meat; 2015 assessment",
    "note": "Evidence was inconclusive.",
    "checked": "2026-12-09"
  },
  {
    "id": 417,
    "cat": "Cancer research",
    "stat": "Cooking",
    "text": "High-temperature meat cooking can generate heterocyclic aromatic amines and polycyclic aromatic hydrocarbons.",
    "source": "IARC · Monographs 114",
    "url": "https://publications.iarc.who.int/564",
    "scope": "IARC evaluation of red and processed meat; 2015 assessment",
    "note": "Formation depends on cooking conditions; this is not a quantified individual cancer risk.",
    "checked": "2026-12-09"
  },
  {
    "id": 418,
    "cat": "Cancer research",
    "stat": "Processing",
    "text": "Curing and smoking meat can generate N-nitroso compounds and polycyclic aromatic hydrocarbons.",
    "source": "IARC · Monographs 114",
    "url": "https://publications.iarc.who.int/564",
    "scope": "IARC evaluation of red and processed meat; 2015 assessment",
    "note": "The amount varies with processing conditions.",
    "checked": "2026-12-09"
  },
  {
    "id": 419,
    "cat": "Cancer research",
    "stat": "Evidence limits",
    "text": "IARC could not establish a safe consumption threshold for red or processed meat from its 2015 evaluation.",
    "source": "IARC · Monographs 114",
    "url": "https://www.iarc.who.int/wp-content/uploads/2018/11/Monographs-QA_Vol114.pdf#page=3",
    "scope": "IARC evaluation of red and processed meat; 2015 assessment",
    "note": "Absence of an established threshold is not proof that every exposure causes cancer.",
    "checked": "2026-12-09"
  },
  {
    "id": 420,
    "cat": "Cosmetic testing",
    "stat": "2004",
    "text": "The EU prohibition on animal testing of finished cosmetics began on 11 September 2004.",
    "source": "European Commission · Cosmetics regulation",
    "url": "https://single-market-economy.ec.europa.eu/sectors/cosmetics/ban-animal-testing_en",
    "scope": "European Union; cosmetic-purpose animal testing and marketing restrictions",
    "note": "Applies to testing for cosmetic purposes.",
    "checked": "2026-12-09"
  },
  {
    "id": 421,
    "cat": "Cosmetic testing",
    "stat": "2009",
    "text": "The EU prohibition on animal testing of cosmetic ingredients began on 11 March 2009.",
    "source": "European Commission · Cosmetics regulation",
    "url": "https://single-market-economy.ec.europa.eu/sectors/cosmetics/ban-animal-testing_en",
    "scope": "European Union; cosmetic-purpose animal testing and marketing restrictions",
    "note": "Does not imply a ban on testing chemicals for other regulatory purposes.",
    "checked": "2026-12-09"
  },
  {
    "id": 422,
    "cat": "Cosmetic testing",
    "stat": "March 2009",
    "text": "The initial EU marketing ban for cosmetics tested on animals began on 11 March 2009.",
    "source": "European Commission · Cosmetics regulation",
    "url": "https://single-market-economy.ec.europa.eu/sectors/cosmetics/ban-animal-testing_en",
    "scope": "European Union; cosmetic-purpose animal testing and marketing restrictions",
    "note": "Some complex toxicity endpoints had a later deadline.",
    "checked": "2026-12-09"
  },
  {
    "id": 423,
    "cat": "Cosmetic testing",
    "stat": "2013",
    "text": "The remaining EU cosmetics marketing restrictions took effect on 11 March 2013, regardless of availability of alternative tests.",
    "source": "European Commission · Cosmetics regulation",
    "url": "https://single-market-economy.ec.europa.eu/sectors/cosmetics/ban-animal-testing_en",
    "scope": "European Union; cosmetic-purpose animal testing and marketing restrictions",
    "note": "Applies to the cosmetic regulatory framework.",
    "checked": "2026-12-09"
  },
  {
    "id": 424,
    "cat": "Cosmetic testing",
    "stat": "8,988 to 344",
    "text": "The European Commission reported 8,988 animals used for cosmetic purposes in 2004 and 344 in 2009.",
    "source": "European Commission · 2013",
    "url": "https://ec.europa.eu/commission/presscorner/api/files/document/print/en/memo_13_188/MEMO_13_188_EN.pdf",
    "scope": "European Union; cosmetic-purpose animal testing and marketing restrictions",
    "note": "Historical reported EU counts; not global totals or current estimates.",
    "checked": "2026-12-09"
  },
  {
    "id": 425,
    "cat": "Cosmetic testing",
    "stat": "Historical data",
    "text": "The European Commission stated in 2013 that animal test data obtained before the applicable marketing ban dates could still inform cosmetic safety assessments.",
    "source": "European Commission · 2013",
    "url": "https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52013DC0135",
    "scope": "European Union; cosmetic-purpose animal testing and marketing restrictions",
    "note": "Historical regulatory statement; not permission to conduct new cosmetic animal tests.",
    "checked": "2026-12-09"
  },
  {
    "id": 426,
    "cat": "Animal testing alternatives",
    "stat": "2025 roadmap",
    "text": "In April 2025 the FDA announced a strategy to reduce animal testing in drug development, initially emphasizing monoclonal antibodies.",
    "source": "FDA · 2025",
    "url": "https://www.fda.gov/news-events/press-announcements/fda-announces-plan-phase-out-animal-testing-requirement-monoclonal-antibodies-and-other-drugs",
    "scope": "United States; drug development and regulatory science",
    "note": "A phased strategy, not a universal ban.",
    "checked": "2026-12-09"
  },
  {
    "id": 427,
    "cat": "Animal testing alternatives",
    "stat": "Organoids",
    "text": "The FDA roadmap promotes laboratory-grown human organoids for drug safety evaluation.",
    "source": "FDA · 2025",
    "url": "https://www.fda.gov/news-events/press-announcements/fda-announces-plan-phase-out-animal-testing-requirement-monoclonal-antibodies-and-other-drugs",
    "scope": "United States; drug development and regulatory science",
    "note": "Suitability depends on the toxicity endpoint.",
    "checked": "2026-12-09"
  },
  {
    "id": 428,
    "cat": "Animal testing alternatives",
    "stat": "Organ chips",
    "text": "The FDA roadmap promotes organ-on-chip systems that model aspects of human organ function.",
    "source": "FDA · 2025",
    "url": "https://www.fda.gov/news-events/press-announcements/fda-announces-plan-phase-out-animal-testing-requirement-monoclonal-antibodies-and-other-drugs",
    "scope": "United States; drug development and regulatory science",
    "note": "These models do not reproduce every whole-body interaction.",
    "checked": "2026-12-09"
  },
  {
    "id": 429,
    "cat": "Animal testing alternatives",
    "stat": "Computer models",
    "text": "The FDA roadmap encourages computational predictions of drug distribution and potential adverse effects.",
    "source": "FDA · 2025",
    "url": "https://www.fda.gov/news-events/press-announcements/fda-announces-plan-phase-out-animal-testing-requirement-monoclonal-antibodies-and-other-drugs",
    "scope": "United States; drug development and regulatory science",
    "note": "Predictions require validation for their intended use.",
    "checked": "2026-12-09"
  },
  {
    "id": 430,
    "cat": "Animal testing alternatives",
    "stat": "Existing human data",
    "text": "The FDA announced plans to use existing human safety evidence from countries with comparable regulatory standards.",
    "source": "FDA · 2025",
    "url": "https://www.fda.gov/news-events/press-announcements/fda-announces-plan-phase-out-animal-testing-requirement-monoclonal-antibodies-and-other-drugs",
    "scope": "United States; drug development and regulatory science",
    "note": "Applies where relevant evidence exists.",
    "checked": "2026-12-09"
  },
  {
    "id": 431,
    "cat": "Animal testing alternatives",
    "stat": "Validation",
    "text": "In March 2026 the FDA issued draft guidance on validating new approach methodologies for drug development.",
    "source": "FDA · 2026",
    "url": "https://www.fda.gov/news-events/press-announcements/fda-releases-draft-guidance-alternatives-animal-testing-drug-development",
    "scope": "United States; drug development and regulatory science",
    "note": "Draft guidance is not a blanket authorization.",
    "checked": "2026-12-09"
  },
  {
    "id": 432,
    "cat": "Animal testing alternatives",
    "stat": "Cell assays",
    "text": "The FDA identifies two-dimensional laboratory cell studies among new approach methodologies.",
    "source": "FDA · 2026",
    "url": "https://www.fda.gov/news-events/press-announcements/fda-releases-draft-guidance-alternatives-animal-testing-drug-development",
    "scope": "United States; drug development and regulatory science",
    "note": "Cell assays may use animal-derived materials.",
    "checked": "2026-12-09"
  },
  {
    "id": 433,
    "cat": "Animal testing alternatives",
    "stat": "NAM scope",
    "text": "The FDA also includes some methods using zebrafish or nematodes within new approach methodologies.",
    "source": "FDA · 2026",
    "url": "https://www.fda.gov/news-events/press-announcements/fda-releases-draft-guidance-alternatives-animal-testing-drug-development",
    "scope": "United States; drug development and regulatory science",
    "note": "NAM does not automatically mean animal-free.",
    "checked": "2026-12-09"
  },
  {
    "id": 434,
    "cat": "Animal testing alternatives",
    "stat": "Primate studies",
    "text": "The FDA year-one progress report describes policies eliminating unnecessary six-month primate studies for monoclonal antibodies.",
    "source": "FDA · 2026",
    "url": "https://www.fda.gov/media/191986/download?attachment=#page=2",
    "scope": "United States; drug development and regulatory science",
    "note": "Not all primate studies are eliminated.",
    "checked": "2026-12-09"
  },
  {
    "id": 435,
    "cat": "Leather",
    "stat": "20–25%",
    "text": "Approximately 20–25% of salted bovine hide weight becomes leather.",
    "source": "European Commission JRC · 2013",
    "url": "https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2019-11/TAN_Published_def.pdf#page=30",
    "scope": "2013 technical reference, section 1.4",
    "note": "Yield varies by product; sole leather differs.",
    "checked": "2026-12-09"
  },
  {
    "id": 436,
    "cat": "Leather",
    "stat": "600 kg",
    "text": "Processing one tonne of raw hides generates about 600 kg of solids in a historical estimate.",
    "source": "European Commission JRC · 2013",
    "url": "https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2019-11/TAN_Published_def.pdf#page=30",
    "scope": "2013 technical reference, section 1.4",
    "note": "1991 estimate cited in 2013; some solids can be recovered.",
    "checked": "2026-12-09"
  },
  {
    "id": 437,
    "cat": "Leather",
    "stat": "15–50 m³",
    "text": "A historical estimate places tannery effluent at 15–50 cubic metres per tonne of raw hides.",
    "source": "European Commission JRC · 2013",
    "url": "https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2019-11/TAN_Published_def.pdf#page=30",
    "scope": "2013 technical reference, section 1.4",
    "note": "1991 estimate; actual volumes vary.",
    "checked": "2026-12-09"
  },
  {
    "id": 438,
    "cat": "Leather",
    "stat": "80–90%",
    "text": "The 2013 report estimated that 80–90% of world tanneries used chromium(III) salts.",
    "source": "European Commission JRC · 2013",
    "url": "https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2019-11/TAN_Published_def.pdf#page=30",
    "scope": "2013 technical reference, section 1.4",
    "note": "Historical estimate, not current prevalence.",
    "checked": "2026-12-09"
  },
  {
    "id": 439,
    "cat": "Leather",
    "stat": "Wastewater",
    "text": "Untreated tannery wastewater can contain high organic pollution loads, salts and process chemicals.",
    "source": "European Commission JRC · 2013",
    "url": "https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2019-11/TAN_Published_def.pdf#page=30",
    "scope": "2013 technical reference, section 1.4",
    "note": "Treatment can reduce emissions.",
    "checked": "2026-12-09"
  },
  {
    "id": 440,
    "cat": "Leather",
    "stat": "Chromium recovery",
    "text": "Chromium can be separated from tannery wastewater and recovered for reuse.",
    "source": "European Commission JRC · 2013",
    "url": "https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2019-11/TAN_Published_def.pdf#page=197",
    "scope": "2013 technical reference, section 4.9",
    "note": "Effectiveness depends on treatment design and operating conditions.",
    "checked": "2026-12-09"
  },
  {
    "id": 441,
    "cat": "Horse racing",
    "stat": "5,733",
    "text": "Researchers recorded 5,733 fatal musculoskeletal injuries in the studied Thoroughbred racing cohort.",
    "source": "North American racing cohort · 2025",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12699123/",
    "scope": "115 US and Canadian tracks, 2009–2023; 3,851,659 starts",
    "note": "Includes death or euthanasia within three days; excludes sudden deaths.",
    "checked": "2026-12-09"
  },
  {
    "id": 442,
    "cat": "Horse racing",
    "stat": "1.49 per 1,000",
    "text": "The cohort recorded 1.49 fatal musculoskeletal injuries per 1,000 starts.",
    "source": "North American racing cohort · 2025",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12699123/",
    "scope": "115 US and Canadian tracks, 2009–2023; 3,851,659 starts",
    "note": "Rate per start, not per individual horse.",
    "checked": "2026-12-09"
  },
  {
    "id": 443,
    "cat": "Horse racing",
    "stat": "24% lower odds",
    "text": "The strictest void-claim rules were associated with 24% lower odds of fatal musculoskeletal injury than no such rules.",
    "source": "North American racing cohort · 2025",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12699123/",
    "scope": "115 US and Canadian tracks, 2009–2023; 3,851,659 starts",
    "note": "Observational association; odds ratio 0.76, not proof of causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 444,
    "cat": "Horse racing",
    "stat": "5.9 per 1,000",
    "text": "British steeplechase racing recorded 5.9 fatalities per 1,000 starts.",
    "source": "British jump racing cohort · 2024",
    "url": "https://pubmed.ncbi.nlm.nih.gov/39665146/",
    "scope": "Great Britain, January 2010–April 2023; fatalities within 48 hours",
    "note": "Historical cohort; not a current universal rate.",
    "checked": "2026-12-09"
  },
  {
    "id": 445,
    "cat": "Horse racing",
    "stat": "4.5 per 1,000",
    "text": "British hurdle racing recorded 4.5 fatalities per 1,000 starts.",
    "source": "British jump racing cohort · 2024",
    "url": "https://pubmed.ncbi.nlm.nih.gov/39665146/",
    "scope": "Great Britain, January 2010–April 2023; fatalities within 48 hours",
    "note": "Historical cohort; not directly comparable with other fatality definitions.",
    "checked": "2026-12-09"
  },
  {
    "id": 446,
    "cat": "Horse racing",
    "stat": "Falls",
    "text": "Falling was associated with substantially higher fatality odds in both British jump racing categories.",
    "source": "British jump racing cohort · 2024",
    "url": "https://pubmed.ncbi.nlm.nih.gov/39665146/",
    "scope": "Great Britain, January 2010–April 2023; fatalities within 48 hours",
    "note": "Observational study; restricted to recorded factors.",
    "checked": "2026-12-09"
  },
  {
    "id": 447,
    "cat": "Horse racing",
    "stat": "44 of 51",
    "text": "Fractures accounted for 44 of 51 race-day fatalities in the New Zealand jumps racing study.",
    "source": "New Zealand jumps racing study · 2023",
    "url": "https://pubmed.ncbi.nlm.nih.gov/37544490/",
    "scope": "New Zealand Thoroughbred jumps, 2011/12–2021/22 seasons",
    "note": "Based on 8,970 starts; race-day deaths only.",
    "checked": "2026-12-09"
  },
  {
    "id": 448,
    "cat": "Horse racing",
    "stat": "2.00 → 1.07",
    "text": "Reported racing fatality rates fell from 2.00 per 1,000 starts in 2009 to 1.07 in 2025.",
    "source": "The Jockey Club · Equine Injury Database",
    "url": "https://www.thejockeyclub.com/default.asp?area=10&section=Advocacy",
    "scope": "Reported Thoroughbred racing fatalities per 1,000 starts, North America",
    "note": "Industry-reported data; declining rates do not imply elimination of harm.",
    "checked": "2026-12-09"
  },
  {
    "id": 449,
    "cat": "Zoo elephant welfare",
    "stat": "15.5%",
    "text": "Repetitive stereotypic behavior accounted for 15.5% of daytime visible behavior scans.",
    "source": "Greco et al. (2016) · PLOS ONE",
    "url": "https://doi.org/10.1371/journal.pone.0144276",
    "scope": "Daytime scans, 89 elephants at 39 North American zoos",
    "note": "Observational study; associations do not establish causality or apply universally. Percentages describe observed behavior, not the proportion of elephants affected.",
    "checked": "2026-12-09"
  },
  {
    "id": 450,
    "cat": "Zoo elephant welfare",
    "stat": "24.8%",
    "text": "Stereotypy accounted for 24.8% of nighttime visible behavior scans.",
    "source": "Greco et al. (2016) · PLOS ONE",
    "url": "https://doi.org/10.1371/journal.pone.0144276",
    "scope": "Nighttime subset of 32 elephants",
    "note": "Observational study; associations do not establish causality or apply universally. Percentages describe observed behavior, not the proportion of elephants affected.",
    "checked": "2026-12-09"
  },
  {
    "id": 451,
    "cat": "Zoo elephant welfare",
    "stat": "Social separation",
    "text": "More time housed separately was associated with higher daytime stereotypy rates.",
    "source": "Greco et al. (2016) · PLOS ONE",
    "url": "https://doi.org/10.1371/journal.pone.0144276",
    "scope": "Daytime regression model",
    "note": "Observational study; associations do not establish causality or apply universally. ",
    "checked": "2026-12-09"
  },
  {
    "id": 452,
    "cat": "Zoo elephant welfare",
    "stat": "Transfers",
    "text": "Previous transfers between zoos were associated with higher stereotypy rates both day and night.",
    "source": "Greco et al. (2016) · PLOS ONE",
    "url": "https://doi.org/10.1371/journal.pone.0144276",
    "scope": "Daytime and nighttime regression models",
    "note": "Observational study; associations do not establish causality or apply universally. ",
    "checked": "2026-12-09"
  },
  {
    "id": 453,
    "cat": "Zoo elephant welfare",
    "stat": "Larger groups",
    "text": "Larger social groups were associated with lower nighttime stereotypy rates.",
    "source": "Greco et al. (2016) · PLOS ONE",
    "url": "https://doi.org/10.1371/journal.pone.0144276",
    "scope": "Nighttime regression model",
    "note": "Observational study; associations do not establish causality or apply universally. ",
    "checked": "2026-12-09"
  },
  {
    "id": 454,
    "cat": "Zoo elephant welfare",
    "stat": "Juveniles",
    "text": "More time with juvenile elephants was associated with lower daytime stereotypy rates.",
    "source": "Greco et al. (2016) · PLOS ONE",
    "url": "https://doi.org/10.1371/journal.pone.0144276",
    "scope": "Daytime regression model",
    "note": "Observational study; associations do not establish causality or apply universally. ",
    "checked": "2026-12-09"
  },
  {
    "id": 455,
    "cat": "Zoo elephant welfare",
    "stat": "5.3 km/day",
    "text": "Adult female zoo elephants averaged 5.3 km of outdoor walking per day.",
    "source": "Holdgate et al. (2016) · PLOS ONE",
    "url": "https://doi.org/10.1371/journal.pone.0150331",
    "scope": "56 adult females at 30 North American zoos; 259 days of data",
    "note": "Observational study; associations do not establish causality or apply universally. ",
    "checked": "2026-12-09"
  },
  {
    "id": 456,
    "cat": "Zoo elephant welfare",
    "stat": "1.29 km/day",
    "text": "Elephants with unpredictable feeding times walked 1.29 km more per day than those with predictable schedules.",
    "source": "Holdgate et al. (2016) · PLOS ONE",
    "url": "https://doi.org/10.1371/journal.pone.0150331",
    "scope": "Observational multivariable model, adult female zoo elephants",
    "note": "Observational study; associations do not establish causality or apply universally. ",
    "checked": "2026-12-09"
  },
  {
    "id": 457,
    "cat": "Zoo elephant welfare",
    "stat": "No detected link",
    "text": "Walking distance was not associated with measured foot or joint health, body condition or stereotypy in this study.",
    "source": "Holdgate et al. (2016) · PLOS ONE",
    "url": "https://doi.org/10.1371/journal.pone.0150331",
    "scope": "56 adult female zoo elephants",
    "note": "Observational study; associations do not establish causality or apply universally. ",
    "checked": "2026-12-09"
  },
  {
    "id": 458,
    "cat": "Captive marine mammals",
    "stat": "Route tracing",
    "text": "Repetitive route tracing was observed at low rates in a study of 47 captive bottlenose dolphins.",
    "source": "Miller et al. · 2021",
    "url": "https://doi.org/10.1371/journal.pone.0252861",
    "scope": "Bottlenose dolphins in accredited zoological facilities; observational research, 2021",
    "note": "Low rates in this sample cannot be generalized to all facilities.",
    "checked": "2026-12-09"
  },
  {
    "id": 459,
    "cat": "Captive marine mammals",
    "stat": "Habitat access",
    "text": "Access to more habitat areas correlated with greater behavioral diversity in captive bottlenose dolphins.",
    "source": "Miller et al. · 2021",
    "url": "https://doi.org/10.1371/journal.pone.0252861",
    "scope": "Bottlenose dolphins in accredited zoological facilities; observational research, 2021",
    "note": "Behavioral diversity is a potential, not fully validated, welfare indicator.",
    "checked": "2026-12-09"
  },
  {
    "id": 460,
    "cat": "Captive marine mammals",
    "stat": "Social groups",
    "text": "Dolphins managed in changing subgroups showed greater behavioral diversity than those kept in fixed groups.",
    "source": "Miller et al. · 2021",
    "url": "https://doi.org/10.1371/journal.pone.0252861",
    "scope": "Bottlenose dolphins in accredited zoological facilities; observational research, 2021",
    "note": "Observational association; not proof of causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 461,
    "cat": "Captive marine mammals",
    "stat": "Training schedules",
    "text": "Predictable training schedules correlated with greater behavioral diversity than semi-predictable schedules.",
    "source": "Miller et al. · 2021",
    "url": "https://doi.org/10.1371/journal.pone.0252861",
    "scope": "Bottlenose dolphins in accredited zoological facilities; observational research, 2021",
    "note": "Observational association in accredited facilities.",
    "checked": "2026-12-09"
  },
  {
    "id": 462,
    "cat": "Captive marine mammals",
    "stat": "New enrichment",
    "text": "More frequent introduction of novel enrichment correlated with more group activity and social interactions.",
    "source": "Miller et al. · 2021",
    "url": "https://doi.org/10.1371/journal.pone.0253732",
    "scope": "Bottlenose dolphins in accredited zoological facilities; observational research, 2021",
    "note": "Observational findings do not establish causality.",
    "checked": "2026-12-09"
  },
  {
    "id": 463,
    "cat": "Captive marine mammals",
    "stat": "Enrichment timing",
    "text": "Random enrichment scheduling correlated with less group activity and fewer social interactions.",
    "source": "Miller et al. · 2021",
    "url": "https://doi.org/10.1371/journal.pone.0253732",
    "scope": "Bottlenose dolphins in accredited zoological facilities; observational research, 2021",
    "note": "Specific to the studied management conditions.",
    "checked": "2026-12-09"
  },
  {
    "id": 464,
    "cat": "Captive marine mammals",
    "stat": "Ocean enclosures",
    "text": "A 2025 review reports a study finding higher salivary cortisol in dolphins in artificial enclosures than in open sea pens.",
    "source": "An update on captive cetacean welfare · 2025",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12581915/",
    "scope": "Review of captive cetacean welfare, environmental enrichment section",
    "note": "Secondary review of a specific study; cortisol alone does not establish overall welfare.",
    "checked": "2026-12-09"
  },
  {
    "id": 465,
    "cat": "Captive marine mammals",
    "stat": "Cognitive enrichment",
    "text": "A 2025 review reports that cognitive foraging enrichment was associated with fewer stereotypic behaviors in dolphins.",
    "source": "An update on captive cetacean welfare · 2025",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12581915/",
    "scope": "Review of captive cetacean welfare, environmental enrichment section",
    "note": "Secondary review; effectiveness depends on individual and task.",
    "checked": "2026-12-09"
  },
  {
    "id": 466,
    "cat": "Greyhound racing",
    "stat": "4,385 injuries",
    "text": "Researchers recorded 4,385 injuries over 218,700 greyhound race starts.",
    "source": "Palmer et al. · 2021",
    "url": "https://doi.org/10.3389/fvets.2021.737146",
    "scope": "New Zealand racing records, September 2014–July 2020",
    "note": "Retrospective racing records; findings are population-specific and do not establish universal rates or causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 467,
    "cat": "Greyhound racing",
    "stat": "52.95%",
    "text": "Of 4,914 racing greyhounds, 2,602 experienced at least one recorded injury.",
    "source": "Palmer et al. · 2021",
    "url": "https://doi.org/10.3389/fvets.2021.737146",
    "scope": "New Zealand racing records, September 2014–July 2020",
    "note": "Retrospective racing records; findings are population-specific and do not establish universal rates or causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 468,
    "cat": "Greyhound racing",
    "stat": "3,067 injuries",
    "text": "Soft-tissue injuries accounted for 3,067 recorded racing injuries.",
    "source": "Palmer et al. · 2021",
    "url": "https://doi.org/10.3389/fvets.2021.737146",
    "scope": "New Zealand racing records, September 2014–July 2020",
    "note": "Retrospective racing records; findings are population-specific and do not establish universal rates or causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 469,
    "cat": "Greyhound racing",
    "stat": "458 fractures",
    "text": "Researchers documented 458 fractures during the study period.",
    "source": "Palmer et al. · 2021",
    "url": "https://doi.org/10.3389/fvets.2021.737146",
    "scope": "New Zealand racing records, September 2014–July 2020",
    "note": "Retrospective racing records; findings are population-specific and do not establish universal rates or causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 470,
    "cat": "Greyhound racing",
    "stat": "227 fatal outcomes",
    "text": "Of 458 fracture cases, 227 ended in death or euthanasia.",
    "source": "Palmer et al. · 2021",
    "url": "https://doi.org/10.3389/fvets.2021.737146",
    "scope": "New Zealand racing records, September 2014–July 2020",
    "note": "Retrospective racing records; findings are population-specific and do not establish universal rates or causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 471,
    "cat": "Greyhound racing",
    "stat": "662 fractures",
    "text": "Across 198,008 race starts, researchers recorded 662 fractures.",
    "source": "Gibson et al. · 2024",
    "url": "https://pubmed.ncbi.nlm.nih.gov/39364884/",
    "scope": "Western Australian greyhound racing records, 2017–2023",
    "note": "Retrospective racing records; findings are population-specific and do not establish universal rates or causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 472,
    "cat": "Greyhound racing",
    "stat": "97.1%",
    "text": "Of 662 recorded fractures, 643 involved limbs.",
    "source": "Gibson et al. · 2024",
    "url": "https://pubmed.ncbi.nlm.nih.gov/39364884/",
    "scope": "Western Australian greyhound racing records, 2017–2023",
    "note": "Retrospective racing records; findings are population-specific and do not establish universal rates or causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 473,
    "cat": "Greyhound racing",
    "stat": "2.3 times",
    "text": "A previous race injury was associated with 2.3 times the incidence of forelimb fracture (95% CI 1.4–4.3).",
    "source": "Gibson et al. · 2024",
    "url": "https://pubmed.ncbi.nlm.nih.gov/39364884/",
    "scope": "Western Australian greyhound racing records, 2017–2023",
    "note": "Retrospective racing records; findings are population-specific and do not establish universal rates or causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 474,
    "cat": "Silk production",
    "stat": "Stifling",
    "text": "Conventional silk reeling includes a step called stifling that kills pupae before cocoon storage.",
    "source": "FAO · Technical manuals",
    "url": "https://www.fao.org/4/AD095E/AD095E01.htm",
    "scope": "Documented silk manufacturing methods; historical technical publications",
    "note": "FAO technical description of silk reeling in India.",
    "checked": "2026-12-09"
  },
  {
    "id": 475,
    "cat": "Silk production",
    "stat": "30 minutes",
    "text": "The FAO silk manual describes steam stifling as killing pupae within 30 minutes.",
    "source": "FAO · Technical manuals",
    "url": "https://www.fao.org/4/x2099E/x2099e05.htm",
    "scope": "Documented silk manufacturing methods; historical technical publications",
    "note": "Technical description, not a universal duration or welfare assessment.",
    "checked": "2026-12-09"
  },
  {
    "id": 476,
    "cat": "Silk production",
    "stat": "Sun drying",
    "text": "Exposure to direct sunlight is a documented method of killing pupae and drying cocoons.",
    "source": "FAO · Technical manuals",
    "url": "https://www.fao.org/4/x2099E/x2099e05.htm",
    "scope": "Documented silk manufacturing methods; historical technical publications",
    "note": "Historical technical manual; current prevalence is not established.",
    "checked": "2026-12-09"
  },
  {
    "id": 477,
    "cat": "Silk production",
    "stat": "Hot air",
    "text": "Commercial cocoon processing includes hot-air drying as a stifling method.",
    "source": "FAO · Technical manuals",
    "url": "https://www.fao.org/4/x2099E/x2099e05.htm",
    "scope": "Documented silk manufacturing methods; historical technical publications",
    "note": "Method documented by FAO; not a global prevalence estimate.",
    "checked": "2026-12-09"
  },
  {
    "id": 478,
    "cat": "Silk production",
    "stat": "Cocoon cooking",
    "text": "Water, heat and steam soften sericin to allow silk filaments to be unwound.",
    "source": "FAO · Technical manuals",
    "url": "https://www.fao.org/4/x2099e/x2099e06.htm",
    "scope": "Documented silk manufacturing methods; historical technical publications",
    "note": "Cooking is a distinct processing step and does not necessarily kill live pupae.",
    "checked": "2026-12-09"
  },
  {
    "id": 479,
    "cat": "Silk production",
    "stat": "Pierced cocoons",
    "text": "Pierced cocoons are among the materials used to manufacture floss silk.",
    "source": "FAO · Technical manuals",
    "url": "https://www.fao.org/4/x2099e/x2099e09.htm",
    "scope": "Documented silk manufacturing methods; historical technical publications",
    "note": "Use of pierced cocoons alone does not establish animal-free or cruelty-free production.",
    "checked": "2026-12-09"
  },
  {
    "id": 480,
    "cat": "Circuses",
    "stat": "Confinement",
    "text": "A 2009 review reported that circus animals spent most of their day confined.",
    "source": "Iossa et al. · 2009",
    "url": "https://doi.org/10.1017/S0962728600000270",
    "scope": "Historical review of non-domesticated animals in travelling circuses",
    "note": "Direct circus data were limited; some welfare implications were inferred from zoo research. Not a universal current estimate.",
    "checked": "2026-12-09"
  },
  {
    "id": 481,
    "cat": "Circuses",
    "stat": "1–9%",
    "text": "In the circus studies reviewed in 2009, training and performances occupied approximately 1–9% of the day.",
    "source": "Iossa et al. · 2009",
    "url": "https://doi.org/10.1017/S0962728600000270",
    "scope": "Historical review of non-domesticated animals in travelling circuses",
    "note": "Direct circus data were limited; some welfare implications were inferred from zoo research. Not a universal current estimate.",
    "checked": "2026-12-09"
  },
  {
    "id": 482,
    "cat": "Circuses",
    "stat": "Space",
    "text": "Circus exercise pens described in the 2009 review were smaller than minimum outdoor zoo enclosure standards.",
    "source": "Iossa et al. · 2009",
    "url": "https://doi.org/10.1017/S0962728600000270",
    "scope": "Historical review of non-domesticated animals in travelling circuses",
    "note": "Direct circus data were limited; some welfare implications were inferred from zoo research. Not a universal current estimate.",
    "checked": "2026-12-09"
  },
  {
    "id": 483,
    "cat": "Circuses",
    "stat": "Repetitive behavior",
    "text": "The review documented repetitive abnormal behavior, particularly during restraint or confinement in transport wagons.",
    "source": "Iossa et al. · 2009",
    "url": "https://doi.org/10.1017/S0962728600000270",
    "scope": "Historical review of non-domesticated animals in travelling circuses",
    "note": "Direct circus data were limited; some welfare implications were inferred from zoo research. Not a universal current estimate.",
    "checked": "2026-12-09"
  },
  {
    "id": 484,
    "cat": "Circuses",
    "stat": "Travel stress",
    "text": "Frequent circus travel exposes animals to handling, noise, vehicle motion and restricted movement.",
    "source": "Iossa et al. · 2009",
    "url": "https://doi.org/10.1017/S0962728600000270",
    "scope": "Historical review of non-domesticated animals in travelling circuses",
    "note": "Direct circus data were limited; some welfare implications were inferred from zoo research. Not a universal current estimate.",
    "checked": "2026-12-09"
  },
  {
    "id": 485,
    "cat": "Circuses",
    "stat": "Enrichment",
    "text": "The review identified practical constraints on providing space, enrichment and appropriate social housing in travelling circuses.",
    "source": "Iossa et al. · 2009",
    "url": "https://doi.org/10.1017/S0962728600000270",
    "scope": "Historical review of non-domesticated animals in travelling circuses",
    "note": "Direct circus data were limited; some welfare implications were inferred from zoo research. Not a universal current estimate.",
    "checked": "2026-12-09"
  },
  {
    "id": 486,
    "cat": "Food security",
    "stat": "55%",
    "text": "In the study, 55% of crop calories were allocated directly to human food.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 487,
    "cat": "Food security",
    "stat": "36%",
    "text": "Animal feed accounted for 36% of crop calories in the study.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 488,
    "cat": "Food security",
    "stat": "9%",
    "text": "Industrial uses including biofuels accounted for 9% of crop calories.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 489,
    "cat": "Food security",
    "stat": "53%",
    "text": "Animal feed accounted for 53% of crop protein production.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 490,
    "cat": "Food security",
    "stat": "12%",
    "text": "About 12% of crop feed calories were recovered as animal foods.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 491,
    "cat": "Food security",
    "stat": "70%",
    "text": "Redirecting crops from feed and industrial uses to human food could increase available calories by about 70% in the model.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 492,
    "cat": "Food security",
    "stat": "4 billion",
    "text": "The modeled additional calories could theoretically support about four billion people at 2,700 kcal per day.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 493,
    "cat": "Food security",
    "stat": "40%",
    "text": "Estimated crop feed calorie conversion for dairy was 40%.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 494,
    "cat": "Food security",
    "stat": "22%",
    "text": "Estimated crop feed calorie conversion for eggs was 22%.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 495,
    "cat": "Food security",
    "stat": "12%",
    "text": "Estimated crop feed calorie conversion for chicken was 12%.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 496,
    "cat": "Food security",
    "stat": "10%",
    "text": "Estimated crop feed calorie conversion for pork was 10%.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 497,
    "cat": "Food security",
    "stat": "3%",
    "text": "Estimated crop feed calorie conversion for beef was 3%.",
    "source": "Cassidy et al. · 2013",
    "url": "https://doi.org/10.1088/1748-9326/8/3/034015",
    "scope": "Historical global analysis of 41 crops; sections 3.1–3.3 and table 1",
    "note": "Historical crop-based estimate, not a current universal rate. Model excludes non-crop feed resources; calorie availability alone does not establish nutritional adequacy or access to food.",
    "checked": "2026-12-09"
  },
  {
    "id": 498,
    "cat": "Hydroponics",
    "stat": "41 kg/m²/year",
    "text": "Modeled hydroponic lettuce yield was 41 kg per square meter annually.",
    "source": "Barbosa et al. · 2015",
    "url": "https://doi.org/10.3390/ijerph120606879",
    "scope": "Lettuce production in Yuma, Arizona; 2015 study, results and Table 1",
    "note": "Hydroponic estimates were modeled using engineering equations; conventional estimates used agricultural data. Not universal across crops or systems. Nutrient sourcing was not assessed for vegan suitability.",
    "checked": "2026-12-09"
  },
  {
    "id": 499,
    "cat": "Hydroponics",
    "stat": "3.9 kg/m²/year",
    "text": "Conventional lettuce yield was estimated at 3.9 kg per square meter annually.",
    "source": "Barbosa et al. · 2015",
    "url": "https://doi.org/10.3390/ijerph120606879",
    "scope": "Lettuce production in Yuma, Arizona; 2015 study, results and Table 1",
    "note": "Hydroponic estimates were modeled using engineering equations; conventional estimates used agricultural data. Not universal across crops or systems. Nutrient sourcing was not assessed for vegan suitability.",
    "checked": "2026-12-09"
  },
  {
    "id": 500,
    "cat": "Hydroponics",
    "stat": "20 L/kg",
    "text": "Modeled hydroponic lettuce water demand was 20 liters per kilogram.",
    "source": "Barbosa et al. · 2015",
    "url": "https://doi.org/10.3390/ijerph120606879",
    "scope": "Lettuce production in Yuma, Arizona; 2015 study, results and Table 1",
    "note": "Hydroponic estimates were modeled using engineering equations; conventional estimates used agricultural data. Not universal across crops or systems. Nutrient sourcing was not assessed for vegan suitability.",
    "checked": "2026-12-09"
  },
  {
    "id": 501,
    "cat": "Hydroponics",
    "stat": "250 L/kg",
    "text": "Conventional lettuce water demand was estimated at 250 liters per kilogram.",
    "source": "Barbosa et al. · 2015",
    "url": "https://doi.org/10.3390/ijerph120606879",
    "scope": "Lettuce production in Yuma, Arizona; 2015 study, results and Table 1",
    "note": "Hydroponic estimates were modeled using engineering equations; conventional estimates used agricultural data. Not universal across crops or systems. Nutrient sourcing was not assessed for vegan suitability.",
    "checked": "2026-12-09"
  },
  {
    "id": 502,
    "cat": "Hydroponics",
    "stat": "11×",
    "text": "Modeled hydroponic lettuce yield per area was about eleven times conventional yield.",
    "source": "Barbosa et al. · 2015",
    "url": "https://doi.org/10.3390/ijerph120606879",
    "scope": "Lettuce production in Yuma, Arizona; 2015 study, results and Table 1",
    "note": "Hydroponic estimates were modeled using engineering equations; conventional estimates used agricultural data. Not universal across crops or systems. Nutrient sourcing was not assessed for vegan suitability.",
    "checked": "2026-12-09"
  },
  {
    "id": 503,
    "cat": "Hydroponics",
    "stat": "82×",
    "text": "Modeled hydroponic lettuce energy demand per kilogram was about 82 times conventional demand.",
    "source": "Barbosa et al. · 2015",
    "url": "https://doi.org/10.3390/ijerph120606879",
    "scope": "Lettuce production in Yuma, Arizona; 2015 study, results and Table 1",
    "note": "Hydroponic estimates were modeled using engineering equations; conventional estimates used agricultural data. Not universal across crops or systems. Nutrient sourcing was not assessed for vegan suitability.",
    "checked": "2026-12-09"
  },
  {
    "id": 504,
    "cat": "Hydroponics",
    "stat": "74,000 kJ/kg",
    "text": "Heating and cooling dominated modeled hydroponic lettuce energy demand at 74,000 kJ per kilogram.",
    "source": "Barbosa et al. · 2015",
    "url": "https://doi.org/10.3390/ijerph120606879",
    "scope": "Lettuce production in Yuma, Arizona; 2015 study, results and Table 1",
    "note": "Hydroponic estimates were modeled using engineering equations; conventional estimates used agricultural data. Not universal across crops or systems. Nutrient sourcing was not assessed for vegan suitability.",
    "checked": "2026-12-09"
  },
  {
    "id": 505,
    "cat": "Hydroponics",
    "stat": "92% less water",
    "text": "Calculated from the study estimates of 20 versus 250 liters per kilogram, hydroponic lettuce used 92% less water per kilogram.",
    "source": "Barbosa et al. · 2015",
    "url": "https://doi.org/10.3390/ijerph120606879",
    "scope": "Lettuce production in Yuma, Arizona; 2015 study, results and Table 1",
    "note": "Hydroponic estimates were modeled using engineering equations; conventional estimates used agricultural data. Not universal across crops or systems. Nutrient sourcing was not assessed for vegan suitability.",
    "checked": "2026-12-09"
  },
  {
    "id": 506,
    "cat": "Agricultural diversification",
    "stat": "+14%",
    "text": "A 2021 synthesis reported a median improvement of 14% in crop production with crop diversification.",
    "source": "Beillouin et al. · 2021",
    "url": "https://doi.org/10.1111/gcb.15747",
    "scope": "95 meta-analyses; 120 crop species; 85 countries",
    "note": "Median effect across reviewed research; outcomes vary and systems were not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 507,
    "cat": "Agricultural diversification",
    "stat": "+24%",
    "text": "A 2021 synthesis reported a median improvement of 24% in biodiversity with crop diversification.",
    "source": "Beillouin et al. · 2021",
    "url": "https://doi.org/10.1111/gcb.15747",
    "scope": "95 meta-analyses; 120 crop species; 85 countries",
    "note": "Median effect across reviewed research; outcomes vary and systems were not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 508,
    "cat": "Agricultural diversification",
    "stat": "+51%",
    "text": "A 2021 synthesis reported a median improvement of 51% in water quality with crop diversification.",
    "source": "Beillouin et al. · 2021",
    "url": "https://doi.org/10.1111/gcb.15747",
    "scope": "95 meta-analyses; 120 crop species; 85 countries",
    "note": "Median effect across reviewed research; outcomes vary and systems were not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 509,
    "cat": "Agricultural diversification",
    "stat": "+63%",
    "text": "A 2021 synthesis reported a median improvement of 63% in pest and disease control with crop diversification.",
    "source": "Beillouin et al. · 2021",
    "url": "https://doi.org/10.1111/gcb.15747",
    "scope": "95 meta-analyses; 120 crop species; 85 countries",
    "note": "Median effect across reviewed research; outcomes vary and systems were not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 510,
    "cat": "Agricultural diversification",
    "stat": "+11%",
    "text": "A 2021 synthesis reported a median improvement of 11% in soil quality with crop diversification.",
    "source": "Beillouin et al. · 2021",
    "url": "https://doi.org/10.1111/gcb.15747",
    "scope": "95 meta-analyses; 120 crop species; 85 countries",
    "note": "Median effect across reviewed research; outcomes vary and systems were not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 511,
    "cat": "Agricultural diversification",
    "stat": "Pollination",
    "text": "Agricultural diversification improved pollination overall.",
    "source": "Tamburini et al. · 2020",
    "url": "https://doi.org/10.1126/sciadv.aba1715",
    "scope": "Second-order meta-analysis of 69 meta-analyses; 5,160 original studies",
    "note": "Pooled finding; individual outcomes vary. Not a study exclusively of veganic farming.",
    "checked": "2026-12-09"
  },
  {
    "id": 512,
    "cat": "Agricultural diversification",
    "stat": "Nutrient cycling",
    "text": "Diversified cropping practices improved nutrient cycling overall.",
    "source": "Tamburini et al. · 2020",
    "url": "https://doi.org/10.1126/sciadv.aba1715",
    "scope": "Second-order meta-analysis of 69 meta-analyses; 5,160 original studies",
    "note": "Pooled finding; individual outcomes vary. Not a study exclusively of veganic farming.",
    "checked": "2026-12-09"
  },
  {
    "id": 513,
    "cat": "Agricultural diversification",
    "stat": "Crop yield",
    "text": "Agricultural diversification had no statistically significant overall effect on crop yield.",
    "source": "Tamburini et al. · 2020",
    "url": "https://doi.org/10.1126/sciadv.aba1715",
    "scope": "Second-order meta-analysis of 69 meta-analyses; 5,160 original studies",
    "note": "Pooled finding; individual outcomes vary. Not a study exclusively of veganic farming.",
    "checked": "2026-12-09"
  },
  {
    "id": 514,
    "cat": "Agricultural diversification",
    "stat": "Water regulation",
    "text": "Diversification improved water regulation overall.",
    "source": "Tamburini et al. · 2020",
    "url": "https://doi.org/10.1126/sciadv.aba1715",
    "scope": "Second-order meta-analysis of 69 meta-analyses; 5,160 original studies",
    "note": "Pooled finding; individual outcomes vary. Not a study exclusively of veganic farming.",
    "checked": "2026-12-09"
  },
  {
    "id": 515,
    "cat": "Cover crops",
    "stat": "56% less nitrate leaching",
    "text": "Non-legume cover crops reduced nitrate leaching by 56% on average compared with no cover crop.",
    "source": "Thapa et al. · 2018",
    "url": "https://doi.org/10.2134/jeq2018.03.0107",
    "scope": "Meta-analysis of 238 observations from 28 studies",
    "note": "95% confidence interval: 43–66% reduction. Research was not exclusively on veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 516,
    "cat": "Cover crops",
    "stat": "45% reduction",
    "text": "Mixed legume and non-legume cover crops reduced nitrate leaching by 45% in a sensitivity analysis.",
    "source": "Thapa et al. · 2018",
    "url": "https://doi.org/10.2134/jeq2018.03.0107",
    "scope": "Meta-analysis of 238 observations from 28 studies",
    "note": "Result after excluding one study; not significant in the initial analysis. Research was not exclusively on veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 517,
    "cat": "Cover crops",
    "stat": "10% reduction",
    "text": "Legume cover crops reduced nitrate leaching by 10% in a sensitivity analysis.",
    "source": "Thapa et al. · 2018",
    "url": "https://doi.org/10.2134/jeq2018.03.0107",
    "scope": "Meta-analysis of 238 observations from 28 studies",
    "note": "Result after excluding one study; not significant in the initial analysis. Research was not exclusively on veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 518,
    "cat": "Cover crops",
    "stat": "Planting timing",
    "text": "Earlier autumn planting was associated with greater nitrate retention by non-legume cover crops.",
    "source": "Thapa et al. · 2018",
    "url": "https://doi.org/10.2134/jeq2018.03.0107",
    "scope": "Meta-analysis of 238 observations from 28 studies",
    "note": "Effect varies with climate and management. Research was not exclusively on veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 519,
    "cat": "Cover crops",
    "stat": "Crop yields",
    "text": "The analysis found no significant overall effect of cover crops on subsequent crop yields.",
    "source": "Thapa et al. · 2018",
    "url": "https://doi.org/10.2134/jeq2018.03.0107",
    "scope": "Meta-analysis of 238 observations from 28 studies",
    "note": "Not a guarantee of unchanged yield on individual farms. Research was not exclusively on veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 520,
    "cat": "Cover crops",
    "stat": "69% reduction",
    "text": "Cover crops reduced nitrate leaching by 69% compared with fallow soil.",
    "source": "Nouri et al. · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35583665/",
    "scope": "Global meta-analysis of 41 articles",
    "note": "Pooled estimate across diverse farming systems. Research was not exclusively on veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 521,
    "cat": "Cover crops",
    "stat": "75% reduction",
    "text": "Brassicaceae cover crops reduced nitrate leaching by 75%.",
    "source": "Nouri et al. · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35583665/",
    "scope": "Global meta-analysis of 41 articles",
    "note": "Pooled family-level estimate. Research was not exclusively on veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 522,
    "cat": "Cover crops",
    "stat": "52% reduction",
    "text": "Poaceae cover crops reduced nitrate leaching by 52%.",
    "source": "Nouri et al. · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35583665/",
    "scope": "Global meta-analysis of 41 articles",
    "note": "Pooled family-level estimate. Research was not exclusively on veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 523,
    "cat": "Cover crops",
    "stat": "Water drainage",
    "text": "The analysis found no significant overall effect of cover crops on water drainage.",
    "source": "Nouri et al. · 2022",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35583665/",
    "scope": "Global meta-analysis of 41 articles",
    "note": "Not evidence that drainage is unchanged in every setting. Research was not exclusively on veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 524,
    "cat": "Biological nitrogen fixation",
    "stat": "35.5 million tonnes",
    "text": "Grain legumes fixed an estimated 35.5 million tonnes of nitrogen globally in 2018.",
    "source": "Herridge et al. · 2022",
    "url": "https://doi.org/10.1007/s11104-021-05166-7",
    "scope": "Global estimates for 2018",
    "note": "Estimated crop nitrogen fixation, not net soil nitrogen gain or exclusively veganic production.",
    "checked": "2026-12-09"
  },
  {
    "id": 525,
    "cat": "Biological nitrogen fixation",
    "stat": "25 million tonnes",
    "text": "Soybeans accounted for an estimated 25 million tonnes of fixed nitrogen in 2018.",
    "source": "Herridge et al. · 2022",
    "url": "https://doi.org/10.1007/s11104-021-05166-7",
    "scope": "Global estimates for 2018",
    "note": "Estimated crop nitrogen fixation, not net soil nitrogen gain or exclusively veganic production.",
    "checked": "2026-12-09"
  },
  {
    "id": 526,
    "cat": "Biological nitrogen fixation",
    "stat": "7.2 million tonnes",
    "text": "Pulses fixed an estimated 7.2 million tonnes of nitrogen globally in 2018.",
    "source": "Herridge et al. · 2022",
    "url": "https://doi.org/10.1007/s11104-021-05166-7",
    "scope": "Global estimates for 2018",
    "note": "Estimated crop nitrogen fixation, not net soil nitrogen gain or exclusively veganic production.",
    "checked": "2026-12-09"
  },
  {
    "id": 527,
    "cat": "Biological nitrogen fixation",
    "stat": "3.3 million tonnes",
    "text": "Groundnuts fixed an estimated 3.3 million tonnes of nitrogen globally in 2018.",
    "source": "Herridge et al. · 2022",
    "url": "https://doi.org/10.1007/s11104-021-05166-7",
    "scope": "Global estimates for 2018",
    "note": "Estimated crop nitrogen fixation, not net soil nitrogen gain or exclusively veganic production.",
    "checked": "2026-12-09"
  },
  {
    "id": 528,
    "cat": "Biological nitrogen fixation",
    "stat": "74%",
    "text": "Pigeonpea, faba bean and lupin obtained an average 74% of their nitrogen from atmospheric fixation.",
    "source": "Peoples et al. · 2021",
    "url": "https://doi.org/10.1007/s11104-021-05167-6",
    "scope": "Review of 5,374 observations",
    "note": "Group averages vary with crop and growing conditions; not net soil nitrogen gain.",
    "checked": "2026-12-09"
  },
  {
    "id": 529,
    "cat": "Biological nitrogen fixation",
    "stat": "62%",
    "text": "A group including lentils, chickpeas and field peas obtained an average 62% of their nitrogen from atmospheric fixation.",
    "source": "Peoples et al. · 2021",
    "url": "https://doi.org/10.1007/s11104-021-05167-6",
    "scope": "Review of 5,374 observations",
    "note": "Group averages vary with crop and growing conditions; not net soil nitrogen gain.",
    "checked": "2026-12-09"
  },
  {
    "id": 530,
    "cat": "Biological nitrogen fixation",
    "stat": "38%",
    "text": "Common beans obtained an average 38% of their nitrogen from atmospheric fixation.",
    "source": "Peoples et al. · 2021",
    "url": "https://doi.org/10.1007/s11104-021-05167-6",
    "scope": "Review of 5,374 observations",
    "note": "Group averages vary with crop and growing conditions; not net soil nitrogen gain.",
    "checked": "2026-12-09"
  },
  {
    "id": 531,
    "cat": "Biological nitrogen fixation",
    "stat": "80–150 kg N/ha",
    "text": "Legume green manures and cover crops frequently fixed 80–150 kg of shoot nitrogen per hectare per crop or year across studied environments.",
    "source": "Biological nitrogen fixation review · 2022",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9133800/",
    "scope": "Review of cereal-based cropping systems",
    "note": "Reported ranges from prior studies; not guaranteed outcomes or exclusively veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 532,
    "cat": "Biological nitrogen fixation",
    "stat": "60–85%",
    "text": "Legume green manures and cover crops can obtain 60–85% of their nitrogen from atmospheric fixation, according to reviewed data.",
    "source": "Biological nitrogen fixation review · 2022",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9133800/",
    "scope": "Review of cereal-based cropping systems",
    "note": "Reported ranges from prior studies; not guaranteed outcomes or exclusively veganic farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 533,
    "cat": "Veganic agriculture",
    "stat": "Plant-only inputs",
    "text": "The experimental vegan farm rotation excluded livestock-derived inputs throughout production.",
    "source": "Möller et al. · Organic Agriculture · 2026",
    "url": "https://doi.org/10.1007/s13165-026-00545-9",
    "scope": "First six-year rotation of a field experiment in Hesse, Germany",
    "note": "Experimental design, not a certification of commercial farms.",
    "checked": "2026-12-09"
  },
  {
    "id": 534,
    "cat": "Veganic agriculture",
    "stat": "3 strategies",
    "text": "The vegan farm experiment tested compost, silage and transferred clover-grass mulch as plant-based fertility strategies.",
    "source": "Möller et al. · Organic Agriculture · 2026",
    "url": "https://doi.org/10.1007/s13165-026-00545-9",
    "scope": "First six-year rotation of a field experiment in Hesse, Germany",
    "note": "Treatments also differed in purchased inputs.",
    "checked": "2026-12-09"
  },
  {
    "id": 535,
    "cat": "Veganic agriculture",
    "stat": "Tofu residues",
    "text": "Purchased plant fertilizers in the mulch treatment included tofu production residues and plant pellets.",
    "source": "Möller et al. · Organic Agriculture · 2026",
    "url": "https://doi.org/10.1007/s13165-026-00545-9",
    "scope": "First six-year rotation of a field experiment in Hesse, Germany",
    "note": "Examples of inputs tested, not universal recommendations.",
    "checked": "2026-12-09"
  },
  {
    "id": 536,
    "cat": "Veganic agriculture",
    "stat": "Soil carbon",
    "text": "The vegan farm compost treatment showed a marked increase in soil organic carbon over the first rotation.",
    "source": "Möller et al. · Organic Agriculture · 2026",
    "url": "https://doi.org/10.1007/s13165-026-00545-9",
    "scope": "First six-year rotation of a field experiment in Hesse, Germany",
    "note": "Early results at a fertile German site.",
    "checked": "2026-12-09"
  },
  {
    "id": 537,
    "cat": "Veganic agriculture",
    "stat": "P and K",
    "text": "Stockless systems showed phosphorus and potassium deficits unless offset by external organic fertilizers.",
    "source": "Möller et al. · Organic Agriculture · 2026",
    "url": "https://doi.org/10.1007/s13165-026-00545-9",
    "scope": "First six-year rotation of a field experiment in Hesse, Germany",
    "note": "Stockless is not necessarily vegan; nutrient budgets depend on inputs and harvest.",
    "checked": "2026-12-09"
  },
  {
    "id": 538,
    "cat": "Veganic agriculture",
    "stat": "Yield trade-off",
    "text": "The mixed farm system achieved higher average dry-matter yields than the three stockless systems over the first rotation.",
    "source": "Möller et al. · Organic Agriculture · 2026",
    "url": "https://doi.org/10.1007/s13165-026-00545-9",
    "scope": "First six-year rotation of a field experiment in Hesse, Germany",
    "note": "Different crop rotations; dry matter is not equivalent to human-edible food output.",
    "checked": "2026-12-09"
  },
  {
    "id": 539,
    "cat": "Veganic agriculture",
    "stat": "Nitrogen balance",
    "text": "The vegan farm green-waste compost treatment was among the treatments without a negative calculated nitrogen balance.",
    "source": "Möller et al. · Organic Agriculture · 2026",
    "url": "https://doi.org/10.1007/s13165-026-00545-9",
    "scope": "First six-year rotation of a field experiment in Hesse, Germany",
    "note": "First rotation only; calculated balance is not a direct measure of all losses.",
    "checked": "2026-12-09"
  },
  {
    "id": 540,
    "cat": "Veganic agriculture",
    "stat": "2020–2022",
    "text": "Crop yields and soil organic carbon were positively correlated in the vegan farm system in 2020, 2021 and 2022.",
    "source": "Möller et al. · Organic Agriculture · 2026",
    "url": "https://doi.org/10.1007/s13165-026-00545-9",
    "scope": "First six-year rotation of a field experiment in Hesse, Germany",
    "note": "Statistically significant associations do not establish causality.",
    "checked": "2026-12-09"
  },
  {
    "id": 541,
    "cat": "Agroforestry",
    "stat": "Soil fertility",
    "text": "Agroforestry improved soil fertility and nutrient cycling in the pooled analysis.",
    "source": "Torralba et al. · 2016",
    "url": "https://doi.org/10.1016/j.agee.2016.06.002",
    "scope": "European meta-analysis of 53 publications and 365 comparisons",
    "note": "Results vary by comparator and local conditions; systems studied were not exclusively veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 542,
    "cat": "Agroforestry",
    "stat": "Erosion",
    "text": "Tree-and-crop systems improved erosion control.",
    "source": "Torralba et al. · 2016",
    "url": "https://doi.org/10.1016/j.agee.2016.06.002",
    "scope": "European meta-analysis of 53 publications and 365 comparisons",
    "note": "Results vary by comparator and local conditions; systems studied were not exclusively veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 543,
    "cat": "Agroforestry",
    "stat": "Biomass",
    "text": "Agroforestry had a negative pooled effect on biomass production.",
    "source": "Torralba et al. · 2016",
    "url": "https://doi.org/10.1016/j.agee.2016.06.002",
    "scope": "European meta-analysis of 53 publications and 365 comparisons",
    "note": "Results vary by comparator and local conditions; systems studied were not exclusively veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 544,
    "cat": "Agroforestry",
    "stat": "Food production",
    "text": "The pooled food production effect was not statistically significant.",
    "source": "Torralba et al. · 2016",
    "url": "https://doi.org/10.1016/j.agee.2016.06.002",
    "scope": "European meta-analysis of 53 publications and 365 comparisons",
    "note": "Results vary by comparator and local conditions; systems studied were not exclusively veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 545,
    "cat": "Agroforestry",
    "stat": "60%",
    "text": "Tree-and-crop systems had 60% higher biodiversity than cropland in the analysis.",
    "source": "Mupepele et al. · 2021",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8541809/",
    "scope": "European meta-analysis of 50 articles, data from 1984–2019",
    "note": "Results vary by comparator and local conditions; systems studied were not exclusively veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 546,
    "cat": "Agroforestry",
    "stat": "Birds",
    "text": "Bird diversity increased in the agroforestry subgroup analysis.",
    "source": "Mupepele et al. · 2021",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8541809/",
    "scope": "European meta-analysis of 50 articles, data from 1984–2019",
    "note": "Results vary by comparator and local conditions; systems studied were not exclusively veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 547,
    "cat": "Agroforestry",
    "stat": "Arthropods",
    "text": "Arthropod diversity increased in the agroforestry subgroup analysis.",
    "source": "Mupepele et al. · 2021",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8541809/",
    "scope": "European meta-analysis of 50 articles, data from 1984–2019",
    "note": "Results vary by comparator and local conditions; systems studied were not exclusively veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 548,
    "cat": "Agroforestry",
    "stat": "Mixed evidence",
    "text": "The analysis found no overall biodiversity benefit across all agroforestry systems.",
    "source": "Mupepele et al. · 2021",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8541809/",
    "scope": "European meta-analysis of 50 articles, data from 1984–2019",
    "note": "Results vary by comparator and local conditions; systems studied were not exclusively veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 549,
    "cat": "Vertical farming",
    "stat": "1.0 kg CO₂e/kg",
    "text": "Vertical lettuce production with renewable electricity and heat recovery had a modeled footprint of 1.0 kg CO₂e per kg of lettuce.",
    "source": "Joensuu et al. · 2024",
    "url": "https://doi.org/10.1007/s11367-024-02343-5",
    "scope": "Finnish lettuce life-cycle assessment; one vertical farm and average greenhouse data; modeled scenarios",
    "note": "Results depend on crop, location, energy supply and system boundaries; production is not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 550,
    "cat": "Vertical farming",
    "stat": "2.5 kg CO₂e/kg",
    "text": "Without heat recovery and using average electricity, the modeled vertical lettuce footprint was 2.5 kg CO₂e per kg.",
    "source": "Joensuu et al. · 2024",
    "url": "https://doi.org/10.1007/s11367-024-02343-5",
    "scope": "Finnish lettuce life-cycle assessment; one vertical farm and average greenhouse data; modeled scenarios",
    "note": "Results depend on crop, location, energy supply and system boundaries; production is not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 551,
    "cat": "Vertical farming",
    "stat": "3.3 kg CO₂e/kg",
    "text": "Greenhouse lettuce using average energy had a modeled footprint of 3.3 kg CO₂e per kg.",
    "source": "Joensuu et al. · 2024",
    "url": "https://doi.org/10.1007/s11367-024-02343-5",
    "scope": "Finnish lettuce life-cycle assessment; one vertical farm and average greenhouse data; modeled scenarios",
    "note": "Results depend on crop, location, energy supply and system boundaries; production is not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 552,
    "cat": "Vertical farming",
    "stat": "2.0 kg CO₂e/kg",
    "text": "Greenhouse lettuce using renewable energy had a modeled footprint of 2.0 kg CO₂e per kg.",
    "source": "Joensuu et al. · 2024",
    "url": "https://doi.org/10.1007/s11367-024-02343-5",
    "scope": "Finnish lettuce life-cycle assessment; one vertical farm and average greenhouse data; modeled scenarios",
    "note": "Results depend on crop, location, energy supply and system boundaries; production is not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 553,
    "cat": "Vertical farming",
    "stat": "0.5–2.8%",
    "text": "Direct site land occupation accounted for 0.5–2.8% of the modeled total land-use impact of vertical lettuce production.",
    "source": "Joensuu et al. · 2024",
    "url": "https://doi.org/10.1007/s11367-024-02343-5",
    "scope": "Finnish lettuce life-cycle assessment; one vertical farm and average greenhouse data; modeled scenarios",
    "note": "Results depend on crop, location, energy supply and system boundaries; production is not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 554,
    "cat": "Vertical farming",
    "stat": "1.4–3.0%",
    "text": "Onsite irrigation represented 1.4–3.0% of the modeled water scarcity impact of vertical lettuce production.",
    "source": "Joensuu et al. · 2024",
    "url": "https://doi.org/10.1007/s11367-024-02343-5",
    "scope": "Finnish lettuce life-cycle assessment; one vertical farm and average greenhouse data; modeled scenarios",
    "note": "Results depend on crop, location, energy supply and system boundaries; production is not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 555,
    "cat": "Vertical farming",
    "stat": "Yield",
    "text": "Controlled-environment production had higher yields than field production in the reviewed evidence.",
    "source": "Verteramo Chiu et al. · 2024",
    "url": "https://doi.org/10.1016/j.jclepro.2024.143142",
    "scope": "Meta-analysis of controlled-environment and field production of tomatoes, lettuce and strawberries",
    "note": "Results depend on crop, location, energy supply and system boundaries; production is not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 556,
    "cat": "Vertical farming",
    "stat": "Energy trade-off",
    "text": "Controlled-environment systems had higher energy use and global warming potential in the reviewed evidence.",
    "source": "Verteramo Chiu et al. · 2024",
    "url": "https://doi.org/10.1016/j.jclepro.2024.143142",
    "scope": "Meta-analysis of controlled-environment and field production of tomatoes, lettuce and strawberries",
    "note": "Results depend on crop, location, energy supply and system boundaries; production is not necessarily veganic.",
    "checked": "2026-12-09"
  },
  {
    "id": 557,
    "cat": "Permaculture",
    "stat": "27%",
    "text": "Soil carbon stocks in the upper 30 cm were 27% higher at the studied permaculture sites.",
    "source": "Reiff et al. · 2024",
    "url": "https://doi.org/10.1038/s43247-024-01405-8",
    "scope": "Nine permaculture sites in Germany and Luxembourg compared with local control fields, 2019–2021.",
    "note": "Observational comparison; some sites integrated livestock. Not evidence specific to veganic farming or proof of causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 558,
    "cat": "Permaculture",
    "stat": "71%",
    "text": "Soil organic carbon concentration was 71% higher at permaculture sites.",
    "source": "Reiff et al. · 2024",
    "url": "https://doi.org/10.1038/s43247-024-01405-8",
    "scope": "Nine permaculture sites in Germany and Luxembourg compared with local control fields, 2019–2021.",
    "note": "Observational comparison; some sites integrated livestock. Not evidence specific to veganic farming or proof of causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 559,
    "cat": "Permaculture",
    "stat": "63%",
    "text": "Total soil nitrogen concentration was 63% higher at permaculture sites.",
    "source": "Reiff et al. · 2024",
    "url": "https://doi.org/10.1038/s43247-024-01405-8",
    "scope": "Nine permaculture sites in Germany and Luxembourg compared with local control fields, 2019–2021.",
    "note": "Observational comparison; some sites integrated livestock. Not evidence specific to veganic farming or proof of causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 560,
    "cat": "Permaculture",
    "stat": "20%",
    "text": "Soil bulk density at 10–30 cm depth was 20% lower at permaculture sites.",
    "source": "Reiff et al. · 2024",
    "url": "https://doi.org/10.1038/s43247-024-01405-8",
    "scope": "Nine permaculture sites in Germany and Luxembourg compared with local control fields, 2019–2021.",
    "note": "Observational comparison; some sites integrated livestock. Not evidence specific to veganic farming or proof of causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 561,
    "cat": "Permaculture",
    "stat": "201%",
    "text": "Earthworm abundance was 201% higher at permaculture sites.",
    "source": "Reiff et al. · 2024",
    "url": "https://doi.org/10.1038/s43247-024-01405-8",
    "scope": "Nine permaculture sites in Germany and Luxembourg compared with local control fields, 2019–2021.",
    "note": "Observational comparison; some sites integrated livestock. Not evidence specific to veganic farming or proof of causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 562,
    "cat": "Permaculture",
    "stat": "457%",
    "text": "Vascular plant species richness was 457% higher at permaculture sites.",
    "source": "Reiff et al. · 2024",
    "url": "https://doi.org/10.1038/s43247-024-01405-8",
    "scope": "Nine permaculture sites in Germany and Luxembourg compared with local control fields, 2019–2021.",
    "note": "Observational comparison; some sites integrated livestock. Not evidence specific to veganic farming or proof of causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 563,
    "cat": "Permaculture",
    "stat": "197%",
    "text": "Bird species richness was 197% higher at permaculture sites.",
    "source": "Reiff et al. · 2024",
    "url": "https://doi.org/10.1038/s43247-024-01405-8",
    "scope": "Nine permaculture sites in Germany and Luxembourg compared with local control fields, 2019–2021.",
    "note": "Observational comparison; some sites integrated livestock. Not evidence specific to veganic farming or proof of causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 564,
    "cat": "Permaculture",
    "stat": "No significant difference",
    "text": "Soil pH did not differ significantly between permaculture and control fields.",
    "source": "Reiff et al. · 2024",
    "url": "https://doi.org/10.1038/s43247-024-01405-8",
    "scope": "Nine permaculture sites in Germany and Luxembourg compared with local control fields, 2019–2021.",
    "note": "Observational comparison; some sites integrated livestock. Not evidence specific to veganic farming or proof of causation.",
    "checked": "2026-12-09"
  },
  {
    "id": 565,
    "cat": "Leather alternatives",
    "stat": "7.8 MPa",
    "text": "Untreated fungal mycelium sheets reached a tensile strength of 7.8 MPa.",
    "source": "d’Errico et al. · 2024",
    "url": "https://doi.org/10.1016/j.heliyon.2024.e36263",
    "scope": "Experimental fungal material samples; specific processing conditions",
    "note": "Laboratory material performance; not proof of commercial durability, biodegradability or entirely animal-free inputs.",
    "checked": "2026-12-09"
  },
  {
    "id": 566,
    "cat": "Leather alternatives",
    "stat": "11.1 MPa",
    "text": "Treatment with 0.1% glutaraldehyde increased tensile strength to 11.1 MPa.",
    "source": "d’Errico et al. · 2024",
    "url": "https://doi.org/10.1016/j.heliyon.2024.e36263",
    "scope": "Experimental fungal material samples; specific processing conditions",
    "note": "Laboratory material performance; not proof of commercial durability, biodegradability or entirely animal-free inputs.",
    "checked": "2026-12-09"
  },
  {
    "id": 567,
    "cat": "Leather alternatives",
    "stat": "14.6%",
    "text": "The treated sheets stretched 14.6% before breaking, below the cited leather target of over 30%.",
    "source": "d’Errico et al. · 2024",
    "url": "https://doi.org/10.1016/j.heliyon.2024.e36263",
    "scope": "Experimental fungal material samples; specific processing conditions",
    "note": "Laboratory material performance; not proof of commercial durability, biodegradability or entirely animal-free inputs.",
    "checked": "2026-12-09"
  },
  {
    "id": 568,
    "cat": "Leather alternatives",
    "stat": "Water absorption",
    "text": "Cross-linking reduced water absorption but did not improve thermal stability.",
    "source": "d’Errico et al. · 2024",
    "url": "https://doi.org/10.1016/j.heliyon.2024.e36263",
    "scope": "Experimental fungal material samples; specific processing conditions",
    "note": "Laboratory material performance; not proof of commercial durability, biodegradability or entirely animal-free inputs.",
    "checked": "2026-12-09"
  },
  {
    "id": 569,
    "cat": "Leather alternatives",
    "stat": "20 MPa",
    "text": "Experimental sheets made from mushroom residues reached tensile strengths up to 20 MPa.",
    "source": "Cleaner Materials · 2026",
    "url": "https://doi.org/10.1016/j.clema.2026.100407",
    "scope": "Experimental fungal material samples; specific processing conditions",
    "note": "Laboratory material performance; not proof of commercial durability, biodegradability or entirely animal-free inputs.",
    "checked": "2026-12-09"
  },
  {
    "id": 570,
    "cat": "Leather alternatives",
    "stat": "16–18%",
    "text": "Mushroom-residue sheets stretched 16–18% before failure.",
    "source": "Cleaner Materials · 2026",
    "url": "https://doi.org/10.1016/j.clema.2026.100407",
    "scope": "Experimental fungal material samples; specific processing conditions",
    "note": "Laboratory material performance; not proof of commercial durability, biodegradability or entirely animal-free inputs.",
    "checked": "2026-12-09"
  },
  {
    "id": 571,
    "cat": "Leather alternatives",
    "stat": "104–107 N/mm",
    "text": "Cellulose-reinforced fungal sheets achieved tear strengths of 104–107 N/mm.",
    "source": "Cleaner Materials · 2026",
    "url": "https://doi.org/10.1016/j.clema.2026.100407",
    "scope": "Experimental fungal material samples; specific processing conditions",
    "note": "Laboratory material performance; not proof of commercial durability, biodegradability or entirely animal-free inputs.",
    "checked": "2026-12-09"
  },
  {
    "id": 572,
    "cat": "Leather alternatives",
    "stat": "0.5–0.8 N/mm",
    "text": "A separate 2022 mycelium material experiment reported tear strengths as low as 0.5–0.8 N/mm.",
    "source": "Mycofabrication study · 2022",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8950489/",
    "scope": "Experimental fungal material samples; specific processing conditions",
    "note": "Laboratory material performance; not proof of commercial durability, biodegradability or entirely animal-free inputs.",
    "checked": "2026-12-09"
  },
  {
    "id": 573,
    "cat": "Microbial proteins",
    "stat": "20%",
    "text": "Replacing one fifth of projected per-person ruminant meat protein intake with microbial protein by 2050 was modeled to offset growth in global pasture area.",
    "source": "Humpenöder et al. · 2022",
    "url": "https://doi.org/10.1038/s41586-022-04629-w",
    "scope": "Global land-use scenarios to 2050; protein-equivalent substitution",
    "note": "Model projection, not observed outcome; assumes consumer acceptance and does not fully account for fermentation energy impacts.",
    "checked": "2026-12-09"
  },
  {
    "id": 574,
    "cat": "Microbial proteins",
    "stat": "~50%",
    "text": "In the 20% substitution scenario, annual deforestation in 2050 was projected to be roughly half the baseline rate.",
    "source": "Humpenöder et al. · 2022",
    "url": "https://doi.org/10.1038/s41586-022-04629-w",
    "scope": "Global land-use scenarios to 2050; protein-equivalent substitution",
    "note": "Model projection, not observed outcome; assumes consumer acceptance and does not fully account for fermentation energy impacts.",
    "checked": "2026-12-09"
  },
  {
    "id": 575,
    "cat": "Microbial proteins",
    "stat": "~50%",
    "text": "The same scenario projected roughly half the baseline carbon dioxide emissions associated with deforestation.",
    "source": "Humpenöder et al. · 2022",
    "url": "https://doi.org/10.1038/s41586-022-04629-w",
    "scope": "Global land-use scenarios to 2050; protein-equivalent substitution",
    "note": "Model projection, not observed outcome; assumes consumer acceptance and does not fully account for fermentation energy impacts.",
    "checked": "2026-12-09"
  },
  {
    "id": 576,
    "cat": "Microbial proteins",
    "stat": "Methane",
    "text": "The microbial protein substitution scenario also projected lower methane emissions.",
    "source": "Humpenöder et al. · 2022",
    "url": "https://doi.org/10.1038/s41586-022-04629-w",
    "scope": "Global land-use scenarios to 2050; protein-equivalent substitution",
    "note": "Model projection, not observed outcome; assumes consumer acceptance and does not fully account for fermentation energy impacts.",
    "checked": "2026-12-09"
  },
  {
    "id": 577,
    "cat": "Microbial proteins",
    "stat": "Diminishing returns",
    "text": "The modeled deforestation benefits increased less than proportionally at higher microbial protein substitution levels.",
    "source": "Humpenöder et al. · 2022",
    "url": "https://doi.org/10.1038/s41586-022-04629-w",
    "scope": "Global land-use scenarios to 2050; protein-equivalent substitution",
    "note": "Model projection, not observed outcome; assumes consumer acceptance and does not fully account for fermentation energy impacts.",
    "checked": "2026-12-09"
  },
  {
    "id": 578,
    "cat": "Precision fermentation",
    "stat": "42%",
    "text": "Electricity accounted for 42% of modeled climate impacts in a precision-fermented dairy protein powder assessment.",
    "source": "Environmental impact assessment of dairy protein from precision fermentation · 2026",
    "url": "https://doi.org/10.1007/s11367-026-02765-3",
    "scope": "Process-level life cycle assessment per kg protein powder",
    "note": "Shares apply to the assessed production system, not all fermentation products; not a comparison with conventional dairy.",
    "checked": "2026-12-09"
  },
  {
    "id": 579,
    "cat": "Precision fermentation",
    "stat": "80%",
    "text": "Beet sugar production accounted for 80% of modeled land occupation in the assessed precision fermentation process.",
    "source": "Environmental impact assessment of dairy protein from precision fermentation · 2026",
    "url": "https://doi.org/10.1007/s11367-026-02765-3",
    "scope": "Process-level life cycle assessment per kg protein powder",
    "note": "Shares apply to the assessed production system, not all fermentation products; not a comparison with conventional dairy.",
    "checked": "2026-12-09"
  },
  {
    "id": 580,
    "cat": "Precision fermentation",
    "stat": "75%",
    "text": "The fermentation stage accounted for 75% of modeled climate impacts in the assessed dairy protein powder process.",
    "source": "Environmental impact assessment of dairy protein from precision fermentation · 2026",
    "url": "https://doi.org/10.1007/s11367-026-02765-3",
    "scope": "Process-level life cycle assessment per kg protein powder",
    "note": "Shares apply to the assessed production system, not all fermentation products; not a comparison with conventional dairy.",
    "checked": "2026-12-09"
  }
];

const TEMPLATES = [0,1,5,8,10,13].map((i,n)=>{const f=FACTS[i];return {id:'t'+(n+1),name:['Bold','Stat','Editorial','Minimal','Deep Dive','Call Out'][n],layout:['hero','stat','split','minimal','split','hero'][n],theme:THEMES[n].id,font:FONTS[n%3].id,ratio:RATIOS[n%4].id,headline:f.text,stat:f.stat,statLabel:'',body:f.note,source:f.source,sourceUrl:f.url,image:''};});
const IMG_PICKS = ['factory farm','slaughterhouse','caged hens','pig farm','calf separation','animal transport','chicken farm','cow farm','animal cruelty','protest','vegan food','animal rescue'];

function savedBrand(){
  try { const value = localStorage.getItem('amplify.brand'); if (value !== null) return value; } catch(e){}
  return '@amplify';
}
function defaultDesign(){
  return {
    layout:'hero', theme:'midnight', font:'grotesk', ratio:'1:1',
    headline:'They are individuals, not ingredients.',
    stat:'', statLabel:'',
    body:'Choose compassion. Go vegan.',
    source:'', sourceUrl:'', brand:savedBrand(),
    image:'', imageX:50, imageY:50, imageZoom:1
  };
}
function cleanDesign(v){const d=defaultDesign();for(const k of [...Object.keys(d),'credit','sourceUrl']){if(typeof v?.[k]==='string')d[k]=v[k].slice(0,k==='image'?4000000:4000);}for(const [k,min,max,def] of [['imageX',0,100,50],['imageY',0,100,50],['imageZoom',1,4,1]]){d[k]=clampImage(v?.[k],min,max,def);}if(d.headline.trim()==='About 81 billion farmed birds and mammals were killed for food in 2019.' && d.statLabel.toUpperCase()==='FISHING'){d.statLabel='ANIMAL AGRICULTURE';if(!d.sourceUrl && d.source==='Mood & Brooke · 2024')d.sourceUrl='https://doi.org/10.1017/awf.2024.7';}if(d.image&&!safeUrl(d.image)&&!/^data:image\/(jpeg|png|webp);base64,/i.test(d.image))d.image='';return d;}
function makeId(){
  return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
}

/* ============================== HELPERS ============================== */
function safeUrl(v){try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}}
function plain(v){const doc=new DOMParser().parseFromString(String(v),'text/html');return doc.body.textContent.trim();}
function dims(r){ const d = RATIOS.find(x=>x.id===r); return d ? [d.w,d.h] : [1080,1080]; }
function wrapLines(ctx, text, maxW){
  const words = String(text||'').split(/\s+/).filter(Boolean);
  const lines = []; let cur = '';
  for (const w of words){
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width <= maxW || !cur) cur = test;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}
function drawTracked(ctx, text, x, y, tracking, center){
  const total = ctx.measureText(text).width + tracking * Math.max(0, text.length - 1);
  let cx = center ? x - total/2 : x;
  const old = ctx.textAlign; ctx.textAlign = 'left';
  for (const ch of text){ ctx.fillText(ch, cx, y); cx += ctx.measureText(ch).width + tracking; }
  ctx.textAlign = old;
}
function clampImage(v,min,max,def){return v==null||v===''||!Number.isFinite(Number(v))?def:Math.max(min,Math.min(max,Number(v)));}
function imageGeometry(img,w,h,d){
  const iw=img.videoWidth||img.width, ih=img.videoHeight||img.height; const r=Math.max(w/iw,h/ih)*clampImage(d.imageZoom,1,4,1);
  return {dw:iw*r,dh:ih*r};
}
function drawCover(ctx,img,x,y,w,h,d){
  const {dw,dh}=imageGeometry(img,w,h,d);
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.drawImage(img,x+(w-dw)*clampImage(d.imageX,0,100,50)/100,y+(h-dh)*clampImage(d.imageY,0,100,50)/100,dw,dh);
  ctx.restore();
}
// Reuse decoded images during interactive rendering.
let cachedImageSrc='',cachedImagePromise=null;
function loadImage(src){
  if(src===cachedImageSrc&&cachedImagePromise)return cachedImagePromise;
  cachedImageSrc=src;
  cachedImagePromise=new Promise((res,rej)=>{
    const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);
    i.onerror=()=>{if(cachedImageSrc===src){cachedImageSrc='';cachedImagePromise=null;}rej(new Error('img'));};i.src=src;
  });return cachedImagePromise;
}
function download(filename, content, type){
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 4000);
}

/* ============================== APP ============================== */
let renderSequence=0;
function amplify(){
  return {
    THEMES, FONTS, LAYOUTS, RATIOS, FACTS, TEMPLATES, IMG_PICKS,

    mode: 'discover',
    panelOpen: true, panelWidth: 340, panelHeight: 48, panelDrag: null,
    desktopPanel(){ return window.matchMedia('(min-width: 900px) and (orientation: landscape), (min-width: 1100px)').matches; },
    loadPanel(){ try { const p=JSON.parse(localStorage.getItem('amplify.workspace.v1')||'{}'); this.panelWidth=Math.max(240,Math.min(520,Number(p.width)||340)); this.panelHeight=Math.max(20,Math.min(78,Number(p.height)||48)); this.panelOpen=p.open!==false; } catch(e){} },
    savePanel(){ try { localStorage.setItem('amplify.workspace.v1',JSON.stringify({width:this.panelWidth,height:this.panelHeight,open:this.panelOpen})); } catch(e){} },
    togglePanel(){ this.panelOpen=!this.panelOpen; this.savePanel(); this.$nextTick(()=>this.measureStage()); },
    selectPanel(id,toggle=true){ if(toggle && this.mode===id && this.panelOpen){ this.togglePanel(); return; } this.mode=id; this.panelOpen=true; this.savePanel(); this.$nextTick(()=>this.measureStage()); },
    resetPanelSize(){ this.panelWidth=340; this.panelHeight=48; this.savePanel(); },
    startPanelResize(e){ if(e.button!==0) return; const desktop=this.desktopPanel(); this.panelDrag={id:e.pointerId,desktop,x:e.clientX,y:e.clientY,width:this.panelWidth,height:this.panelHeight,moved:false,available:Math.max(1,document.querySelector('.amp-workspace').clientHeight)}; e.currentTarget.setPointerCapture(e.pointerId); e.preventDefault(); },
    movePanelResize(e){ const d=this.panelDrag; if(!d||d.id!==e.pointerId)return; if(!d.moved && Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return; d.moved=true; if(d.desktop) this.panelWidth=Math.max(240,Math.min(520,d.width+e.clientX-d.x)); else this.panelHeight=Math.max(20,Math.min(78,d.height+(d.y-e.clientY)*100/d.available)); },
    endPanelResize(e){ if(!this.panelDrag||this.panelDrag.id!==e.pointerId)return; const moved=this.panelDrag.moved; this.panelDrag=null; if(!moved && e.type==='pointerup') this.togglePanel(); else this.savePanel(); },
    cancelPanelResize(e){ if(this.panelDrag && this.panelDrag.id===e.pointerId){this.panelDrag=null;this.savePanel();} },
    panelKey(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();this.togglePanel();return;} const desktop=this.desktopPanel(); const delta=desktop?({ArrowLeft:-16,ArrowRight:16}[e.key]):({ArrowUp:4,ArrowDown:-4}[e.key]); if(delta===undefined)return; e.preventDefault(); if(desktop)this.panelWidth=Math.max(240,Math.min(520,this.panelWidth+delta)); else this.panelHeight=Math.max(20,Math.min(78,this.panelHeight+delta)); this.savePanel(); },
    imageDrag:null,
    imagePinch:null,
    canMoveImage(){return !!this.design.image && ['hero','split'].includes(this.design.layout);},
    resetImagePosition(){Object.assign(this.design,{imageX:50,imageY:50,imageZoom:1});},
    startImageDrag(e){
      if(e.button!==0||!this.canMoveImage())return;
      if(this.imageDrag){
        const a=this.imageDrag;
        if(e.pointerType!=='touch'||a.id===e.pointerId||this.imagePinch)return;
        const x=a.x+a.dx,y=a.y+a.dy;
        this.imagePinch={id:e.pointerId,x:e.clientX,y:e.clientY,distance:Math.max(1,Math.hypot(e.clientX-x,e.clientY-y)),zoom:clampImage(this.design.imageZoom,1,4,1)};
        e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault();return;
      }
      const el=e.currentTarget, rect=el.getBoundingClientRect(), d=this.design;
      if(d.layout==='split'&&e.clientY>rect.top+rect.height*.55)return;
      const drag={id:e.pointerId,project:this.activeProjectId,src:d.image,x:e.clientX,y:e.clientY,px:clampImage(d.imageX,0,100,50),py:clampImage(d.imageY,0,100,50),dx:0,dy:0,ready:false};
      this.imageDrag=drag;el.setPointerCapture(e.pointerId);e.preventDefault();
      loadImage(d.image).then(img=>{
        const current=this.imageDrag;if(!current||current.id!==drag.id||current!==this.imageDrag||current.src!==d.image||current.project!==this.activeProjectId)return;
        const w=rect.width,h=rect.height*(d.layout==='split'?.55:1),g=imageGeometry(img,w,h,d);
        current.overflowX=g.dw-w;current.overflowY=g.dh-h;current.ready=true;this.applyImageDrag();
      }).catch(()=>{});
    },
    applyImageDrag(){const a=this.imageDrag;if(this.imagePinch||!a||!a.ready||a.project!==this.activeProjectId||a.src!==this.design.image)return;
      if(a.overflowX>.01)this.design.imageX=clampImage(a.px-a.dx/a.overflowX*100,0,100,50);
      if(a.overflowY>.01)this.design.imageY=clampImage(a.py-a.dy/a.overflowY*100,0,100,50);
    },
    moveImageDrag(e){
      const a=this.imageDrag,p=this.imagePinch;if(!a)return;
      if(e.pointerId===a.id){a.dx=e.clientX-a.x;a.dy=e.clientY-a.y;}
      else if(p&&e.pointerId===p.id){p.x=e.clientX;p.y=e.clientY;}
      else return;
      if(p){this.design.imageZoom=clampImage(p.zoom*Math.hypot(p.x-a.x-a.dx,p.y-a.y-a.dy)/p.distance,1,4,1);}
      else this.applyImageDrag();
    },
    endImageDrag(e){
      if(this.imageDrag?.id!==e.pointerId&&this.imagePinch?.id!==e.pointerId)return;
      const ids=[this.imageDrag?.id,this.imagePinch?.id];this.imageDrag=null;this.imagePinch=null;
      for(const id of ids){if(id!=null&&e.currentTarget.hasPointerCapture(id))e.currentTarget.releasePointerCapture(id);}
      this.queueSave();
    },
    studioTab: 'content',
    stageW: 400,
    stageH: 400,

    projects: [],
    activeProjectId: '',
    projectMenuOpen: false,
    renamingId: null,
    renameDraft: '',

    q:'', cat:'All',

    imgOpen:false, imgQ:'factory farm', images:[], imgLoading:false,


    toastMsg:'', toastShow:false, _t:null,
    _saveT:null, _storageWarned:false,

    get activeProject(){
      return this.projects.find(p => p.id === this.activeProjectId) || this.projects[0];
    },
    get design(){
      const p = this.activeProject;
      return p ? p.design : defaultDesign();
    },
    set design(v){
      const p = this.activeProject;
      if (p){ p.design = v; p.updatedAt = Date.now(); }
    },

    init(){
      this.loadProjects();
      this.restoreBackup();
      this.loadPanel();
      this.$nextTick(()=>{
        this.measureStage();
        const el = document.getElementById('stage');
        if (el && window.ResizeObserver){
          new ResizeObserver(()=>this.measureStage()).observe(el);
        }
      });
      window.addEventListener('resize', ()=>this.measureStage());
      this.fetchImages('factory farm');
    },

    /* -------- projects -------- */
    loadProjects(){
      let loaded = false;
      try{
        const raw = localStorage.getItem('amplify.projects.v2');
        if (raw){
          const data = JSON.parse(raw);
          if (Array.isArray(data) && data.length){
            this.projects = data.map(p => ({
              id: p.id || makeId(),
              name: p.name || 'Untitled',
              updatedAt: p.updatedAt || Date.now(),
              design: cleanDesign(p.design)
            }));
            loaded = true;
          }
        }
      } catch(e){}
      if (!loaded){
        this.projects = [{
          id: makeId(), name: 'Untitled project', updatedAt: Date.now(), design: defaultDesign()
        }];
      }
      let activeId = '';
      try { activeId = localStorage.getItem('amplify.activeProjectId') || ''; } catch(e){}
      if (activeId && this.projects.find(p => p.id === activeId)) this.activeProjectId = activeId;
      else this.activeProjectId = this.projects[0].id;
      try {
        if (localStorage.getItem('amplify.brand') === null)
          localStorage.setItem('amplify.brand', this.design.brand ?? '@amplify');
      } catch(e){}
    },
    validSourceUrl(){return safeUrl(this.design.sourceUrl);},
    setBrand(value){
      this.design.brand = String(value ?? '');
      this.activeProject.updatedAt = Date.now();
      try { localStorage.setItem('amplify.brand', this.design.brand); } catch(e){}
      this.persistAll();
    },
    async projectDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open('amplify-projects',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});},
    async backupProjects(data){try{const db=await this.projectDB();const tx=db.transaction('state','readwrite');tx.objectStore('state').put(JSON.parse(JSON.stringify({projects:data,active:this.activeProjectId})),'workspace');tx.oncomplete=()=>db.close();tx.onerror=()=>db.close();}catch(e){}},
    async restoreBackup(){try{if(localStorage.getItem('amplify.projects.v2'))return;const db=await this.projectDB();const r=db.transaction('state').objectStore('state').get('workspace');r.onsuccess=()=>{const v=r.result;if(v?.projects?.length){this.projects=v.projects.map(p=>({...p,design:cleanDesign(p.design)}));this.activeProjectId=v.active||this.projects[0].id;}db.close();};}catch(e){}},
    persistAll(){
      try{
        const data = this.projects.map(p => ({
          id: p.id, name: p.name, updatedAt: p.updatedAt, design: p.design
        }));
        this.backupProjects(data);
        const str = JSON.stringify(data);
        if (str.length > 4.5 * 1024 * 1024){
          if (!this._storageWarned){ this._storageWarned = true; this.toast('Storage nearly full — export a project to free space'); }
          return false;
        }
        localStorage.setItem('amplify.projects.v2', str);
        localStorage.setItem('amplify.activeProjectId', this.activeProjectId);
        this._storageWarned = false;
        return true;
      } catch(e){
        if (!this._storageWarned){ this._storageWarned = true; this.toast('Storage full — export a project to free space'); }
        return false;
      }
    },
    queueSave(){
      this.activeProjectId;
      const d = this.design;
      if (d) Object.keys(d).forEach(k => d[k]);
      this.projects.forEach(p => { p.name; p.updatedAt; p.id; });
      clearTimeout(this._saveT);
      this._saveT = setTimeout(()=>this.persistAll(), 700);
    },

    switchProject(id){
      if (!this.projects.find(p => p.id === id)) return;
      this.activeProjectId = id;
      this.projectMenuOpen = false;
      try { localStorage.setItem('amplify.activeProjectId', id); } catch(e){}
      this.$nextTick(()=>this.measureStage());
    },
    newProject(){
      const p = { id: makeId(), name: 'Untitled ' + (this.projects.length + 1), updatedAt: Date.now(), design: defaultDesign() };
      this.projects.unshift(p);
      this.activeProjectId = p.id;
      this.projectMenuOpen = false;
      this.mode = 'studio';
      this.toast('New project created');
      this.persistAll();
    },
    duplicateProject(id){
      const src = this.projects.find(p => p.id === id);
      if (!src) return;
      const p = { id: makeId(), name: src.name + ' (copy)', updatedAt: Date.now(), design: JSON.parse(JSON.stringify(src.design)) };
      this.projects.unshift(p);
      this.toast('Project duplicated');
      this.persistAll();
    },
    deleteProject(id){
      if (this.projects.length === 1){ this.toast('Keep at least one project'); return; }
      const proj = this.projects.find(p => p.id === id);
      if (!proj) return;
      if (!confirm('Delete "' + proj.name + '"?')) return;
      this.projects = this.projects.filter(p => p.id !== id);
      if (this.activeProjectId === id) this.activeProjectId = this.projects[0].id;
      this.toast('Project deleted');
      this.persistAll();
    },
    startRename(p){
      this.renamingId = p.id;
      this.renameDraft = p.name;
      this.$nextTick(()=>{
        const el = document.getElementById('rename-'+p.id);
        if (el){ el.focus(); el.select(); }
      });
    },
    commitRename(){
      if (!this.renamingId) return;
      const p = this.projects.find(x => x.id === this.renamingId);
      if (p){ p.name = this.renameDraft.trim() || 'Untitled'; p.updatedAt = Date.now(); }
      this.renamingId = null;
      this.renameDraft = '';
      this.persistAll();
    },

    exportProjectJson(id){
      const p = this.projects.find(x => x.id === id);
      if (!p) return;
      const data = {
        app: 'amplify', kind: 'project', version: 2,
        exportedAt: new Date().toISOString(),
        project: { name: p.name, design: p.design }
      };
      const safe = (p.name || 'project').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase() || 'project';
      download('amplify-' + safe + '.json', JSON.stringify(data, null, 2), 'application/json');
      this.toast('Project exported as .json');
    },
    exportAllProjects(){
      const data = {
        app: 'amplify', kind: 'projects', version: 2,
        exportedAt: new Date().toISOString(),
        projects: this.projects.map(p => ({ name: p.name, design: p.design }))
      };
      download('amplify-all-projects.json', JSON.stringify(data, null, 2), 'application/json');
      this.toast('All projects exported');
    },
    importProjectJson(event){
      const file = event.target.files && event.target.files[0];
      event.target.value = '';
      if (!file) return;
      if(file.size>8*1024*1024){this.toast('Project exceeds 8 MB');return;}
      const reader = new FileReader();
      reader.onload = (e)=>{
        try{
          const data = JSON.parse(e.target.result);
          const imported = [];
          const push = (name, design)=>{
            imported.push({
              id: makeId(),
              name: name || 'Imported',
              updatedAt: Date.now(),
              design: cleanDesign(design)
            });
          };
          if (data && data.app === 'amplify' && data.project){
            push(data.project.name || 'Imported', data.project.design);
          } else if (data && Array.isArray(data.projects)){
            data.projects.forEach(p => push(p.name, p.design));
          } else if (data && data.design){
            push(data.name || 'Imported', data.design);
          } else {
            this.toast('Not a valid Amplify project file');
            return;
          }
          if (!imported.length){ this.toast('Nothing to import'); return; }
          this.projects = imported.concat(this.projects);
          this.activeProjectId = imported[0].id;
          this.mode = 'studio';
          this.toast(imported.length === 1 ? 'Project imported' : imported.length + ' projects imported');
          this.persistAll();
        } catch(err){
          this.toast('Could not read that file');
        }
      };
      reader.onerror = ()=>this.toast('Could not read that file');
      reader.readAsText(file);
    },

    /* -------- stage -------- */
    measureStage(){
      const el = document.getElementById('stage');
      if (!el) return;
      const w = Math.max(1, el.clientWidth - 24);
      const h = Math.max(1, el.clientHeight - 24);
      if (Math.abs(w - this.stageW) > 1 || Math.abs(h - this.stageH) > 1){
        this.stageW = w; this.stageH = h;
      }
    },
    async shareApp(){
      const url = 'https://michaelsboost.com/amplify/';
      const data = { title: 'Amplify', text: 'Create. Educate. Advocate.', url };
      if (typeof navigator.share === 'function') {
        try { await navigator.share(data); return; }
        catch (error) { if (error && error.name === 'AbortError') return; }
      }
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(url);
        this.toast('Amplify link copied');
      } catch (error) {
        window.prompt('Copy the Amplify link:', url);
      }
    },

    toast(msg){
      this.toastMsg = msg; this.toastShow = true;
      clearTimeout(this._t);
      this._t = setTimeout(()=>{ this.toastShow = false; }, 2400);
    },

    theme(){ return THEMES.find(t=>t.id===this.design.theme) || THEMES[0]; },
    fontDisplay(){ return (FONTS.find(f=>f.id===this.design.font)||FONTS[0]).display; },
    fontBody(){ return (FONTS.find(f=>f.id===this.design.font)||FONTS[0]).body; },
    fg(){
      const t = this.theme();
      if (this.design.layout === 'hero')
        return { head:'#ffffff', body:'rgba(255,255,255,.80)', muted:'rgba(255,255,255,.55)', accent:t.accent };
      return { head:t.text, body:t.muted, muted:t.muted, accent:t.accent };
    },
    headSize(){
      const base = { hero:7.4, split:6.4, stat:4.6, minimal:8 }[this.design.layout] || 7;
      const len = (this.design.headline||'').length;
      const k = len>180?0.5 : len>140?0.6 : len>100?0.72 : len>70?0.85 : 1;
      return (base*k).toFixed(2);
    },
    statSize(){
      const base = { hero:9, split:8, stat:24, minimal:10 }[this.design.layout] || 9;
      const len = (this.design.stat||'').length;
      const k = len>10?0.42 : len>7?0.55 : len>5?0.7 : 1;
      return (base*k).toFixed(2);
    },
    showImage(){ return !!this.design.image && (this.design.layout==='hero' || this.design.layout==='split'); },
    imageLayerStyle(){ return this.design.layout==='hero' ? 'bottom:0' : 'height:55%'; },
    textWrapStyle(){
      const L = this.design.layout;
      if (L==='hero' || L==='split') return 'justify-content:flex-end;align-items:flex-start;padding:7%;text-align:left;';
      if (L==='stat') return 'justify-content:center;align-items:center;padding:9%;text-align:center;';
      return 'justify-content:center;align-items:flex-start;padding:9%;text-align:left;';
    },
    artStyle(){
      const [w,h] = dims(this.design.ratio);
      const ar = w/h;
      let W = this.stageW, H = W/ar;
      if (H > this.stageH){ H = this.stageH; W = H*ar; }
      return `width:${Math.round(W)}px;height:${Math.round(H)}px;container-type:size;`;
    },
    isUploaded(){ return typeof this.design.image === 'string' && this.design.image.indexOf('data:') === 0; },

    /* -------- discover -------- */
    filteredFacts(){
      const q = this.q.trim().toLowerCase();
      return FACTS.filter(f => (this.cat==='All' || f.cat===this.cat) &&
        (!q || ([f.text,f.stat,f.source,f.cat,f.scope,f.note].join(" ")).toLowerCase().includes(q)));
    },
    addFact(f){
      f = FACTS.find(item => item.id === f?.id);
      if (!f) return;
      this.design.headline = f.text;
      this.design.stat = f.stat || '';
      this.design.statLabel = f.cat ? f.cat.toUpperCase() : '';
      this.design.source = f.source;
      this.design.image = ''; this.resetImagePosition(); this.design.credit = ''; this.design.body = f.note; this.design.sourceUrl = f.url || ''; 
      this.activeProject.updatedAt = Date.now();
      this.toast('Added to your canvas');
    },
    surprise(){
      const f = FACTS[Math.floor(Math.random()*FACTS.length)];
      this.addFact(f);
    },

    /* -------- image search (multiple APIs) -------- */
    openImages(q){
      this.imgOpen = true;
      if (q) this.imgQ = q;
      this.fetchImages(this.imgQ || 'factory farm');
    },
    async fetchImages(q){
      this.imgLoading = true; this.images = [];
      const query = (q || 'factory farm').trim();

      const openverse = (async ()=>{
        try{
          const ctrl = new AbortController();
          const to = setTimeout(()=>ctrl.abort(), 6000);
          const r = await fetch('https://api.openverse.org/v1/images/?q=' + encodeURIComponent(query) + '&page_size=12', { signal: ctrl.signal });
          clearTimeout(to);
          const j = await r.json();
          return (j.results || []).map(i=>({
            url: i.url, thumb: i.thumbnail || i.url,
            title: i.title || query,
            creator: i.creator || 'Unknown',
            license: (i.license || '').toUpperCase(), licenseUrl:i.license_url, page:i.foreign_landing_url,
            source: 'Openverse'
          }));
        } catch(e){ return []; }
      })();

      const wikimedia = (async ()=>{
        try{
          const ctrl = new AbortController();
          const to = setTimeout(()=>ctrl.abort(), 6000);
          const url = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*'
            + '&generator=search&gsrsearch=' + encodeURIComponent(query)
            + '&gsrnamespace=6&gsrlimit=12'
            + '&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=400';
          const r = await fetch(url, { signal: ctrl.signal });
          clearTimeout(to);
          const j = await r.json();
          const pages = j && j.query && j.query.pages ? Object.values(j.query.pages) : [];
          return pages
            .filter(p => p.imageinfo && p.imageinfo[0])
            .map(p => {
              const info = p.imageinfo[0];
              return {
                url: info.url,
                thumb: info.thumburl || info.url,
                title: (p.title || query).replace(/^File:/,''),
                creator: plain(info.extmetadata?.Artist?.value || ''),
                license: info.extmetadata?.LicenseShortName?.value || '', licenseUrl:info.extmetadata?.LicenseUrl?.value, page:info.descriptionurl,
                source: 'Wikimedia'
              };
            });
        } catch(e){ return []; }
      })();

      let results = [];
      try {
        const batches = await Promise.all([openverse, wikimedia]);
        results = batches[0].concat(batches[1]);
      } catch(e){
        results = [];
      }

      // dedupe by url
      const seen = new Set();
      results = results.filter(r => {
        if (!safeUrl(r.url) || !safeUrl(r.licenseUrl) || !safeUrl(r.page) || !r.creator || r.creator==='Unknown' || !/^(CC0|PDM|PUBLIC DOMAIN|CC BY(?:-SA)?(?: [0-9.]+)?|BY|BY-SA)$/i.test(r.license) || seen.has(r.url)) return false;
        seen.add(r.url); return true;
      });

      if (!results.length) this.toast('No licensed images found. Try another search or upload a photo.');
      this.images = results;
      this.imgLoading = false;
    },
    applyImage(img){
      this.design.image = img.url; this.resetImagePosition();
      this.design.credit = [img.title,img.creator,img.license,img.page,img.licenseUrl].join(' · ');
      this.activeProject.updatedAt = Date.now();
      this.imgOpen = false;
      this.toast('Image applied');
    },
    handleUpload(event){
      const file = event.target.files && event.target.files[0];
      event.target.value = '';
      if (!file) return;
      if (!file.type || !file.type.startsWith('image/')){ this.toast('Please choose an image file'); return; }
      this.toast('Processing image…');
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1400;
          let w = img.width, h = img.height;
          if (w > maxDim || h > maxDim){
            const r = Math.min(maxDim/w, maxDim/h);
            w = Math.round(w*r); h = Math.round(h*r);
          }
          try{
            const c = document.createElement('canvas');
            c.width = w; c.height = h;
            const ctx = c.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const dataUrl = c.toDataURL('image/jpeg', 0.82);
            this.design.image = dataUrl; this.resetImagePosition(); this.design.credit = 'User-provided image — confirm permission';
            this.activeProject.updatedAt = Date.now();
            if (this.imgOpen) this.imgOpen = false;
            this.toast('Image uploaded');
            this.persistAll();
          } catch(err){
            this.toast('Could not process that image');
          }
        };
        img.onerror = () => this.toast('Could not read that image');
        img.src = e.target.result;
      };
      reader.onerror = () => this.toast('Could not read that file');
      reader.readAsDataURL(file);
    },
    clearImage(){ this.design.image = ''; this.resetImagePosition(); this.design.credit = ''; this.activeProject.updatedAt = Date.now(); },


    /* -------- studio -------- */
    applyTemplate(t){
      this.design = {
        layout:t.layout, theme:t.theme, font:t.font, ratio:t.ratio,
        headline:t.headline, stat:t.stat, statLabel:t.statLabel,
        body:t.body, source:t.source, sourceUrl:t.sourceUrl, brand:this.design.brand, image:t.image, imageX:50, imageY:50, imageZoom:1
      };
      this.activeProject.updatedAt = Date.now();
      this.toast(t.name + ' template applied');
    },
    shuffle(){
      const t = THEMES[Math.floor(Math.random()*THEMES.length)];
      const l = LAYOUTS[Math.floor(Math.random()*LAYOUTS.length)];
      const f = FONTS[Math.floor(Math.random()*FONTS.length)];
      this.design.theme = t.id;
      this.design.layout = l.id;
      this.design.font = f.id;
      this.activeProject.updatedAt = Date.now();
      this.toast('Remixed: ' + t.name + ' · ' + l.name);
    },
    themeOf(id){ return THEMES.find(t=>t.id===id) || THEMES[0]; },

    publishOpen:false, videoAudio:true, videoText:'', videoTextStart:0, videoTextEnd:5, videoFade:0.5, videoFormat:'auto', safeGuide:false, footageQuery:'', footageResults:[], footageStatus:'',
    async searchFootage(){
      this.footageStatus='Searching…'; this.footageResults=[];
      try { const q=new URLSearchParams({action:'query',generator:'search',gsrsearch:'filetype:video '+this.footageQuery,gsrnamespace:'6',gsrlimit:'20',prop:'imageinfo',iiprop:'url|extmetadata|mime',format:'json',origin:'*'}); const r=await fetch('https://commons.wikimedia.org/w/api.php?'+q); if(!r.ok)throw Error('Search unavailable'); const data=await r.json(); this.footageResults=Object.values(data.query?.pages||{}).map(p=>{const i=p.imageinfo?.[0],m=i?.extmetadata||{};return {title:p.title,url:i?.url,page:i?.descriptionurl,license:plain(m.LicenseShortName?.value||''),artist:plain(m.Artist?.value||'')};}).filter(x=>safeUrl(x.url)&&safeUrl(x.page)&&/^(CC BY(?:-SA)? [234]\.\d|CC0|Public domain)/i.test(x.license)); this.footageStatus=this.footageResults.length+' reusable candidates; verify each file page before use.'; }catch(e){this.footageStatus=e.message;}
    },
    async useFootage(f){try{const r=await fetch(f.url);if(!r.ok)throw Error('Download failed');const b=await r.blob();if(!b.type.startsWith('video/'))throw Error('Not a supported video');this.setVideo({target:{files:[b]}});this.videoCredit=[f.artist,f.license,f.page].join(' | ');}catch(e){this.toast('Download from the file page and upload locally: '+e.message);}},
    async printGraphic(){try{const c=document.createElement('canvas');[c.width,c.height]=dims(this.design.ratio);await this.renderArt(c);const w=window.open('','_blank');if(!w)throw Error('Allow popups to print');const img=w.document.createElement('img');img.style.cssText='width:100%;max-height:95vh;object-fit:contain';img.onload=()=>w.print();w.document.body.append(img);img.src=c.toDataURL();}catch(e){this.toast(e.message);}},
    videoUrl:'', videoCredit:'', videoStart:0, videoLength:15, videoBusy:false, videoStop:false, videoProgress:0, platform:'TikTok', tone:'Direct',
    postTitle(){return this.design.headline || 'Choose compassion';},
    postBody(){const d=this.design;return [d.headline,d.body,this.tone==='Educational'?'Explore the evidence and its limitations.':this.tone==='Emotional'?'Consider the individuals affected by our choices.':'Choose compassion. Go vegan.',d.source?'Source: '+d.source:'',safeUrl(d.sourceUrl)?d.sourceUrl:'',d.credit?'Image credit: '+d.credit:'',this.videoUrl?'Video credit: '+(this.videoCredit||'User-provided; permission must be confirmed'):'',this.platform==='TikTok'?'#Vegan #GoVegan #AnimalRights #VeganFacts #Compassion':'#Vegan #GoVegan #AnimalRights'].filter(Boolean).join('\n\n');},
    async copyPost(){try{await navigator.clipboard.writeText(this.postTitle()+'\n\n'+this.postBody());this.toast('Post copied');}catch{download('amplify-caption.txt',this.postTitle()+'\n\n'+this.postBody(),'text/plain');}},
    setVideo(e){const file=e.target.files[0];if(!file)return;if(this.videoUrl)URL.revokeObjectURL(this.videoUrl);this.videoUrl=URL.createObjectURL(file);this.videoStart=0;this.videoCredit='';this.design.layout='hero';this.design.ratio='9:16';},
    clearVideo(){if(this.videoBusy)return;if(this.videoUrl)URL.revokeObjectURL(this.videoUrl);this.videoUrl='';},
    async runVideo(record=false){
      if(this.videoBusy||!this.videoUrl)return;
      const v=document.getElementById('ampVideo'), c=document.getElementById('ampVideoCanvas');
      if(!v||!c||!Number.isFinite(v.duration)){this.toast('Wait for video to load');return;}
      if(record&&!confirm('Confirm footage rights and accuracy of your text and source. Export video?'))return;
      this.videoBusy=true;this.videoStop=false;this.videoProgress=0;let recorder,stream,chunks=[],finished,audioContext,audioSource,audioDestination;
      try{
        this.design.layout='hero';[c.width,c.height]=dims(this.design.ratio);const start=Math.max(0,Math.min(v.duration-.1,Number(this.videoStart)||0));const end=Math.min(v.duration,start+Math.max(.1,Number(this.videoLength)||15));
        v.pause();if(Math.abs(v.currentTime-start)>.01){await new Promise((resolve,reject)=>{v.addEventListener('seeked',resolve,{once:true});v.addEventListener('error',reject,{once:true});v.currentTime=start;});}
        if(document.fonts)await document.fonts.ready;await this.renderArt(c,v);
        if(record){if(!c.captureStream||!window.MediaRecorder)throw Error('Video encoding unavailable in this browser');const formats=this.videoFormat==='auto'?['video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm']:this.videoFormat==='mp4'?['video/mp4']:['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];const mime=formats.find(x=>MediaRecorder.isTypeSupported(x));if(!mime)throw Error('No supported video encoder');stream=c.captureStream(30);if(this.videoAudio){const capture=v.captureStream||v.mozCaptureStream;if(!capture)throw Error('Audio capture unavailable; disable original audio or use Chromium');const media=capture.call(v);for(const track of media.getAudioTracks())stream.addTrack(track);}recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:5000000});finished=new Promise((resolve,reject)=>{recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};recorder.onstop=resolve;recorder.onerror=reject;});recorder.start(250);}
        v.muted=!this.videoAudio;await v.play();while(!this.videoStop&&!v.ended&&v.currentTime<end){await this.renderArt(c,v);const elapsed=v.currentTime-start,ctx=c.getContext('2d');if(this.videoText&&elapsed>=this.videoTextStart&&elapsed<=this.videoTextEnd){ctx.save();ctx.font=`700 ${c.width*.045}px sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#000c';ctx.fillRect(c.width*.07,c.height*.70,c.width*.86,c.height*.12);ctx.fillStyle='white';ctx.fillText(this.videoText,c.width*.5,c.height*.76,c.width*.8);ctx.restore();}const fade=Math.max(0,Number(this.videoFade)||0);if(fade){ctx.fillStyle=`rgba(0,0,0,${Math.max(0,1-Math.min(elapsed,end-v.currentTime)/fade)})`;ctx.fillRect(0,0,c.width,c.height);}this.videoProgress=Math.min(100,Math.round((v.currentTime-start)/(end-start)*100));await new Promise(r=>requestAnimationFrame(r));}v.pause();if(recorder){recorder.stop();await finished;if(!this.videoStop){const mime=recorder.mimeType;download('amplify-video.'+(mime.includes('mp4')?'mp4':'webm'),new Blob(chunks,{type:mime}),mime);download('amplify-caption.txt',this.postBody(),'text/plain');}}if(!this.videoStop)this.videoProgress=100;
      }catch(e){this.toast(e.message||'Video failed');}finally{v.pause();if(recorder&&recorder.state!=='inactive')recorder.stop();if(stream)stream.getTracks().forEach(t=>t.stop());this.videoBusy=false;}
    },
    /* -------- export PNG -------- */
    async exportPNG(format = "png"){
      const d = this.design;
      if (!confirm('Confirm the claim, primary source and image permissions before publishing. Continue?')) return;
      const [W,H] = dims(d.ratio);
      this.toast('Rendering your graphic…');
      try{
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        await this.renderArt(c);
        c.toBlob(blob=>{
          if (!blob){ this.toast('Export failed — image blocked CORS'); return; }
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'amplify-vegan-' + d.ratio.replace(':','x') + '-' + Date.now() + (format === 'jpeg' ? '.jpg' : '.png');
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(()=>URL.revokeObjectURL(url), 4000);
          download('amplify-caption.txt',this.postBody(),'text/plain');
          this.toast('Exported ' + W + '×' + H + ' ' + format.toUpperCase());
        }, format === 'jpeg' ? 'image/jpeg' : 'image/png', 0.94);
      } catch(err){
        this.toast('Export blocked by the image source');
      }
    },

    async renderArt(c, video=null){
      const d=this.design, t=this.theme(), W=c.width,H=c.height;
        const ctx = c.getContext('2d');

        const bg = ctx.createLinearGradient(0,0,W,H);
        bg.addColorStop(0, t.bg); bg.addColorStop(1, t.bg2);
        ctx.fillStyle = bg; ctx.fillRect(0,0,W,H);

        if ((video || d.image) && (d.layout==='hero' || d.layout==='split')){
          let img = null;
          try { img = video || await loadImage(d.image); } catch(e){ img = null; }
          if (!img) throw new Error('Image unavailable');
          if (img){
            const ih = d.layout==='hero' ? H : H*0.55;
            drawCover(ctx, img, 0, 0, W, ih, d);
            if (d.layout==='hero'){
              const og = ctx.createLinearGradient(0,0,0,H);
              og.addColorStop(0,'rgba(0,0,0,.35)');
              og.addColorStop(0.30,'rgba(0,0,0,.10)');
              og.addColorStop(0.62,'rgba(0,0,0,.72)');
              og.addColorStop(1,'rgba(0,0,0,.94)');
              ctx.fillStyle = og; ctx.fillRect(0,0,W,H);
            } else {
              const og = ctx.createLinearGradient(0, ih*0.55, 0, ih);
              og.addColorStop(0,'rgba(0,0,0,0)');
              og.addColorStop(1,'rgba(0,0,0,.45)');
              ctx.fillStyle = og; ctx.fillRect(0,0,W,ih);
            }
          }
        }

        this.drawText(ctx, W, H, t);

        if (d.brand){
          ctx.font = `600 ${W*0.023}px ${this.fontBody()}`;
          ctx.fillStyle = this.fg().muted;
          ctx.textAlign = 'right'; ctx.textBaseline = 'top';
          ctx.fillText(d.brand, W*0.93, H*0.06);
        }

    },
    async refreshArt(){
      const d=this.design; Object.keys(d).forEach(k=>d[k]);
      const seq=++renderSequence;
      const c=document.createElement('canvas'); [c.width,c.height]=dims(d.ratio);
      try{if(document.fonts) await document.fonts.ready; await this.renderArt(c); if(seq!==renderSequence)return; const out=document.getElementById('artCanvas'); if(out){out.width=c.width;out.height=c.height;out.getContext('2d').drawImage(c,0,0);} this.renderError='';}catch(e){if(seq===renderSequence){this.renderError='Image unavailable for export. Choose another image or upload it.';}}
    },
    renderError:'', _renderSeq:0,
    drawText(ctx, W, H, t){
      const d = this.design;
      const L = d.layout;
      const isStat = L==='stat';
      const isMinimal = L==='minimal';
      const pad = W * ((isStat || isMinimal) ? 0.09 : 0.07);
      const maxW = W - pad*2;
      const fg = this.fg();
      const fD = this.fontDisplay();
      const fB = this.fontBody();
      const center = isStat;

      const headPx = this.headSize()/100*W;
      const statPx = this.statSize()/100*W;
      const labelPx = 0.026*W;
      const bodyPx = 0.031*W;
      const srcPx = 0.022*W;

      const blocks = [];

      if (d.stat){
        ctx.font = `800 ${statPx}px ${fD}`;
        const lines = wrapLines(ctx, d.stat, maxW);
        blocks.push({ lines, size:statPx, lh:0.95, color:fg.accent, font:`800 ${statPx}px ${fD}`, mt:0 });
      }
      if (d.statLabel){
        const f = `600 ${labelPx}px ${fB}`;
        ctx.font = f;
        blocks.push({ lines:wrapLines(ctx,d.statLabel.toUpperCase(),maxW*.8), size:labelPx, lh:1.4, color:fg.body, font:f, mt:W*0.016, tracking:labelPx*0.22 });
      }
      if (d.headline){
        let hs = headPx;
        let font = `800 ${hs}px ${fD}`;
        ctx.font = font;
        let lines = wrapLines(ctx, d.headline, maxW);
        let guard = 0;
        while (lines.length > 4 && hs > W*0.03 && guard++ < 24){
          hs *= 0.92; font = `800 ${hs}px ${fD}`; ctx.font = font;
          lines = wrapLines(ctx, d.headline, maxW);
        }
        
        blocks.push({ lines, size:hs, lh:1.1, color:fg.head, font, mt:W*0.03 });
      }
      if (d.body){
        const f = `400 ${bodyPx}px ${fB}`;
        ctx.font = f;
        let lines = wrapLines(ctx, d.body, maxW);
        
        blocks.push({ lines, size:bodyPx, lh:1.45, color:fg.body, font:f, mt:W*0.024 });
      }
      if (d.source){
        const f = `600 ${srcPx}px ${fB}`;
        ctx.font = f;
        blocks.push({ lines:wrapLines(ctx,d.source.toUpperCase(),maxW*.82), size:srcPx, lh:1.4, color:fg.muted, font:f, mt:W*0.034, tracking:srcPx*0.18 });
      }

      const barH = W*0.009, barGap = W*0.032, barW = W*0.14;
      let total = barH + barGap;
      blocks.forEach(b=>{ total += b.mt + b.lines.length * b.size * b.lh; });

      const limit=H-pad*2; if(total>limit){const scale=limit/total; blocks.forEach(b=>{b.size*=scale;b.mt*=scale;b.font=b.font.replace(/([\d.]+)px/,(_,n)=>(Number(n)*scale)+'px');if(b.tracking)b.tracking*=scale;}); total=barH+barGap+blocks.reduce((n,b)=>n+b.mt+b.lines.length*b.size*b.lh,0);}
      let y = (L==='hero' || L==='split') ? H - pad - total : (H - total)/2;
      y = Math.max(y, pad*0.35);

      ctx.fillStyle = fg.accent;
      ctx.beginPath();
      const bx = center ? (W - barW)/2 : pad;
      if (ctx.roundRect) ctx.roundRect(bx, y, barW, barH, barH/2);
      else ctx.rect(bx, y, barW, barH);
      ctx.fill();
      y += barH + barGap;

      ctx.textBaseline = 'top';
      blocks.forEach(b=>{
        y += b.mt;
        ctx.font = b.font;
        ctx.fillStyle = b.color;
        const x = center ? W/2 : pad;
        b.lines.forEach(line=>{
          if (b.tracking) drawTracked(ctx, line, x, y, b.tracking, center);
          else { ctx.textAlign = center ? 'center' : 'left'; ctx.fillText(line, x, y); }
          y += b.size * b.lh;
        });
      });
    }
  }
}

// Expose the Alpine component factory to the HTML entry point.
window.amplify = amplify;
