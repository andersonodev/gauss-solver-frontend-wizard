
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface MatrixInputProps {
  size: number;
  onSizeChange: (size: number) => void;
  onMatrixChange: (matrix: number[][]) => void;
  matrix: number[][];
}

const MatrixInput: React.FC<MatrixInputProps> = ({ 
  size, 
  onSizeChange, 
  onMatrixChange, 
  matrix 
}) => {
  
  const handleSizeChange = (newSize: string) => {
    const sizeNum = parseInt(newSize);
    onSizeChange(sizeNum);
    
    // Inicializar matriz com zeros
    const newMatrix = Array(sizeNum).fill(null).map(() => 
      Array(sizeNum + 1).fill(0)
    );
    onMatrixChange(newMatrix);
  };

  const handleCellChange = (row: number, col: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    const newMatrix = [...matrix];
    if (!newMatrix[row]) {
      newMatrix[row] = Array(size + 1).fill(0);
    }
    newMatrix[row][col] = numValue;
    onMatrixChange(newMatrix);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Label htmlFor="matrix-size" className="text-sm font-medium">
          Tamanho da matriz:
        </Label>
        <Select onValueChange={handleSizeChange} defaultValue="3">
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Tamanho" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2">2x3</SelectItem>
            <SelectItem value="3">3x4</SelectItem>
            <SelectItem value="4">4x5</SelectItem>
            <SelectItem value="5">5x6</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg">
        <Label className="text-sm font-medium mb-3 block">
          Matriz Aumentada (Sistema: Ax = b)
        </Label>
        
        <div className="grid gap-2 place-items-center">
          {Array.from({ length: size }, (_, row) => (
            <div key={row} className="flex items-center gap-2">
              <span className="text-sm text-gray-500 w-4">
                {row === Math.floor(size / 2) ? '[' : ' '}
              </span>
              
              {Array.from({ length: size + 1 }, (_, col) => (
                <React.Fragment key={col}>
                  <Input
                    type="number"
                    step="any"
                    className="w-16 h-10 text-center text-sm"
                    placeholder="0"
                    value={matrix[row]?.[col] || ''}
                    onChange={(e) => handleCellChange(row, col, e.target.value)}
                  />
                  
                  {col === size - 1 && (
                    <span className="text-lg font-bold text-blue-600 mx-2">|</span>
                  )}
                </React.Fragment>
              ))}
              
              <span className="text-sm text-gray-500 w-4">
                {row === Math.floor(size / 2) ? ']' : ' '}
              </span>
            </div>
          ))}
        </div>
        
        <div className="mt-3 text-xs text-gray-600 text-center">
          Formato: [A | b] onde Ax = b é o sistema de equações
        </div>
      </div>
    </div>
  );
};

export default MatrixInput;
