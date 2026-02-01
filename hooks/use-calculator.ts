import { useCallback, useState } from 'react';

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  operation: string | null;
  waitingForNewValue: boolean;
  isScientificMode: boolean;
  memory: number;
  history: string[];
}

const initialState: CalculatorState = {
  display: '0',
  previousValue: null,
  operation: null,
  waitingForNewValue: false,
  isScientificMode: false,
  memory: 0,
  history: [],
};

export const useCalculator = () => {
  const [state, setState] = useState<CalculatorState>(initialState);

  const addToHistory = useCallback((expression: string) => {
    setState(prev => ({
      ...prev,
      history: [expression, ...prev.history.slice(0, 9)] // Keep last 10 entries
    }));
  }, []);

  const inputNumber = useCallback((num: string) => {
    setState(prev => {
      if (prev.waitingForNewValue) {
        return {
          ...prev,
          display: num,
          waitingForNewValue: false,
        };
      }
      
      if (prev.display === '0') {
        return { ...prev, display: num };
      }
      
      return {
        ...prev,
        display: prev.display + num,
      };
    });
  }, []);

  const inputDecimal = useCallback(() => {
    setState(prev => {
      if (prev.waitingForNewValue) {
        return {
          ...prev,
          display: '0.',
          waitingForNewValue: false,
        };
      }
      
      if (prev.display.indexOf('.') === -1) {
        return {
          ...prev,
          display: prev.display + '.',
        };
      }
      
      return prev;
    });
  }, []);

  const clear = useCallback(() => {
    setState(initialState);
  }, []);

  const performCalculation = useCallback((nextOperation?: string) => {
    setState(prev => {
      const inputValue = parseFloat(prev.display);
      
      if (prev.previousValue === null) {
        return {
          ...prev,
          previousValue: inputValue,
          operation: nextOperation || null,
          waitingForNewValue: true,
        };
      }
      
      if (prev.operation) {
        const currentValue = prev.previousValue || 0;
        let result: number;
        
        switch (prev.operation) {
          case '+':
            result = currentValue + inputValue;
            break;
          case '-':
            result = currentValue - inputValue;
            break;
          case '×':
            result = currentValue * inputValue;
            break;
          case '÷':
            result = inputValue !== 0 ? currentValue / inputValue : 0;
            break;
          case '^':
            result = Math.pow(currentValue, inputValue);
            break;
          default:
            return prev;
        }
        
        const expression = `${currentValue} ${prev.operation} ${inputValue} = ${result}`;
        addToHistory(expression);
        
        return {
          ...prev,
          display: String(result),
          previousValue: nextOperation ? result : null,
          operation: nextOperation || null,
          waitingForNewValue: true,
        };
      }
      
      return prev;
    });
  }, [addToHistory]);

  const toggleSign = useCallback(() => {
    setState(prev => {
      const currentValue = parseFloat(prev.display);
      const newValue = -currentValue;
      return {
        ...prev,
        display: String(newValue),
      };
    });
  }, []);

  const percentage = useCallback(() => {
    setState(prev => {
      const currentValue = parseFloat(prev.display);
      const result = currentValue / 100;
      return {
        ...prev,
        display: String(result),
        waitingForNewValue: true,
      };
    });
  }, []);

  const performScientificFunction = useCallback((func: string) => {
    setState(prev => {
      const inputValue = parseFloat(prev.display);
      let result: number;
      
      switch (func) {
        case 'sin':
          result = Math.sin(inputValue * Math.PI / 180);
          break;
        case 'cos':
          result = Math.cos(inputValue * Math.PI / 180);
          break;
        case 'tan':
          result = Math.tan(inputValue * Math.PI / 180);
          break;
        case 'ln':
          result = Math.log(inputValue);
          break;
        case 'log':
          result = Math.log10(inputValue);
          break;
        case '√':
          result = Math.sqrt(inputValue);
          break;
        case 'x²':
          result = inputValue * inputValue;
          break;
        case '1/x':
          result = inputValue !== 0 ? 1 / inputValue : 0;
          break;
        case 'π':
          result = Math.PI;
          break;
        case 'e':
          result = Math.E;
          break;
        case '!':
          result = factorial(inputValue);
          break;
        default:
          return prev;
      }
      
      const expression = `${func}(${inputValue}) = ${result}`;
      addToHistory(expression);
      
      return {
        ...prev,
        display: String(result),
        waitingForNewValue: true,
      };
    });
  }, [addToHistory]);

  const toggleScientificMode = useCallback(() => {
    setState(prev => ({
      ...prev,
      isScientificMode: !prev.isScientificMode,
    }));
  }, []);

  const memoryStore = useCallback(() => {
    setState(prev => ({
      ...prev,
      memory: parseFloat(prev.display),
    }));
  }, []);

  const memoryRecall = useCallback(() => {
    setState(prev => ({
      ...prev,
      display: String(prev.memory),
      waitingForNewValue: true,
    }));
  }, []);

  const memoryClear = useCallback(() => {
    setState(prev => ({
      ...prev,
      memory: 0,
    }));
  }, []);

  return {
    state,
    inputNumber,
    inputDecimal,
    clear,
    performCalculation,
    performScientificFunction,
    toggleScientificMode,
    memoryStore,
    memoryRecall,
    memoryClear,
    toggleSign,
    percentage,
  };
};

function factorial(n: number): number {
  if (n < 0 || n !== Math.floor(n)) return NaN;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}