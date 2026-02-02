// 1. Набор чистых функций для работы с массивами
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
// Функция, которая принимает массив чисел и возвращает новый массив, содержащий только числа, кратные заданному числу
function filterMultiples(numbers, divisor) {
    return numbers.filter(function (num) { return num % divisor === 0; });
}
// Функция, которая принимает массив строк и возвращает новую строку, содержащую все строки, объединенные заданным разделителем
function joinStrings(strings, separator) {
    return strings.join(separator);
}
// Функция, которая принимает массив объектов и возвращает новый массив, отсортированный по значению определенного свойства
function sortByProperty(objects, property) {
    return __spreadArray([], objects, true).sort(function (a, b) {
        if (a[property] < b[property])
            return -1;
        if (a[property] > b[property])
            return 1;
        return 0;
    });
}
// 2. Функция для логирования вызовов
// Функция, которая принимает другую функцию в качестве аргумента и возвращает новую функцию, которая выполняет логирование перед вызовом исходной функции
function withLogging(func) {
    return function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        console.log("\u0412\u044B\u0437\u043E\u0432 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 ".concat(func.name, " \u0441 \u0430\u0440\u0433\u0443\u043C\u0435\u043D\u0442\u0430\u043C\u0438:"), args);
        return func.apply(void 0, args);
    };
}
// Примеры использования:
// Пример для фильтрации кратных чисел
var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var multiplesOf2 = filterMultiples(numbers, 2);
console.log('Числа, кратные 2:', multiplesOf2); // [2, 4, 6, 8, 10]
// Пример для объединения строк
var strings = ['Hello', 'World', 'TypeScript'];
var joinedString = joinStrings(strings, ' - ');
console.log('Объединенная строка:', joinedString);
var people = [
    { name: 'Alice', age: 30 },
    { name: 'Bob', age: 25 },
    { name: 'Charlie', age: 35 }
];
var sortedByAge = sortByProperty(people, 'age');
console.log('Отсортировано по возрасту:', sortedByAge);

var loggedFilter = withLogging(filterMultiples);
var result = loggedFilter([1, 2, 3, 4, 5], 2);
// В консоли: "Вызов функции filterMultiples с аргументами: [[1, 2, 3, 4, 5], 2]"
console.log('Результат с логированием:', result); // [2, 4]
