document.querySelector('.search-box').addEventListener('submit', function (event) {
  event.preventDefault(); // Prevent the form from reloading the page
  
  // Get the search query
  const query = document.querySelector('.search-box input').value.toLowerCase();
  
  // Select all recipe cards
  const recipeCards = document.querySelectorAll('.recipe-card');
  
  // Flag to indicate if any match was found
  let matchFound = false;

  recipeCards.forEach(card => {
      // Get the title of the recipe
      const title = card.querySelector('h2').textContent.toLowerCase();
      
      // Check if the title matches the search query
      if (title.includes(query)) {
          // Show matching card
          card.parentElement.style.display = 'block';
          matchFound = true;
      } else {
          // Hide non-matching cards
          card.parentElement.style.display = 'none';
      }
  });

  // If no matches found, alert the user
  if (!matchFound) {
      alert('No recipes found for your search query.');
  }
});

  