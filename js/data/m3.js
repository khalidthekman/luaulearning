/* Module 3 — Tables, Strings, and Errors */
LuauCourse.parts.push({
  id: 'm3',
  kind: 'module',
  number: 3,
  title: 'Tables, Strings, and Errors',
  summary: 'Organize data with arrays and dictionaries, understand references, loop over tables, use the table and string libraries, and handle errors safely with pcall.',
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l1',
      title: 'Arrays',
      type: 'luau',
      blocks: [
        { p: 'A **table** is the main data structure in Luau. One table can hold many values under one name. An **array** is a table with whole-number keys that start at **1**. Create one with curly braces and list the values, separated by commas.' },
        { code: `local fruits = {"apple", "banana", "cherry"}\nprint(fruits[1]) --> apple\nprint(fruits[2]) --> banana\nprint(fruits[3]) --> cherry\nprint(#fruits)   --> 3`, run: true },
        { p: 'Indexing starts at 1, not 0. `#fruits` returns the length of the array. Reading an index that holds no value returns `nil`.' },
        { code: `local scores = {10, 20, 30}\nscores[2] = 99   -- change the second value\nscores[4] = 40   -- add a fourth value at the end\nprint(scores[2], scores[4]) --> 99 40\nprint(scores[5])            --> nil`, run: true },
        { p: '`table.insert(t, value)` adds an item to the end. `table.insert(t, position, value)` inserts at a position and moves later items up. `table.remove(t)` removes and returns the last item, and `table.remove(t, position)` removes the item at a position. Lesson 3.5 covers the whole library.' },
        { code: `local fruits = {"apple", "banana", "cherry"}\ntable.insert(fruits, "date")\nprint(#fruits, fruits[4]) --> 4 date\n\ntable.insert(fruits, 2, "blueberry")\nprint(fruits[2], fruits[3]) --> blueberry banana\n\nlocal removed = table.remove(fruits)\nprint(removed, #fruits) --> date 4`, run: true },
        { warn: 'Keep arrays **dense**: avoid gaps such as `{1, 2, nil, 4}`. `#t` returns a border index, and with gaps it may not equal the number of stored values. Use `table.insert` and `table.remove` so the array stays dense.' },
        {
          exercise: {
            title: 'Party list',
            prompt: 'Create an array `party` with `"Nova"`, `"Kai"`, and `"Rin"` in that order.\n\n1. Add `"Zed"` to the end with `table.insert`.\n2. Print the length of the array.\n3. Print the first and last names on one line, separated by a space.\n4. Print the name at index 2.',
            starter: 'local party = {"Nova", "Kai", "Rin"}\n-- Continue here\n',
            tests: [
              { name: 'Prints the expected four lines', code: '', expect: '4\nNova Zed\nKai' },
              { name: 'Keeps the array intact', code: 'print(party[1], #party)', expect: '4\nNova Zed\nKai\nNova 4', hidden: true },
            ],
            hint: 'Use `table.insert(party, "Zed")`, then `print(#party)`, `print(party[1], party[#party])`, and `print(party[2])`.',
            solution: 'local party = {"Nova", "Kai", "Rin"}\ntable.insert(party, "Zed")\nprint(#party)\nprint(party[1], party[#party])\nprint(party[2])',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'What is the first index of a Luau array?',
              options: ['1', '0', '-1', 'It can be any number'],
              answer: [0],
              explain: 'Luau arrays are 1-based: the first item is at index 1.',
            },
            {
              q: 'What does `#{"a", "b", "c", "d"}` return?',
              options: ['4', '3', '5', '`nil`'],
              answer: [0],
              explain: '`#` returns the length of the array, which is 4.',
            },
            {
              q: 'Which call adds an item to the end of an array?',
              options: ['`table.insert(t, value)`', '`table.remove(t)`', '`table.add(t, value)`', '`t.append(value)`'],
              answer: [0],
              explain: '`table.insert` with two arguments appends the value at index `#t + 1`.',
            },
            {
              q: 'What does reading an unused array index return?',
              options: ['`nil`', '`0`', '`false`', 'An error'],
              answer: [0],
              explain: 'A missing key in a table returns `nil`.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l2',
      title: 'Dictionaries',
      type: 'luau',
      blocks: [
        { p: 'A **dictionary** is a table that uses keys as names instead of positions. Create entries with `key = value` inside braces, and read them with `table.key` or `table["key"]`.' },
        { code: `local player = {\n    name = "Nova",\n    level = 7,\n    coins = 120,\n}\nprint(player.name)     --> Nova\nprint(player["level"]) --> 7\nplayer.coins += 50\nprint(player.coins)    --> 170`, run: true },
        { p: 'The dot form and the bracket form do the same thing. Use brackets when the key is stored in a variable or contains spaces or other characters that a name cannot hold.' },
        { code: `local stats = {}\nstats["max health"] = 100\nlocal key = "speed"\nstats[key] = 16\nprint(stats["max health"], stats.speed) --> 100 16`, run: true },
        { p: 'Setting a key to `nil` deletes it. Reading a key that does not exist returns `nil`.' },
        { code: `local bag = { sword = 1, shield = 2 }\nbag.shield = nil\nprint(bag.sword, bag.shield) --> 1 nil`, run: true },
        { warn: 'Do not mix array-style and dictionary-style keys in one table. The official style guide says to keep arrays for ordered lists and dictionaries for named fields.' },
        { note: 'Keys can be any value: strings, numbers, and in Roblox also instances and other engine values. Values can be anything too, including functions and other tables.' },
        {
          exercise: {
            title: 'Player card',
            prompt: 'Create a dictionary `hero` with `name = "Nova"`, `level = 5`, and `gold = 40`.\n\n1. Increase `gold` by 15.\n2. Add a new key `title` with the value `"Knight"`.\n3. Delete the `level` key by setting it to `nil`.\n4. Print `name`, `title`, and `gold` in one `print` call, separated by commas.',
            starter: '-- Create the hero dictionary, change it, then print it\n',
            tests: [
              { name: 'Prints Nova Knight 55', code: '', expect: 'Nova Knight 55' },
              { name: 'level is deleted and gold is 55', code: 'print(hero.level, hero.gold)', expect: 'Nova Knight 55\nnil 55', hidden: true },
            ],
            hint: 'Change fields with `hero.gold += 15`, `hero.title = "Knight"`, and `hero.level = nil`.',
            solution: 'local hero = {\n    name = "Nova",\n    level = 5,\n    gold = 40,\n}\nhero.gold += 15\nhero.title = "Knight"\nhero.level = nil\nprint(hero.name, hero.title, hero.gold)',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'How can you read the `coins` field of a table named `player`?',
              options: ['`player.coins` or `player["coins"]`', 'Only `player[coins]`', '`player:coins()`', '`coins(player)`'],
              answer: [0],
              explain: 'The dot form and the bracket form both read the key `"coins"`. The unquoted `player[coins]` would look for a variable named `coins`.',
            },
            {
              q: 'What happens when you set `bag.shield = nil`?',
              options: ['The `shield` key is removed from the table', 'The table raises an error', '`shield` becomes `false`', '`shield` becomes `0`'],
              answer: [0],
              explain: 'Assigning `nil` deletes a key from a table.',
            },
            {
              q: 'Which of these is a valid table key?',
              options: ['Any value, including strings and numbers', 'Only strings', 'Only whole numbers', 'Only strings without spaces'],
              answer: [0],
              explain: 'Any value can be a key. Dot syntax needs a valid name, but bracket syntax accepts any key.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l3',
      title: 'Nested Tables and References',
      type: 'luau',
      blocks: [
        { p: 'Tables can hold other tables, nested to any depth. This is how you build inventories, teams, levels, and player data.' },
        { code: `local team = {\n    name = "Blue",\n    members = {\n        { name = "Nova", level = 7 },\n        { name = "Kai", level = 4 },\n    },\n}\nprint(team.members[1].name)  --> Nova\nprint(team.members[2].level) --> 4\nprint(#team.members)         --> 2`, run: true },
        { h: 'References' },
        { p: 'A table variable does not hold the table itself. It holds a **reference** that points to the table. Copying the variable copies the reference, so both names point to the **same** table. Changing the table through one name changes it for both.' },
        { code: `local a = { value = 1 }\nlocal b = a      -- b points to the same table\nb.value = 99\nprint(a.value)   --> 99\nprint(a == b)    --> true`, run: true },
        { p: 'To get a separate copy, call `table.clone(t)`. This is a **shallow** copy: the new table has the same keys and values, but any nested tables are still shared. For nested data, clone the inner tables too or write a recursive copy function.' },
        { code: `local original = { hp = 100, items = {"potion"} }\nlocal copy = table.clone(original)\ncopy.hp = 5\nprint(original.hp)                  --> 100\nprint(copy.items == original.items) --> true  (nested table still shared)`, run: true },
        { note: 'The `==` operator compares tables by identity: two tables are equal only when they are the same table. Two separate tables with the same contents are not equal with `==`.' },
        {
          exercise: {
            title: 'Team roster',
            prompt: 'Create a table `squad` with `title = "Alpha"` and a `members` array holding two dictionaries: `{ name = "Nova", level = 7 }` and `{ name = "Kai", level = 4 }`.\n\n1. Print the first member\'s name.\n2. Increase the second member\'s level by 1.\n3. Print the number of members and the second member\'s level on one line, separated by a space.',
            starter: '-- Create squad with a title and a members array\n',
            tests: [
              { name: 'Prints Nova and then 2 5', code: '', expect: 'Nova\n2 5' },
              { name: 'Members array is shared by reference', code: 'local alias = squad.members\nalias[1].level = 70\nprint(squad.members[1].level)', expect: 'Nova\n2 5\n70', hidden: true },
            ],
            hint: 'Read nested values step by step: `squad.members[1].name`. Update with `squad.members[2].level += 1`.',
            solution: 'local squad = {\n    title = "Alpha",\n    members = {\n        { name = "Nova", level = 7 },\n        { name = "Kai", level = 4 },\n    },\n}\nprint(squad.members[1].name)\nsquad.members[2].level += 1\nprint(#squad.members, squad.members[2].level)',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'When `a` is a table, what does `local b = a` do?',
              options: ['`b` points to the same table as `a`', '`b` becomes a full independent copy', '`b` becomes `nil`', 'It raises an error'],
              answer: [0],
              explain: 'Table variables hold references. Copying the variable copies the reference, not the table.',
            },
            {
              q: 'What does `table.clone(t)` copy?',
              options: ['The top-level table only (a shallow copy)', 'The table and every nested table (a deep copy)', 'Only the array part', 'Only the dictionary part'],
              answer: [0],
              explain: '`table.clone` makes a shallow copy. Nested tables are still shared with the original.',
            },
            {
              q: 'What does `{1, 2} == {1, 2}` return?',
              options: ['`false`, because they are two different tables', '`true`, because the contents match', '`nil`', 'An error'],
              answer: [0],
              explain: '`==` checks whether both sides are the same table. Two tables built from separate constructors are different tables.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l4',
      title: 'Iterating Over Tables',
      type: 'luau',
      blocks: [
        { p: 'The **generic for** loop visits every entry of a table: `for key, value in ... do`. Luau supports **generalized iteration**, so you can write `for key, value in myTable do` directly. Array keys are visited in order from 1; other keys are visited in an unspecified order.' },
        { code: `local fruits = {"apple", "banana", "cherry"}\nfor index, fruit in fruits do\n    print(index, fruit)\nend\n-- Output:\n-- 1 apple\n-- 2 banana\n-- 3 cherry`, run: true },
        { code: "local player = { name = \"Nova\", level = 7, coins = 120 }\nfor key, value in player do\n    print(`{key} = {value}`)\nend\n-- Output (order may differ):\n-- name = Nova\n-- level = 7\n-- coins = 120", run: true },
        { p: '`pairs(t)` and `ipairs(t)` are the classic iterator functions. `ipairs` visits indices 1, 2, 3, ... and stops at the first `nil`. `pairs` visits every key in an unspecified order. In Luau, `for k, v in t do` replaces both for most uses. The official style guide suggests `ipairs` for list-like tables and `pairs` for dictionary-like tables.' },
        { code: `local scores = {10, 20, 30}\nfor i, score in ipairs(scores) do\n    print(i, score)\nend\n-- Output: 1 10 / 2 20 / 3 30\n\nlocal flags = { hard = true, debug = false }\nfor name, on in pairs(flags) do\n    print(name, on)\nend\n-- Output (order may differ): hard true / debug false`, run: true },
        { p: 'When you do not need the key, name it `_`. `_` is an ordinary variable name; by convention it means "not used".' },
        { code: `for _, fruit in {"apple", "banana"} do\n    print(fruit)\nend\n-- Output: apple, then banana`, run: true },
        { warn: 'Do not add or remove keys while a loop is iterating over the table. Changing the size of the array part during iteration gives unpredictable results. Keep the table structure fixed during the loop.' },
        {
          exercise: {
            title: 'Score report',
            prompt: 'Create an array `scores` with `12`, `7`, `25`, `18`.\n\n1. Use a generic `for` loop to print only the scores that are 10 or more, one per line.\n2. Add every score to a running total.\n3. After the loop, print the total.',
            starter: 'local scores = {12, 7, 25, 18}\n-- Loop over scores and print the total\n',
            tests: [
              { name: 'Prints 12, 25, 18, then 62', code: '', expect: '12\n25\n18\n62' },
              { name: 'Keeps the original array', code: 'print(#scores, scores[2])', expect: '12\n25\n18\n62\n4 7', hidden: true },
            ],
            hint: 'Use `for _, score in scores do`. Inside, add to `total`, then use `if score >= 10 then print(score) end`.',
            solution: 'local scores = {12, 7, 25, 18}\nlocal total = 0\nfor _, score in scores do\n    total += score\n    if score >= 10 then\n        print(score)\n    end\nend\nprint(total)',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'What does `for i, v in {"a", "b"} do print(i, v) end` print?',
              options: ['Two lines: `1 a` and `2 b`', 'Two lines: `0 a` and `1 b`', 'One line: `a b`', 'Nothing'],
              answer: [0],
              explain: 'With generalized iteration, array keys are visited in order starting at 1.',
            },
            {
              q: 'Which iterator stops at the first `nil`?',
              options: ['`ipairs`', '`pairs`', 'Both', 'Neither'],
              answer: [0],
              explain: '`ipairs` walks indices 1, 2, 3, ... and stops when a value is `nil`. `pairs` continues with the remaining keys.',
            },
            {
              q: 'In `for _, value in list do`, what is `_`?',
              options: ['A variable name used by convention for a value you do not need', 'A special Luau keyword', 'A comment', 'The length of the table'],
              answer: [0],
              explain: '`_` is a normal variable name. Programmers use it to say "this value is ignored".',
            },
            {
              q: 'When is the iteration order of a dictionary guaranteed?',
              options: ['Never for non-array keys; the order is unspecified', 'Always alphabetical', 'Always insertion order', 'Always reverse insertion order'],
              answer: [0],
              explain: 'Only array indices 1..#t have a defined order. Other keys can come in any order, so do not depend on it.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l5',
      title: 'The table Library',
      type: 'luau',
      blocks: [
        { p: 'The `table` library has functions for adding, removing, joining, searching, sorting, copying, and protecting tables. These are the ones you will use most.' },
        { p: '`table.insert(t, value)` adds to the end, and `table.insert(t, position, value)` inserts at a position and shifts later items up. `table.remove(t)` removes and returns the last item, and `table.remove(t, position)` removes at a position.' },
        { code: `local list = {"a", "b", "c"}\ntable.insert(list, "d")\ntable.insert(list, 2, "x")\nprint(table.concat(list, ", ")) --> a, x, b, c, d\nprint(table.remove(list, 2))    --> x\nprint(table.concat(list, ", ")) --> a, b, c, d`, run: true },
        { p: '`table.concat(t, separator)` joins an array of strings or numbers into one string. `table.find(t, value)` returns the first index that holds `value`, or `nil` when it is missing.' },
        { code: `local names = {"Nova", "Kai", "Rin"}\nprint(table.concat(names, " | ")) --> Nova | Kai | Rin\nprint(table.find(names, "Kai"))   --> 2\nprint(table.find(names, "Zed"))   --> nil`, run: true },
        { p: '`table.sort(t, comparator)` sorts an array **in place**. Without a comparator it sorts in ascending order using `<`. With a comparator, `comparator(a, b)` must return `true` when `a` should come before `b`. The comparator must define a consistent order. The sort is not stable.' },
        { code: `local nums = {5, 2, 9, 1}\ntable.sort(nums)\nprint(table.concat(nums, ", ")) --> 1, 2, 5, 9\n\nlocal words = {"pear", "apple", "fig"}\ntable.sort(words, function(a, b)\n    return #a < #b\nend)\nprint(table.concat(words, ", ")) --> fig, pear, apple`, run: true },
        { p: 'Copying and protecting: `table.clone(t)` makes a shallow copy. `table.freeze(t)` makes a table read-only and returns it; any later write raises an error. `table.isfrozen(t)` tests it. `table.clear(t)` removes every entry but keeps the table. `table.create(n, value)` makes an array of `n` copies of `value`, or `n` empty slots when `value` is omitted. `table.pack(...)` collects arguments into an array with a field `n`, and `table.unpack(t)` spreads an array into separate values.' },
        { code: `const DEFAULTS = table.freeze({ volume = 5, quality = "High" })\nprint(table.isfrozen(DEFAULTS)) --> true\n-- DEFAULTS.volume = 10  -- error: attempt to modify a readonly table\n\nlocal zeros = table.create(3, 0)\nprint(table.concat(zeros, ",")) --> 0,0,0\n\nlocal packed = table.pack(10, 20, 30)\nprint(packed.n, packed[2]) --> 3 20\nprint(table.unpack({7, 8})) --> 7 8`, run: true },
        { warn: '`table.foreach`, `table.foreachi`, and `table.getn` are deprecated. Use a `for` loop and `#t` instead.' },
        { note: '`table.freeze` is shallow, like `table.clone`. Nested tables stay editable unless you freeze them too.' },
        {
          exercise: {
            title: 'Sort and summarize',
            prompt: 'Start with `local scores = {42, 17, 93, 8, 55}`.\n\n1. Sort `scores` in ascending order with `table.sort`.\n2. Print the sorted scores joined by `, ` with `table.concat`.\n3. Print the position of `55` with `table.find`.\n4. Insert `100` at the end, then print the new length.',
            starter: 'local scores = {42, 17, 93, 8, 55}\n-- Sort, print, search, insert, and print the length\n',
            tests: [
              { name: 'Prints the sorted list, the position 4, and the length 6', code: '', expect: '8, 17, 42, 55, 93\n4\n6' },
              { name: 'Keeps scores sorted with 100 at the end', code: 'table.insert(scores, 1, 1)\nprint(scores[1], scores[7], #scores)', expect: '8, 17, 42, 55, 93\n4\n6\n1 100 7', hidden: true },
            ],
            hint: 'Call `table.sort(scores)`, then `print(table.concat(scores, ", "))`, `print(table.find(scores, 55))`, `table.insert(scores, 100)`, and `print(#scores)`.',
            solution: 'local scores = {42, 17, 93, 8, 55}\ntable.sort(scores)\nprint(table.concat(scores, ", "))\nprint(table.find(scores, 55))\ntable.insert(scores, 100)\nprint(#scores)',
          },
        },
        {
          exercise: {
            title: 'Rank the racers',
            prompt: 'Sort `racers` by `time`, fastest first, using `table.sort` with a comparator. Then print each racer\'s name on its own line.\n\n`local racers = { { name = "Nova", time = 14 }, { name = "Kai", time = 11 }, { name = "Rin", time = 12 } }`',
            starter: 'local racers = {\n    { name = "Nova", time = 14 },\n    { name = "Kai", time = 11 },\n    { name = "Rin", time = 12 },\n}\n-- Sort by time, fastest first, then print each name\n',
            tests: [
              { name: 'Prints Kai, Rin, Nova', code: '', expect: 'Kai\nRin\nNova' },
              { name: 'Keeps each racer with their own time', code: 'print(racers[1].name, racers[1].time)', expect: 'Kai\nRin\nNova\nKai 11', hidden: true },
            ],
            hint: 'Use `table.sort(racers, function(a, b) return a.time < b.time end)`, then loop with `for _, racer in racers do print(racer.name) end`.',
            solution: 'local racers = {\n    { name = "Nova", time = 14 },\n    { name = "Kai", time = 11 },\n    { name = "Rin", time = 12 },\n}\ntable.sort(racers, function(a, b)\n    return a.time < b.time\nend)\nfor _, racer in racers do\n    print(racer.name)\nend',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'What does `table.insert({"a", "b"}, 1, "x")` produce?',
              options: ['`{"x", "a", "b"}`', '`{"a", "b", "x"}`', '`{"a", "x", "b"}`', 'An error'],
              answer: [0],
              explain: 'Inserting at position 1 puts `"x"` first and shifts `"a"` and `"b"` up.',
            },
            {
              q: 'What must a `table.sort` comparator return?',
              options: ['`true` when the first value should come before the second', 'The sorted table', 'The index of the smaller value', 'A number from -1 to 1'],
              answer: [0],
              explain: 'The comparator answers one question: should `a` come before `b`?',
            },
            {
              q: 'Which function makes a table read-only?',
              options: ['`table.freeze`', '`table.clone`', '`table.clear`', '`table.lock`'],
              answer: [0],
              explain: '`table.freeze(t)` prevents any later modification of the table. Writes raise an error.',
            },
            {
              q: 'What does `table.concat({"a", "b"}, "-")` return?',
              options: ['`"a-b"`', '`{"a-b"}`', '`"ab"`', '`"a, b"`'],
              answer: [0],
              explain: '`table.concat` joins array elements with the separator between them.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l6',
      title: 'The string Library',
      type: 'luau',
      blocks: [
        { p: 'The `string` library works on text. You can call its functions with a dot, like `string.upper(s)`, or as a method with a colon, like `s:upper()`. Both forms do the same thing.' },
        { code: `local s = "Luau Learning"\nprint(string.upper(s))       --> LUAU LEARNING\nprint(string.lower(s))       --> luau learning\nprint(string.sub(s, 1, 4))   --> Luau\nprint(string.sub(s, -8))     --> Learning\nprint(string.rep("ha", 3))   --> hahaha\nprint(string.reverse("abc")) --> cba\nprint(("hi"):upper())        --> HI`, run: true },
        { p: '`string.len(s)` returns the length, like `#s`. `string.sub(s, i, j)` returns the substring from position `i` to position `j`, both included. If `j` is omitted it runs to the end. Negative positions count from the end: `-1` is the last character.' },
        { p: '`string.split(s, separator)` is a Luau addition. It splits a string into an array of pieces around each separator.' },
        { code: `local parts = string.split("red,green,blue", ",")\nprint(#parts, parts[2]) --> 3 green\n\nlocal pair = string.split("Nova:42", ":")\nprint(pair[1], pair[2]) --> Nova 42`, run: true },
        { h: 'Searching and replacing' },
        { p: '`string.find(s, pattern, init?, plain?)` returns the start and end positions of the first match, or `nil`. With `plain = true` it searches for literal text instead of a pattern. `string.match(s, pattern)` returns the matched text or its captures. `string.gsub(s, pattern, replacement)` returns a new string with every match replaced, plus the number of replacements.' },
        { code: `print(string.find("hello world", "world"))      --> 7 11\nprint(string.find("a.b", ".", 1, true))          --> 2 2  (plain search for a dot)\nprint(string.match("Level 42", "%d+"))            --> 42\nlocal new, count = string.gsub("one two one", "one", "1")\nprint(new, count)                                --> 1 two 1 2\nprint(string.match("Kai#1234", "(%a+)#(%d+)"))    --> Kai 1234`, run: true },
        { p: '**Patterns** are a small language for matching text. `%d` matches a digit, `%a` a letter, `%s` a whitespace character, and `%w` a letter or digit. `+` means "one or more" and `*` means "zero or more". `^` and `$` anchor to the start and end. Parentheses capture parts of the match, as in the example above.' },
        { h: 'Formatting' },
        { p: '`string.format(formatString, ...)` builds text from a template. `%s` inserts a string, `%d` a whole number, `%f` a decimal number, and `%x` a hexadecimal number. A width or precision can sit between `%` and the letter: `%.2f` shows two decimals, and `%5d` pads a number with spaces to width 5.' },
        { code: `print(string.format("%s has %d coins", "Nova", 42)) --> Nova has 42 coins\nprint(string.format("%.2f", 3.14159))               --> 3.14\nprint(string.format("%x", 255))                     --> ff\nprint(string.format("%q", "hi"))                     --> "hi"`, run: true },
        { p: '`string.byte(s, i)` returns the byte code of a character at position `i`, and `string.char(...)` builds a string from byte codes.' },
        { code: `print(string.byte("A"))       --> 65\nprint(string.char(76, 117))   --> Lu\nprint(#"\\u{1F600}")           --> 4  (bytes, not characters)`, run: true },
        { warn: 'In Luau, `string.rep` takes only two arguments: the text and the count. There is no separator argument.' },
        {
          exercise: {
            title: 'Text toolkit',
            prompt: 'Write a script that does four things, in order:\n\n1. Splits `"sword,shield,potion"` with `string.split` and prints the number of items.\n2. Builds the tag `NOVA-007` from the name `"nova"` with `string.upper` and `string.format` using the pattern `"%s-%03d"` with the number `7`.\n3. Replaces every `"a"` in `"banana"` with `"o"` using `string.gsub`, then prints the new string and the replacement count on one line.\n4. Prints the first 3 characters of `"LuauLearning"` with `string.sub`.',
            starter: '-- 1. Split the item list\n\n-- 2. Build the tag NOVA-007\n\n-- 3. Replace a with o in "banana"\n\n-- 4. First 3 characters of "LuauLearning"\n',
            tests: [
              { name: 'Prints 3, NOVA-007, bonono 3, and Lua', code: '', expect: '3\nNOVA-007\nbonono 3\nLua' },
            ],
            hint: 'Use `#string.split(...)`, `string.format("%s-%03d", string.upper("nova"), 7)`, `local new, count = string.gsub("banana", "a", "o")`, and `string.sub("LuauLearning", 1, 3)`.',
            solution: 'local items = string.split("sword,shield,potion", ",")\nprint(#items)\nprint(string.format("%s-%03d", string.upper("nova"), 7))\nlocal replaced, count = string.gsub("banana", "a", "o")\nprint(replaced, count)\nprint(string.sub("LuauLearning", 1, 3))',
          },
        },
        {
          quizTitle: 'Knowledge check',
          quiz: [
            {
              q: 'What does `string.sub("abcdef", 2, 4)` return?',
              options: ['`"bcd"`', '`"bcde"`', '`"abc"`', '`"cd"`'],
              answer: [0],
              explain: 'Both positions are included, so the result runs from character 2 to character 4: `"bcd"`.',
            },
            {
              q: 'What does `string.find("hello", "l")` return?',
              options: ['`3 3`', '`3`', '`true`', '`2 2`'],
              answer: [0],
              explain: '`string.find` returns the start and end positions of the first match. The first "l" is at position 3.',
            },
            {
              q: 'Which pattern matches one or more digits?',
              options: ['`%d+`', '`%a+`', '`%s+`', '`%w*`'],
              answer: [0],
              explain: '`%d` matches one digit, and `+` repeats it one or more times.',
            },
            {
              q: 'What does `string.format("%.1f", 2.36)` return?',
              options: ['`"2.4"`', '`"2.36"`', '`"2.3"`', '`"2"`'],
              answer: [0],
              explain: '`%.1f` shows one digit after the decimal point and rounds the rest, so 2.36 becomes 2.4.',
            },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'm3-l7',
      title: 'Errors and pcall, plus Module 3 Review',
      type: 'luau',
      blocks: [
        { p: 'Errors happen in every program. Luau gives you tools to raise errors on purpose, to describe them, and to handle them without stopping the whole script.' },
        { p: '`error(message)` stops the current script and reports the message. `assert(condition, message)` does nothing when the condition is truthy. When the condition is `false` or `nil`, it raises an error with the message (the default message is `assertion failed!`). `assert` returns its first argument when it succeeds.' },
        { code: `local function withdraw(balance, amount)\n    assert(amount > 0, "amount must be positive")\n    return balance - amount\nend\nprint(withdraw(100, 30)) --> 70\n-- withdraw(100, -5) raises an error: amount must be positive`, run: true },
        { h: 'Protected calls' },
        { p: '`pcall(fn, ...)` calls a function in **protected mode**. It catches errors instead of stopping the script. On success it returns `true` followed by the function\'s results. On failure it returns `false` followed by the error value.' },
        { code: `local ok, result = pcall(function()\n    return 10 / 2\nend)\nprint(ok, result) --> true 5\n\nlocal ok2, err = pcall(function()\n    error("something broke")\nend)\nprint(ok2)                                        --> false\nprint(string.find(err, "something broke") ~= nil) --> true`, run: true },
        { p: '`xpcall(fn, handler)` works like `pcall`, but it sends the error to a handler function first. The handler cannot yield, and it should not raise another error. In Luau, `pcall` can yield, which matters in Roblox because engine calls such as `task.wait` yield.' },
        { code: `local ok, handled = xpcall(function()\n    error("boom")\nend, function(message)\n    return "handled: " .. message\nend)\nprint(ok)                                    --> false\nprint(string.find(handled, "handled: ") == 1) --> true`, run: true },
        { p: 'Common runtime errors include calling a method on `nil` ("attempt to index nil"), calling a value that is not a function ("attempt to call a nil value"), comparing values of different types, and doing arithmetic on values that are not numbers. A runtime error ends the script unless it happens inside `pcall`.' },
        { roblox: 'Roblox code uses `pcall` whenever a request can fail. DataStore calls (Module 6) talk to Roblox servers over the network, so they always come wrapped in `pcall` with a fallback plan.' },
        {
          exercise: {
            title: 'Safe divide',
            prompt: 'Write a local function `safeDivide(a, b)`:\n\n- When `b` is `0`, return `false` and the message `"cannot divide by zero"`.\n- Otherwise, return `true` and the result of `a / b`.\n\nThen print the result of `safeDivide(10, 2)` on one line (both values), and print the result of `safeDivide(5, 0)` on the next line.',
            starter: '-- Write safeDivide(a, b)\n\n-- Print safeDivide(10, 2), then safeDivide(5, 0)\n',
            tests: [
              { name: 'Prints true 5 and then false with the message', code: '', expect: 'true 5\nfalse cannot divide by zero' },
              { name: 'Works for other numbers', code: 'print(safeDivide(9, 3))', expect: 'true 5\nfalse cannot divide by zero\ntrue 3', hidden: true },
            ],
            hint: 'Use `if b == 0 then return false, "cannot divide by zero" end` and then `return true, a / b`. Print each call directly: `print(safeDivide(10, 2))`.',
            solution: 'local function safeDivide(a, b)\n    if b == 0 then\n        return false, "cannot divide by zero"\n    end\n    return true, a / b\nend\nprint(safeDivide(10, 2))\nprint(safeDivide(5, 0))',
          },
        },
        {
          exercise: {
            title: 'Catch the crash',
            prompt: 'The starter defines `risky(n)`, which raises an error when `n` is negative.\n\nCall `risky(-3)` inside `pcall`. Print the first result of `pcall` (`true` or `false`), then print `Caught` when the call failed and `Fine` when it succeeded.',
            starter: 'local function risky(n)\n    if n < 0 then\n        error("negative number")\n    end\n    return n * 2\nend\n\n-- Call risky(-3) inside pcall, then print the result and Caught/Fine\n',
            tests: [
              { name: 'Prints false and then Caught', code: '', expect: 'false\nCaught' },
            ],
            hint: 'Use `local ok = pcall(risky, -3)`. Print `ok`, then use `if ok then print("Fine") else print("Caught") end`.',
            solution: 'local function risky(n)\n    if n < 0 then\n        error("negative number")\n    end\n    return n * 2\nend\n\nlocal ok = pcall(risky, -3)\nprint(ok)\nif ok then\n    print("Fine")\nelse\n    print("Caught")\nend',
          },
        },
        { h: 'Module 3 review' },
        { ul: [
          'Arrays start at index 1 and use `#t` for length. Keep them dense; use `table.insert` and `table.remove`.',
          'Dictionaries store named fields. Read or write them with `t.key` or `t["key"]`; set a key to `nil` to delete it.',
          'Table variables hold references. `table.clone` makes a shallow copy; nested tables stay shared.',
          '`for key, value in t do` visits every entry. Array keys are visited in order; other keys have no guaranteed order.',
          'The `table` library: `insert`, `remove`, `concat`, `find`, `sort`, `clone`, `freeze`, `clear`, `create`, `pack`, `unpack`.',
          'The `string` library: `sub`, `upper`, `lower`, `rep`, `split`, `find`, `match`, `gsub`, `format`, `byte`, `char`, plus patterns.',
          'Use `error` and `assert` to raise errors, and `pcall` or `xpcall` to handle them safely.',
        ] },
        {
          quizTitle: 'Module 3 review',
          quiz: [
            {
              q: 'What does `pcall` return when the function fails?',
              options: ['`false` and the error value', '`true` and `nil`', 'Only the error value', 'Nothing'],
              answer: [0],
              explain: '`pcall` returns `false` followed by the error. On success it returns `true` followed by the function\'s results.',
            },
            {
              q: 'Which function raises an error when its condition is false?',
              options: ['`assert`', '`error` only', '`pcall`', '`warn`'],
              answer: [0],
              explain: '`assert(condition, message)` raises an error with the message when the condition is `false` or `nil`.',
            },
            {
              q: 'What does `table.freeze(t)` do?',
              options: ['Makes the table read-only', 'Deletes all entries', 'Copies the table', 'Sorts the table'],
              answer: [0],
              explain: 'After `table.freeze`, any write to the table raises an error. `table.clone` copies and `table.clear` removes entries.',
            },
            {
              q: 'What does the second pass of `for i, v in {"x", "y"} do` give?',
              options: ['`i = 2, v = "y"`', '`i = 1, v = "y"`', '`i = 0, v = "x"`', '`i = "y", v = 2`'],
              answer: [0],
              explain: 'Each pass moves to the next index, so the second pass has key 2 and value `"y"`.',
            },
          ],
        },
      ],
    },
  ],
});
