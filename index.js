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
function sample(array) {
  return array[Math.floor(Math.random() * array.length)];
}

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

// === Components ===

// Write a component function to represent a single freelancer.
function FreelancerRow({ name, occupation, rate }) {
  const $tr = document.createElement("tr");
  $tr.innerHTML = `
  <td>${name}</td>
  <td>${occupation}</td>
  <td>$${rate}</td>
  `;
  return $tr;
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

// Write and call a render function that will mount the application onto the document.
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
  <h1>Freelancer Forum</hf1>
  <AverageRate></AverageRate>
  <table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Occupation</th>
            <th>Rate</th>
        </tr>
    </thead>
    <tbody id="FreelancerForum"></tbody>
  </table>
  `;
  $app.querySelector("AverageRate").replaceWith(AverageRate());
  $app.querySelector("#FreelancerForum").replaceWith(FreelancerForum());
}
render();
