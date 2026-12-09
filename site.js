const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window) {
  for (const video of document.querySelectorAll(".flight-media video")) {
    let autoStarted = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!autoStarted && !reducedMotion.matches && video.paused && !video.currentTime) {
          autoStarted = true;
          video.play().catch(() => {
            // Browser policy may require the viewer to press Play.
          });
        }
      } else if (autoStarted) {
        video.pause();
      }
    }, { threshold: 0.25 });
    observer.observe(video);

    reducedMotion.addEventListener("change", event => {
      if (event.matches && autoStarted) video.pause();
    });
  }
}

const imagePreview = document.querySelector(".image-preview");

if (typeof imagePreview.showModal === "function") {
  const original = imagePreview.querySelector(".image-preview-original");
  const previewImage = new Image();
  imagePreview.querySelector(".image-preview-media").append(previewImage);

  for (const image of document.querySelectorAll("main figure a > img")) {
    const link = image.parentElement;
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      previewImage.alt = image.alt;
      previewImage.src = link.href;
      original.href = link.href;
      imagePreview.showModal();
    });
  }

  imagePreview.addEventListener("click", event => {
    if (event.target === imagePreview) imagePreview.close();
  });
}
