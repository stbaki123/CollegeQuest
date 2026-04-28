/* ====== SCHOLAR-QUESTS-DATA.JS — 12 Scholar Quests across 3 articles ====== */

const SCHOLAR_QUESTS_DATA = [
  // --- DEALING WITH ACADEMIC PRESSURE (4 quests) ---
  {
    id: 'pressure-1', articleId: 'academic-pressure', icon: '🛡️',
    title: 'NAME YOUR PRESSURE',
    description: 'Read the section on toxic pressure. Write down the one academic pressure weighing on you most right now.',
    inputType: 'text', inputPlaceholder: 'The pressure I feel most is...',
    reward: 15,
  },
  {
    id: 'pressure-2', articleId: 'academic-pressure', icon: '🔄',
    title: 'REFRAME ONE FAILURE',
    description: 'Think of one subject or exam you failed or did poorly in. Write what you learned from it using the reframe method.',
    inputType: 'text', inputPlaceholder: 'I failed at... but I learned...',
    reward: 15,
  },
  {
    id: 'pressure-3', articleId: 'academic-pressure', icon: '🤝',
    title: 'IDENTIFY YOUR INNER CIRCLE',
    description: 'Write the name of one person you can talk to when pressure builds. Just one. That\'s enough.',
    inputType: 'text', inputPlaceholder: 'I can talk to...',
    reward: 15,
  },
  {
    id: 'pressure-4', articleId: 'academic-pressure', icon: '🏆',
    title: 'FIND YOUR WIN',
    description: 'Write one thing you did well this week academically. Any size. It counts.',
    inputType: 'text', inputPlaceholder: 'This week I...',
    reward: 15,
  },
  // --- ACTIVE RECALL DEEP DIVE (4 quests) ---
  {
    id: 'recall-1', articleId: 'active-recall', icon: '⚔️',
    title: 'BLANK PAGE SESSION',
    description: 'Pick any subject. Do a 15-minute blank page recall. Write what topic you tested yourself on.',
    inputType: 'text', inputPlaceholder: 'I tested myself on...',
    reward: 20,
  },
  {
    id: 'recall-2', articleId: 'active-recall', icon: '📝',
    title: 'QUESTION CONVERTER',
    description: 'Take one page of notes. Convert every statement into a question. Write how many questions you made.',
    inputType: 'number', inputPlaceholder: 'Number of questions created',
    reward: 20,
  },
  {
    id: 'recall-3', articleId: 'active-recall', icon: '🧠',
    title: 'TEACH IT BACK',
    description: 'Pick one concept. Explain it out loud like teaching a friend. Rate how well you explained it.',
    inputType: 'select',
    selectOptions: ['1 — Struggled badly','2 — Got the basics','3 — Explained clearly','4 — Could teach a class'],
    reward: 20,
  },
  {
    id: 'recall-4', articleId: 'active-recall', icon: '🎯',
    title: 'GAP HUNTER',
    description: 'After your recall session — write the ONE topic you struggled with most. That becomes your next study target.',
    inputType: 'text', inputPlaceholder: 'My biggest gap is...',
    reward: 20,
  },
  // --- EXAM STRATEGIES BY SUBJECT TYPE (4 quests) ---
  {
    id: 'exam-1', articleId: 'exam-strategies', icon: '📚',
    title: 'SUBJECT STRATEGY MATCH',
    description: 'Pick your hardest current subject. Select its type and write which strategy you will use for your next exam.',
    inputType: 'text', inputPlaceholder: 'For [subject], I will use...',
    reward: 20,
  },
  {
    id: 'exam-2', articleId: 'exam-strategies', icon: '⏱️',
    title: 'TIMED PROBLEM SET',
    description: 'Set a 20-minute timer. Do one set of practice problems or past exam questions. Write your score or how it went.',
    inputType: 'text', inputPlaceholder: 'I scored... / It went...',
    reward: 20,
  },
  {
    id: 'exam-3', articleId: 'exam-strategies', icon: '🗂️',
    title: 'BUILD YOUR BATTLE PLAN',
    description: 'Write your personal 3-day exam preparation plan.',
    inputType: 'multitext',
    multiFields: [
      { label: 'Day 3 — Full Review', placeholder: 'I will review...' },
      { label: 'Day 2 — Weak Areas', placeholder: 'I will focus on...' },
      { label: 'Day 1 — Light + Rest', placeholder: 'I will...' },
    ],
    reward: 20,
  },
  {
    id: 'exam-4', articleId: 'exam-strategies', icon: '😴',
    title: 'PRE-EXAM NIGHT PLEDGE',
    description: 'Write your commitment for the night before your next exam.',
    inputType: 'multitext',
    multiFields: [
      { label: 'I will sleep by', placeholder: '__ PM' },
      { label: 'I will stop studying by', placeholder: '__ PM' },
      { label: 'I will not', placeholder: 'cram / pull an all-nighter' },
    ],
    reward: 20,
  },
];

const SCHOLAR_COMPLETION_REWARD = {
  totalXP: 200,
  badgeId: 'reflective-scholar',
  badgeName: 'The Reflective Scholar',
  badgeIcon: '📚',
  message: `You went beyond the quests. You reflected. You planned. You faced your pressure.\n\nThat's not just studying. That's becoming someone who takes their growth seriously.`,
};
