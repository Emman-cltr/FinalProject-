// 1. find the search box and every card
const search = document.querySelector("#search");
const cards = document.querySelectorAll(".item");

// 2. only run on pages that have a search box
if (search) {

  // 3. run every time the user types
  search.addEventListener("input", function () {

    // what the user typed, in small letters
    const typed = search.value.toLowerCase();

    // 4. check each card, one at a time
    cards.forEach(function (card) {
      const text = card.textContent.toLowerCase();

      if (text.includes(typed)) {
        card.style.display = "";        // show: go back to the CSS default
      } else {
        card.style.display = "none";     // hide: which display value did we learn?
      }
    });
  });
}