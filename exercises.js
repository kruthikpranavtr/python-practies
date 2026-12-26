// Each case: the values Python starts with, and what your program must print.
export const EXERCISES = [
  {
    id: 'even-odd', title: 'Even or odd',
    task: 'n is a whole number. Print Even if it divides by 2, otherwise print Odd.',
    hint: 'n % 2 gives the remainder after dividing by 2.',
    cases: [[{ n: 8 }, 'Even'], [{ n: 7 }, 'Odd'], [{ n: 0 }, 'Even'], [{ n: -3 }, 'Odd']],
  },
  {
    id: 'sign', title: 'Positive, negative or zero',
    task: 'n is a number. Print Positive, Negative or Zero.',
    hint: 'Use if, then elif, then else.',
    cases: [[{ n: 12 }, 'Positive'], [{ n: -4 }, 'Negative'], [{ n: 0 }, 'Zero']],
  },
  {
    id: 'pass-fail', title: 'Pass or fail',
    task: 'mark is between 0 and 100. Print Pass if it is 50 or more, otherwise print Fail.',
    hint: '50 itself is a pass, so think about > and >=.',
    cases: [[{ mark: 75 }, 'Pass'], [{ mark: 50 }, 'Pass'], [{ mark: 49 }, 'Fail'], [{ mark: 0 }, 'Fail']],
  },
  {
    id: 'vote', title: 'Can they vote?',
    task: 'age is a number and citizen is True or False. Print Yes if age is 18 or more and citizen is True, otherwise print No.',
    hint: 'Join two conditions with and.',
    cases: [[{ age: 20, citizen: true }, 'Yes'], [{ age: 18, citizen: true }, 'Yes'], [{ age: 17, citizen: true }, 'No'], [{ age: 30, citizen: false }, 'No']],
  },
  {
    id: 'grade', title: 'Grade from marks',
    task: 'mark is between 0 and 100. Print A for 80 or more, B for 65 or more, C for 50 or more, otherwise Fail.',
    hint: 'Check the highest grade first.',
    cases: [[{ mark: 91 }, 'A'], [{ mark: 80 }, 'A'], [{ mark: 79 }, 'B'], [{ mark: 65 }, 'B'], [{ mark: 50 }, 'C'], [{ mark: 32 }, 'Fail']],
  },
  {
    id: 'largest', title: 'Largest of three',
    task: 'a, b and c are numbers. Print the largest one. Try it with if, without using max().',
    hint: 'Two of the numbers can be equal, so >= is safer than >.',
    cases: [[{ a: 3, b: 9, c: 5 }, '9'], [{ a: 12, b: 4, c: 1 }, '12'], [{ a: 2, b: 2, c: 8 }, '8'], [{ a: 7, b: 7, c: 1 }, '7'], [{ a: -5, b: -2, c: -9 }, '-2']],
  },
  {
    id: 'leap', title: 'Leap year',
    task: 'year is a year. Print Leap year or Not a leap year.',
    hint: 'Divisible by 4, but a century must also divide by 400.',
    cases: [[{ year: 2024 }, 'Leap year'], [{ year: 2026 }, 'Not a leap year'], [{ year: 1900 }, 'Not a leap year'], [{ year: 2000 }, 'Leap year']],
  },
  {
    id: 'calculator', title: 'Small calculator',
    task: 'a and b are whole numbers and op is "+", "-", "*" or "/". Print the answer. If op is "/" and b is 0, print Cannot divide by zero. Use // for division.',
    hint: 'Check for b == 0 before you divide.',
    cases: [[{ a: 6, b: 3, op: '+' }, '9'], [{ a: 6, b: 3, op: '-' }, '3'], [{ a: 6, b: 3, op: '*' }, '18'], [{ a: 6, b: 3, op: '/' }, '2'], [{ a: 6, b: 0, op: '/' }, 'Cannot divide by zero']],
  },
  {
    id: 'fizzbuzz', title: 'FizzBuzz',
    task: 'n is a whole number. Print FizzBuzz if it divides by 3 and 5, Fizz if only by 3, Buzz if only by 5, otherwise print n.',
    hint: 'Test the "both" case first.',
    cases: [[{ n: 15 }, 'FizzBuzz'], [{ n: 9 }, 'Fizz'], [{ n: 10 }, 'Buzz'], [{ n: 7 }, '7']],
  },
  {
    id: 'triangle', title: 'Type of triangle',
    task: 'a, b and c are side lengths. If they cannot make a triangle, print Not a triangle. Otherwise print Equilateral, Isosceles or Scalene.',
    hint: 'Any two sides together must be longer than the third.',
    cases: [[{ a: 5, b: 5, c: 5 }, 'Equilateral'], [{ a: 5, b: 5, c: 8 }, 'Isosceles'], [{ a: 3, b: 4, c: 5 }, 'Scalene'], [{ a: 1, b: 2, c: 9 }, 'Not a triangle'], [{ a: 4, b: 4, c: 8 }, 'Not a triangle']],
  },
];
