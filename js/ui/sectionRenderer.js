/**
 * Single Responsibility: Pure HTML template rendering for portfolio sections.
 */
function renderTagsHtml(tags) {
  if (!tags || !tags.length) return '';
  return `<div class="info-tags">${tags.map(t => `<span class="info-scope">${t}</span>`).join('')}</div>`;
}

function renderRoleStackHtml(infoObj, fallbackProj) {
  const official = infoObj.officialRole || infoObj.role || fallbackProj.officialRole || fallbackProj.role || '';
  const equivalent = infoObj.equivalentRole || fallbackProj.equivalentRole || '';
  return `
    <div class="info-role-stack">
      <div class="info-role">${official}</div>
      ${equivalent ? `<div class="info-equiv">${equivalent}</div>` : ''}
    </div>
  `;
}

function renderInfoSlideHtml(infoObj, fallbackProj, isInitial = false) {
  const summary = infoObj.summary || fallbackProj.summary;
  const contribs = infoObj.contributions || (!infoObj.summary ? fallbackProj.contributions : []);
  const tags = infoObj.tags || fallbackProj.tags || infoObj.engineTags || fallbackProj.engineTags || [];

  return `
    <div class="info-slide${isInitial ? ' is-active' : ''}">
      <div class="info-header">
        ${renderRoleStackHtml(infoObj, fallbackProj)}
        ${renderTagsHtml(tags)}
      </div>
      ${summary ? `<p class="info-summary">${summary}</p>` : ''}
      ${contribs && contribs.length ? `
        <ul class="contrib-list">
          ${contribs.map(c => `<li>${c}</li>`).join('')}
        </ul>
      ` : ''}
    </div>
  `;
}

function renderRecCardHtml(r) {
  return `
    <div class="recommendation-block">
      <blockquote>&ldquo;${r.quote}&rdquo;</blockquote>
      <div class="rec-author-row">
        ${r.avatar ? `<img class="rec-avatar" src="${r.avatar}" alt="${r.author}" loading="lazy" />` : ''}
        <cite>${r.author}<span>${r.role}</span></cite>
      </div>
    </div>
  `;
}

function renderRecommendationsHtml(recs) {
  if (!recs || !recs.length) return '';
  if (recs.length <= 2) {
    return `<div class="recs-grid">${recs.map(renderRecCardHtml).join('')}</div>`;
  }
  const groupHtml = `<div class="recs-marquee-group">${recs.map(renderRecCardHtml).join('')}</div>`;
  return `
    <div class="recs-grid is-infinite" data-recs-infinite="true">
      <div class="recs-marquee-track">
        ${groupHtml}
        ${groupHtml}
      </div>
    </div>
  `;
}

export function renderSectionElement(sec, videoManager) {
  const sectionEl = document.createElement('section');
  sectionEl.className = 'project-section';
  sectionEl.id = `section-${sec.id}`;
  sectionEl.dataset.sectionId = sec.id;

  if (sec.kind === 'nda-group') {
    const cardsHtml = sec.cards.map(card => `
      <article class="nda-card">
        <div class="nda-card-head">
          <div>
            <h3>${card.titleBold ? `<strong>${card.titleBold}</strong> <span class="nda-card-subtitle">${card.titleRest || ''}</span>` : card.title}</h3>
            <div class="nda-card-meta">${card.years}</div>
            ${renderRoleStackHtml(card, card)}
          </div>
          ${card.logo ? `<img class="studio-logo" src="${card.logo}" alt="${card.studio}" loading="lazy" />` : ''}
        </div>
        ${renderTagsHtml(card.tags || card.engineTags)}
        <p class="info-summary" style="margin-bottom:0">${card.summary}</p>
        <ul class="contrib-list" style="grid-template-columns: 1fr;">
          ${card.contributions.map(c => `<li>${c}</li>`).join('')}
        </ul>
        ${card.todoNote ? `<div class="nda-todo-box">${card.todoNote}</div>` : ''}
      </article>
    `).join('');

    sectionEl.innerHTML = `
      <div class="project-inner">
        <div class="project-topline">
          <div class="title-group"><h2>${sec.title}</h2></div>
        </div>
        <p class="nda-section-intro">${sec.intro}</p>
        <div class="nda-grid">${cardsHtml}</div>
        ${renderRecommendationsHtml(sec.recommendations)}
      </div>
    `;
    return sectionEl;
  }

  const totalFrames = sec.media.length;
  const mediaHtml = sec.media.map((item) => {
    if (item.type === 'video') {
      const title = `${sec.title} - ${item.label || 'Video'}`;
      return `
        <div class="interaction-frame video-frame" data-video-id="${item.videoId}" data-video-title="${title}">
          ${videoManager.renderPosterButton(item.videoId, title)}
        </div>
      `;
    }
    return `
      <div class="interaction-frame image-frame">
        <img src="${item.src}" alt="${item.alt || sec.title}" loading="lazy" />
      </div>
    `;
  }).join('');

  const dotsHtml = Array.from({ length: totalFrames }, (_, fIdx) => `
    <button class="dot-btn ${fIdx === 0 ? 'active' : ''}" data-frame="${fIdx}" aria-label="Slide ${fIdx + 1}"></button>
  `).join('');

  const infoSlidesHtml = sec.progressInfo
    ? sec.media.map((item, idx) => renderInfoSlideHtml(item.info || {}, sec, idx === 0)).join('')
    : renderInfoSlideHtml(sec, sec, true);

  const firstLabel = sec.media[0]?.label || 'Media';

  sectionEl.innerHTML = `
    <div class="project-inner">
      <div class="project-topline">
        <div class="title-group">
          ${sec.logo ? `<img class="studio-logo" src="${sec.logo}" alt="${sec.studio}" loading="lazy" />` : ''}
          <h2>${sec.title}</h2>
          <span class="studio">${sec.studio}</span>
        </div>
        <span class="years">${sec.years}</span>
      </div>

      <div class="interaction-block">
        ${totalFrames > 1 ? `
          <button class="holo-arrow prev" aria-label="Previous item" disabled>&#8592;</button>
          <button class="holo-arrow next" aria-label="Next item">&#8594;</button>
        ` : ''}
        <div class="interaction-track">${mediaHtml}</div>
      </div>

      ${totalFrames > 1 ? `
        <div class="interaction-controls">
          <button class="mobile-arrow-btn prev" aria-label="Previous item" disabled>&#8592;</button>
          <span class="frame-label">01 / ${firstLabel}</span>
          <div class="dots-row">${dotsHtml}</div>
          <button class="mobile-arrow-btn next" aria-label="Next item">&#8594;</button>
        </div>
      ` : ''}

      <div class="info-viewport">
        <div class="info-track">${infoSlidesHtml}</div>
      </div>

      ${renderRecommendationsHtml(sec.recommendations)}
    </div>
  `;

  return sectionEl;
}
