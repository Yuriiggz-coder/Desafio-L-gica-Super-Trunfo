import { useState } from 'react';
import { CityCard, ComparisonResult, ComparisonAttribute } from '@/types/card';
import { GameCard } from './GameCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { compareCards, getAttributeLabel } from '@/utils/gameLogic';
import { Swords, Trophy, RotateCcw } from 'lucide-react';

interface ComparisonViewProps {
  cards: CityCard[];
  onBack: () => void;
}

export const ComparisonView = ({ cards, onBack }: ComparisonViewProps) => {
  const [selectedCards, setSelectedCards] = useState<CityCard[]>([]);
  const [comparisonResult, setComparisonResult] = useState<ComparisonResult | null>(null);
  const [selectedAttribute, setSelectedAttribute] = useState<ComparisonAttribute>('population');
  const [isComparing, setIsComparing] = useState(false);

  const availableAttributes: ComparisonAttribute[] = [
    'population', 'area', 'gdp', 'touristAttractions', 'populationDensity'
  ];

  const handleCardSelect = (card: CityCard) => {
    if (selectedCards.length < 2 && !selectedCards.find(c => c.id === card.id)) {
      setSelectedCards([...selectedCards, card]);
    }
  };

  const handleCompare = () => {
    if (selectedCards.length === 2) {
      setIsComparing(true);
      
      setTimeout(() => {
        const result = compareCards(selectedCards[0], selectedCards[1], selectedAttribute);
        setComparisonResult(result);
        setIsComparing(false);
      }, 600);
    }
  };

  const handleReset = () => {
    setSelectedCards([]);
    setComparisonResult(null);
    setIsComparing(false);
  };

  const remainingCards = cards.filter(card => 
    !selectedCards.find(selected => selected.id === card.id)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack}>
          ← Voltar
        </Button>
        
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">Comparação de Cartas</h2>
          <p className="text-muted-foreground">Nível Novato</p>
        </div>
        
        <Button variant="ghost" onClick={handleReset}>
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      {/* Attribute Selection */}
      <Card className="bg-gradient-card shadow-card">
        <CardHeader>
          <CardTitle className="text-center">Escolha o Atributo para Comparação</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 justify-center">
            {availableAttributes.map((attribute) => (
              <Button
                key={attribute}
                variant={selectedAttribute === attribute ? "game" : "outline"}
                onClick={() => setSelectedAttribute(attribute)}
                disabled={comparisonResult !== null}
              >
                {getAttributeLabel(attribute)}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected Cards for Comparison */}
      {selectedCards.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-center">
            Cartas Selecionadas ({selectedCards.length}/2)
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedCards.map((card, index) => (
              <GameCard
                key={card.id}
                card={card}
                highlightAttribute={selectedAttribute}
                isComparing={isComparing}
                isWinner={comparisonResult?.winner.id === card.id}
              />
            ))}
          </div>

          {selectedCards.length === 2 && !comparisonResult && (
            <div className="text-center">
              <Button 
                variant="accent" 
                size="lg" 
                onClick={handleCompare}
                disabled={isComparing}
              >
                <Swords className="h-5 w-5 mr-2" />
                {isComparing ? 'Comparando...' : 'Comparar Cartas'}
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Comparison Result */}
      {comparisonResult && (
        <Card className="bg-gradient-primary text-white shadow-winner animate-bounce-in">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2 text-white">
              <Trophy className="h-6 w-6" />
              Resultado da Comparação
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            {comparisonResult.isDraw ? (
              <div>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  EMPATE!
                </Badge>
                <p className="mt-2 text-white">
                  Ambas as cartas têm o mesmo valor para {getAttributeLabel(selectedAttribute)}
                </p>
              </div>
            ) : (
              <div>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  🏆 {comparisonResult.winner.name} VENCEU!
                </Badge>
                <p className="mt-2 text-white">
                  {getAttributeLabel(selectedAttribute)}:{' '}
                  <span className="font-bold">{comparisonResult.winnerValue}</span> vs{' '}
                  <span className="opacity-75">{comparisonResult.loserValue}</span>
                </p>
                {selectedAttribute === 'populationDensity' && (
                  <p className="text-sm text-white/80">
                    (Menor densidade populacional vence)
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Available Cards */}
      {remainingCards.length > 0 && selectedCards.length < 2 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-center">
            Selecione {selectedCards.length === 0 ? 'duas cartas' : 'mais uma carta'} para comparar
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {remainingCards.map((card) => (
              <div 
                key={card.id}
                onClick={() => handleCardSelect(card)}
                className="cursor-pointer transform transition-transform hover:scale-105"
              >
                <GameCard card={card} />
              </div>
            ))}
          </div>
        </div>
      )}

      {cards.length < 2 && (
        <Card className="bg-muted/20 border-dashed">
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">
              Você precisa de pelo menos 2 cartas cadastradas para fazer comparações.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};