export const state = {
    questions: [],        // current 5 questions (sampled)
    currentQ: 0,
    answers: [],          // selected option objects
    scores: {},
    detectedMood: null,
    templateIndex: 0,
    selectedFormat: 'story',
    topText: '',
    bottomText: '',
    aiVisual: null        // { type: 'ai-image', url: '...' }
};

export function resetState() {
    state.questions = [];
    state.currentQ = 0;
    state.answers = [];
    state.scores = { happy: 0, stressed: 0, bored: 0, sad: 0, sarcastic: 0, romantic: 0 };
    state.detectedMood = null;
    state.templateIndex = 0;
    state.selectedFormat = 'story';
    state.topText = '';
    state.bottomText = '';
}
