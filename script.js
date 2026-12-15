// Select an HTML element
const spellArea = document.getElementById('spellArea');

const generateButton = document.getElementById('generateButton');

const resetButton = document.getElementById('resetButton');

const ingredientsList = document.getElementById('ingredientsList');

//Get all ingredients
const ingredients = document.querySelectorAll('li');
let countdown;

// Generate spell button
generateButton.addEventListener('click',function() {
  clearInterval(countdown);
  let time = 3;

  spellArea.innerHTML = "Magic begins in " + time + "...";
   
  generateButton.disabled = true;

// Countdown
  countdown = setInterval(function() {
    time -= 1;
    if (time > 0) {
      spellArea.innerHTML = "Magic begins in" + time + "...";
    } else {
      clearInterval(countdown);

// Select random ingredient
      const randomIndex = Math.floor(Math.random() * ingredients.length);

      const selectIngredient = ingredients[randomIndex].textContent;

// Display the selected ingredient
      spellArea.innerHTML = " Your magical spell is: " + selectIngredient + " Magic! ";

// Generate random background Color
      const randomColor = "#" + Math.floor(Math.random() * 16777215) .toString(16).padStart(6, "0");
      spellArea.style.backgroundColor = randomColor;
      generateButton.disabled = false;
    }
  }, 1000)
});

//Reset button
resetButton.addEventListener("click", function() {
  clearInterval(countdown);
  spellArea.innerHTML = "";
  spellArea.style.backgroundColor = "#f3f3f3";
  generateButton.disabled = false;
});