import { useState } from 'react';
import { CityCard, GameLevel } from '@/types/card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CardForm } from '@/components/CardForm';
import { ComparisonView } from '@/components/ComparisonView';
import { GameCard } from '@/components/GameCard';
import { Trash2, Users, Trophy, Crown } from 'lucide-react';

const Index = () => {
  const [gameLevel, setGameLevel] = useState<GameLevel | null>(null);
  const [cards, setCards] = useState<CityCard[]>([]);
  const [currentView, setCurrentView] = useState<'menu' | 'cards' | 'comparison'>('menu');

  const handleAddCard = (card: CityCard) => {
    setCards(prev => [...prev, card]);
  };

  const handleRemoveCard = (cardId: string) => {
    setCards(prev => prev.filter(card => card.id !== cardId));
  };

  const handleLevelSelect = (level: GameLevel) => {
    setGameLevel(level);
    setCurrentView('cards');
  };

  const handleBackToMenu = () => {
    setCurrentView('menu');
    setGameLevel(null);
  };

  const renderMenu = () => (
    <div className="min-h-screen bg-gradient-to-br from-game-green/10 via-game-gold/10 to-game-blue/10 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3 bg-gradient-primary px-6 py-3 rounded-full">
            <Trophy className="h-8 w-8 text-white" />
            <h1 className="text-3xl font-bold text-white">Super Trunfo</h1>
          </div>
          <p className="text-xl text-muted-foreground">Desafio Países - Comparação das Cartas</p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Desenvolva suas habilidades com comparação de cartas baseadas em atributos de cidades.
            Cada nível adiciona novas funcionalidades e complexidades!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card 
            className="cursor-pointer transition-all duration-300 hover:scale-105 bg-gradient-card shadow-card hover:shadow-card-hover"
            onClick={() => handleLevelSelect('novato')}
          >
            <CardHeader className="text-center">
              <Users className="h-12 w-12 mx-auto text-game-green mb-2" />
              <CardTitle className="text-xl">🏅 Nível Novato</CardTitle>
              <Badge variant="secondary">Recomendado</Badge>
            </CardHeader>
            <CardContent className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Implementação básica de comparação usando estruturas if/else
              </p>
              <ul className="text-xs text-muted-foreground space-y-1 text-left">
                <li>• Cadastro de cartas</li>
                <li>• Comparação simples</li>
                <li>• Exibição de resultados</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="opacity-60 bg-gradient-card shadow-card">
            <CardHeader className="text-center">
              <Crown className="h-12 w-12 mx-auto text-game-gold mb-2" />
              <CardTitle className="text-xl">🏅 Nível Aventureiro</CardTitle>
              <Badge variant="outline">Em Breve</Badge>
            </CardHeader>
            <CardContent className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Menu interativo e comparação aninhada com switch
              </p>
              <ul className="text-xs text-muted-foreground space-y-1 text-left">
                <li>• Menu interativo</li>
                <li>• Comparação aninhada</li>
                <li>• Múltiplos atributos</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="opacity-60 bg-gradient-card shadow-card">
            <CardHeader className="text-center">
              <Trophy className="h-12 w-12 mx-auto text-game-blue mb-2" />
              <CardTitle className="text-xl">🏅 Nível Mestre</CardTitle>
              <Badge variant="outline">Em Breve</Badge>
            </CardHeader>
            <CardContent className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Funcionalidades avançadas com operadores ternários
              </p>
              <ul className="text-xs text-muted-foreground space-y-1 text-left">
                <li>• Dois atributos simultâneos</li>
                <li>• Lógica complexa</li>
                <li>• Menus dinâmicos</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderCardsView = () => (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={handleBackToMenu}>
            ← Voltar ao Menu
          </Button>
          
          <div className="text-center">
            <Badge variant="secondary" className="mb-2">
              {gameLevel === 'novato' && '🏅 Nível Novato'}
              {gameLevel === 'aventureiro' && '🏅 Nível Aventureiro'}
              {gameLevel === 'mestre' && '🏅 Nível Mestre'}
            </Badge>
            <h2 className="text-2xl font-bold text-foreground">Gerenciar Cartas</h2>
          </div>
          
          {cards.length >= 2 && (
            <Button 
              variant="game" 
              onClick={() => setCurrentView('comparison')}
            >
              Comparar Cartas
            </Button>
          )}
        </div>

        <CardForm onAddCard={handleAddCard} />

        {cards.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              Cartas Cadastradas ({cards.length})
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cards.map((card) => (
                <div key={card.id} className="relative group">
                  <GameCard card={card} />
                  <Button
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleRemoveCard(card.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {cards.length === 0 && (
          <Card className="bg-muted/20 border-dashed">
            <CardContent className="text-center py-12">
              <Trophy className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Nenhuma carta cadastrada</h3>
              <p className="text-muted-foreground">
                Comece cadastrando suas primeira carta de cidade acima!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );

  if (currentView === 'menu') {
    return renderMenu();
  }

  if (currentView === 'comparison') {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-6xl mx-auto">
          <ComparisonView 
            cards={cards} 
            onBack={() => setCurrentView('cards')} 
          />
        </div>
      </div>
    );
  }

  return renderCardsView();
};

export default Index;
