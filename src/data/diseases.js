export const diseases = [
  {
    id: 1,
    name: "Obesity",
    score: 20,
    riskLevel: "healthy",
    icon: "🍔",
    causes: ["Lifestyle score", "Fitness score", "Nutrition score"],
    effects: ["Damage to joints", "Heart disease risk", "Diabetes risk"],
    insights: ["Regular exercise", "Balanced diet", "Portion control"],
    lifestyleContribution: 30,
    healthRank: 510,
    description: "Obesity is a condition where excess body fat accumulates to an extent that it may negatively affect health."
  },
  {
    id: 2,
    name: "Thyroid Health",
    score: 20,
    riskLevel: "healthy",
    icon: "🦋",
    causes: ["Lifestyle score", "Stress levels", "Nutrition score"],
    effects: ["Metabolism issues", "Weight changes", "Energy levels"],
    insights: ["Regular checkups", "Iodine intake", "Stress management"],
    lifestyleContribution: 25,
    healthRank: 620,
    description: "Thyroid health affects metabolism, energy levels, and overall body function."
  },
  {
    id: 3,
    name: "NAFLD",
    score: 35,
    riskLevel: "increased",
    icon: "🫁",
    causes: ["Lifestyle score", "Fitness score", "Nutrition score"],
    effects: ["Liver inflammation", "Cirrhosis risk", "Metabolic issues"],
    insights: ["Weight management", "Reduce alcohol", "Healthy fats"],
    lifestyleContribution: 45,
    healthRank: 420,
    description: "Non-Alcoholic Fatty Liver Disease is a condition where fat builds up in the liver."
  },
  {
    id: 4,
    name: "Cardiac Health",
    score: 65,
    riskLevel: "high",
    icon: "❤️",
    causes: ["Lifestyle score", "Fitness score", "Stress levels"],
    effects: ["Heart attack risk", "Stroke risk", "Blood pressure"],
    insights: ["Cardio exercise", "Low sodium diet", "Stress reduction"],
    lifestyleContribution: 55,
    healthRank: 280,
    description: "Cardiac health is crucial for overall well-being and longevity."
  },
  {
    id: 5,
    name: "Dyslipidemia",
    score: 55,
    riskLevel: "high",
    icon: "💧",
    causes: ["Lifestyle score", "Fitness score", "Nutrition score"],
    effects: ["Cholesterol buildup", "Artery blockage", "Heart disease"],
    insights: ["Omega-3 intake", "Reduce saturated fats", "Regular exercise"],
    lifestyleContribution: 50,
    healthRank: 340,
    description: "Dyslipidemia is an abnormal amount of lipids in the blood, affecting cholesterol levels."
  },
  {
    id: 6,
    name: "Oxidative Stress",
    score: 85,
    riskLevel: "veryHigh",
    icon: "⚡",
    causes: ["Lifestyle score", "Fitness score", "Nutrition score"],
    effects: ["Damage to Kidney", "Issues in blood circulation", "Damage to Liver"],
    insights: ["Improve sleep habits", "Meditation", "Journaling"],
    lifestyleContribution: 15,
    healthRank: 55,
    description: "Oxidative stress is an imbalance in your body where there are too many unstable molecules called free radicals and not enough antioxidants to neutralize them."
  },
  {
    id: 7,
    name: "Metabolic Syndrome",
    score: 78,
    riskLevel: "veryHigh",
    icon: "⚙️",
    causes: ["Lifestyle score", "Fitness score", "Nutrition score"],
    effects: ["Diabetes risk", "Heart disease", "Stroke risk"],
    insights: ["Weight loss", "Physical activity", "Healthy diet"],
    lifestyleContribution: 60,
    healthRank: 150,
    description: "Metabolic syndrome is a cluster of conditions that increase the risk of heart disease and diabetes."
  },
  {
    id: 8,
    name: "Hypertension",
    score: 45,
    riskLevel: "increased",
    icon: "📊",
    causes: ["Lifestyle score", "Stress levels", "Nutrition score"],
    effects: ["Stroke risk", "Heart attack", "Kidney damage"],
    insights: ["Reduce sodium", "Regular exercise", "Stress management"],
    lifestyleContribution: 40,
    healthRank: 380,
    description: "Hypertension or high blood pressure can lead to serious health complications."
  },
  {
    id: 9,
    name: "PCOS/PCOD",
    score: 30,
    riskLevel: "increased",
    icon: "🔬",
    causes: ["Lifestyle score", "Fitness score", "Hormonal balance"],
    effects: ["Irregular periods", "Fertility issues", "Weight gain"],
    insights: ["Regular exercise", "Balanced diet", "Stress reduction"],
    lifestyleContribution: 35,
    healthRank: 480,
    description: "PCOS/PCOD is a hormonal disorder affecting reproductive health."
  },
  {
    id: 10,
    name: "Type 2 Diabetes",
    score: 24,
    riskLevel: "healthy",
    icon: "🩸",
    causes: ["Lifestyle score", "Fitness score", "Nutrition score"],
    effects: ["Blood sugar issues", "Nerve damage", "Vision problems"],
    insights: ["Blood sugar monitoring", "Carb control", "Regular exercise"],
    lifestyleContribution: 48,
    healthRank: 560,
    description: "Type 2 Diabetes is a chronic condition affecting how the body processes blood sugar."
  }
];

export const getRiskColor = (riskLevel) => {
  switch (riskLevel) {
    case "healthy":
      return "#4ade80";
    case "increased":
      return "#fbbf24";
    case "high":
      return "#fb923c";
    case "veryHigh":
      return "#ef4444";
    default:
      return "#4ade80";
  }
};

export const getRiskLabel = (score) => {
  if (score <= 25) return "Healthy";
  if (score <= 50) return "Increased Risk";
  if (score <= 75) return "High Risk";
  return "Very High Risk";
};
