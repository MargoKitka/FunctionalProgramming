// Функция, которая принимает массив чисел и возвращает новый массив, содержащий только числа, кратные заданному числу
function filterMultiples(numbers: number[], divisor: number): number[] {
    return numbers.filter(num => num % divisor === 0);
}

// Функция, которая принимает массив строк и возвращает новую строку, содержащую все строки, объединенные заданным разделителем
function joinStrings(strings: string[], separator: string): string {
    return strings.join(separator);
}

// Функция, которая принимает массив объектов и возвращает новый массив, отсортированный по значению определенного свойства
function sortByProperty<T>(objects: T[], property: keyof T): T[] {
    return [...objects].sort((a, b) => {
        if (a[property] < b[property]) return -1;
        if (a[property] > b[property]) return 1;
        return 0;
    });
}

// Функция, которая принимает другую функцию в качестве аргумента и возвращает новую функцию, которая выполняет логирование перед вызовом исходной функции
function withLogging<T extends (...args: any[]) => any>(
    func: T
): (...args: Parameters<T>) => ReturnType<T> {
    return (...args: Parameters<T>): ReturnType<T> => {
        console.log(`Вызов функции ${func.name} с аргументами:`, args);
        return func(...args);
    };
}


const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const multiplesOfnumber = filterMultiples(numbers, 2);
console.log('Числа, кратные 2:', multiplesOfnumber);


const strings = ['Бро', 'ты выживешь', 'и т.д.'];
const joinedString = joinStrings(strings, '♥');
console.log('Объединенная строка:', joinedString);


interface Person {
    name: string;
    age: number;
}

const people: Person[] = [
    { name: 'Сквидвард', age: 30 },
    { name: 'Спанчбоб', age: 25 },
    { name: 'Мистер Крабс', age: 55 }
];

const sortedByAge = sortByProperty(people, 'age');
console.log('Красти крабс по возрасту:', sortedByAge);

const loggedFilter = withLogging(filterMultiples);
const result = loggedFilter([1, 2, 3, 4, 5], 2);

console.log('Результат с логированием:', result);
