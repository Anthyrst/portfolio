/**
 * Single Responsibility: Manages click-to-play YouTube poster frames
 * with Error-153-safe referrer/origin headers and automatic teardown.
 */
export class VideoManager {
  constructor({ isHttp, onBeforePlay }) {
    this.isHttp = isHttp;
    this.onBeforePlay = onBeforePlay || (() => {});
  }

  buildEmbedUrl(videoId) {
    const params = new URLSearchParams({
      autoplay: '1',
      controls: '1',
      rel: '0',
      modestbranding: '1',
      playsinline: '1'
    });
    if (this.isHttp) {
      params.set('origin', window.location.origin);
    }
    return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
  }

  renderPosterButton(videoId, title) {
    return `
      <button class="video-poster" data-video-id="${videoId}" data-video-title="${title}" aria-label="Play ${title}">
        <img
          src="https://i.ytimg.com/vi/${videoId}/hqdefault.jpg"
          data-fallbacks="sddefault,mqdefault,default,0"
          onload="if(this.naturalWidth===120&&this.naturalHeight===90){this.onerror();}"
          onerror="const q=(this.dataset.fallbacks||'').split(',');const n=q.shift();this.dataset.fallbacks=q.join(',');if(n){this.src='https://i.ytimg.com/vi/${videoId}/'+n+'.jpg';}else{this.style.display='none';}"
          alt="${title} video poster"
        />
        <span class="play-circle"><span class="play-triangle"></span></span>
        <span class="video-poster-badge">Click to play</span>
      </button>
    `;
  }

  wireFrame(videoFrameEl) {
    const btn = videoFrameEl.querySelector('.video-poster');
    if (!btn) return;
    btn.addEventListener('click', () => {
      this.stopAll(videoFrameEl);
      this.onBeforePlay();
      const vid = videoFrameEl.dataset.videoId;
      const title = videoFrameEl.dataset.videoTitle;
      videoFrameEl.classList.add('is-playing');
      videoFrameEl.innerHTML = `
        <iframe
          src="${this.buildEmbedUrl(vid)}"
          title="${title}"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      `;
    });
  }

  stopAll(exceptFrameEl = null) {
    document.querySelectorAll('.video-frame.is-playing').forEach((frame) => {
      if (frame === exceptFrameEl) return;
      const vid = frame.dataset.videoId;
      const title = frame.dataset.videoTitle;
      frame.classList.remove('is-playing');
      frame.innerHTML = this.renderPosterButton(vid, title);
      this.wireFrame(frame);
    });
  }
}
