export const calculateEmissions = (activity) => {
  const { category, type, value } = activity;
  
  // Approximate kg CO2e per unit
  const factors = {
    transportation: {
      car: 0.192, // per km
      bus: 0.105, // per km
      train: 0.041, // per km
      flight: 0.255, // per km
      bike: 0,
      walk: 0
    },
    energy: {
      electricity: 0.85, // per kWh (varies by region, using global avg)
      gas: 0.2 // per kWh equivalent
    },
    food: {
      vegan: 2.0, // per day
      vegetarian: 3.0, // per day
      pescatarian: 3.5, // per day
      meat: 5.5, // per day
      heavy_meat: 7.2 // per day
    }
  };

  if (!factors[category] || factors[category][type] === undefined) {
    return 0;
  }

  // Value is distance(km), energy(kWh), or days(for food)
  return parseFloat((factors[category][type] * Number(value)).toFixed(2));
};

export const getCategoryIcon = (category) => {
  switch (category) {
    case 'transportation': return 'Car';
    case 'energy': return 'Zap';
    case 'food': return 'Utensils';
    default: return 'Leaf';
  }
};
