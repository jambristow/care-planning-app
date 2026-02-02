export const scenes = [
    // MODULE 1: Engage & Reflect (Scenes 1-4)
    {
        id: 1,
        title: '',
        text: "Let's make sure your voice is heard, even if you can't speak for yourself.",
        narration: "We can't plan for everything, but we can plan for what matters most. This is your chance to reflect, choose, and share what you'd want your care to look like—so your loved ones aren't left guessing.",
        illustration: 'welcome',
        ui: null
    },
    {
        id: 2,
        title: '',
        prompt: "What makes life worth living to you?",
        narration: "You know what matters to you. That's where we'll start.",
        placeholder: "I feel most alive when...",
        stateKey: 'lifeMeaning',
        illustration: 'reflection',
        ui: 'textarea'
    },
    {
        id: 3,
        title: '',
        prompt: "Are there situations that would feel worse than dying?",
        narration: "No one can answer this for you. It's okay to be unsure—just write what comes to mind.",
        placeholder: "I would not want to live if...",
        stateKey: 'tooMuch',
        illustration: 'family',
        ui: 'textarea'
    },
    {
        id: 4,
        title: '',
        text: "You may not always be able to speak for yourself. That's why this matters.",
        narration: "By making your wishes known now, you help your future care team and loved ones take care of you with confidence and compassion.",
        illustration: 'family',
        ui: null
    },

    // MODULE 2: Who Will Speak for You? (Scenes 5-8)
    {
        id: 5,
        title: '',
        prompt: "Who do you trust to make medical decisions for you if you couldn't speak for yourself?",
        narration: "This person only steps in if you're too sick to decide for yourself. Until then, you stay in charge.",
        stateKey: 'decisionMaker',
        illustration: 'decisionMaker',
        ui: 'decision-maker-form',
        tooltip: "Pick someone who knows you well, can handle stress, and will honor your values—even if others disagree."
    },
    {
        id: 6,
        title: '',
        prompt: "Do you want to add a backup, just in case?",
        narration: "It's always good to have a Plan B. This person would only decide if your first choice couldn't.",
        stateKey: 'backupDecisionMaker',
        illustration: 'trust',
        ui: 'decision-maker-form',
        optional: true
    },
    {
        id: 7,
        title: '',
        prompt: "Write something you want your decision maker to remember if they ever have to speak for you.",
        narration: "Speak from the heart. This is your chance to guide someone who may have to make a tough call.",
        placeholder: "When in doubt, I hope you'll remember that...",
        stateKey: 'messageToDecisionMaker',
        illustration: 'trust',
        ui: 'textarea'
    },
    {
        id: 8,
        title: '',
        text: "Your decision maker only acts if you can't speak. They should try to make the decision you would make—not what they would want for themselves.",
        narration: '',
        quote: "You stay in charge unless and until you can't speak for yourself.",
        illustration: 'trust',
        ui: null
    },

    // MODULE 3: Ground in Medical Reality (Scenes 9-11)
    {
        id: 9,
        title: '',
        prompt: "If your heart stopped, would you want CPR based on your current health and what matters most to you?",
        narration: "CPR stands for cardiopulmonary resuscitation. It's an emergency effort to restart the heart if it suddenly stops. On TV, it looks simple. But in real life, CPR is intense. It often involves chest compressions, electric shocks, and sometimes broken ribs. CPR doesn't always work—especially for people who are older or seriously ill. Even when it does restart the heart, it may not lead to full recovery. Some people want CPR no matter what. Others prefer a more peaceful end. What's right for you depends on your health, your goals, and how you define quality of life.",
        stateKey: 'cprPreference',
        illustration: 'medicalCare',
        ui: 'options',
        options: [
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
            { label: 'Unsure', value: 'unsure' }
        ],
        tooltip: "Only 1 in 10 older adults survive to leave the hospital after CPR."
    },
    {
        id: 10,
        title: '',
        prompt: "If you couldn't breathe on your own, would you want to be on a breathing machine?",
        narration: "A breathing machine—or ventilator—can take over if your lungs stop working. It's often used in emergencies, like pneumonia or surgery. You're usually sedated while it breathes for you. Sometimes, a ventilator is a bridge to recovery. But other times, especially in serious illness, it may prolong dying instead of helping someone heal. Being on a ventilator can mean weeks in the ICU, with a risk of never waking up. Some people choose it as a chance to recover. Others would rather avoid it.",
        stateKey: 'ventilatorPreference',
        illustration: 'medicalCare',
        ui: 'options',
        options: [
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
            { label: 'Unsure', value: 'unsure' }
        ],
        tooltip: "Recovery is less likely in older, frail, or seriously ill patients."
    },
    {
        id: 11,
        title: '',
        prompt: "If you couldn't eat, would you want nutrition through a tube?",
        narration: "When someone can't eat by mouth, nutrition can be given through a tube—either through the nose or directly into the stomach. This is called artificial nutrition. It may help people recover after surgery or an accident. But for people with serious illness, dementia, or nearing the end of life, tube feeding doesn't usually improve comfort or survival. It can also cause discomfort, infections, or confusion. Some people choose it for a chance at recovery. Others don't want it if eating naturally isn't possible.",
        stateKey: 'nutritionPreference',
        illustration: 'comfort',
        ui: 'options',
        options: [
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
            { label: 'Unsure', value: 'unsure' }
        ],
        tooltip: "Tube feeding doesn't usually improve comfort or survival for seriously ill patients."
    },

    // MODULE 4: Overall Care Values (Scenes 12-14)
    {
        id: 12,
        title: '',
        prompt: "In general, do you want doctors to try everything to keep you alive—or focus on comfort, even if it means not living as long?",
        stateKey: 'generalCareApproach',
        illustration: 'values',
        ui: 'slider',
        min: 0,
        max: 100,
        leftLabel: 'Try everything',
        rightLabel: 'Focus on comfort'
    },
    {
        id: 13,
        title: '',
        text: "Here's a summary of what you told us matters most to you.",
        illustration: 'values',
        ui: 'summary'
    },
    {
        id: 14,
        title: '',
        prompt: "Would you want to donate your organs if possible?",
        stateKey: 'organDonation',
        illustration: 'values',
        ui: 'options',
        options: [
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
            { label: 'Specific organs only', value: 'specific' },
            { label: 'Unsure', value: 'unsure' }
        ]
    },

    // MODULE 5: Final Document & Sharing (Scenes 15-18)
    {
        id: 15,
        title: '',
        text: "This document includes your surrogate, care preferences, and values. It meets legal standards in your state.",
        illustration: 'completion',
        ui: 'summary'
    },
    {
        id: 16,
        title: '',
        prompt: "Who do you want to share this with?",
        illustration: 'family',
        ui: 'share'
    },
    {
        id: 17,
        title: '',
        text: "Review this plan if your health, relationships, or wishes change. Start conversations simply: 'I want to share my wishes so you're not left guessing.'",
        illustration: 'completion',
        ui: null
    },
    {
        id: 18,
        title: '',
        text: "You've done something deeply generous. You've protected your future and supported the people who may speak for you.",
        illustration: 'gratitude',
        ui: null
    }
];
