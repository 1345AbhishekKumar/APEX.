import { useEffect } from "react";


export const useGlobalReveal = () => {
  useEffect(() => {
    const observerOptions = { root: null, rootMargin: "0px", threshold: 0.15 };
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        const targetEl = entry.target as HTMLElement;

        if (entry.isIntersecting) {
          targetEl.classList.add("in-view");

          if (targetEl.classList.contains("counter-val") && !targetEl.classList.contains("counted")) {
            targetEl.classList.add("counted");
            const target = Number(targetEl.getAttribute("data-target") ?? 0);
            const duration = 2000;
            const start = performance.now();

            function updateCounter(currentTime: number) {
              const elapsed = currentTime - start;
              const progress = Math.min(elapsed / duration, 1);
              const easeProgress = progress * (2 - progress);
              const currentVal = Math.floor(easeProgress * target);
              targetEl.innerText = currentVal.toLocaleString();
              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              } else {
                targetEl.innerText = target.toLocaleString();
                targetEl.classList.add("pop");
                setTimeout(() => targetEl.classList.remove("pop"), 500);
              }
            }
            requestAnimationFrame(updateCounter);
          }
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const observeElements = () => {
      document
        .querySelectorAll(
          ".reveal-up:not(.observed), .reveal-clip:not(.observed), .curtain-container:not(.observed), .highlight-draw:not(.observed), .line-draw:not(.observed), .footer-reveal:not(.observed), .counter-val:not(.observed)",
        )
        .forEach((el) => {
          el.classList.add("observed");
          observer.observe(el);
        });
    };

    observeElements();
    let debounceTimer: NodeJS.Timeout;
    const mutationObserver = new MutationObserver(() => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => observeElements(), 100);
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      clearTimeout(debounceTimer);
    };
  }, []);
};