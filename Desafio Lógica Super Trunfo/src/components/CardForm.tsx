import { useState } from 'react';
import { CityCard } from '@/types/card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle } from 'lucide-react';

interface CardFormProps {
  onAddCard: (card: CityCard) => void;
}

export const CardForm = ({ onAddCard }: CardFormProps) => {
  const [formData, setFormData] = useState({
    state: '',
    code: '',
    name: '',
    population: '',
    area: '',
    gdp: '',
    touristAttractions: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const card: CityCard = {
      id: crypto.randomUUID(),
      state: formData.state,
      code: formData.code,
      name: formData.name,
      population: parseInt(formData.population),
      area: parseFloat(formData.area),
      gdp: parseFloat(formData.gdp),
      touristAttractions: parseInt(formData.touristAttractions)
    };

    onAddCard(card);
    
    // Reset form
    setFormData({
      state: '',
      code: '',
      name: '',
      population: '',
      area: '',
      gdp: '',
      touristAttractions: ''
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const isFormValid = Object.values(formData).every(value => value.trim() !== '');

  return (
    <Card className="bg-gradient-card shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <PlusCircle className="h-6 w-6 text-game-green" />
          Cadastrar Nova Carta
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="state">Estado</Label>
              <Input
                id="state"
                value={formData.state}
                onChange={(e) => handleChange('state', e.target.value)}
                placeholder="Ex: São Paulo"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="code">Código da Carta</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => handleChange('code', e.target.value)}
                placeholder="Ex: SP-001"
                required
              />
            </div>
            
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="name">Nome da Cidade</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Ex: São Paulo"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="population">População</Label>
              <Input
                id="population"
                type="number"
                value={formData.population}
                onChange={(e) => handleChange('population', e.target.value)}
                placeholder="Ex: 12325232"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="area">Área (km²)</Label>
              <Input
                id="area"
                type="number"
                step="0.01"
                value={formData.area}
                onChange={(e) => handleChange('area', e.target.value)}
                placeholder="Ex: 1521.11"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="gdp">PIB (bilhões)</Label>
              <Input
                id="gdp"
                type="number"
                step="0.1"
                value={formData.gdp}
                onChange={(e) => handleChange('gdp', e.target.value)}
                placeholder="Ex: 833.6"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="touristAttractions">Pontos Turísticos</Label>
              <Input
                id="touristAttractions"
                type="number"
                value={formData.touristAttractions}
                onChange={(e) => handleChange('touristAttractions', e.target.value)}
                placeholder="Ex: 27"
                required
              />
            </div>
          </div>
          
          <Button 
            type="submit" 
            variant="game" 
            className="w-full" 
            disabled={!isFormValid}
          >
            <PlusCircle className="h-4 w-4 mr-2" />
            Adicionar Carta
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};