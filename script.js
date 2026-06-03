'use strict';

function calcAge(birthYear) {
  const age = 2026 - birthYear;

  function printAge() {
    const output = `${firstName} are ${age}, born in ${birthYear}`;
    console.log(output);
  }

  printAge();
  return age;
}

const firstName = 'David';
calcAge(1983);
// age and printAge() are not available here because it is in a child's scope
// console.log(age);
// printAge();
