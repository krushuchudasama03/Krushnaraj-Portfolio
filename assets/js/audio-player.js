/**
 * Krushnarajsinh Chudasama Portfolio — Anthem Audio Player Controller
 * 
 * Manages the floating audio pill and inline sound card.
 * Handles audio streaming, playback state, seeking, time formatting,
 * and equalizer animation.
 */
(function () {
  'use strict';

  var audio = document.getElementById('main-audio');
  if (!audio) return;

  var playBtns = document.querySelectorAll('.js-play-btn');
  var progressBars = document.querySelectorAll('.js-audio-progress');
  var progressFills = document.querySelectorAll('.js-audio-progress-fill');
  var timeDisplays = document.querySelectorAll('.js-audio-time');
  var durationDisplays = document.querySelectorAll('.js-audio-duration');
  var visualizerBars = document.querySelectorAll('.sound-bar');
  var floatingPlayer = document.getElementById('floating-player');
  var playerToggle = document.getElementById('player-toggle');

  var isPlaying = false;

  function formatTime(secs) {
    if (isNaN(secs) || secs < 0) return '0:00';
    var m = Math.floor(secs / 60);
    var s = Math.floor(secs % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function updatePlayState(playing) {
    isPlaying = playing;
    document.body.classList.toggle('audio-is-playing', playing);

    playBtns.forEach(function (btn) {
      btn.setAttribute('aria-label', playing ? 'Pause Anthem' : 'Play Anthem');
      btn.classList.toggle('playing', playing);
      var icon = btn.querySelector('.play-icon');
      if (icon) {
        icon.innerHTML = playing
          ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/></svg>'
          : '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 001.55.83l12-7.5a1 1 0 000-1.66l-12-7.5A1 1 0 007 4.5z"/></svg>';
      }
    });

    visualizerBars.forEach(function (bar) {
      bar.classList.toggle('animating', playing);
    });
  }

  function togglePlay() {
    if (audio.paused) {
      var playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(function () {
            updatePlayState(true);
          })
          .catch(function () {
            updatePlayState(false);
          });
      }
    } else {
      audio.pause();
      updatePlayState(false);
    }
  }

  playBtns.forEach(function (btn) {
    btn.addEventListener('click', togglePlay);
  });

  audio.addEventListener('play', function () {
    updatePlayState(true);
  });

  audio.addEventListener('pause', function () {
    updatePlayState(false);
  });

  audio.addEventListener('ended', function () {
    updatePlayState(false);
    audio.currentTime = 0;
  });

  audio.addEventListener('loadedmetadata', function () {
    var dur = formatTime(audio.duration);
    durationDisplays.forEach(function (el) {
      el.textContent = dur;
    });
  });

  audio.addEventListener('timeupdate', function () {
    if (!audio.duration) return;
    var pct = (audio.currentTime / audio.duration) * 100;
    var currentFormatted = formatTime(audio.currentTime);

    progressFills.forEach(function (fill) {
      fill.style.width = pct + '%';
    });

    timeDisplays.forEach(function (el) {
      el.textContent = currentFormatted;
    });
  });

  // Seeking on progress bars
  progressBars.forEach(function (bar) {
    bar.addEventListener('click', function (e) {
      var rect = bar.getBoundingClientRect();
      var clickX = e.clientX - rect.left;
      var width = rect.width;
      if (width > 0 && audio.duration) {
        var pct = clickX / width;
        audio.currentTime = pct * audio.duration;
      }
    });
  });

  // Floating Player Toggle (Minimize / Expand)
  if (playerToggle && floatingPlayer) {
    playerToggle.addEventListener('click', function () {
      floatingPlayer.classList.toggle('minimized');
      var isMin = floatingPlayer.classList.contains('minimized');
      playerToggle.setAttribute('aria-expanded', !isMin);
    });
  }

  // Pre-load metadata
  audio.load();
})();
