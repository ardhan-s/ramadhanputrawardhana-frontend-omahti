document.addEventListener("DOMContentLoaded", () => {
  const carouselWrapper = document.querySelector(".testimonial-carouse-card");
  const prevBtn = document.querySelector('button[type="button-prev"]');
  const nextBtn = document.querySelector('button[type="button-next"]');

  if (carouselWrapper && prevBtn && nextBtn) {
    let isAnimating = false;

    nextBtn.addEventListener("click", () => {
      if (isAnimating) return;
      const cards = carouselWrapper.querySelectorAll("article");
      if (cards.length < 2) return;

      isAnimating = true;
      const step =
        cards[1].getBoundingClientRect().left -
        cards[0].getBoundingClientRect().left;

      cards.forEach((card) => {
        card.style.transition = "transform 0.35s ease";
        card.style.transform = `translateX(-${step}px)`;
      });

      setTimeout(() => {
        cards.forEach((card) => {
          card.style.transition = "none";
          card.style.transform = "";
        });
        carouselWrapper.appendChild(cards[0]);
        isAnimating = false;
      }, 350);
    });

    prevBtn.addEventListener("click", () => {
      if (isAnimating) return;
      const cards = carouselWrapper.querySelectorAll("article");
      if (cards.length < 2) return;

      isAnimating = true;
      const step =
        cards[1].getBoundingClientRect().left -
        cards[0].getBoundingClientRect().left;
      const lastCard = cards[cards.length - 1];

      carouselWrapper.insertBefore(lastCard, cards[0]);

      const updatedCards = carouselWrapper.querySelectorAll("article");
      updatedCards.forEach((card) => {
        card.style.transition = "none";
        card.style.transform = `translateX(-${step}px)`;
      });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          updatedCards.forEach((card) => {
            card.style.transition = "transform 0.35s ease";
            card.style.transform = "translateX(0)";
          });
        });
      });

      setTimeout(() => {
        updatedCards.forEach((card) => {
          card.style.transition = "none";
          card.style.transform = "";
        });
        isAnimating = false;
      }, 350);
    });
  }
});
