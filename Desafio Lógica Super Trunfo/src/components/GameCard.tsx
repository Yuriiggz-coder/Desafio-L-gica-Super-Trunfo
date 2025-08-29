import { CityCard, ComparisonAttribute } from '@/types/card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getAttributeValue, formatAttributeValue, calculatePopulationDensity } from '@/utils/gameLogic';
import { MapPin, Users, Square, DollarSign, Camera } from 'lucide-react';

interface GameCardProps {
  card: CityCard;
  isWinner?: boolean;
  highlightAttribute?: ComparisonAttribute;
  isComparing?: boolean;
}

export const GameCard = ({ card, isWinner, highlightAttribute, isComparing }: GameCardProps) => {
  const cardWithDensity = {
    ...card,
    populationDensity: calculatePopulationDensity(card)
  };

  const getAttributeIcon = (attribute: ComparisonAttribute) => {
    const iconMap = {
      population: Users,
      area: Square,
      gdp: DollarSign,
      touristAttractions: Camera,
      populationDensity: Users
    };
    return iconMap[attribute];
  };

  const attributes: ComparisonAttribute[] = ['population', 'area', 'gdp', 'touristAttractions', 'populationDensity'];

  return (
    <Card 
      className={`
        transition-all duration-500 transform hover:scale-105 bg-gradient-card shadow-card
        ${isWinner ? 'animate-winner-glow border-game-green border-2' : 'hover:shadow-card-hover'}
        ${isComparing ? 'animate-card-flip' : ''}
      `}
    >
      <CardHeader className="text-center pb-3">
        <div className="flex items-center justify-center gap-2 mb-2">
          <MapPin className="h-5 w-5 text-game-green" />
          <Badge variant="secondary" className="font-semibold">
            {card.state}
          </Badge>
        </div>
        <CardTitle className="text-xl font-bold text-foreground">
          {card.name}
        </CardTitle>
        <Badge variant="outline" className="w-fit mx-auto">
          Código: {card.code}
        </Badge>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {attributes.map((attribute) => {
          const Icon = getAttributeIcon(attribute);
          const value = getAttributeValue(cardWithDensity, attribute);
          const isHighlighted = highlightAttribute === attribute;
          
          return (
            <div 
              key={attribute}
              className={`
                flex items-center justify-between p-3 rounded-lg transition-all duration-300
                ${isHighlighted 
                  ? 'bg-gradient-primary text-white shadow-md transform scale-105' 
                  : 'bg-muted/50 hover:bg-muted/70'
                }
              `}
            >
              <div className="flex items-center gap-2">
                <Icon className={`h-4 w-4 ${isHighlighted ? 'text-white' : 'text-game-green'}`} />
                <span className={`text-sm font-medium ${isHighlighted ? 'text-white' : 'text-foreground'}`}>
                  {attribute === 'population' && 'População'}
                  {attribute === 'area' && 'Área'}
                  {attribute === 'gdp' && 'PIB'}
                  {attribute === 'touristAttractions' && 'Pontos Turísticos'}
                  {attribute === 'populationDensity' && 'Densidade Pop.'}
                </span>
              </div>
              <span className={`font-bold text-sm ${isHighlighted ? 'text-white' : 'text-foreground'}`}>
                {formatAttributeValue(value, attribute)}
              </span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};