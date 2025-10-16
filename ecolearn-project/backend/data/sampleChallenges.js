// data/sampleChallenges.js
const sampleChallenges = [
  {
    title: "Plant a Tree",
    description: "Plant a native tree species in your community and document its growth",
    category: "biodiversity",
    difficulty: "medium",
    points: 500,
    verificationType: "photo",
    impactMetrics: {
      co2Reduced: 22, // kg per year
      waterSaved: 0,
      wasteReduced: 0
    }
  },
  {
    title: "Plastic-Free Day",
    description: "Go one full day without using any single-use plastic items",
    category: "waste",
    difficulty: "easy",
    points: 200,
    verificationType: "photo",
    impactMetrics: {
      co2Reduced: 2,
      waterSaved: 10,
      wasteReduced: 1
    }
  },
  {
    title: "Water Conservation Audit",
    description: "Conduct a water usage audit at home and implement 3 conservation measures",
    category: "water",
    difficulty: "hard",
    points: 800,
    verificationType: "photo",
    impactMetrics: {
      co2Reduced: 5,
      waterSaved: 1000, // liters per month
      wasteReduced: 0
    }
  }
];
