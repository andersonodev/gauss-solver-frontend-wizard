
export interface GaussStep {
  matrix: number[][];
  description: string;
}

export interface GaussResult {
  steps: GaussStep[];
  result: number[] | null;
}

export function gaussElimination(inputMatrix: number[][]): GaussResult {
  if (!inputMatrix || inputMatrix.length === 0) {
    throw new Error('Matriz inválida');
  }

  const n = inputMatrix.length;
  const m = inputMatrix[0].length;
  
  if (m !== n + 1) {
    throw new Error('Matriz deve ser aumentada (n x n+1)');
  }

  // Criar cópia da matriz para não modificar a original
  let matrix = inputMatrix.map(row => [...row]);
  const steps: GaussStep[] = [];
  
  // Adicionar matriz inicial
  steps.push({
    matrix: matrix.map(row => [...row]),
    description: 'Matriz inicial do sistema'
  });

  // Fase de eliminação
  for (let i = 0; i < n; i++) {
    // Encontrar o pivô (maior elemento da coluna)
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(matrix[k][i]) > Math.abs(matrix[maxRow][i])) {
        maxRow = k;
      }
    }

    // Trocar linhas se necessário
    if (maxRow !== i) {
      [matrix[i], matrix[maxRow]] = [matrix[maxRow], matrix[i]];
      steps.push({
        matrix: matrix.map(row => [...row]),
        description: `Troca da linha ${i + 1} com a linha ${maxRow + 1} (pivotagem)`
      });
    }

    // Verificar se o pivô é zero
    if (Math.abs(matrix[i][i]) < 1e-10) {
      return {
        steps,
        result: null // Sistema sem solução única
      };
    }

    // Eliminar elementos abaixo do pivô
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(matrix[k][i]) > 1e-10) {
        const factor = matrix[k][i] / matrix[i][i];
        
        for (let j = i; j < m; j++) {
          matrix[k][j] -= factor * matrix[i][j];
        }
        
        steps.push({
          matrix: matrix.map(row => [...row]),
          description: `L${k + 1} = L${k + 1} - (${factor.toFixed(3)}) × L${i + 1}`
        });
      }
    }
  }

  // Verificar se o sistema tem solução
  for (let i = 0; i < n; i++) {
    if (Math.abs(matrix[i][i]) < 1e-10) {
      return {
        steps,
        result: null
      };
    }
  }

  // Fase de substituição regressiva
  const solution = new Array(n).fill(0);
  
  for (let i = n - 1; i >= 0; i--) {
    solution[i] = matrix[i][n];
    
    for (let j = i + 1; j < n; j++) {
      solution[i] -= matrix[i][j] * solution[j];
    }
    
    solution[i] /= matrix[i][i];
    
    if (i > 0) {
      steps.push({
        matrix: matrix.map(row => [...row]),
        description: `Calculando x${i + 1} = ${solution[i].toFixed(3)} (substituição regressiva)`
      });
    }
  }

  steps.push({
    matrix: matrix.map(row => [...row]),
    description: 'Sistema em forma escalonada - solução encontrada!'
  });

  return {
    steps,
    result: solution
  };
}

// Função auxiliar para formatar números
export function formatNumber(num: number, decimals: number = 3): string {
  if (Math.abs(num) < 1e-10) return '0';
  return Math.abs(num - Math.round(num)) < 1e-10 
    ? Math.round(num).toString() 
    : num.toFixed(decimals);
}

// Função para validar matriz
export function validateMatrix(matrix: number[][]): boolean {
  if (!matrix || matrix.length === 0) return false;
  
  const rows = matrix.length;
  const cols = matrix[0].length;
  
  // Verificar se é uma matriz aumentada válida
  if (cols !== rows + 1) return false;
  
  // Verificar se todas as linhas têm o mesmo número de colunas
  return matrix.every(row => row.length === cols);
}
