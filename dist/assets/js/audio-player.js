/**
 * Krushnarajsinh Chudasama Portfolio — Anthem Audio Player Controller (Midnight v2)
 * 
 * Streams Krushnarajsinh's custom anthem track ('assets/audio/anthem.mp3')
 * with real-time waveform visualizers, time scrubbing, and persistent floating dock.
 */
(function () {
  'use strict';

  var audio = document.getElementById('main-audio');
  if (!audio) return;

  var playBtns = document.querySelectorAll('.js-play-btn');
  var progressFills = document.querySelectorAll('.js-audio-progress-fill');
  var scrubbers = document.querySelectorAll('.audio-scrubber');
  var timeDisplays = document.querySelectorAll('.js-audio-time');
  var durationDisplays = document.querySelectorAll('.js-audio-duration');
  var floatingDock = document.getElementById('floating-audio-dock');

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

      var playIcon = btn.querySelector('.play-icon-svg');
      var pauseIcon = btn.querySelector('.pause-icon-svg');
      if (playIcon && pauseIcon) {
        playIcon.style.display = playing ? 'none' : 'block';
        pauseIcon.style.display = playing ? 'block' : 'none';
      }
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
          .catch(function (err) {
            console.log('Audio play hindered by browser autoplay policy:', err);
            updatePlayState(false);
          });
      }
    } else {
      audio.pause();
      updatePlayState(false);
    }
  }

  // Play button click handlers
  playBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      togglePlay();
    });
  });

  audio.addEventListener('play', function () { updatePlayState(true); });
  audio.addEventListener('pause', function () { updatePlayState(false); });
  audio.addEventListener('ended', function () {
    updatePlayState(false);
    audio.currentTime = 0;
  });

  // Time & Progress Update
  audio.addEventListener('timeupdate', function () {
    var cur = audio.currentTime;
    var dur = audio.duration;
    var pct = dur > 0 ? (cur / dur) * 100 : 0;

    progressFills.forEach(function (fill) {
      fill.style.width = pct + '%';
    });

    timeDisplays.forEach(function (el) {
      el.textContent = formatTime(cur);
    });
  });

  audio.addEventListener('loadedmetadata', function () {
    var dur = audio.duration;
    durationDisplays.forEach(function (el) {
      el.textContent = formatTime(dur);
    });
  });

  // Scrubber Seeking
  scrubbers.forEach(function (bar) {
    bar.addEventListener('click', function (e) {
      var rect = bar.getBoundingClientRect();
      var clickX = e.clientX - rect.left;
      var pct = Math.max(0, Math.min(1, clickX / rect.width));
      if (!isNaN(audio.duration) && audio.duration > 0) {
        audio.currentTime = pct * audio.duration;
      }
    });
  });

  // Show floating dock when scrolled past initial hero
  function checkDockVisibility() {
    if (!floatingDock) return;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollY > 550) {
      floatingDock.classList.add('visible');
    } else {
      floatingDock.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', checkDockVisibility, { passive: true });
  checkDockVisibility();
})();
