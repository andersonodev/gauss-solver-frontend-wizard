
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

  // Fase de eliminação com pivoteamento parcial
  for (let i = 0; i < n; i++) {
    // Encontrar o pivô (maior elemento em valor absoluto da coluna i, nas linhas i até n-1)
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(matrix[k][i]) > Math.abs(matrix[maxRow][i])) {
        maxRow = k;
      }
    }

    // Trocar linhas se necessário (pivoteamento)
    if (maxRow !== i) {
      [matrix[i], matrix[maxRow]] = [matrix[maxRow], matrix[i]];
      steps.push({
        matrix: matrix.map(row => [...row]),
        description: `Pivoteamento: troca L${i + 1} ↔ L${maxRow + 1} (|${formatNumber(matrix[i][i])}| é o maior pivô)`
      });
    }

    // Verificar se o pivô é zero (sistema singular)
    if (Math.abs(matrix[i][i]) < 1e-10) {
      steps.push({
        matrix: matrix.map(row => [...row]),
        description: `Pivô nulo encontrado na posição (${i + 1}, ${i + 1}) - sistema sem solução única`
      });
      return {
        steps,
        result: null
      };
    }

    // Eliminar elementos abaixo do pivô
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(matrix[k][i]) > 1e-10) {
        const factor = matrix[k][i] / matrix[i][i];
        
        // Aplicar a operação elementar: Lk = Lk - factor * Li
        for (let j = i; j < m; j++) {
          matrix[k][j] -= factor * matrix[i][j];
        }
        
        steps.push({
          matrix: matrix.map(row => [...row]),
          description: `L${k + 1} = L${k + 1} - (${formatNumber(factor)}) × L${i + 1}`
        });
      }
    }
  }

  // Verificar se chegamos a uma forma escalonada válida
  for (let i = 0; i < n; i++) {
    if (Math.abs(matrix[i][i]) < 1e-10) {
      steps.push({
        matrix: matrix.map(row => [...row]),
        description: 'Sistema inconsistente ou com infinitas soluções'
      });
      return {
        steps,
        result: null
      };
    }
  }

  // Fase de substituição regressiva (back substitution)
  const solution = new Array(n).fill(0);
  
  for (let i = n - 1; i >= 0; i--) {
    solution[i] = matrix[i][n]; // Termo independente
    
    // Subtrair os termos já conhecidos
    for (let j = i + 1; j < n; j++) {
      solution[i] -= matrix[i][j] * solution[j];
    }
    
    // Dividir pelo coeficiente diagonal
    solution[i] /= matrix[i][i];
    
    steps.push({
      matrix: matrix.map(row => [...row]),
      description: `x${i + 1} = ${formatNumber(solution[i])} (substituição regressiva)`
    });
  }

  steps.push({
    matrix: matrix.map(row => [...row]),
    description: 'Solução final encontrada pelo método de Gauss com pivoteamento parcial!'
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
