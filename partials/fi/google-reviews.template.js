// Inserted into the Finnish homepage at authoring time.
const escapeReview = value => String(value || '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const reviewsHtml = data.reviews.filter(r => r.text).slice(0, 4).map(r => {
    const stars = '★'.repeat(Math.max(0, Math.min(5, Math.round(Number(r.rating) || 5))));
    const language = /^[a-z]{2}(?:-[a-zA-Z]{2})?$/.test(r.language || '') ? r.language : '';
    const translated = r.translated === true || Boolean(r.original_language && language && r.original_language !== language);
    const note = translated ? 'Googlen käännös' : (language && language !== 'fi' ? 'Arvio alkuperäisellä kielellä' : '');
    return `<div class="review-card">
        <div class="review-card__stars" aria-label="${Math.round(Number(r.rating) || 5)} / 5">${stars}</div>
        <p class="review-card__text"${language ? ` lang="${language}"` : ''}>”${escapeReview(r.text)}”</p>
        ${note ? `<small class="review-translation">${note}</small>` : ''}
        <div class="review-card__author">${escapeReview(r.author_name)}</div>
    </div>`;
}).join('');
