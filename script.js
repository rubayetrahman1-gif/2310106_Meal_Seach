function findRecipes() {
    var queryTerm = document.getElementById("dishInput").value;
    var url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + queryTerm;

    fetch(url)
        .then(response => response.json())
        .then(mealData => displayRecipes(mealData));
}

function displayRecipes(mealData) {
    console.log(mealData);
    var old = document.getElementById("resultsGrid");
    old.textContent = "";

    if (mealData.meals == null) {
        containerBox.textContent = "No dishes found!";
        return;
    }

    for (var i= 1; i<= mealData.meals.length && i <= 5; i++) {
        var itemCard = document.createElement("div");
        itemCard.classList.add("recipe-card");
        itemCard.innerHTML = `<div>
            Meal Title: <b>${mealData.meals[i- 1].strMeal}</b><br>
            <img src="${mealData.meals[i - 1].strMealThumb}">
        </div>`;
        old.appendChild(itemCard);
    }
}