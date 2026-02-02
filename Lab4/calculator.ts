// Типы для функционального программирования
type Operator = '+' | '-' | '*' | '/' | '^' | '√';
type Calculation = {
    expression: string;
    result: number;
    timestamp: Date;
};

// Чистые функции без побочных эффектов
const operations = {
    '+': (a: number, b: number) => a + b,
    '-': (a: number, b: number) => a - b,
    '*': (a: number, b: number) => a * b,
    '/': (a: number, b: number) => a / b,
    '^': (a: number, b: number) => Math.pow(a, b),
    '√': (a: number) => Math.sqrt(a)
} as const;

// Функции для работы с историей (чистые функции)
const addToHistory = (history: Calculation[], calculation: Calculation): Calculation[] => 
    [...history, calculation];

const clearHistory = (): Calculation[] => [];

// Функции для вычислений
const calculate = (operator: Operator, current: number, input?: number): number => {
    if (operator === '√') {
        return operations[operator](current);
    }
    if (input !== undefined) {
        return operations[operator](current, input);
    }
    return current;
};

// Состояние приложения
interface CalculatorState {
    display: string;
    currentValue: number;
    previousValue: number | null;
    operator: Operator | null;
    waitingForNewValue: boolean;
    calculationHistory: Calculation[];
}

// Начальное состояние
const initialState: CalculatorState = {
    display: '0',
    currentValue: 0,
    previousValue: null,
    operator: null,
    waitingForNewValue: false,
    calculationHistory: []
};

// Функции-редьюсеры для обновления состояния
const inputDigit = (state: CalculatorState, digit: string): CalculatorState => {
    const newDisplay = state.waitingForNewValue || state.display === '0' 
        ? digit 
        : state.display + digit;
    
    return {
        ...state,
        display: newDisplay,
        currentValue: parseFloat(newDisplay),
        waitingForNewValue: false
    };
};

const inputDecimal = (state: CalculatorState): CalculatorState => {
    if (!state.display.includes('.')) {
        return {
            ...state,
            display: state.display + '.',
            waitingForNewValue: false
        };
    }
    return state;
};

const performOperation = (state: CalculatorState, newOperator: Operator): CalculatorState => {
    if (state.operator && state.previousValue !== null && !state.waitingForNewValue) {
        const result = calculate(state.operator, state.previousValue, state.currentValue);
        const expression = `${state.previousValue} ${state.operator} ${state.currentValue}`;
        
        return {
            ...state,
            display: result.toString(),
            currentValue: result,
            previousValue: result,
            operator: newOperator,
            waitingForNewValue: true,
            calculationHistory: addToHistory(state.calculationHistory, {
                expression,
                result,
                timestamp: new Date()
            })
        };
    }
    
    return {
        ...state,
        previousValue: state.currentValue,
        operator: newOperator,
        waitingForNewValue: true
    };
};

const calculateResult = (state: CalculatorState): CalculatorState => {
    if (state.operator && state.previousValue !== null) {
        const result = calculate(state.operator, state.previousValue, state.currentValue);
        const expression = state.operator === '√' 
            ? `√${state.previousValue}`
            : `${state.previousValue} ${state.operator} ${state.currentValue}`;
        
        return {
            ...initialState,
            display: result.toString(),
            currentValue: result,
            calculationHistory: addToHistory(state.calculationHistory, {
                expression,
                result,
                timestamp: new Date()
            })
        };
    }
    return state;
};

const clearCalculator = (): CalculatorState => initialState;

// DOM элементы
class CalculatorView {
    private display: HTMLDivElement;
    private historyList: HTMLUListElement;
    private buttons: Map<string, HTMLButtonElement>;
    
    constructor() {
        this.display = document.getElementById('display') as HTMLDivElement;
        this.historyList = document.getElementById('history-list') as HTMLUListElement;
        this.buttons = new Map();
        
        this.initializeButtons();
    }
    
    private initializeButtons(): void {
        const buttonElements = document.querySelectorAll('.calculator button');
        buttonElements.forEach(btn => {
            this.buttons.set(btn.textContent || '', btn as HTMLButtonElement);
        });
    }
    
    updateDisplay(value: string): void {
        this.display.textContent = value;
    }
    
    updateHistory(history: Calculation[]): void {
        this.historyList.innerHTML = '';
        
        history.slice(-5).reverse().forEach(calc => {
            const li = document.createElement('li');
            li.textContent = `${calc.expression} = ${calc.result}`;
            li.title = calc.timestamp.toLocaleTimeString();
            this.historyList.appendChild(li);
        });
    }
    
    bindButtonClick(buttonText: string, handler: () => void): void {
        const button = this.buttons.get(buttonText);
        if (button) {
            button.addEventListener('click', handler);
        }
    }
}

// Главный контроллер приложения
class CalculatorController {
    private state: CalculatorState;
    private view: CalculatorView;
    
    constructor() {
        this.state = initialState;
        this.view = new CalculatorView();
        this.initializeEventHandlers();
        this.updateView();
    }
    
    private initializeEventHandlers(): void {
        // Цифры
        for (let i = 0; i <= 9; i++) {
            this.view.bindButtonClick(i.toString(), () => {
                this.state = inputDigit(this.state, i.toString());
                this.updateView();
            });
        }
        
        // Операторы
        const operators: { [key: string]: Operator } = {
            '+': '+',
            '-': '-',
            '×': '*',
            '÷': '/',
            'x^y': '^',
            '√': '√'
        };
        
        Object.entries(operators).forEach(([buttonText, operator]) => {
            this.view.bindButtonClick(buttonText, () => {
                this.state = performOperation(this.state, operator);
                this.updateView();
            });
        });
        
        // Десятичная точка
        this.view.bindButtonClick('.', () => {
            this.state = inputDecimal(this.state);
            this.updateView();
        });
        
        // Равно
        this.view.bindButtonClick('=', () => {
            this.state = calculateResult(this.state);
            this.updateView();
        });
        
        // Очистка
        this.view.bindButtonClick('AC', () => {
            this.state = clearCalculator();
            this.updateView();
        });
        
        // Очистка истории
        this.view.bindButtonClick('C', () => {
            this.state = {
                ...this.state,
                calculationHistory: clearHistory()
            };
            this.updateView();
        });
    }
    
    private updateView(): void {
        this.view.updateDisplay(this.state.display);
        this.view.updateHistory(this.state.calculationHistory);
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    new CalculatorController();
});
