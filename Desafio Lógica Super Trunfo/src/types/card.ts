export interface CityCard {
  id: string;
  state: string;
  code: string;
  name: string;
  population: number;
  area: number;
  gdp: number; // PIB in billions
  touristAttractions: number;
  populationDensity?: number; // Calculated field
}

export interface ComparisonResult {
  winner: CityCard;
  loser: CityCard;
  attribute: string;
  winnerValue: number;
  loserValue: number;
  isDraw?: boolean;
}

export type GameLevel = 'novato' | 'aventureiro' | 'mestre';

export type ComparisonAttribute = 
  | 'population'
  | 'area' 
  | 'gdp'
  | 'touristAttractions'
  | 'populationDensity';