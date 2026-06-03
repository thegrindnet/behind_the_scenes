'use strict';

function calcAge(birthYear) {
  const age = 2026 - birthYear;

  function printAge() {
    const output = `${firstName} are ${age}, born in ${birthYear}`;
    console.log(output);

    if (birthYear >= 1981 && birthYear <= 1996) {
      const str = `Oh, and you are a millenial, ${firstName}`;
      console.log(str);
    }
  }

  printAge();
  return age;
}

const firstName = 'David';
calcAge(1983);
// age and printAge() are not available here because it is in a child's scope
// console.log(age);
// printAge();
