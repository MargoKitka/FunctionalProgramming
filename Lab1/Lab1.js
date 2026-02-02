// Функция для четных чисел
const chetNumbers = (numbers) => {
  return numbers.filter(num => num % 2 === 0);
};

// Функция для возведения чисел в квадрат
const squareNumbers = (numbers) => {
  return numbers.map(num => num * num);
};

// Функция для фильтрации объектов по свойству
const filterObjectsProperty = (objects, property, value) => {
  return objects.filter(obj => obj[property] === value);
};

// Функция для суммы
const sumNumbers = (numbers) => {
  return numbers.reduce((sum, num) => sum + num, 0);
};

// Функция высшего порядка (принимает на вход функцию и элементы массива)
const applyFunctionToArray = (func, array) => {
  return array.map(func);
};

const getNumbersGreaterThan = (objects, property, threshold) => {
  return objects
    .filter(obj => obj[property] > threshold)
    .map(obj => obj[property]);
};

// Сумма квадратов четных чисел
const sumSquaresOfNumbers = (numbers) => {
  const evenNumbers = chetNumbers(numbers);
  const squaredNumbers = squareNumbers(evenNumbers);
  return sumNumbers(squaredNumbers);
};

// Среднее арифметическое чисел больше заданного значения
const average = (numbers) => {
  if (numbers.length === 0) return 0;
  return sumNumbers(numbers) / numbers.length;
};

const averageOfNumbersGreaterThan = (objects, property, threshold) => {
  const filteredNumbers = getNumbersGreaterThan(objects, property, threshold);
  return average(filteredNumbers);
};

const numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const objectsArray = [
  { id: 1, value: 15, category: 'A' },
  { id: 2, value: 25, category: 'B' },
  { id: 3, value: 35, category: 'A' },
  { id: 4, value: 5, category: 'C' },
  { id: 5, value: 45, category: 'B' }
];


console.log('Четные числа:', chetNumbers(numbersArray));
console.log('Квадраты чисел:', squareNumbers(numbersArray));
console.log('Объекты категории A:', filterObjectsProperty(objectsArray, 'category', 'A'));
console.log('Сумма чисел:', sumNumbers(numbersArray));
console.log('Применение функции (x => x * 2):', applyFunctionToArray(x => x * 2, numbersArray));


console.log('Сумма квадратов четных чисел:', sumSquaresOfNumbers(numbersArray));
console.log('Среднее чисел > 20:', averageOfNumbersGreaterThan(objectsArray, 'value', 15));
