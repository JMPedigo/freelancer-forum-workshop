/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// === State ===

const freelancers = Array.from({ length: NUM_FREELANCERS }, makeForum);

function makeForum() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];

  const occ = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];

  const rate =
    PRICE_RANGE.min +
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min));

  return { name, occ, rate };
}

console.log(makeForum());
// === Components ===

// === Render ===

//function render() {
// const $app = document.querySelector("#app");
//}
//render();
