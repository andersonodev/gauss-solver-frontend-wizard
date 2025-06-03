
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface SolutionDisplayProps {
  solution: {
    steps: { matrix: number[][], description: string }[];
    result: number[] | null;
  };
}

const SolutionDisplay: React.FC<SolutionDisplayProps> = ({ solution }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const formatNumber = (num: number): string => {
    if (Math.abs(num) < 1e-10) return '0';
    return Math.abs(num - Math.round(num)) < 1e-10 
      ? Math.round(num).toString() 
      : num.toFixed(3);
  };

  const renderMatrix = (matrix: number[][]) => (
    <div className="grid gap-1 place-items-center bg-gray-50 p-4 rounded-lg">
      {matrix.map((row, rowIndex) => (
        <div key={rowIndex} className="flex items-center gap-2">
          <span className="text-sm text-gray-400 w-4">
            {rowIndex === Math.floor(matrix.length / 2) ? '[' : ' '}
          </span>
          
          {row.map((cell, colIndex) => (
            <React.Fragment key={colIndex}>
              <div className="w-16 h-10 flex items-center justify-center bg-white border rounded text-sm font-mono">
                {formatNumber(cell)}
              </div>
              
              {colIndex === row.length - 2 && (
                <span className="text-lg font-bold text-blue-600 mx-1">|</span>
              )}
            </React.Fragment>
          ))}
          
          <span className="text-sm text-gray-400 w-4">
            {rowIndex === Math.floor(matrix.length / 2) ? ']' : ' '}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Navegação dos passos */}
      <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
        <CardHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-t-lg">
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle className="w-6 h-6" />
              Solução Passo a Passo
            </span>
            <Badge variant="secondary" className="bg-white/20 text-white">
              Passo {currentStep + 1} de {solution.steps.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Button
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                variant="outline"
                size="sm"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Anterior
              </Button>
              
              <div className="text-center">
                <h3 className="font-semibold text-lg mb-2">
                  {solution.steps[currentStep]?.description}
                </h3>
              </div>
              
              <Button
                onClick={() => setCurrentStep(Math.min(solution.steps.length - 1, currentStep + 1))}
                disabled={currentStep === solution.steps.length - 1}
                variant="outline"
                size="sm"
              >
                Próximo
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            
            {solution.steps[currentStep] && renderMatrix(solution.steps[currentStep].matrix)}
          </div>
        </CardContent>
      </Card>

      {/* Resultado final */}
      <Card className="shadow-lg border-0 bg-white/70 backdrop-blur-sm">
        <CardHeader className={`${
          solution.result 
            ? 'bg-gradient-to-r from-green-600 to-emerald-600' 
            : 'bg-gradient-to-r from-red-600 to-pink-600'
        } text-white rounded-t-lg`}>
          <CardTitle className="flex items-center gap-2">
            {solution.result ? (
              <CheckCircle className="w-6 h-6" />
            ) : (
              <AlertCircle className="w-6 h-6" />
            )}
            Resultado Final
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {solution.result ? (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-4 text-green-700">
                  Sistema resolvido com sucesso!
                </h3>
              </div>
              
              <div className="grid gap-2 max-w-md mx-auto">
                {solution.result.map((value, index) => (
                  <div key={index} className="flex items-center justify-between bg-green-50 p-3 rounded-lg border border-green-200">
                    <span className="font-semibold text-green-800">
                      x<sub>{index + 1}</sub> =
                    </span>
                    <span className="font-mono text-lg text-green-700">
                      {formatNumber(value)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="text-red-600 font-semibold mb-2">
                Sistema sem solução única
              </div>
              <p className="text-sm text-gray-600">
                O sistema pode ser inconsistente ou ter infinitas soluções.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SolutionDisplay;
