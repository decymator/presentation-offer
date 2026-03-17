document.querySelectorAll(".logo-wrapper .item").forEach((slide) => {
  slide.addEventListener("click", () => {
    const targetId = slide.dataset.to;
    const target = document.getElementById(targetId);

    // zdejmujemy active ze wszystkich przycisków
    document
      .querySelectorAll(".logo-wrapper .item")
      .forEach((s) => s.classList.remove("active"));
    slide.classList.add("active");

    const articles = document.querySelectorAll("article");

    // 1. zdejmujemy opacity
    articles.forEach((a) => a.classList.remove("opacity"));

    // 2. po 500ms zdejmujemy active
    setTimeout(() => {
      articles.forEach((a) => a.classList.remove("active"));

      // 3. dodajemy active na klikniętym
      if (target) {
        target.classList.add("active");

        // 4. po kolejnych 500ms dodajemy opacity
        setTimeout(() => {
          target.classList.add("opacity");
        }, 50);
      }
    }, 500);
  });
});
