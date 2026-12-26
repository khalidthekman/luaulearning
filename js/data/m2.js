/* Module 2 — Control Flow and Functions */
LuauCourse.parts.push({
  id: 'm2',
  kind: 'module',
  number: 2,
  title: 'Control Flow and Functions',
  summary: 'Make scripts decide, repeat, and organize. Learn if statements, if-expressions, all three loop types, break and continue, functions, scope, recursion, and callbacks.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm2-l1',
      title: 'if, elseif, and else',
      type: 'luau',
      blocks: [
        { p: 'A script makes decisions with `if`. The condition goes between `if` and `then`. The block between `then` and `end` runs only when the condition is truthy (anything except `false` and `nil`).' },
        { code: `local health = 75\n\nif health <= 0 then\n    print("Dead")\nelseif health < 25 then\n    print("Low health")\nelse\n    print("Healthy")\nend\n-- Output: Healthy`, run: true },
        { p: '`elseif` checks another condition when the earlier ones were false. `else` runs when no condition matched. Luau tests the conditions from top to bottom and runs **at most one** branch.' },
        { p: 'Each branch is a block. Variables declared with `local` inside a branch exist only inside that branch. Blocks and scope are covered in detail in Lesson 2.7.' },
        { code: `local level = 12\nif level >= 10 and level <= 20 then\n    print("Mid game")\nend\n-- Output: Mid game`, run: true },
        { p: 'If no branch matches and there is no `else`, nothing happens and the script continues after `end`.' },
        { roblox: 'Roblox scripts use `if` statements for every rule in a game. This server-side example checks whether a player can afford an item before taking coins:' },
        { code: `local coins = 120\nlocal price = 75\n\nif coins >= price then\n    coins -= price\n    print("Purchase complete")\nelse\n    print("Not enough coins")\nend`, engine: 'roblox' },
        {
          exercise: {
            title: 'Health status',
            prompt: 'Set `health` to `18` and `shield` to `80`.\n\nFor each variable, print `Low` when its value is under 25, `Medium` when it is under 75, and `High` otherwise. Use an `if` / `elseif` / `else` chain for each one. Print the status for `health` first, then for `shield`.',
            starter: 'local health = 18\nlocal shield = 80\n\n-- Print the status for health, then for shield\n',
            tests: [
              { name: 'Prints Low then High', code: '', expect: 'Low\nHigh' },
              { name: 'Keeps health and shield unchanged', code: 'print(health, shield)', expect: 'Low\nHigh\n18 80', hidden: true },
            ],
            hint: 'For one variable: `if value < 25 then print("Low") elseif value < 75 then print("Medium") else print("High") end`, then build the same chain for the second variable.',
            solution: 'local health = 18\nlocal shield = 80\n\nif health < 25 then\n    print("Low")\nelseif health < 75 then\n    print("Medium")\nelse\n    print("High")\nend\n\nif shield < 25 then\n    print("Low")\nelseif shield < 75 then\n    print("Medium")\nelse\n    print("High")\nend',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'Which keyword checks another condition when the first condition is false?',
              options: ['`elseif`', '`else`', '`elsif`', '`otherwise`'],
              answer: [0],
              explain: '`elseif` adds another condition to the same chain. `else` has no condition and runs when nothing matched.',
            },
            {
              q: 'How many branches of an `if` / `elseif` / `else` chain run?',
              options: ['At most one', 'Every branch whose condition is true', 'Always one, even when no condition matches', 'All of them'],
              answer: [0],
              explain: 'Luau checks conditions from top to bottom and runs the first matching branch only.',
            },
            {
              q: 'What does `if 0 then print("yes") end` print?',
              options: ['`yes`, because 0 is truthy', 'Nothing, because 0 is falsy', '`0`', 'An error'],
              answer: [0],
              explain: 'In Luau, only `false` and `nil` are falsy. `0` is truthy, so the block runs.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm2-l2',
      title: 'if-then-else Expressions',
      type: 'luau',
      blocks: [
        { p: 'Luau adds **if-expressions**. Unlike an `if` statement, an if-expression produces a value. The syntax is `if condition then valueA else valueB`. The `else` part is required, and an if-expression does not end with `end`.' },
        { code: `local health = 40\nlocal label = if health > 50 then "Strong" else "Hurt"\nprint(label) --> Hurt\n\nlocal grade = 87\nlocal letter = if grade >= 90 then "A" elseif grade >= 80 then "B" else "C"\nprint(letter) --> B`, run: true },
        { p: 'Because an if-expression is a value, you can put it anywhere an expression is allowed: inside `print`, on the right side of `=`, inside a table, or in a `return` statement.' },
        { code: `local coins = 0\nprint(if coins > 0 then "You have coins" else "Empty") --> Empty`, run: true },
        { h: 'Why not `a and b or c`?' },
        { p: 'Lua programmers often simulated a conditional value with `a and b or c`. That trick gives the wrong answer when `b` is `false` or `nil`, because `or` then falls through to `c`. Luau recommends the if-expression instead.' },
        { code: `local isVip = true\nlocal bonus = isVip and false or 10   -- gives 10, even though isVip is true\nprint(bonus) --> 10\nprint(if isVip then false else 10) --> false  (the intended value)`, run: true },
        {
          exercise: {
            title: 'Pass or fail label',
            prompt: 'Set `score` to `72` and `passMark` to `70`.\n\n1. Print `Pass` when `score` is at least `passMark`, otherwise `Fail`, using one if-then-else expression inside `print`.\n2. Set `lateScore` to `55` and print its label with the same expression.',
            starter: 'local score = 72\nlocal passMark = 70\n-- Print the label for score, then for lateScore\n',
            tests: [
              { name: 'Prints Pass then Fail', code: '', expect: 'Pass\nFail' },
              { name: 'Keeps score and passMark unchanged', code: 'print(score, passMark)', expect: 'Pass\nFail\n72 70', hidden: true },
            ],
            hint: '`print(if score >= passMark then "Pass" else "Fail")`',
            solution: 'local score = 72\nlocal passMark = 70\nprint(if score >= passMark then "Pass" else "Fail")\n\nlocal lateScore = 55\nprint(if lateScore >= passMark then "Pass" else "Fail")',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'Which part is required in an if-expression?',
              options: ['`else`', '`end`', '`return`', 'A function call'],
              answer: [0],
              explain: 'An if-expression must always produce a value, so `else` is mandatory. It does not use `end`.',
            },
            {
              q: 'What does `print(if 3 > 5 then "A" else "B")` show?',
              options: ['`B`', '`A`', '`true`', 'An error'],
              answer: [0],
              explain: '`3 > 5` is false, so the else branch runs and produces `"B"`.',
            },
            {
              q: 'Why is an if-expression safer than `a and b or c`?',
              options: ['It returns `b` even when `b` is `false` or `nil`', 'It runs faster than `and` and `or`', 'It prints its result automatically', 'It does not need a condition'],
              answer: [0],
              explain: 'With `a and b or c`, when `b` is `false` or `nil`, `or` continues to `c`. An if-expression returns the branch you chose.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm2-l3',
      title: 'while and repeat Loops',
      type: 'luau',
      blocks: [
        { p: 'A loop repeats a block of code. The `while` loop checks its condition **before** each pass and runs while the condition is truthy.' },
        { code: `local count = 1\nwhile count <= 5 do\n    print(\`Count: {count}\`)\n    count += 1\nend\n-- Prints Count: 1 through Count: 5 on separate lines`, run: true },
        { p: 'Something inside the loop must move the condition toward false. In the example, `count += 1` eventually makes `count <= 5` false. Without a change like that, the loop runs forever.' },
        { h: 'repeat ... until' },
        { p: 'The `repeat ... until` loop checks its condition **after** each pass. The body always runs at least once. A useful property: local variables declared inside the body are visible in the `until` condition.' },
        { code: `local fuel = 3\nrepeat\n    print("Fuel left:", fuel)\n    fuel -= 1\nuntil fuel == 0\n-- Prints: Fuel left: 3, then 2, then 1`, run: true },
        { code: `local roll\nrepeat\n    roll = math.random(1, 6)\n    print("Rolled:", roll)\nuntil roll == 6\nprint("Done")`, run: true },
        { warn: 'An **infinite loop** is a loop whose condition never becomes false. In this course, an infinite loop stops after 5 seconds with a time limit message so the page does not freeze. Check your loop\'s exit condition when that happens.' },
        { roblox: 'In Roblox, endless loops are common because games run for hours. A round timer runs in a `while true do` loop and yields with `task.wait` so the game keeps running other scripts. `task` is a Roblox library, so this block cannot run in the browser.' },
        { code: `while true do\n    print("Round starting")\n    task.wait(5)\nend`, engine: 'roblox' },
        {
          exercise: {
            title: 'Countdown',
            prompt: 'Use a `repeat ... until` loop to print a countdown from 5 to 1, one number per line. After the loop, print `Liftoff!`.',
            starter: 'local n = 5\n-- Write a repeat ... until loop\n',
            tests: [
              { name: 'Prints 5 to 1, then Liftoff!', code: '', expect: '5\n4\n3\n2\n1\nLiftoff!' },
              { name: 'The loop ends with n equal to 0', code: 'print(n)', expect: '5\n4\n3\n2\n1\nLiftoff!\n0', hidden: true },
            ],
            hint: 'Inside `repeat`, print `n` and subtract 1. Use `until n == 0` as the condition.',
            solution: 'local n = 5\nrepeat\n    print(n)\n    n -= 1\nuntil n == 0\nprint("Liftoff!")',
          },
        },
        {
          exercise: {
            title: 'Even numbers',
            prompt: 'Use a `while` loop to print the even numbers from 2 to 10, one per line.',
            starter: 'local n = 2\n-- Write a while loop\n',
            tests: [
              { name: 'Prints 2, 4, 6, 8, 10', code: '', expect: '2\n4\n6\n8\n10' },
            ],
            hint: 'Loop `while n <= 10 do`, print `n`, then add 2 to `n`.',
            solution: 'local n = 2\nwhile n <= 10 do\n    print(n)\n    n += 2\nend',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'Which loop always runs its body at least once?',
              options: ['`repeat ... until`', '`while ... do`', 'Both loops, always', 'Neither loop'],
              answer: [0],
              explain: '`repeat ... until` checks its condition after the body, so the first pass always runs. `while` checks first and may run zero times.',
            },
            {
              q: 'What causes an infinite loop?',
              options: ['A condition that never becomes false', 'A counter that increases every pass', 'Using a local variable inside the loop', 'Printing inside the loop'],
              answer: [0],
              explain: 'If nothing inside the loop makes the condition false, the loop never ends.',
            },
            {
              q: 'In `repeat ... until fuel == 0`, when is the condition checked?',
              options: ['After each pass of the body', 'Before the first pass only', 'Before every pass', 'Never'],
              answer: [0],
              explain: '`repeat ... until` is a post-test loop: the body runs, then the condition is checked.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm2-l4',
      title: 'Numeric for Loops',
      type: 'luau',
      blocks: [
        { p: 'The numeric `for` loop repeats a block while counting with a number: `for variable = start, stop, step do ... end`. The `step` is optional and defaults to `1`. The counter is a local variable that exists only inside the loop.' },
        { code: `for i = 1, 5 do\n    print(i)\nend\n-- Prints 1, 2, 3, 4, 5 on separate lines\n\nfor i = 10, 2, -2 do\n    print(i)\nend\n-- Prints 10, 8, 6, 4, 2`, run: true },
        { p: 'With a positive step the loop continues while the counter is less than or equal to `stop`. With a negative step it continues while the counter is greater than or equal to `stop`. If the start is already past the stop, the loop runs zero times.' },
        { p: 'Fractional steps work too:' },
        { code: `for x = 0, 1, 0.25 do\n    print(x)\nend\n-- Prints 0, 0.25, 0.5, 0.75, 1`, run: true },
        { p: 'Loops can be nested. The inner loop runs completely for every pass of the outer loop.' },
        { code: `for row = 1, 3 do\n    local line = ""\n    for col = 1, 3 do\n        line ..= (row * col) .. " "\n    end\n    print(line)\nend\n-- Output:\n-- 1 2 3\n-- 2 4 6\n-- 3 6 9`, run: true },
        { note: 'Use the numeric `for` loop when you know how many passes you need. Use `while` or `repeat` when the number of passes depends on a condition.' },
        {
          exercise: {
            title: 'Multiples of three',
            prompt: 'Use a numeric `for` loop with a step to print the multiples of 3 from 3 to 15, one per line.',
            starter: '-- Use a for loop with a step\n',
            tests: [
              { name: 'Prints 3, 6, 9, 12, 15', code: '', expect: '3\n6\n9\n12\n15' },
            ],
            hint: 'Start at 3, stop at 15, and use a step of 3: `for i = 3, 15, 3 do`.',
            solution: 'for i = 3, 15, 3 do\n    print(i)\nend',
          },
        },
        {
          exercise: {
            title: 'Countdown by twos',
            prompt: 'Use a numeric `for` loop to print 10, 8, 6, 4, 2, 0 on separate lines. Then print `Launch!` on its own line after the loop.',
            starter: '-- Count down with a for loop\n',
            tests: [
              { name: 'Prints 10 down to 0, then Launch!', code: '', expect: '10\n8\n6\n4\n2\n0\nLaunch!' },
            ],
            hint: 'Use a start of 10, a stop of 0, and a step of -2.',
            solution: 'for i = 10, 0, -2 do\n    print(i)\nend\nprint("Launch!")',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'What does `for i = 1, 3 do print(i) end` print?',
              options: ['1, 2, 3', '0, 1, 2, 3', '1, 3', '1, 2'],
              answer: [0],
              explain: 'The loop starts at 1, stops at 3, and uses the default step of 1, so it prints 1, 2, and 3.',
            },
            {
              q: 'What is the default step of a numeric `for` loop?',
              options: ['1', '0', '2', '-1'],
              answer: [0],
              explain: 'When the third value is missing, the step is 1.',
            },
            {
              q: 'What does `for i = 5, 1, -1 do` do?',
              options: ['Counts down from 5 to 1', 'Counts up from 1 to 5', 'Runs zero times', 'Runs forever'],
              answer: [0],
              explain: 'A negative step counts down while the counter is greater than or equal to the stop value.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm2-l5',
      title: 'break and continue',
      type: 'luau',
      blocks: [
        { p: '`break` leaves a loop immediately. `continue`, an addition in Luau, skips the rest of the current pass and moves to the next one.' },
        { code: `for i = 1, 10 do\n    if i == 4 then\n        break\n    end\n    print(i)\nend\n-- Output: 1, 2, 3`, run: true },
        { code: `for i = 1, 6 do\n    if i % 2 == 0 then\n        continue\n    end\n    print(i)\nend\n-- Output: 1, 3, 5 (odd numbers only)`, run: true },
        { p: 'Both `break` and `continue` must be the **last statement** in their block. You cannot put code after them in the same block. `continue` is not a reserved word in Luau; it is only treated as a statement when it appears at the end of a block.' },
        { p: 'In nested loops, both statements apply to the **innermost** loop only. The outer loop continues normally.' },
        { p: 'In a `while` or `repeat` loop, update the loop variable **before** `continue`, or the condition may never change:' },
        { code: `local n = 0\nwhile n < 5 do\n    n += 1\n    if n == 3 then\n        continue\n    end\n    print(n)\nend\n-- Output: 1, 2, 4, 5`, run: true },
        {
          exercise: {
            title: 'Skip and stop',
            prompt: 'Loop from 1 to 12 with a numeric `for` loop.\n\n- Skip any number divisible by 4 (use `continue`).\n- Stop the whole loop when the number is greater than 10 (use `break`).\n- Print every other number on its own line.',
            starter: 'for i = 1, 12 do\n    -- Add the break and continue checks\nend\n',
            tests: [
              { name: 'Prints 1 2 3 5 6 7 9 10 on separate lines', code: '', expect: '1\n2\n3\n5\n6\n7\n9\n10' },
            ],
            hint: 'First check `if i > 10 then break end`. Then check `if i % 4 == 0 then continue end`. Print `i` last.',
            solution: 'for i = 1, 12 do\n    if i > 10 then\n        break\n    end\n    if i % 4 == 0 then\n        continue\n    end\n    print(i)\nend',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'What does `continue` do?',
              options: ['Skips to the next pass of the loop', 'Ends the loop immediately', 'Ends the script', 'Restarts the script from the top'],
              answer: [0],
              explain: '`continue` skips the remaining statements in the current pass and starts the next pass.',
            },
            {
              q: 'What does `break` do inside a loop?',
              options: ['Leaves the innermost loop immediately', 'Skips one pass only', 'Pauses the script for one second', 'Nothing inside a loop'],
              answer: [0],
              explain: '`break` exits the loop. In nested loops it exits only the innermost one.',
            },
            {
              q: 'Where must `continue` be placed?',
              options: ['As the last statement in its block', 'Before every `if` statement', 'Outside the loop', 'After `end`'],
              answer: [0],
              explain: 'Like `break` in Luau, `continue` must be the last statement of its block.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm2-l6',
      title: 'Functions',
      type: 'luau',
      blocks: [
        { p: 'A function is a named block of code that you can call many times. Define one with `local function name(parameters) ... end`. The official Roblox style guide says non-member functions should always be local.' },
        { code: `local function greet(name)\n    print(\`Hello, {name}!\`)\nend\n\ngreet("Nova") --> Hello, Nova!\ngreet("Kai")  --> Hello, Kai!`, run: true },
        { p: 'Inside the function, parameters are local variables. When you call `greet("Nova")`, the parameter `name` gets the value `"Nova"` for that call only.' },
        { h: 'Return values' },
        { p: '`return` sends a value back to the caller and ends the function immediately. Code after `return` in the same block never runs.' },
        { code: `local function add(a, b)\n    return a + b\nend\n\nlocal total = add(3, 4)\nprint(total)        --> 7\nprint(add(10, 20))  --> 30`, run: true },
        { code: `local function isAdult(age)\n    return age >= 18\nend\nprint(isAdult(20)) --> true\nprint(isAdult(12)) --> false`, run: true },
        { p: 'A function that reaches `end` without a `return` returns nothing (which is `nil` when you capture it). Missing arguments become `nil`, and extra arguments are ignored.' },
        { code: `local function describe(name, level)\n    print(name, level)\nend\n\ndescribe("Nova", 5) --> Nova 5\ndescribe("Nova")    --> Nova nil`, run: true },
        { p: 'An early `return` is a clean way to handle special cases first:' },
        { code: `local function checkHealth(health)\n    if health <= 0 then\n        return "dead"\n    end\n    return "alive"\nend\nprint(checkHealth(0))  --> dead\nprint(checkHealth(50)) --> alive`, run: true },
        { note: 'Always call a function with parentheses, even when it has no arguments: `doThing()`. The official style guide requires the parentheses.' },
        { roblox: 'In Roblox, most of your code lives in functions. Event handlers are functions you give to an event, like `part.Touched:Connect(onTouched)`, and ModuleScripts return functions and tables for other scripts to use.' },
        {
          exercise: {
            title: 'Rectangle helpers',
            prompt: 'Write two local functions:\n\n- `area(width, height)` returns width × height.\n- `perimeter(width, height)` returns 2 × (width + height).\n\nDo not print inside the functions. The tests call them for you.',
            starter: '-- Write area(width, height) and perimeter(width, height)\n',
            tests: [
              { name: 'area(4, 5) returns 20', code: 'print(area(4, 5))', expect: '20' },
              { name: 'perimeter(4, 5) returns 18', code: 'print(perimeter(4, 5))', expect: '18' },
              { name: 'Works for other sizes', code: 'print(area(10, 3), perimeter(10, 3))', expect: '30 26', hidden: true },
            ],
            hint: 'Use `local function area(width, height)` and `return width * height`. For the perimeter, return `2 * (width + height)`.',
            solution: 'local function area(width, height)\n    return width * height\nend\n\nlocal function perimeter(width, height)\n    return 2 * (width + height)\nend',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'Which keyword sends a value back from a function?',
              options: ['`return`', '`send`', '`yield`', '`give`'],
              answer: [0],
              explain: '`return` ends the function call and hands the value back to the caller.',
            },
            {
              q: 'What does a function return when it has no `return` statement?',
              options: ['Nothing (`nil`)', '`0`', '`false`', 'An error'],
              answer: [0],
              explain: 'A function without a return statement returns no values, which becomes `nil` when assigned to a variable.',
            },
            {
              q: 'Why does the official style guide prefer `local function`?',
              options: ['The name stays local to the block and does not add a global', 'It allows the function to return values', 'It makes the function call itself', 'It removes the need for parameters'],
              answer: [0],
              explain: 'Local functions avoid globals. Globals are slower to access and are not shared between separate scripts anyway.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm2-l7',
      title: 'Scope, Recursion, and Multiple Returns',
      type: 'luau',
      blocks: [
        { p: 'The **scope** of a variable is the part of the program where the name exists. A local variable is visible from the line where it is declared to the end of its block. Blocks are the bodies of functions, `if` branches, and loops.' },
        { code: `local x = "outer"\nif true then\n    local x = "inner"\n    print(x) --> inner\nend\nprint(x) --> outer`, run: true },
        { p: 'Declaring a new local with the same name in an inner block is called **shadowing**. The inner variable hides the outer one inside that block. Inner blocks can read outer locals, but outer blocks cannot read inner locals.' },
        { h: 'Recursion' },
        { p: 'A **recursive** function calls itself. Every recursive function needs a **base case**: a condition where it stops calling itself. Without one, the function recurses until Luau runs out of stack space and raises an error.' },
        { code: `local function factorial(n)\n    if n <= 1 then\n        return 1\n    end\n    return n * factorial(n - 1)\nend\n\nprint(factorial(5)) --> 120`, run: true },
        { h: 'Multiple returns' },
        { p: 'A function can return several values at once: `return a, b`. Callers can capture all of them, keep only the first, or pass them straight into another call.' },
        { code: `local function minMax(a, b)\n    if a < b then\n        return a, b\n    end\n    return b, a\nend\n\nlocal low, high = minMax(9, 4)\nprint(low, high)     --> 4 9\nlocal only = minMax(9, 4)\nprint(only)          --> 4\nprint(minMax(2, 8))  --> 2 8\nprint((minMax(9, 4))) --> 4  (parentheses keep only the first value)`, run: true },
        { h: 'Variable arguments' },
        { p: 'The `...` parameter lets a function accept any number of arguments. `select("#", ...)` returns the count, and `select(i, ...)` returns the i-th argument.' },
        { code: `local function sumAll(...)\n    local total = 0\n    for i = 1, select("#", ...) do\n        total += select(i, ...)\n    end\n    return total\nend\n\nprint(sumAll(1, 2, 3, 4)) --> 10`, run: true },
        {
          exercise: {
            title: 'Recursive sum',
            prompt: 'Write a recursive local function `sumTo(n)` that returns the sum of all whole numbers from 1 to n. For example, `sumTo(4)` returns `4 + 3 + 2 + 1 = 10`. Use recursion, not a loop.',
            starter: '-- Write sumTo(n) with a base case and a recursive call\n',
            tests: [
              { name: 'sumTo(4) returns 10', code: 'print(sumTo(4))', expect: '10' },
              { name: 'sumTo(1) returns 1', code: 'print(sumTo(1))', expect: '1' },
              { name: 'sumTo(10) returns 55', code: 'print(sumTo(10))', expect: '55', hidden: true },
            ],
            hint: 'Base case: `if n <= 1 then return 1 end`. Recursive case: `return n + sumTo(n - 1)`.',
            solution: 'local function sumTo(n)\n    if n <= 1 then\n        return 1\n    end\n    return n + sumTo(n - 1)\nend',
          },
        },
        {
          exercise: {
            title: 'Quotient and remainder',
            prompt: 'Write a local function `divmod(a, b)` that returns two values: the whole-number quotient `a // b` and the remainder `a % b`.\n\nThen call it with `17` and `5` and print both results in one `print` call.',
            starter: '-- Write divmod(a, b), then print divmod(17, 5)\n',
            tests: [
              { name: 'Prints 3 2', code: '', expect: '3 2' },
              { name: 'divmod(100, 7) returns 14 and 2', code: 'print(divmod(100, 7))', expect: '3 2\n14 2', hidden: true },
            ],
            hint: 'The last line of the function is `return a // b, a % b`. Call it with `print(divmod(17, 5))`.',
            solution: 'local function divmod(a, b)\n    return a // b, a % b\nend\n\nprint(divmod(17, 5))',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'What is a base case in a recursive function?',
              options: ['The condition that stops the recursion', 'The first call to the function', 'The value the function returns by default', 'The name of the function'],
              answer: [0],
              explain: 'A base case returns without calling the function again, which ends the chain of calls.',
            },
            {
              q: 'If `minMax(9, 4)` returns `4, 9`, what does `local a, b = minMax(9, 4)` set?',
              options: ['`a = 4` and `b = 9`', '`a = 9` and `b = 4`', '`a = 4` and `b = nil`', 'It raises an error'],
              answer: [0],
              explain: 'Multiple return values fill the variables from left to right.',
            },
            {
              q: 'What does `print((minMax(9, 4)))` print?',
              options: ['Only the first value, `4`', 'Both values, `4 9`', '`nil`', 'An error'],
              answer: [0],
              explain: 'Parentheses around a function call cut its results to one value.',
            },
            {
              q: 'Where does a local variable declared inside an `if` block exist?',
              options: ['Only inside that block', 'In the whole script', 'In every function in the script', 'Inside every loop in the script'],
              answer: [0],
              explain: 'Locals are limited to the block where they are declared, from the declaration to the end of the block.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm2-l8',
      title: 'Function Values and Callbacks',
      type: 'luau',
      blocks: [
        { p: 'Functions in Luau are **values**, just like numbers and strings. You can store a function in a variable, pass it to another function, and return it from a function. A function written without a name is an **anonymous function**: `function(x) return x * 2 end`.' },
        { code: `local double = function(x)\n    return x * 2\nend\nprint(double(5)) --> 10\n\nlocal function applyTwice(fn, value)\n    return fn(fn(value))\nend\nprint(applyTwice(double, 3)) --> 12`, run: true },
        { h: 'Callbacks' },
        { p: 'A **callback** is a function that you pass to another function so it can be called later. The calling function decides when to call it and what arguments to give it.' },
        { code: `local function repeatTimes(times, action)\n    for i = 1, times do\n        action(i)\n    end\nend\n\nrepeatTimes(3, function(i)\n    print(\`Step {i}\`)\nend)\n-- Output:\n-- Step 1\n-- Step 2\n-- Step 3`, run: true },
        { p: 'Functions can also return other functions. The returned function remembers the locals of the function that created it. This is a **closure**, and it is the basis of object-oriented programming in Module 4.' },
        { code: `local function makeMultiplier(factor)\n    return function(x)\n        return x * factor\n    end\nend\n\nlocal triple = makeMultiplier(3)\nprint(triple(7)) --> 21`, run: true },
        { p: 'Functions can live inside tables too. This becomes important in the next module and in every Roblox module.' },
        { code: `local ops = {\n    add = function(a, b) return a + b end,\n    multiply = function(a, b) return a * b end,\n}\nprint(ops.add(2, 3))       --> 5\nprint(ops.multiply(2, 3))  --> 6`, run: true },
        { roblox: 'Roblox events take callbacks. `part.Touched:Connect(function(hit) ... end)` passes an anonymous function to the `Touched` event. Roblox calls that function each time something touches the part. Module 5 covers events in detail.' },
        {
          exercise: {
            title: 'Write your own repeatTimes',
            prompt: 'Write a local function `repeatTimes(times, action)` that calls `action(i)` for every whole number `i` from 1 to `times`.\n\nThen use it with an anonymous function to print `Tick 1`, `Tick 2`, `Tick 3`, and `Tick 4`, one per line.',
            starter: '-- Write repeatTimes(times, action), then call it 4 times\n',
            tests: [
              { name: 'Prints Tick 1 through Tick 4', code: '', expect: 'Tick 1\nTick 2\nTick 3\nTick 4' },
              { name: 'Calls the action exactly times times', code: 'local count = 0\nrepeatTimes(5, function() count += 1 end)\nprint(count)', expect: 'Tick 1\nTick 2\nTick 3\nTick 4\n5', hidden: true },
            ],
            hint: 'Use `for i = 1, times do action(i) end` inside `repeatTimes`. Then call `repeatTimes(4, function(i) print(`Tick {i}`) end)`.',
            solution: 'local function repeatTimes(times, action)\n    for i = 1, times do\n        action(i)\n    end\nend\n\nrepeatTimes(4, function(i)\n    print(\`Tick {i}\`)\nend)',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'What is an anonymous function?',
              options: ['A function with no name, written as `function(...) ... end`', 'A function that returns nothing', 'A function declared inside a table', 'A function with no parameters'],
              answer: [0],
              explain: 'An anonymous function is a function value written without a name. It is usually stored in a variable or passed as a callback.',
            },
            {
              q: 'What is a callback?',
              options: ['A function passed to another function to be called later', 'A function that calls itself', 'A function that returns another function', 'A loop over a table'],
              answer: [0],
              explain: 'The other function decides when to call the callback.',
            },
            {
              q: 'If `double(x)` returns `x * 2` and `applyTwice(fn, value)` returns `fn(fn(value))`, what is `applyTwice(double, 3)`?',
              options: ['`12`', '`6`', '`9`', '`24`'],
              answer: [0],
              explain: 'The first call gives 6, and the second call gives 12.',
            },
          ],
        },
      ],
    },
  ],
});
