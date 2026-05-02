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

// Initialize a state variable to an array of NUM_FREELANCERS freelancer objects.
const freelancers = Array.from({ length: NUM_FREELANCERS }, makeFreelancer);
// Initialize a state variable which will store the average rate of all freelancers.
const averageRate = findAverageRate();
// Write a function that returns a freelancer object with a randomly generated name, occupation, and rate according to the provided constants.
function makeFreelancer() {
  const name = sample(NAMES);
  const occupation = sample(OCCUPATIONS);
  const rate =
    PRICE_RANGE.min +
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min));
  return { name, occupation, rate };
}

// Write a function that returns the average rate of all freelancers in state.
function findAverageRate() {
  const total = freelancers.reduce(
    (total, freelancer) => total + freelancer.rate,
    0,
  );
  return total / freelancers.length;
}

function sample(array) {
  return array[Math.floor(Math.random() * array.length)];
}

console.log(makeFreelancer());
// === Components ===

// Write a component function to represent a single freelancer.
function FreelancerRow() {
  const $freelancer = document.createElement("tr");
  $freelancer.innerHTML = `
  <td>${name}</td>
  <td>${occupation}</td>
  <td>$${rate}</td>
  `;
  return $freelancer;
}

// Write a component function to represent an array of freelancers.
function FreelancerForum() {
  const $tbody = document.createElement("tbody");
  const $freelancers = freelancers.map(FreelancerRow);
  $tbody.replaceChildren(...$freelancers);
  return $tbody;
}

// Write a component function to represent the average rate of all freelancers.
function AverageRate() {
  const $p = document.createElement("p");
  $p.textContent = `The average rate is $${averageRate.toFixed(2)}.`;
  return $p;
}
// === Render ===

//function render() {
// const $app = document.querySelector("#app");
//}
//render();
