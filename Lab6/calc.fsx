open System

// Чистые функции для математических операций
module MathOperations =
    let add x y = x + y
    let subtract x y = x - y
    let multiply x y = x * y
    let divide x y = 
        if y = 0.0 then None
        else Some(x / y)
    
    let power x y = Math.Pow(x, y)
    let squareRoot x = 
        if x < 0.0 then None
        else Some(Math.Sqrt(x))
    
    let toRadians degrees = degrees * Math.PI / 180.0
    let sine x = Math.Sin(toRadians x)
    let cosine x = Math.Cos(toRadians x)
    let tangent x = Math.Tan(toRadians x)

// Функции высшего порядка для создания операций
module Calculator =
    open MathOperations
    
    // Тип для представления операций
    type Operation = 
        | Binary of (float -> float -> float option) * string
        | Unary of (float -> float option) * string
        | Trigonometric of (float -> float) * string
    
    // Словарь операций (иммутабельная коллекция)
    let operations = 
        Map.empty
            .Add("1", Binary ((fun x y -> Some(add x y)), "Сложение"))
            .Add("2", Binary ((fun x y -> Some(subtract x y)), "Вычитание"))
            .Add("3", Binary ((fun x y -> Some(multiply x y)), "Умножение"))
            .Add("4", Binary (divide, "Деление"))
            .Add("5", Binary ((fun x y -> Some(power x y)), "Возведение в степень"))
            .Add("6", Unary ((fun x -> squareRoot x), "Квадратный корень"))
            .Add("7", Trigonometric (sine, "Синус"))
            .Add("8", Trigonometric (cosine, "Косинус"))
            .Add("9", Trigonometric (tangent, "Тангенс"))
    
    // Функция высшего порядка для применения операции
    let applyOperation op x y =
        match op with
        | Binary(f, _) -> f x y
        | Unary(f, _) -> f x
        | Trigonometric(f, _) -> Some(f x)
    
    // Функция для получения описания операции
    let getOperationDescription op =
        match op with
        | Binary(_, desc) -> desc
        | Unary(_, desc) -> desc
        | Trigonometric(_, desc) -> desc
    
    // Функция для форматирования результата
    let formatResult result =
        match result with
        | Some value -> sprintf "Результат: %.4f" value
        | None -> "Ты че дурак?!"

// Модуль пользовательского интерфейса
module UserInterface =
    open Calculator
    
    let displayMenu() =
        printfn "\n=== КАЛКУЛЯТОР ==="
        printfn "Выберите операцию:"
        operations
        |> Map.iter (fun key value -> 
            printfn "%s. %s" key (getOperationDescription value))
        printfn "0. Выход"
        printf "Ваш выбор: "
    
    let getNumberInput prompt =
        printf "%s" prompt
        match Double.TryParse(Console.ReadLine()) with
        | (true, num) -> Some num
        | _ -> None
    
    let rec mainLoop() =
        displayMenu()
        let choice = Console.ReadLine()
        
        match choice with
        | "0" -> 
            printfn "⣿⣿⣿⣿⣿⣿⣿⠿⠿⢛⣋⣙⣋⣩⣭⣭⣭⣭⣍⣉⡛⠻⢿⣿⣿⣿⣿
⣿⣿⣿⠟⣋⣥⣴⣾⣿⣿⣿⡆⣿⣿⣿⣿⣿⣿⡿⠟⠛⠗⢦⡙⢿⣿⣿
⣿⡟⡡⠾⠛⠻⢿⣿⣿⣿⡿⠃⣿⡿⣿⠿⠛⠉⠠⠴⢶⡜⣦⡀⡈⢿⣿
⡿⢀⣰⡏⣼⠋⠁⢲⡌⢤⣠⣾⣷⡄⢄⠠⡶⣾⡀⠀⣸⡷⢸⡷⢹⠈⣿
⡇⢘⢿⣇⢻⣤⣠⡼⢃⣤⣾⣿⣿⣿⢌⣷⣅⡘⠻⠿⢛⣡⣿⠀⣾⢠⣿
⣷⠸⣮⣿⣷⣨⣥⣶⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡟⢁⡼⠃⣼⣿
⡟⠛⠛⠛⣿⠛⠛⢻⡟⠛⠛⢿⡟⠛⠛⡿⢻⡿⠛⡛⢻⣿⠛⡟⠛⠛⢿
⡇⢸⣿⠀⣿⠀⠛⢻⡇⠸⠃⢸⡇⠛⢛⡇⠘⠃⢼⣷⡀⠃⣰⡇⠸⠇⢸
⡇⢸⣿⠀⣿⠀⠛⢻⡇⢰⣿⣿⡇⠛⠛⣇⢸⣧⠈⣟⠃⣠⣿⡇⢰⣾⣿
⣿⣿⣿⠘⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⢋⣿⠙⣷⢸⣷⠀⣿⣿⣿
⣿⣿⣿⡇⢻⣿⣿⣿⡿⠿⢿⣿⣿⣿⠟⠋⣡⡈⠻⣇⢹⣿⣿⢠⣿⣿⣿
⣿⣿⣿⣿⠘⣿⣿⣿⣿⣯⣽⣉⣿⣟⣛⠷⠙⢿⣷⣌⠀⢿⡇⣼⣿⣿⣿
⣿⣿⣿⡿⢀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣶⣤⡙⢿⢗⣀⣁⠈⢻⣿⣿
⣿⡿⢋⣴⣿⣎⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣦⡉⣯⣿⣷⠆⠙⢿
⣏⠀⠈⠧⠡⠉⠙⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠃⠉⢉⣁⣀⣀⣾"
            ()
        | key when operations.ContainsKey key ->
            let operation = operations.[key]
            let result = 
                match operation with
                | Binary _ ->
                    match getNumberInput "Введите первое число: " with
                    | Some x ->
                        match getNumberInput "Введите второе число: " with
                        | Some y -> applyOperation operation x y
                        | None -> None
                    | None -> None
                | Unary _ | Trigonometric _ ->
                    match getNumberInput "Введите число: " with
                    | Some x -> applyOperation operation x 0.0 // Второй аргумент не используется
                    | None -> None
            
            printfn "%s" (formatResult result)
            mainLoop()
        | _ ->
            printfn "Че? Попробуйте снова."
            mainLoop()

// Точка входа в программу
let main argv =
    printfn "Здарова"
    UserInterface.mainLoop()
    0
main[||]
