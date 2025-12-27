
(() => {
  const gallery = document.querySelector("section.gallery");
  if (!gallery) return;

  const assembly = gallery.querySelector(".assembly");
  if (!assembly) return;

  const isDesktop = matchMedia("(hover: hover)").matches;

  /* ===============================
     VIDEO PAUSE / RESUME ROTATION
  =============================== */
  assembly.querySelectorAll("article:has(video)").forEach(article => {
    const video = article.querySelector("video");

    article.addEventListener("mouseenter", () => {
      if (isDesktop) assembly.style.animationPlayState = "paused";
      video.currentTime = 0;
      video.play();
    });

    article.addEventListener("mouseleave", () => {
      if (isDesktop) assembly.style.animationPlayState = "running";
      video.pause();
    });
  });

})();


