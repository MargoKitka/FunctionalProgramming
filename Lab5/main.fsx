// Базовые математические операции с использованием каррирования

// Функция сложения двух чисел
let add (x: float) (y: float) = x + y

// Функция вычитания двух чисел
let subtract (x: float) (y: float) = x - y

// Функция умножения двух чисел
let multiply (x: float) (y: float) = x * y

// Функция деления двух чисел с обработкой деления на ноль
let divide (x: float) (y: float) = 
    if y = 0.0 then 
        failwith "Деление на ноль невозможно"
    else 
        x / y

// Рекурсивная функция вычисления факториала
let rec factorial (n: int) : int =
    if n < 0 then 
        failwith "Факториал определен только для неотрицательных чисел"
    elif n = 0 || n = 1 then 
        1
    else 
        n * factorial (n - 1)

// Специализированные функции с использованием каррирования

// Специализированная функция для сложения с 10
let addTen = add 10.0

// Специализированная функция для умножения на 5
let multiplyByFive = multiply 5.0

// Специализированная функция для деления на 2
let divideByTwo x = divide x 2.0  // Исправлено для правильного каррирования

// Дополнительные специализированные функции
let double = multiply 2.0        // Удвоение числа
let square x = multiply x x      // Квадрат числа (исправленная версия)

// Примеры использования функций
printfn "=== Примеры использования функций ==="

// Базовые операции
printfn "7 + 3 = %.1f" (add 7.0 3.0)
printfn "10 - 8 = %.1f" (subtract 10.0 8.0)
printfn "5 * 7 = %.1f" (multiply 5.0 7.0)
printfn "15 / 3 = %.1f" (divide 15.0 3.0)

// Специализированные функции
printfn "4 + 10 = %.1f" (addTen 4.0)
printfn "4 * 5 = %.1f" (multiplyByFive 4.0)
printfn "10 / 2 = %.1f" (divideByTwo 10.0)
printfn "Удвоение 7: %.1f" (double 7.0)
printfn "Квадрат 6: %.1f" (square 6.0)

// Факториалы
printfn "Факториал 5 = %d" (factorial 5)
printfn "Факториал 0 = %d" (factorial 0)
printfn "Факториал 7 = %d" (factorial 7)

// Демонстрация композиции функций
printfn "\n=== Демонстрация композиции ==="

// Композиция: удвоить результат сложения
let addAndDouble x y = double (add x y)
printfn "(3 + 4) * 2 = %.1f" (addAndDouble 3.0 4.0)

// Композиция: вычислить квадрат разности
let subtractAndSquare x y = square (subtract x y)
printfn "(7 - 3)^2 = %.1f" (subtractAndSquare 7.0 3.0)

// Дополнительные примеры композиции
let complexOperation x y = 
    let temp = add x y
    multiply temp (subtract x y)
printfn "(5 + 3) * (5 - 3) = %.1f" (complexOperation 5.0 3.0)

printfn "\n=== Тестирование обработки ошибок ==="

// Тестирование обработки ошибок
try
    printfn "Попытка деления на ноль:"
    divide 10.0 0.0 |> ignore
with
| ex -> printfn "Ошибка: %s" ex.Message

try
    printfn "Попытка вычислить факториал отрицательного числа:"
    factorial -5 |> ignore
with
| ex -> printfn "Ошибка: %s" ex.Message

printfn "\n=== Дополнительные тесты каррирования ==="

// Демонстрация каррирования
let add5 = add 5.0
let multiplyBy3 = multiply 3.0

printfn "add5 10 = %.1f" (add5 10.0)
printfn "multiplyBy3 7 = %.1f" (multiplyBy3 7.0)

// Цепочка вычислений с каррированными функциями
let result = 2.0 |> add5 |> multiplyBy3 |> double
printfn "2 -> add5 -> multiplyBy3 -> double = %.1f" result
