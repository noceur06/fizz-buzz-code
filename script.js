// write a function of fizzbuzz that accept two number
// starting number and end number
// the function should return arr and specific string of fizzbuzz

// if given number is disible by both 3 and 5 it should return fizzbuzz
// if its only divisible by 3 it should return fizz
// if its only divisible by 5 it should return buzz

function fizzBuzz(start, end) {
  let arr = [];
  for (let i = start; i <= end; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      arr.push("fizzbuzz");
    } else if (i % 3 === 0) {
      arr.push("fizz");
    } else if (i % 5 === 0) {
      arr.push("buzz");
    } else {
      arr.push(i);
    }
  }
  return arr;
}
console.log(fizzBuzz(15, 30));
// this will start from 15 and end on 30
