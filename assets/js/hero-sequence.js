/* NHA ARCHITECTS — hero-sequence.js
   Reveals the hero headline card after the intro video plays.
   - Desktop: reveals at ~15s (just before the 16s video ends) OR on video 'ended' event
   - Reduced motion / mobile: reveals immediately
   - Video errors / blocked autoplay: reveals immediately */

(function () {
  'use strict';

  const video = document.querySelector('.hero__video');
  const card = document.querySelector('.hero__card');
  if (!card) return;

  const reveal = () => card.classList.add('is-visible');

  // Respect reduced motion
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) { reveal(); return; }

  if (!video) { reveal(); return; }

  // On small screens, skip the delayed reveal (users expect content fast)
  const isSmall = window.matchMedia('(max-width: 640px)').matches;
  if (isSmall) {
    // Keep the video playing but reveal the card immediately
    setTimeout(reveal, 400);
    return;
  }

  let revealed = false;
  const doReveal = () => {
    if (revealed) return;
    revealed = true;
    reveal();
  };

  // Safety net: reveal after 15.5s no matter what
  const safety = setTimeout(doReveal, 15500);

  // Also reveal on explicit video end
  video.addEventListener('ended', doReveal);

  // If video errors or can't play, reveal early
  video.addEventListener('error', () => { clearTimeout(safety); setTimeout(doReveal, 600); });

  // Attempt autoplay (some browsers need explicit play() after mute)
  video.muted = true;
  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      // Autoplay blocked — reveal content anyway so the hero isn't empty
      clearTimeout(safety);
      setTimeout(doReveal, 600);
    });
  }
})();
