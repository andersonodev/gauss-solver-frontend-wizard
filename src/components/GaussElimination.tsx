
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calculator, RotateCcw } from 'lucide-react';
import MatrixInput from './MatrixInput';
import SolutionDisplay from './SolutionDisplay';
import { gaussElimination } from '@/utils/gaussUtils';
import { useToast } from '@/hooks/use-toast';

const GaussElimination = () => {
  const [matrix, setMatrix] = useState<number[][]>([]);
  const [size, setSize] = useState(3);
  const [solution, setSolution] = useState<{
    steps: { matrix: number[][], description: string }[];
    result: number[] | null;
  } | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const { toast } = useToast();

  const handleCalculate = () => {
    if (!matrix.length) {
      toast({
        title: "Erro",
        description: "Por favor, insira uma matriz válida.",
        variant: "destructive",
      });
      return;
    }

    setIsCalculating(true);
    
    setTimeout(() => {
      try {
        const result = gaussElimination(matrix);
        setSolution(result);
        toast({
          title: "Sucesso!",
          description: "Sistema resolvido com sucesso.",
        });
      } catch (error) {
        toast({
          title: "Erro no cálculo",
          description: error instanceof Error ? error.message : "Erro desconhecido",
          variant: "destructive",
        });
      } finally {
        setIsCalculating(false);
      }
    }, 500);
  };

  const handleReset = () => {
    setMatrix([]);
    setSolution(null);
    toast({
      title: "Reset realizado",
      description: "Calculadora limpa e pronta para novo cálculo.",
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Calculator className="w-6 h-6" />
            Entrada da Matriz
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <MatrixInput 
            size={size} 
            onSizeChange={setSize}
            onMatrixChange={setMatrix}
            matrix={matrix}
          />
          
          <div className="flex gap-4 mt-6">
            <Button 
              onClick={handleCalculate}
              disabled={isCalculating || !matrix.length}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
            >
              {isCalculating ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Calculando...
                </div>
              ) : (
                <>
                  <Calculator className="w-4 h-4 mr-2" />
                  Resolver Sistema
                </>
              )}
            </Button>
            
            <Button 
              onClick={handleReset}
              variant="outline"
              className="border-2 hover:bg-gray-50 transition-all duration-300"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Limpar
            </Button>
          </div>
        </CardContent>
      </Card>

      {solution && (
        <SolutionDisplay solution={solution} />
      )}
    </div>
  );
};

export default GaussElimination;
