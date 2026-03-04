import { state, resetState } from '../state/store.js';
import { QUESTIONS } from '../constants/questions.js';
import { MOODS, MEME_TEMPLATES, FORMATS } from '../constants/moods.js';
import { renderCardCanvas } from '../render/canvasControl.js';

export function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
    window.scrollTo(0, 0);
}

export function goHome() {
    resetState();
    showPage('page-landing');
}

export function startQuiz() {
    state.questions = QUESTIONS.sort(() => Math.random() - 0.5).slice(0, 5);
    state.currentQ = 0;
    state.answers = [];
    state.scores = { happy: 0, stressed: 0, bored: 0, sad: 0, sarcastic: 0, romantic: 0 };
    showPage('page-quiz');
    renderQuestion();
}

function renderQuestion() {
    const q = state.questions[state.currentQ];
    const progress = ((state.currentQ) / 5) * 100;

    document.getElementById('quiz-progress').style.width = `${progress}%`;
    document.getElementById('quiz-counter').textContent = `Q${state.currentQ + 1} of 5`;
    document.getElementById('q-number').textContent = `Question ${state.currentQ + 1}`;
    document.getElementById('q-text').textContent = q.text;

    const grid = document.getElementById('options-grid');
    const letters = ['A', 'B', 'C', 'D'];
    grid.innerHTML = '';
    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.id = `opt-${i}`;
        btn.innerHTML = `<span class="opt-letter">${letters[i]}</span>${opt.text}`;
        btn.onclick = () => selectAnswer(i);
        grid.appendChild(btn);
    });

    const card = document.getElementById('question-card');
    card.style.animation = 'none';
    card.offsetHeight; // reflow
    card.style.animation = 'slideIn 0.35s ease';
}

function selectAnswer(optionIndex) {
    const q = state.questions[state.currentQ];
    const opt = q.options[optionIndex];

    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    document.getElementById(`opt-${optionIndex}`).classList.add('selected');

    Object.entries(opt.moods).forEach(([mood, weight]) => {
        state.scores[mood] = (state.scores[mood] || 0) + weight;
    });
    state.answers.push(opt);

    setTimeout(() => {
        state.currentQ++;
        if (state.currentQ < 5) {
            renderQuestion();
        } else {
            document.getElementById('quiz-progress').style.width = '100%';
            setTimeout(finishQuiz, 400);
        }
    }, 350);
}

async function finishQuiz() {
    showPage('page-detecting');

    const entries = Object.entries(state.scores);
    entries.sort((a, b) => b[1] - a[1]);
    state.detectedMood = entries[0][0];

    try {
        const response = await fetch('http://localhost:3000/api/generate-meme', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                scores: state.scores,
                mood: state.detectedMood
            })
        });

        if (!response.ok) throw new Error('Vibe check failed');

        const data = await response.json();

        // Update state with AI content
        state.topText = data.captions.top;
        state.bottomText = data.captions.bottom;
        state.aiVisual = data.visual;

        // Pre-load image for Canvas
        if (data.visual.url) {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.src = data.visual.url;
            await new Promise((resolve) => {
                img.onload = () => {
                    state.aiVisual.img = img;
                    resolve();
                };
                img.onerror = resolve; // Continue even if image fails
            });
        }

        buildResultPage();
        showPage('page-result');

    } catch (error) {
        console.warn('AI failed, falling back to local vibes:', error);
        // Fallback logic
        state.templateIndex = Math.floor(Math.random() * 5);
        state.aiVisual = null;
        buildResultPage();
        showPage('page-result');
    }
}

function buildResultPage() {
    const mood = MOODS[state.detectedMood];
    const badge = document.getElementById('mood-result-badge');

    badge.textContent = `${mood.emoji} ${mood.label}`;
    badge.style.color = mood.color;
    badge.style.borderColor = mood.color;
    badge.style.background = `${mood.color}20`;

    document.getElementById('result-title').textContent = mood.desc;

    // Handle AI Visuals or Fallback to Emojis
    const imageZone = document.getElementById('meme-image-zone');
    const preview = document.getElementById('meme-preview');

    preview.style.background = mood.bg;

    if (state.aiVisual && state.aiVisual.url) {
        imageZone.innerHTML = `<img src="${state.aiVisual.url}" style="width:100%; height:100%; object-fit:cover;" />`;
    } else {
        const templates = MEME_TEMPLATES[state.detectedMood];
        const tmpl = templates[state.templateIndex || 0];
        imageZone.textContent = tmpl.emoji;
        imageZone.style.fontSize = '8rem';
        state.topText = state.topText || tmpl.top;
        state.bottomText = state.bottomText || tmpl.bottom;
    }

    document.getElementById('meme-top-text').textContent = state.topText;
    document.getElementById('meme-bottom-text').textContent = state.bottomText;
}

export function regenMeme() {
    const templates = MEME_TEMPLATES[state.detectedMood];
    state.templateIndex = (state.templateIndex + 1) % templates.length;
    buildResultPage();

    const btn = document.getElementById('btn-regen');
    btn.textContent = '✓ Remixed!';
    btn.style.color = '#34d399';
    setTimeout(() => { btn.textContent = '🔄 Remix'; btn.style.color = ''; }, 1200);
}

export function goToCard() {
    state.topText = document.getElementById('meme-top-text').textContent.trim();
    state.bottomText = document.getElementById('meme-bottom-text').textContent.trim();
    state.selectedFormat = 'story';
    showPage('page-card');
    renderCardCanvas();
}

export function selectFormat(fmt) {
    state.selectedFormat = fmt;
    document.querySelectorAll('.format-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(`fmt-${fmt}`).classList.add('active');
    renderCardCanvas();
}

export function downloadCard() {
    const fmt = FORMATS[state.selectedFormat];
    const mood = MOODS[state.detectedMood];

    const exportCanvas = document.getElementById('export-canvas');
    exportCanvas.width = fmt.w;
    exportCanvas.height = fmt.h;

    const cardCanvas = document.getElementById('card-canvas');
    const savedW = cardCanvas.style.width;
    const savedH = cardCanvas.style.height;
    cardCanvas.width = fmt.w;
    cardCanvas.height = fmt.h;
    cardCanvas.style.width = fmt.w + 'px';
    cardCanvas.style.height = fmt.h + 'px';

    renderCardCanvas();

    const expCtx = exportCanvas.getContext('2d');
    expCtx.drawImage(cardCanvas, 0, 0);

    const link = document.createElement('a');
    const moodLabel = mood.label.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.download = `moodmeme_${moodLabel}_${fmt.label.replace(/ /g, '_').toLowerCase()}.png`;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();

    cardCanvas.style.width = savedW;
    cardCanvas.style.height = savedH;
    renderCardCanvas();

    const btn = document.getElementById('btn-download');
    const origHTML = btn.innerHTML;
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20,6 9,17 4,12"/></svg><span>Downloaded! 🎉</span>`;
    btn.style.background = 'linear-gradient(135deg,#34d399,#059669)';
    setTimeout(() => {
        btn.innerHTML = origHTML;
        btn.style.background = '';
    }, 2000);
}
