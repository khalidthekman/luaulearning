/* Module 1 — Luau Foundations */
LuauCourse.parts.push({
  id: 'm1',
  kind: 'module',
  number: 1,
  title: 'Luau Foundations',
  summary: 'Start at Hello World. Learn variables, constants, numbers, strings, logic, and types — the raw material of every script.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm1-l1',
      title: 'What Is Luau? Hello World',
      type: 'luau',
      blocks: [
        { p: 'Luau is the programming language used for scripts on Roblox. It is built on Lua 5.1: it uses the basic syntax of Lua and adds features such as optional type annotations, compound assignment operators, `continue`, and string interpolation. The code in this course runs in your browser with a real Luau engine compiled to WebAssembly. Roblox-only features are covered in Modules 5 to 7 through reading and quizzes.' },
        { p: 'A script is a list of instructions. Luau runs the instructions from top to bottom. The first program in every language prints a greeting, so start with that.' },
        { code: `print("Hello, world!")`, run: true },
        { p: '`print` is a built-in function: a named action that you call. The text in quotation marks is a **string**, a value that holds text. `print` writes its values to the output. In Roblox Studio, `print` writes to the Output window.' },
        { h: 'How to run code here' },
        { p: 'Press **Run** on a code example to execute it. Exercises have an editor, a **Run** button, and a **Check** button that tests your code. The output panel shows printed text, or an error message with the line number.' },
        { roblox: 'In Roblox Studio, code lives inside script objects placed in the Explorer. The Output window shows every `print` call and every error. Module 5 explains the script types and where each one runs.' },
        { h: 'Reading the examples' },
        { p: 'Two dashes `--` start a comment. Luau ignores comments. In examples, the symbol `-->` at the end of a line shows the output of that line. It is a comment for readers, not part of the program.' },
        { code: `print("Hello, world!")  -- a greeting\nprint(2 + 3)            --> 5` },
        { p: 'Each line is one statement. Luau does not need semicolons at the end of lines.' },
        {
          exercise: {
            title: 'Say hello',
            prompt: 'Write a script that prints exactly `Hello, world!`\n\nUse the `print` function with the text in double quotes.',
            starter: '-- Print the greeting below\n',
            tests: [
              { name: 'Prints "Hello, world!"', code: '', expect: 'Hello, world!' },
            ],
            hint: 'Type `print("Hello, world!")` and press Check.',
            solution: 'print("Hello, world!")',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'What does `print("Hi")` do?',
              options: ['Shows `Hi` in the output', 'Creates a variable named `Hi`', 'Returns the number of characters in `Hi`', 'Turns the line into a comment'],
              answer: [0],
              explain: '`print` is a built-in function that writes its values to the output.',
            },
            {
              q: 'Which statement about Luau is correct?',
              options: ['Luau is based on Lua 5.1 and adds features such as type annotations', 'Luau is the same language as JavaScript', 'Luau can only run inside Roblox', 'Luau requires a semicolon at the end of every line'],
              answer: [0],
              explain: 'Luau uses the syntax of Lua 5.1 as its base and adds features such as optional type annotations, `continue`, compound assignment, and string interpolation. It can run outside Roblox too, which is how this page runs your code.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm1-l2',
      title: 'Comments and Output',
      type: 'luau',
      blocks: [
        { p: 'Comments explain code and are ignored by Luau. A single-line comment starts with `--` and runs to the end of the line. A block comment starts with `--[[` and ends with `]]`.' },
        { code: `-- This is a single-line comment\n--[[ This block comment\n     spans two lines ]]\nprint("Comments are skipped") --> Comments are skipped`, run: true },
        { p: 'A comment that starts with `--!` is a **directive**. It tells the Luau analyzer how to treat the file. For example, `--!strict` turns on strict type checking, which Module 4 covers.' },
        { h: 'Printing several values' },
        { p: '`print` accepts any number of values, separated by commas. In Roblox, `print` puts one space between values. Standalone Luau uses a tab; this course matches Roblox and uses a space.' },
        { code: `print("Coins:", 50)\nprint(1, 2, 3)\nprint("Luau" .. " " .. "Learning")`, run: true },
        { p: '`print` converts every value to text. Numbers, booleans (`true` and `false`), and `nil` all print.' },
        { h: 'Long strings' },
        { p: 'Text between `[[` and `]]` is a long string. It can span several lines and does not need quotation marks.' },
        { code: `print([[Line one\nLine two]])`, run: true },
        { warn: '`--[[` starts a long comment, but `[[` starts a long string. The two dashes make the difference.' },
        {
          exercise: {
            title: 'Silence the debug line',
            prompt: 'The script below should print only `Starting` and then `Done`. Right now it also prints `Old debug message`.\n\nComment out the debug line with `--`. Do not delete it.',
            starter: '-- The second print should not run. Comment it out.\nprint("Starting")\nprint("Old debug message")\nprint("Done")\n',
            tests: [
              { name: 'Prints only Starting and Done', code: '', expect: 'Starting\nDone' },
            ],
            hint: 'Put `--` at the start of the line with the debug message.',
            solution: 'print("Starting")\n-- print("Old debug message")\nprint("Done")',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'Which characters start a single-line comment?',
              options: ['`--`', '`//`', '`#`', '`--[[`'],
              answer: [0],
              explain: '`--` starts a single-line comment. `--[[` starts a block comment that ends with `]]`.',
            },
            {
              q: 'In Roblox, what does `print("Score:", 10)` show?',
              options: ['`Score: 10`', '`Score:10`', '`Score:`', 'An error'],
              answer: [0],
              explain: 'Roblox separates output values with a single space, so `"Score:"` and `10` appear as `Score: 10`.',
            },
            {
              q: 'What does `print([[a\nb]])` show?',
              options: ['`a` on one line and `b` on the next line', '`a\\nb` on one line', '`a b` on one line', 'An error, because long strings cannot contain new lines'],
              answer: [0],
              explain: 'A long string keeps its new lines and does not interpret escape sequences.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm1-l3',
      title: 'Variables and Constants',
      type: 'luau',
      blocks: [
        { p: 'A variable is a name that holds a value. In Luau, create a variable with `local`, then read or change it by name.' },
        { code: `local playerName = "Khalid"\nlocal coins = 25\ncoins = coins + 10\nprint(playerName, coins) --> Khalid 35`, run: true },
        { p: '`local` limits the variable to the block where it is declared. A block starts at `then`, `do`, or `function` and ends at `end`. Module 2 covers blocks in detail.' },
        { h: 'Local and global variables' },
        { p: 'A variable declared without `local` is global. Global variables are slower to access, stay in memory for the whole script, and make code harder to follow. The official Roblox style guide says: use `local` by default.' },
        { code: `local function example()\n    badGlobal = 10     -- global: avoid\n    local goodLocal = 5 -- local: preferred\n    print(badGlobal, goodLocal)\nend\nexample()`, run: true },
        { h: 'Naming variables' },
        { p: 'A name starts with a letter or an underscore, followed by letters, digits, or underscores. Names are case-sensitive: `coins` and `Coins` are two different variables. The official Roblox conventions are:' },
        {
          table: {
            head: ['Kind', 'Convention', 'Example'],
            rows: [
              ['Local variable', 'camelCase', '`playerHealth`'],
              ['Constant', 'LOUD_SNAKE_CASE', '`MAX_HEALTH`'],
              ['Function', 'camelCase', '`calculateDamage`'],
              ['Class or module', 'PascalCase', '`InventoryManager`'],
              ['Type alias', 'PascalCase', '`PlayerData`'],
            ],
          },
        },
        { h: 'Multiple assignment' },
        { p: 'You can create several variables in one statement. Extra values on the right are discarded, and missing values become `nil`. You can also swap values without a temporary variable.' },
        { code: `local a, b, c = 1, 2\nprint(a, b, c) --> 1 2 nil\n\nlocal x, y = 10, 20\nx, y = y, x\nprint(x, y) --> 20 10`, run: true },
        { h: 'Constants' },
        { p: 'Luau has `const`. A `const` variable cannot be assigned again after it is created. Use it for values that never change. `const` protects the name, not the contents of a table; Module 3 shows how `table.freeze` protects table contents.' },
        { code: `const MAX_PLAYERS = 8\nprint("Max players:", MAX_PLAYERS) --> Max players: 8\n-- MAX_PLAYERS = 10  -- error: cannot reassign a const variable`, run: true },
        {
          exercise: {
            title: 'Player profile',
            prompt: 'Create three variables:\n\n- `playerName` set to `"Nova"` (a local variable)\n- `level` set to `7` (a local variable)\n- `MAX_LEVEL` set to `50` (a constant)\n\nThen print all three in one `print` call, separated by commas.',
            starter: '-- Create the variables, then print them\n',
            tests: [
              { name: 'Prints Nova 7 50', code: '', expect: 'Nova 7 50' },
              { name: 'MAX_LEVEL is a number equal to 50', code: 'print(type(level), MAX_LEVEL)', expect: 'Nova 7 50\nnumber 50', hidden: true },
            ],
            hint: 'Use `local playerName = "Nova"`, `local level = 7`, and `const MAX_LEVEL = 50`. Then call `print(playerName, level, MAX_LEVEL)`.',
            solution: 'local playerName = "Nova"\nlocal level = 7\nconst MAX_LEVEL = 50\n\nprint(playerName, level, MAX_LEVEL)',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'Which keyword declares a block-scoped variable?',
              options: ['`local`', '`var`', '`let`', '`set`'],
              answer: [0],
              explain: '`local` creates a variable that exists only inside the block where it is declared.',
            },
            {
              q: 'What value does `b` have after `local a, b = 1`?',
              options: ['`nil`', '`0`', '`false`', '`1`'],
              answer: [0],
              explain: 'Missing values in a multiple assignment become `nil`.',
            },
            {
              q: 'Which name follows the official Roblox convention for a constant?',
              options: ['`MAX_HEALTH`', '`maxHealth`', '`MaxHealth`', '`max_health`'],
              answer: [0],
              explain: 'Constants use LOUD_SNAKE_CASE. Local variables and functions use camelCase, and classes use PascalCase.',
            },
            {
              q: 'What happens when you run `const LIMIT = 10` followed by `LIMIT = 20`?',
              options: ['An error, because a const variable cannot be reassigned', '`LIMIT` becomes 20', '`LIMIT` stays 10 and the second line is skipped', 'A new global variable named LIMIT is created'],
              answer: [0],
              explain: '`const` makes the binding immutable. Assigning to it again raises an error.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm1-l4',
      title: 'Numbers and Arithmetic',
      type: 'luau',
      blocks: [
        { p: 'Luau has one number type: a 64-bit floating-point number (a double). It stores both whole numbers and decimals. Whole numbers up to 2^53 (about 9 quadrillion) are stored exactly.' },
        { code: `print(10 + 3)   --> 13\nprint(10 - 3)   --> 7\nprint(10 * 3)   --> 30\nprint(10 / 3)   --> 3.3333333333333\nprint(10 // 3)  --> 3    (floor division)\nprint(10 % 3)   --> 1    (remainder)\nprint(2 ^ 10)   --> 1024 (power)`, run: true },
        { p: 'Precedence controls which operation runs first: `^`, then `* / // %`, then `+ -`. Parentheses override precedence. A minus sign in front of a number negates it: `-x`.' },
        { p: '`//` is floor division: it divides and rounds down. `%` gives the remainder. For positive numbers this matches whole-number division.' },
        { h: 'Compound assignment' },
        { p: 'Luau lets you update a variable with a compound operator: `+=`, `-=`, `*=`, `/=`, `//=`, `%=`, `^=`, and `..=` for strings. A compound assignment is a statement, not an expression.' },
        { code: `local score = 10\nscore += 5   -- score = score + 5\nscore *= 2   -- score = score * 2\nprint(score) --> 30`, run: true },
        { h: 'Number literals' },
        { p: 'You can write hexadecimal numbers with `0x`, binary numbers with `0b`, and use `_` as a separator to make long numbers easier to read.' },
        { code: `print(0xFF, 0b1010, 1_000_000) --> 255 10 1000000`, run: true },
        { h: 'The math library' },
        { p: 'The `math` library holds common functions. Luau adds several functions that Lua 5.1 does not have, including `math.round`, `math.clamp`, and `math.sign`.' },
        { code: `print(math.floor(3.7))        --> 3\nprint(math.ceil(3.2))         --> 4\nprint(math.round(3.5))        --> 4   (halves round away from zero)\nprint(math.abs(-8))           --> 8\nprint(math.min(4, 9, 2))      --> 2\nprint(math.max(4, 9, 2))      --> 9\nprint(math.sqrt(81))          --> 9\nprint(math.clamp(150, 0, 100)) --> 100\nprint(math.sign(-5))          --> -1\nprint(math.huge)              --> inf`, run: true },
        { p: '`math.random()` returns a fraction from 0 up to (not including) 1. `math.random(n)` returns a whole number from 1 to n. `math.random(a, b)` returns a whole number from a to b.' },
        { code: `print(math.random(1, 6))  -- a random whole number from 1 to 6`, run: true },
        { warn: 'Dividing by zero does not stop the script. `1 / 0` gives `inf`, `-1 / 0` gives `-inf`, and `0 / 0` gives `nan` (not a number). `1 // 0` also gives `inf`.' },
        {
          exercise: {
            title: 'Coin math',
            prompt: 'A player starts with 47 coins. They spend 15 coins, then double what is left, then split the total evenly among 4 players using floor division.\n\nPrint three lines:\n1. The coins after spending\n2. The coins after doubling\n3. The result of floor division by 4\n\nDo not change the value of `coins`.',
            starter: 'local coins = 47\n-- Continue from here\n',
            tests: [
              { name: 'Prints 32, 64, and 16 on three lines', code: '', expect: '32\n64\n16' },
              { name: 'Leaves the variable coins at 47', code: 'print(coins)', expect: '32\n64\n16\n47', hidden: true },
            ],
            hint: 'Store `coins - 15` in a new local variable, print it, multiply it by 2, print that, then print `result // 4`.',
            solution: 'local coins = 47\nlocal afterSpend = coins - 15\nprint(afterSpend)\nlocal doubled = afterSpend * 2\nprint(doubled)\nprint(doubled // 4)',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'What is `7 // 2`?',
              options: ['`3`', '`3.5`', '`4`', '`1`'],
              answer: [0],
              explain: '`//` is floor division. 7 divided by 2 is 3.5, and floor division rounds down to 3.',
            },
            {
              q: 'What is `10 % 3`?',
              options: ['`1`', '`3`', '`0`', '`3.3333`'],
              answer: [0],
              explain: '`%` gives the remainder. 10 = 3 × 3 + 1, so the remainder is 1.',
            },
            {
              q: 'Which function rounds a number to the nearest whole number?',
              options: ['`math.round`', '`math.floor`', '`math.sign`', '`math.abs`'],
              answer: [0],
              explain: '`math.round(3.5)` gives 4 and `math.round(3.2)` gives 3. `math.floor` always rounds down and `math.abs` removes the sign.',
            },
            {
              q: 'After `local score = 10` and `score += 5`, what is `score`?',
              options: ['`15`', '`10`', '`5`', '`105`'],
              answer: [0],
              explain: '`score += 5` means `score = score + 5`, so 10 becomes 15.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm1-l5',
      title: 'Strings and String Interpolation',
      type: 'luau',
      blocks: [
        { p: 'A string is text. Strings are immutable: once created, they never change, and every operation returns a new string. Write strings with double quotes or single quotes. The official Roblox style guide prefers double quotes.' },
        { code: `local a = "hello"\nlocal b = 'hello'\nprint(a == b) --> true`, run: true },
        { h: 'Escape sequences' },
        { p: 'Some characters need an escape sequence inside a string: `\\n` is a new line, `\\t` is a tab, `\\\\` is a backslash, and `\\"` is a double quote. Luau also supports `\\x41` (a byte in hex), `\\u{1F600}` (a Unicode character), and `\\z`, which skips the whitespace that follows it.' },
        { code: `print("Line 1\\nLine 2")\nprint("She said \\"hi\\"")\nprint("A\\tB")\nprint("\\x48\\x69")    --> Hi\nprint("\\u{1F600}")    --> 😀`, run: true },
        { h: 'Concatenation and length' },
        { p: 'Join strings with `..`. The `#` operator gives the length of a string in bytes. `..=` appends to the end of a string variable.' },
        { code: `local first = "Luau"\nlocal last = "Learning"\nlocal full = first .. " " .. last\nprint(full)             --> Luau Learning\nprint(#full)            --> 13\nlocal msg = "Hi"\nmsg ..= "!"\nprint(msg)              --> Hi!\nprint("coins: " .. 25)  --> coins: 25`, run: true },
        { note: 'Concatenation converts numbers to text, so `"coins: " .. 25` works. `#` counts bytes, not characters: an emoji such as `\\u{1F600}` uses 4 bytes.' },
        { h: 'String interpolation' },
        { p: 'Backtick strings insert values directly into text. Write an expression inside braces and Luau replaces it with the result. This is an alternative to `string.format` and to joining pieces with `..`.' },
        { code: "local name = \"Nova\"\nlocal coins = 42\nprint(`Hello, {name}!`)           --> Hello, Nova!\nprint(`You have {coins} coins.`)  --> You have 42 coins.\nprint(`Next level: {coins * 2}`)  --> Next level: 84\nprint(`Braces: \\{like this\\}`)    --> Braces: {like this}", run: true },
        { warn: 'Two opening braces `{{` are a syntax error in a backtick string. To write a literal brace, put a backslash before it: `\\{`.' },
        { h: 'Long strings' },
        { p: 'Long strings use `[[` and `]]`. They can span several lines and do not process escapes such as `\\n`.' },
        { code: `local text = [[first line\nsecond line]]\nprint(text)`, run: true },
        {
          exercise: {
            title: 'Build a message',
            prompt: 'Set `name` to `"Nova"` and `health` to `75`. Then:\n\n1. Build a message with string interpolation that reads `Nova has 75 health.` and store it in a variable.\n2. Print the message.\n3. Print the length of the message with `#`.',
            starter: 'local name = "Nova"\nlocal health = 75\n-- Build the message, print it, then print its length\n',
            tests: [
              { name: 'Prints the message and its length (19)', code: '', expect: 'Nova has 75 health.\n19' },
            ],
            hint: 'Use `local message = `{name} has {health} health.`` then `print(message)` and `print(#message)`.',
            solution: 'local name = "Nova"\nlocal health = 75\nlocal message = `{name} has {health} health.`\nprint(message)\nprint(#message)',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'Which operator joins two strings?',
              options: ['`..`', '`+`', '`++`', '`&`'],
              answer: [0],
              explain: '`..` concatenates two strings. In Luau, `+` is only for numbers.',
            },
            {
              q: 'What does ``print(`Score: {10 + 5}`)`` show?',
              options: ['`Score: 15`', '`Score: {10 + 5}`', '`Score: 10 + 5`', 'An error'],
              answer: [0],
              explain: 'A backtick string evaluates the expression inside braces and inserts the result.',
            },
            {
              q: 'What is `#"Luau"`?',
              options: ['`4`', '`5`', '`3`', 'An error'],
              answer: [0],
              explain: '`#` returns the length of a string. "Luau" has 4 bytes.',
            },
            {
              q: 'Which escape sequence inserts a new line?',
              options: ['`\\n`', '`\\t`', '`\\\\`', '`\\z`'],
              answer: [0],
              explain: '`\\n` inserts a new line, `\\t` a tab, `\\\\` a backslash, and `\\z` skips following whitespace.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm1-l6',
      title: 'Booleans, Comparisons, and Logic',
      type: 'luau',
      blocks: [
        { p: 'A boolean is either `true` or `false`. Comparisons compare two values and produce a boolean.' },
        {
          table: {
            head: ['Operator', 'Meaning', 'Example'],
            rows: [
              ['`==`', 'Equal', '`5 == 5` → `true`'],
              ['`~=`', 'Not equal', '`5 ~= 6` → `true`'],
              ['`<` `<=`', 'Less than, less than or equal', '`3 < 4` → `true`'],
              ['`>` `>=`', 'Greater than, greater than or equal', '`5 >= 5` → `true`'],
            ],
          },
        },
        { code: `print(5 == 5)              --> true\nprint(5 == "5")            --> false  (== does not convert types)\nprint(5 ~= 6)              --> true\nprint(3 < 4)               --> true\nprint("apple" < "banana")  --> true   (alphabetical order)`, run: true },
        { h: 'Truthiness' },
        { p: 'In a condition, only `false` and `nil` count as false. Every other value counts as true, including `0` and the empty string `""`. This is different from JavaScript and Python.' },
        { code: `print(not 0)   --> false  (0 is truthy)\nprint(not "")  --> false  ("" is truthy)\nprint(not nil) --> true\nif 0 then\n    print("0 is truthy in Luau")\nend`, run: true },
        { h: 'Logical operators' },
        { p: '`and`, `or`, and `not` combine booleans. `and` returns its first false operand, or the last operand when all are true. `or` returns its first true operand, or the last operand when all are false. The second operand is skipped when the result is already known (short-circuit evaluation).' },
        { code: `print(true and false)    --> false\nprint(false or true)     --> true\nprint(not true)          --> false\nprint(nil or "default")  --> default\nprint(true and "yes")    --> yes\nprint(0 or 5)            --> 0   (0 is truthy)`, run: true },
        { warn: 'The common trick `a and b or c` gives the wrong result when `b` is `false` or `nil`. Module 2 shows the if-expression, which does not have this problem.' },
        { h: 'Type coercion' },
        { p: '`==` never converts types, so `5 == "5"` is `false`. Arithmetic does convert numeric strings: `"5" + 1` gives `6`. Concatenation converts numbers to text. Prefer explicit conversions with `tonumber` and `tostring` so the intent is clear.' },
        { code: `print("5" + 1)               --> 6\nprint(tonumber("42") + 1)   --> 43\nprint(tostring(99) .. "!")  --> 99!\nprint(tonumber("abc"))      --> nil`, run: true },
        {
          exercise: {
            title: 'Can the player enter?',
            prompt: 'Set `age` to `15` and `hasPass` to `false`.\n\nA player can enter when `age` is 13 or more **and** `hasPass` is `true`. Print the result of one expression with `and`.',
            starter: 'local age = 15\nlocal hasPass = false\n-- Print whether the player can enter\n',
            tests: [
              { name: 'Prints false', code: '', expect: 'false' },
              { name: 'Uses age in the comparison', code: 'print(age >= 13)', expect: 'false\ntrue', hidden: true },
            ],
            hint: 'Combine both checks with `and`: `age >= 13 and hasPass`.',
            solution: 'local age = 15\nlocal hasPass = false\nprint(age >= 13 and hasPass)',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'Which values count as false in a Luau condition?',
              options: ['Only `false` and `nil`', '`false`, `nil`, `0`, and `""`', 'Only `false`', '`nil`, `0`, and `NaN`'],
              answer: [0],
              explain: 'In Luau, only `false` and `nil` are falsy. `0` and `""` are truthy.',
            },
            {
              q: 'What is `5 == "5"`?',
              options: ['`false`', '`true`', '`nil`', 'An error'],
              answer: [0],
              explain: '`==` does not convert types, so a number and a string are never equal.',
            },
            {
              q: 'What does `nil or "default"` return?',
              options: ['`"default"`', '`nil`', '`true`', '`false`'],
              answer: [0],
              explain: '`or` returns its first true operand. `nil` is false, so it returns the second operand.',
            },
            {
              q: 'What does `not 0` return?',
              options: ['`false`', '`true`', '`0`', '`nil`'],
              answer: [0],
              explain: '`0` is truthy in Luau, so `not 0` is `false`.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm1-l7',
      title: 'nil, Types, and Module 1 Review',
      type: 'luau',
      blocks: [
        { p: '`nil` means "no value". A variable declared without a value starts as `nil`. Setting a table field to `nil` removes it. `nil` is one of the two false values in a condition.' },
        { code: `local score\nprint(score)         --> nil\nscore = 10\nprint(score)         --> 10\nscore = nil\nprint(score == nil)  --> true`, run: true },
        { h: 'Checking types' },
        { p: '`type(value)` returns the basic type of a value as a string: `"nil"`, `"boolean"`, `"number"`, `"string"`, `"table"`, `"function"`, `"thread"`, or `"userdata"`. `typeof(value)` is a Luau function that returns more specific names for Roblox values, such as `"Vector3"` or `"Instance"`. For the basic types here, it returns the same names as `type`.' },
        { code: `print(type(42))     --> number\nprint(type("hi"))   --> string\nprint(type(true))   --> boolean\nprint(type(nil))    --> nil\nprint(type(print))  --> function\nprint(type({}))     --> table\nprint(typeof(42))   --> number`, run: true },
        { h: 'Converting values' },
        { p: '`tonumber(text)` converts text that holds a number into a number, or returns `nil` when it cannot. `tostring(value)` converts any value to text.' },
        { code: `print(tonumber("3.5") * 2)  --> 7\nprint(tostring(12) .. "0")  --> 120\nprint(tonumber("12abc"))    --> nil`, run: true },
        { h: 'Module 1 review' },
        { ul: [
          '`print` writes values to the output. Comments start with `--`, and block comments use `--[[ ]]`.',
          'Declare variables with `local` and constants with `const`. Use camelCase for locals and LOUD_SNAKE_CASE for constants.',
          'Luau has one number type. `//` is floor division, `%` is remainder, and `math` has `round`, `clamp`, `sign`, and more.',
          'Strings join with `..`, measure with `#`, and format with backtick interpolation: `` `Hello, {name}!` ``.',
          'Only `false` and `nil` are falsy. `==` does not convert types; `tonumber` and `tostring` convert explicitly.',
          '`nil` means no value. `type` and `typeof` report the type of a value.',
        ] },
        {
          exercise: {
            title: 'Fix the profile script',
            prompt: 'The script should print these three lines:\n\n```\nPlayer: Nova (level 3)\nNext level: 4\nCan prestige: false\n```\n\nFix the bugs. `level` must be the number `3`, not a string. Use `..` to join strings, and make sure the last line compares numbers before converting the result to text.',
            starter: 'local name = "Nova"\nlocal level = "3"\n\nprint("Player: " + name + " (level " + level + ")")\nprint("Next level: " .. level + 1)\nprint("Can prestige: " .. level > 9)\n',
            tests: [
              { name: 'Prints the three expected lines', code: '', expect: 'Player: Nova (level 3)\nNext level: 4\nCan prestige: false' },
              { name: 'level is stored as a number', code: 'print(type(level))', expect: 'Player: Nova (level 3)\nNext level: 4\nCan prestige: false\nnumber', hidden: true },
            ],
            hint: 'Change `"3"` to `3`, change the `+` operators to `..`, and wrap the comparison: `tostring(level > 9)`.',
            solution: 'local name = "Nova"\nlocal level = 3\n\nprint("Player: " .. name .. " (level " .. level .. ")")\nprint("Next level: " .. (level + 1))\nprint("Can prestige: " .. tostring(level > 9))',
          },
        },
        {
          quizTitle: 'Module 1 review',
          quiz: [
            {
              q: 'What does `type(nil)` return?',
              options: ['The string `"nil"`', '`nil`', 'The string `"none"`', '`false`'],
              answer: [0],
              explain: '`type` returns the name of the type as a string, so `type(nil)` returns `"nil"`.',
            },
            {
              q: 'What does `tonumber("abc")` return?',
              options: ['`nil`', '`0`', '`false`', 'An error'],
              answer: [0],
              explain: '"abc" is not a number, so `tonumber` returns `nil` instead of an error.',
            },
            {
              q: 'Which expression converts the number 12 to the string `"12"`?',
              options: ['`tostring(12)`', '`tonumber(12)`', '`type(12)`', '`string(12)`'],
              answer: [0],
              explain: '`tostring` converts a value to text.',
            },
          ],
        },
      ],
    },
  ],
});
