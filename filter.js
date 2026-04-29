function filterDresses(category) {
  const dresses = document.querySelectorAll(".dress-card");

  dresses.forEach(dress => {
    if (category === "all" || dress.dataset.category === category) {
      dress.style.display = "block";
    } else {
      dress.style.display = "none";
    }
  });
}