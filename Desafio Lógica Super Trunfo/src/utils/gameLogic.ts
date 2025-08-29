import { CityCard, ComparisonResult, ComparisonAttribute } from '@/types/card';

export const calculatePopulationDensity = (card: CityCard): number => {
  return Math.round(card.population / card.area);
};

export const compareCards = (
  card1: CityCard,
  card2: CityCard,
  attribute: ComparisonAttribute
): ComparisonResult => {
  const value1 = getAttributeValue(card1, attribute);
  const value2 = getAttributeValue(card2, attribute);

  // For population density, lower value wins
  const isReversed = attribute === 'populationDensity';
  
  let winner: CityCard;
  let loser: CityCard;
  let winnerValue: number;
  let loserValue: number;

  if (value1 === value2) {
    return {
      winner: card1,
      loser: card2,
      attribute,
      winnerValue: value1,
      loserValue: value2,
      isDraw: true
    };
  }

  if (isReversed ? value1 < value2 : value1 > value2) {
    winner = card1;
    loser = card2;
    winnerValue = value1;
    loserValue = value2;
  } else {
    winner = card2;
    loser = card1;
    winnerValue = value2;
    loserValue = value1;
  }

  return {
    winner,
    loser,
    attribute,
    winnerValue,
    loserValue,
    isDraw: false
  };
};

export const getAttributeValue = (card: CityCard, attribute: ComparisonAttribute): number => {
  switch (attribute) {
    case 'population':
      return card.population;
    case 'area':
      return card.area;
    case 'gdp':
      return card.gdp;
    case 'touristAttractions':
      return card.touristAttractions;
    case 'populationDensity':
      return calculatePopulationDensity(card);
    default:
      return 0;
  }
};

export const getAttributeLabel = (attribute: ComparisonAttribute): string => {
  const labels = {
    population: 'População',
    area: 'Área (km²)',
    gdp: 'PIB (bilhões)',
    touristAttractions: 'Pontos Turísticos',
    populationDensity: 'Densidade Populacional'
  };
  return labels[attribute];
};

export const formatAttributeValue = (value: number, attribute: ComparisonAttribute): string => {
  switch (attribute) {
    case 'population':
      return value.toLocaleString('pt-BR');
    case 'area':
      return `${value.toLocaleString('pt-BR')} km²`;
    case 'gdp':
      return `R$ ${value.toFixed(1)}B`;
    case 'touristAttractions':
      return value.toString();
    case 'populationDensity':
      return `${value.toLocaleString('pt-BR')} hab/km²`;
    default:
      return value.toString();
  }
};