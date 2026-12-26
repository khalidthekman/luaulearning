/* Projects — small builds that test the skills from earlier modules. */
LuauCourse.parts.push({
  id: 'p1',
  kind: 'project',
  number: 1,
  after: 'm2',
  title: 'Number Guessing Game',
  summary: 'Build a small console game: compare guesses with a secret number, answer with higher, lower, or correct, and count the attempts. Tests functions, conditions, and loops.',
  lessons: [
    {
      id: 'p1',
      title: 'Project 1: Number Guessing Game',
      type: 'luau',
      blocks: [
        { p: 'In this project you build a small console game. The computer has a secret number, and the player types guesses until they find it. After each guess, the game prints `Higher`, `Lower`, or a final win message with the number of attempts.' },
        { h: 'How the game works' },
        { ol: [
          'The secret number is `68`.',
          'The player types a guess. `input()` returns the next line from the **Simulated inputs** box under the prompt as text. When the box runs out, `input()` returns an empty string.',
          'The game compares the guess with the secret number: `Higher` when the guess is too low, `Lower` when the guess is too high, or `Correct` when it matches.',
          'Each guess counts as one attempt. On a correct guess, the game prints `Correct! Attempts: N` and stops.',
        ] },
        { note: 'Each exercise has its own editor. You write `checkGuess` in step 1, then write the whole game (including `checkGuess`) in step 2.' },
        { h: 'Step 1: Compare a guess' },
        {
          exercise: {
            title: 'Write checkGuess',
            prompt: 'Write a local function `checkGuess(guess, secret)` that returns:\n\n- `"Higher"` when `guess` is less than `secret`\n- `"Lower"` when `guess` is greater than `secret`\n- `"Correct"` when they are equal\n\nDo not print inside the function. The tests call it for you.',
            starter: '-- Write checkGuess(guess, secret) here\n\n',
            tests: [
              { name: 'checkGuess(50, 68) returns "Higher"', code: 'print(checkGuess(50, 68))', expect: 'Higher' },
              { name: 'checkGuess(80, 68) returns "Lower"', code: 'print(checkGuess(80, 68))', expect: 'Lower' },
              { name: 'checkGuess(68, 68) returns "Correct"', code: 'print(checkGuess(68, 68))', expect: 'Correct' },
              { name: 'Works with other numbers', code: 'print(checkGuess(1, 100), checkGuess(100, 1), checkGuess(7, 7))', expect: 'Higher Lower Correct', hidden: true },
            ],
            hint: 'Compare with `if guess < secret then return "Higher" elseif guess > secret then return "Lower" end`, then put `return "Correct"` at the end of the function.',
            solution: 'local function checkGuess(guess, secret)\n    if guess < secret then\n        return "Higher"\n    elseif guess > secret then\n        return "Lower"\n    end\n    return "Correct"\nend',
          },
        },
        { h: 'Step 2: Play the game' },
        {
          exercise: {
            title: 'Write the full game',
            prompt: 'Write the complete game with the secret number `68`.\n\n1. Write `checkGuess(guess, secret)` again (same as step 1).\n2. Create `attempts` set to `0`.\n3. Loop: read a guess with `tonumber(input())`, add 1 to `attempts`, and get the result from `checkGuess`.\n4. If the result is `Correct`, print `Correct! Attempts: N` (with the real count) and stop the loop.\n5. Otherwise, print the result (`Higher` or `Lower`) and repeat.\n\nWith the inputs `50`, `75`, `62`, `68`, the output is:\n\n```\nHigher\nLower\nHigher\nCorrect! Attempts: 4\n```',
            starter: '-- Number Guessing Game\nlocal secret = 68\nlocal attempts = 0\n\n-- 1. Write checkGuess(guess, secret) here.\n\n-- 2. Loop until the guess is correct.\n--    Read each guess with: local guess = tonumber(input())\n--    Print "Higher" or "Lower" for wrong guesses.\n--    On a correct guess, print `Correct! Attempts: {attempts}` and break.\n',
            inputs: ['50', '75', '62', '68'],
            tests: [
              { name: 'Wins in four guesses with 50, 75, 62, 68', code: '', expect: 'Higher\nLower\nHigher\nCorrect! Attempts: 4' },
              { name: 'Wins in one guess with 68', code: '', inputs: ['68'], expect: 'Correct! Attempts: 1', hidden: true },
              { name: 'Works with the inputs 10, 90, 68', code: '', inputs: ['10', '90', '68'], expect: 'Higher\nLower\nCorrect! Attempts: 3', hidden: true },
              { name: 'Includes a working checkGuess function', code: 'print(checkGuess(50, 68), checkGuess(90, 68))', inputs: ['68'], expect: 'Correct! Attempts: 1\nHigher Lower', hidden: true },
            ],
            hint: 'Use `while true do ... end`. Inside, read the guess, add to `attempts`, and store `local result = checkGuess(guess, secret)`. If `result == "Correct"` then print `Correct! Attempts: {attempts}` and `break`; otherwise print `result`.',
            solution: 'local secret = 68\nlocal attempts = 0\n\nlocal function checkGuess(guess, secretNumber)\n    if guess < secretNumber then\n        return "Higher"\n    elseif guess > secretNumber then\n        return "Lower"\n    end\n    return "Correct"\nend\n\nwhile true do\n    local guess = tonumber(input())\n    attempts += 1\n    local result = checkGuess(guess, secret)\n    if result == "Correct" then\n        print(`Correct! Attempts: {attempts}`)\n        break\n    end\n    print(result)\nend',
          },
        },
        { h: 'What you practiced' },
        { ul: [
          'Functions that return different values on different branches',
          'A loop that repeats until the game ends, with `break`',
          'Comparing numbers and joining text with interpolation',
          'Reading text input and converting it with `tonumber`',
        ] },
        { tip: 'To try other guesses, edit the **Simulated inputs** box (one guess per line) and press Run. The secret number stays 68 in this exercise. A real game would use `math.random(1, 100)` to pick a new secret each round.' },
        {
          quizTitle: 'Project check',
          quiz: [
            {
              q: 'Why must `attempts += 1` run before the game checks the result?',
              options: ['So the winning guess is included in the final count', 'To make the loop end sooner', 'Because `print` only accepts numbers', 'It does not matter where it runs'],
              answer: [0],
              explain: 'The counter must include every guess, including the correct one, before the message prints it.',
            },
            {
              q: '`input()` returns the text `"50"`. Why do you wrap it with `tonumber(...)`?',
              options: ['So the guess is a number and compares correctly with the secret number', 'To print the guess', 'To turn the guess into text', 'Because input() only works with numbers'],
              answer: [0],
              explain: '`input()` always returns text. `tonumber` converts text such as `"50"` into the number `50` so that `<` and `>` comparisons work correctly.',
            },
          ],
        },
      ],
    },
  ],
});
