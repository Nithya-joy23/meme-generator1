import { showPage, startQuiz, goHome, regenMeme, goToCard, selectFormat, downloadCard } from './ui/pages.js';

// Initialize global event handlers for HTML onclick references
window.startQuiz = startQuiz;
window.goHome = goHome;
window.regenMeme = regenMeme;
window.goToCard = goToCard;
window.selectFormat = selectFormat;
window.downloadCard = downloadCard;
window.showPage = showPage;

document.addEventListener('DOMContentLoaded', () => {
    showPage('page-landing');
});
