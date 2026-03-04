export const MOODS = {
    happy: {
        emoji: '😄', label: 'Happy / Excited',
        color: '#fbbf24', bg: 'linear-gradient(135deg,#78350f,#b45309,#fbbf24)',
        bgSolid: '#92400e',
        desc: "You're radiating main character energy today! 🎉"
    },
    stressed: {
        emoji: '😤', label: 'Stressed / Overwhelmed',
        color: '#f87171', bg: 'linear-gradient(135deg,#7f1d1d,#b91c1c,#f87171)',
        bgSolid: '#991b1b',
        desc: "Chaos mode activated. Coffee is your personality now. ☕"
    },
    bored: {
        emoji: '😑', label: 'Bored / Lazy',
        color: '#94a3b8', bg: 'linear-gradient(135deg,#1e293b,#334155,#64748b)',
        bgSolid: '#334155',
        desc: "Horizontal is a lifestyle. The couch understands you. 🛋️"
    },
    sad: {
        emoji: '😢', label: 'Sad / Down',
        color: '#60a5fa', bg: 'linear-gradient(135deg,#1e3a5f,#1d4ed8,#3b82f6)',
        bgSolid: '#1e40af',
        desc: "It's okay to feel everything. Put that playlist on. 🌧️"
    },
    sarcastic: {
        emoji: '😏', label: 'Sarcastic / Savage',
        color: '#a855f7', bg: 'linear-gradient(135deg,#3b0764,#7e22ce,#a855f7)',
        bgSolid: '#6b21a8',
        desc: "Wit loaded. Filter? Never heard of it. 💅"
    },
    romantic: {
        emoji: '🥰', label: 'Romantic / Mushy',
        color: '#f472b6', bg: 'linear-gradient(135deg,#831843,#be185d,#ec4899)',
        bgSolid: '#9d174d',
        desc: "Soft era unlocked. Love songs only. 💗"
    }
};

export const MEME_TEMPLATES = {
    happy: [
        { emoji: '🥳', top: 'WHEN THE WEEKEND FINALLY HITS', bottom: 'AND YOU HAVE ZERO PLANS TO BE RESPONSIBLE' },
        { emoji: '🎉', top: 'ME AFTER FINISHING ONE TASK', bottom: 'ACTING LIKE I CONQUERED THE UNIVERSE' },
        { emoji: '😎', top: 'WOKE UP AND CHOSE', bottom: 'ABSOLUTE HAPPINESS. NO NOTES.' },
        { emoji: '🏆', top: 'NOBODY:', bottom: 'ME AT 7AM: TODAY IS MY VILLAIN-FREE ERA' },
        { emoji: '⚡', top: 'CURRENT MOOD:', bottom: 'UNSTOPPABLE. UNBOTHERED. UNREASONABLY HYPED.' }
    ],
    stressed: [
        { emoji: '🔥', top: 'THIS IS FINE', bottom: 'EVERYTHING IS ABSOLUTELY FINE' },
        { emoji: '😰', top: 'ME AT 11:59 PM', bottom: 'FINISHING THE THING DUE AT MIDNIGHT' },
        { emoji: '🤯', top: 'BRAIN: 47 TABS OPEN', bottom: 'ALSO BRAIN: LET\'S OPEN 12 MORE' },
        { emoji: '😤', top: 'ME EXPLAINING WHY I\'M LATE', bottom: 'TO MY FOURTH ZOOM CALL TODAY' },
        { emoji: '☕', top: 'COFFEE IS NOT A DRINK ANYMORE', bottom: 'IT\'S A PERSONALITY TRAIT AND A COPING MECHANISM' }
    ],
    bored: [
        { emoji: '🛋️', top: 'DAY 3 OF MY COUCH ERA', bottom: 'GOING STRONG. NO PLANS. THRIVING.' },
        { emoji: '😶', top: 'ME PRETENDING TO BE PRODUCTIVE', bottom: 'WHILE DOING LITERALLY NOTHING' },
        { emoji: '📱', top: 'SCROLLED SO FAR I SAW YESTERDAY\'S POSTS', bottom: 'STILL BORED. STILL SCROLLING.' },
        { emoji: '🥱', top: 'MOTIVATION SAID:', bottom: '"NOT TODAY BESTIE"' },
        { emoji: '😑', top: 'ASKED HOW I AM:', bottom: 'STARING INTO THE VOID. IT STARES BACK.' }
    ],
    sad: [
        { emoji: '🌧️', top: 'ME LISTENING TO ONE SAD SONG', bottom: 'AND SUDDENLY IT\'S A WHOLE MOOD' },
        { emoji: '🫂', top: 'JUST WANT A HUG', bottom: 'AND MAYBE 16 HOURS OF SLEEP' },
        { emoji: '💙', top: 'IT\'S GIVING MAIN CHARACTER ENERGY', bottom: 'IN A SAD COMING-OF-AGE FILM' },
        { emoji: '🌊', top: 'FEELING EVERYTHING AT ONCE', bottom: 'AND NOTHING AT ALL. AT THE SAME TIME.' },
        { emoji: '🎵', top: 'WHEN THE SONG YOU SKIPPED LAST WEEK', bottom: 'IS NOW YOUR ENTIRE PERSONALITY' }
    ],
    sarcastic: [
        { emoji: '💅', top: 'NOT ME PRETENDING TO CARE', bottom: 'ABOUT THIS SITUATION. ACADEMY AWARD PERFORMANCE.' },
        { emoji: '🙄', top: 'YES, ANOTHER UNSOLICITED OPINION.', bottom: 'NO, I DON\'T REMEMBER ASKING.' },
        { emoji: '😏', top: 'OH WOW. GREAT IDEA.', bottom: 'SAID NOBODY WHO\'S MET YOU.' },
        { emoji: '👑', top: 'MY PATIENCE HAS LEFT THE CHAT', bottom: 'ALONG WITH MY WILL TO EXPLAIN THIS AGAIN.' },
        { emoji: '🤭', top: 'ME NODDING POLITELY', bottom: 'WHILE MENTALLY WRITING A ROAST SPECIAL' }
    ],
    romantic: [
        { emoji: '🌸', top: 'SOFT HOURS ARE OPEN', bottom: 'ONLY WHOLESOME ENERGY ALLOWED IN THIS DM' },
        { emoji: '💌', top: 'JUST WANT SOMEONE', bottom: 'TO SEND GOOD MORNING MEMES. IS THAT TOO MUCH?' },
        { emoji: '🌙', top: 'STAYING UP TOO LATE', bottom: 'THINKING ABOUT SOMEONE WHO PROBABLY SLEPT AT 10' },
        { emoji: '🫶', top: 'LOVE LANGUAGE:', bottom: 'SENDING YOU THIS MEME AT 2AM AND ZERO EXPLANATION' },
        { emoji: '🌹', top: 'MAIN CHARACTER BUT MAKE IT', bottom: 'ROMCOM. SOFT. WITH A GOLDEN HOUR AESTHETIC.' }
    ]
};

export const FORMATS = {
    story: { w: 1080, h: 1920, label: 'Instagram Story', aspect: 1080 / 1920 },
    square: { w: 1080, h: 1080, label: 'Square Post', aspect: 1 },
    twitter: { w: 1200, h: 675, label: 'Twitter Banner', aspect: 1200 / 675 },
    whatsapp: { w: 512, h: 512, label: 'WhatsApp Sticker', aspect: 1 },
    postcard: { w: 1748, h: 2480, label: 'A5 Postcard', aspect: 1748 / 2480 }
};
