import { state } from '../state/store.js';
import { MOODS, MEME_TEMPLATES, FORMATS } from '../constants/moods.js';

export function renderCardCanvas() {
    const fmt = FORMATS[state.selectedFormat];
    const mood = MOODS[state.detectedMood];
    const tmpl = MEME_TEMPLATES[state.detectedMood][state.templateIndex];
    const canvas = document.getElementById('card-canvas');
    const ctx = canvas.getContext('2d');

    if (!canvas) return;

    // Preview size (fits in preview frame ~340px wide)
    const maxW = 320;
    const scale = maxW / fmt.w;
    const pw = Math.round(fmt.w * scale);
    const ph = Math.round(fmt.h * scale);

    canvas.width = fmt.w;
    canvas.height = fmt.h;
    canvas.style.width = pw + 'px';
    canvas.style.height = ph + 'px';

    const W = fmt.w, H = fmt.h;

    /* Background: AI Image or Gradient */
    if (state.aiVisual && state.aiVisual.img) {
        // Draw AI image covering the background
        const img = state.aiVisual.img;
        const imgRatio = img.width / img.height;
        const canvasRatio = W / H;
        let drawW, drawH, drawX, drawY;

        if (imgRatio > canvasRatio) {
            drawH = H;
            drawW = H * imgRatio;
            drawX = (W - drawW) / 2;
            drawY = 0;
        } else {
            drawW = W;
            drawH = W / imgRatio;
            drawX = 0;
            drawY = (H - drawH) / 2;
        }
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
    } else {
        const grd = ctx.createLinearGradient(0, 0, W, H);
        const stops = parseGradientStops(mood.bg);
        stops.forEach(([pos, col]) => grd.addColorStop(pos, col));
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
    }

    /* Decorative circles */
    ctx.save();
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(W * 0.85, H * 0.12, W * 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(W * 0.1, H * 0.85, W * 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    /* Brand watermark line */
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#fff';
    const brandSize = Math.max(18, W * 0.022);
    ctx.font = `600 ${brandSize}px Inter, sans-serif`;
    ctx.fillText('🎭 MoodMeme', W * 0.05, H * 0.97);
    ctx.restore();

    /* Top text band */
    const topText = state.topText || tmpl.top;
    const bottomText = state.bottomText || tmpl.bottom;
    const bandH = H * 0.18;
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(0, 0, W, bandH);

    const topFontSize = computeFontSize(topText, W, bandH);
    ctx.font = `900 ${topFontSize}px Outfit, sans-serif`;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Stroke
    ctx.strokeStyle = 'rgba(0,0,0,0.8)';
    ctx.lineWidth = topFontSize * 0.06;
    ctx.lineJoin = 'round';
    wrapText(ctx, topText, W / 2, bandH / 2, W * 0.9, topFontSize * 1.25, true);

    /* Emoji (center) - only if not using an AI image as main visual */
    if (!state.aiVisual || !state.aiVisual.img) {
        const emojiSize = Math.max(80, H * 0.22);
        ctx.font = `${emojiSize}px serif`;
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff';
        ctx.fillText(tmpl.emoji, W / 2, H / 2);
    }

    /* Bottom text band */
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(0, H - bandH, W, bandH);

    const botFontSize = computeFontSize(bottomText, W, bandH);
    ctx.font = `900 ${botFontSize}px Outfit, sans-serif`;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = botFontSize * 0.06;
    wrapText(ctx, bottomText, W / 2, H - bandH / 2, W * 0.9, botFontSize * 1.25, true);

    /* Mood badge */
    const badgeY = Math.round(H * 0.05);
    const badgeX = Math.round(W * 0.7);
    drawPill(ctx, `${mood.emoji} ${mood.label}`, badgeX, badgeY, mood.color, Math.max(14, W * 0.018));
}

function parseGradientStops(cssGradient) {
    const colorRegex = /#[0-9a-fA-F]{6}/g;
    const colors = cssGradient.match(colorRegex) || ['#334155', '#64748b'];
    const step = 1 / (colors.length - 1);
    return colors.map((c, i) => [i * step, c]);
}

function computeFontSize(text, maxW, maxH) {
    const len = text.length;
    let size = Math.min(maxW / (len * 0.5), maxH * 0.35);
    return Math.max(18, Math.min(size, 90));
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, withStroke = false) {
    const words = text.split(' ');
    const lines = [];
    let line = '';

    words.forEach(word => {
        const test = line + (line ? ' ' : '') + word;
        if (ctx.measureText(test).width > maxWidth && line) {
            lines.push(line);
            line = word;
        } else {
            line = test;
        }
    });
    if (line) lines.push(line);

    const totalH = lines.length * lineHeight;
    let startY = y - totalH / 2 + lineHeight / 2;

    lines.forEach(l => {
        if (withStroke) ctx.strokeText(l, x, startY);
        ctx.fillText(l, x, startY);
        startY += lineHeight;
    });
}

function drawPill(ctx, text, x, y, color, fontSize) {
    ctx.save();
    ctx.font = `700 ${fontSize}px Outfit, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const tw = ctx.measureText(text).width;
    const pw = tw + fontSize * 1.4;
    const ph = fontSize * 1.8;
    ctx.fillStyle = `${color}33`;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    roundRect(ctx, x - pw / 2, y - ph / 2, pw, ph, ph / 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.fillText(text, x, y);
    ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}
