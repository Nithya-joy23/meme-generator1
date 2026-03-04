export type MoodCategory =
    | 'happy'
    | 'stressed'
    | 'bored'
    | 'sad'
    | 'sarcastic'
    | 'romantic';

export interface MoodScore {
    happy: number;
    stressed: number;
    bored: number;
    sad: number;
    sarcastic: number;
    romantic: number;
}

export interface QuestionOption {
    key: 'A' | 'B' | 'C' | 'D';
    label: string;
    moodDeltas: Partial<MoodScore>;
}

export interface Question {
    id: string;
    text: string;
    options: QuestionOption[];
}
