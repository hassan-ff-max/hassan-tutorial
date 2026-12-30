(() => {
  "use strict";

  const imageData = [
    { src: "https://i.ibb.co/S7xg7BwY/Screenshot-2026-10-18-15-54-47-51-40deb401b9ffe8e1df2f1cc5ba480b12.jpg", title: "Homepage" },
    { src: "https://i.ibb.co/mCX7jKCH/Screenshot-2026-10-18-15-59-14-79-40deb401b9ffe8e1df2f1cc5ba480b12.jpg", title: "Menu React" },
    { src: "https://i.ibb.co/LDVKtZDc/Screenshot-2026-10-18-15-59-25-42-40deb401b9ffe8e1df2f1cc5ba480b12.jpg", title: "Login Options" },
    { src: "https://i.ibb.co/dwQ7BfW5/Screenshot-2026-10-18-16-00-01-65-40deb401b9ffe8e1df2f1cc5ba480b12.jpg", title: "Profile Stats" },
    { src: "https://i.ibb.co/Lh5BmYKJ/Screenshot-2026-10-18-16-00-28-63-40deb401b9ffe8e1df2f1cc5ba480b12.jpg", title: "Add Channel" },
    { src: "https://i.ibb.co/F46QGcYJ/Screenshot-2026-10-18-16-00-45-63-40deb401b9ffe8e1df2f1cc5ba480b12.jpg", title: "Captcha" },
    { src: "https://i.ibb.co/XxTVcVFS/Screenshot-2026-10-18-16-02-40-23-40deb401b9ffe8e1df2f1cc5ba480b12.jpg", title: "Pay Confirm" },
    { src: "https://i.ibb.co/LsLpF6N/Screenshot-2026-10-18-16-06-29-45-6012fa4d4ddec268fc5c7112cbb265e7.jpg", title: "Results WA" }
  ];

  const lightbox = document.getElementById("lightbox");
  const viewerImage = document.getElementById("viewerImage");
  const viewerCaption = document.getElementById("viewerCaption");
  const viewerCounter = document.getElementById("viewerCounter");
  const cards = document.querySelectorAll(".gallery-card");
  const closeButton = document.getElementById("closeViewer");
  const previousButton = document.getElementById("prevImage");
  const nextButton = document.getElementById("nextImage");
  let currentIndex = 0;
  let lastFocusedElement = null;

  function renderImage() {
    const item = imageData[currentIndex];
    viewerImage.src = item.src;
    viewerImage.alt = `Tutorial screenshot ${currentIndex + 1}: ${item.title}`;
    viewerCaption.textContent = `${item.title} · Screenshot ${currentIndex + 1}`;
    viewerCounter.textContent = `${currentIndex + 1} / ${imageData.length}`;
    previousButton.disabled = false;
    nextButton.disabled = false;
  }

  function openViewer(index) {
    currentIndex = index;
    lastFocusedElement = document.activeElement;
    renderImage();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("viewer-open");
    closeButton.focus();
  }

  function closeViewer() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("viewer-open");
    viewerImage.removeAttribute("src");
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % imageData.length;
    renderImage();
  }

  function showPrevious() {
    currentIndex = (currentIndex - 1 + imageData.length) % imageData.length;
    renderImage();
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => openViewer(Number(card.dataset.index)));
  });

  closeButton.addEventListener("click", closeViewer);
  nextButton.addEventListener("click", showNext);
  previousButton.addEventListener("click", showPrevious);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeViewer();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeViewer();
    if (event.key === "ArrowRight") showNext();
    if (event.key === "ArrowLeft") showPrevious();
  });

  // Basic swipe support for phones and tablets.
  let touchStartX = 0;
  viewerImage.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });
  viewerImage.addEventListener("touchend", (event) => {
    const delta = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 45) delta < 0 ? showNext() : showPrevious();
  }, { passive: true });
})();
