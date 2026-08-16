import type { DemoScenario } from "@/types"

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    key: "tomato-late-blight",
    label: "Tomato · Late Blight (severe)",
    result: {
      plant_type: "Tomato",
      disease_name: "Late_blight",
      confidence: 99.8,
      severity: "Severe",
      severity_note:
        "Advanced infection detected — remove affected foliage immediately and apply targeted fungicide to prevent crop-wide spread.",
      treatment:
        "Apply a copper-based or chlorothalonil fungicide every 7–10 days, ensuring full coverage of leaf undersides. Remove and destroy infected leaves and fruit. Improve airflow by spacing plants and avoid overhead watering to keep foliage dry.",
    },
  },
  {
    key: "apple-black-rot",
    label: "Apple · Black Rot (no severity)",
    result: {
      plant_type: "Apple",
      disease_name: "Black_rot",
      confidence: 94.2,
      severity: null,
      severity_note: null,
      treatment:
        "Prune out cankered branches and mummified fruit during dormancy, cutting at least 15 cm below visible infection. Apply a captan or myclobutanil fungicide at bud break and repeat through the growing season. Rake and destroy fallen leaves to reduce overwintering inoculum.",
    },
  },
  {
    key: "healthy",
    label: "Tomato · Healthy",
    result: {
      plant_type: "Tomato",
      disease_name: "healthy",
      confidence: 98.5,
      severity: null,
      severity_note: null,
      treatment: "No treatment needed. Your plant looks healthy!",
    },
  },
  {
    key: "low-confidence",
    label: "Tomato · Early Blight (low confidence)",
    result: {
      plant_type: "Tomato",
      disease_name: "Early_blight",
      confidence: 52.3,
      severity: "Mild",
      severity_note:
        "Early stage — monitor closely and begin light treatment now to prevent spread.",
      treatment:
        "Remove the lowest affected leaves and apply a preventative fungicide such as chlorothalonil. Mulch around the base to prevent soil splash, and water at the root zone rather than over the canopy.",
    },
  },
]
