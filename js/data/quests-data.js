/* ====== QUESTS-DATA.JS — All 5 quest content blocks + 25 quiz questions ====== */

const QUESTS_DATA = [
  // ========== QUEST 1 ==========
  {
    id: 0,
    title: 'Know Your Enemy',
    subtitle: 'Understanding why students fail',
    icon: '🔍',
    xpReward: 100,
    badgeId: 'quest1',
    content: `
<h2>QUEST 1: KNOW YOUR ENEMY</h2>
<p>Before you can win any fight, you need to understand what you're up against. In college, your biggest enemies aren't your professors or hard exams. <strong>Your enemies are invisible habits that destroy you slowly.</strong></p>

<h3>⚠️ The Freedom Trap</h3>
<p>In high school, someone was always watching. Your parents. Your teachers. Attendance was tracked. Homework was checked. You had structure whether you wanted it or not.</p>
<p>Then college hits. <strong>Nobody checks on you.</strong> Nobody calls your parents when you skip class. Nobody forces you to study. You have total freedom.</p>
<p>And that freedom? It destroys most students.</p>
<div class="callout">The freedom trap is simple: when nobody is watching, most people do nothing. Freedom without discipline is just chaos.</div>

<h3>📱 The Distraction Monster</h3>
<p>Your phone is the most powerful distraction machine ever created. Social media, games, group chats, short videos — they're all designed by billion-dollar companies to steal your attention.</p>
<p>Here's the brutal truth:</p>
<ul>
<li>The average student checks their phone <strong>80+ times a day</strong></li>
<li>Every notification breaks your focus for <strong>23 minutes</strong></li>
<li>You think you're "just checking" — but you lose hours every day</li>
</ul>

<h3>⏰ The "Later" Habit</h3>
<p>"I'll do it later." Five words that have destroyed more futures than any exam ever could.</p>
<p>Later becomes tonight. Tonight becomes tomorrow. Tomorrow becomes next week. And suddenly you're cramming at 2 AM before a final exam, wondering where all the time went.</p>
<div class="callout">Procrastination isn't laziness. It's your brain choosing comfort now over success later. And the longer you feed it, the stronger it gets.</div>

<h3>🎯 The Real Boss Fight</h3>
<p>The enemy isn't college. It's not your course. It's not your professor.</p>
<p><strong>The enemy is the version of you that chooses comfort over growth every single day.</strong></p>
<p>But here's the good news: now that you know the enemy, you can fight back. And that's exactly what the next quests will teach you.</p>

<div class="callout"><em>Quest Insight:</em> Awareness is the first weapon. You can't fix what you don't see. Now you see it.</div>
    `,
    quiz: [
      {
        question: 'What is the "Freedom Trap" in college?',
        options: [
          'Having too many classes to choose from',
          'Having no supervision leads most students to do nothing productive',
          'Being free to choose your own major',
          'Having too much homework'
        ],
        correct: 1,
        explanation: 'The Freedom Trap means that without external structure and accountability, most students waste their newfound freedom instead of using it productively.'
      },
      {
        question: 'How long does it take to refocus after a phone notification breaks your concentration?',
        options: ['5 minutes', '10 minutes', '23 minutes', '1 hour'],
        correct: 2,
        explanation: 'Research shows it takes an average of 23 minutes to fully regain focus after a single interruption.'
      },
      {
        question: 'Procrastination is best described as:',
        options: [
          'Being lazy and not caring about school',
          'Not being smart enough for college',
          'Your brain choosing comfort now over success later',
          'A medical condition that needs medication'
        ],
        correct: 2,
        explanation: 'Procrastination is your brain\'s preference for immediate comfort over delayed rewards. It\'s a habit, not a character flaw, and it can be overcome.'
      },
      {
        question: 'According to the quest, who is the real enemy in college?',
        options: [
          'Difficult professors',
          'Hard exams and coursework',
          'The version of you that chooses comfort over growth',
          'Other students who are smarter than you'
        ],
        correct: 2,
        explanation: 'The real enemy is the version of yourself that consistently chooses comfort over growth. External challenges are secondary to internal discipline.'
      },
      {
        question: 'What is the first weapon against failure according to this quest?',
        options: [
          'Getting a tutor',
          'Awareness — seeing and understanding the problem',
          'Studying harder',
          'Dropping difficult classes'
        ],
        correct: 1,
        explanation: 'Awareness is the first weapon. You can\'t fix what you don\'t see. Understanding WHY students fail is the first step to making sure you don\'t.'
      }
    ]
  },

  // ========== QUEST 2 ==========
  {
    id: 1,
    title: 'The Study System',
    subtitle: 'Master the techniques that actually work',
    icon: '📖',
    xpReward: 100,
    badgeId: 'quest2',
    content: `
<h2>QUEST 2: THE STUDY SYSTEM</h2>
<p>Most students study wrong. They re-read notes. They highlight everything. They stare at textbooks for hours feeling productive. <strong>But none of that actually works.</strong></p>
<p>Here are the four techniques backed by science that will make your study sessions 3x more effective.</p>

<h3>🧠 Active Recall</h3>
<p><strong>What it is:</strong> Instead of re-reading your notes, you close your notebook and try to remember what you just learned. You test yourself before anyone else does.</p>
<p><strong>Why it works:</strong> Your brain strengthens memories every time it struggles to retrieve information. Reading is passive. Recalling is active. Active wins.</p>
<p><strong>How to use it:</strong></p>
<ul>
<li>After reading a chapter, close the book and write everything you remember</li>
<li>Use flashcards — write the question on one side, answer on the other</li>
<li>After every lecture, spend 5 minutes writing what you learned without looking at notes</li>
</ul>

<h3>🔄 Spaced Repetition</h3>
<p><strong>What it is:</strong> Instead of cramming everything the night before, you review material at increasing intervals — 1 day, 3 days, 7 days, 14 days.</p>
<p><strong>Why it works:</strong> Your brain forgets things on a predictable curve. By reviewing just before you forget, you lock information into long-term memory.</p>
<p><strong>How to use it:</strong></p>
<ul>
<li>Review new notes within 24 hours of the lecture</li>
<li>Review again after 3 days, then after a week</li>
<li>Use apps like Anki that automate the spacing for you</li>
</ul>

<h3>🍅 Pomodoro Technique</h3>
<p><strong>What it is:</strong> Study in focused 25-minute blocks with 5-minute breaks. After 4 blocks, take a 15-30 minute break.</p>
<p><strong>Why it works:</strong> Your brain can't focus for hours straight. Short intense bursts with breaks prevent burnout and keep your focus razor-sharp.</p>
<p><strong>How to use it:</strong></p>
<ul>
<li>Set a timer for 25 minutes. No phone. No distractions.</li>
<li>When the timer rings, take a 5-minute break. Stand up. Move around.</li>
<li>After 4 rounds, reward yourself with a longer break</li>
</ul>

<h3>🎓 Feynman Technique</h3>
<p><strong>What it is:</strong> Explain a concept in simple words as if you're teaching it to a 12-year-old. If you can't explain it simply, you don't understand it well enough.</p>
<p><strong>Why it works:</strong> Teaching forces you to find gaps in your understanding. It transforms passive knowledge into deep comprehension.</p>
<p><strong>How to use it:</strong></p>
<ul>
<li>Pick a topic. Write it at the top of a blank page.</li>
<li>Explain it in the simplest language possible. No jargon.</li>
<li>When you get stuck, go back to the source material and fill the gap</li>
<li>Simplify your explanation until it's crystal clear</li>
</ul>

<div class="callout"><em>New Skill Acquired:</em> You now have 4 study weapons in your arsenal. Each one is powerful alone. Together, they're unstoppable. Use Active Recall daily. Space your reviews. Pomodoro your sessions. Feynman the hard stuff.</div>
    `,
    quiz: [
      {
        question: 'What is Active Recall?',
        options: [
          'Re-reading your notes multiple times',
          'Testing yourself by trying to remember information without looking at notes',
          'Highlighting the most important parts of a textbook',
          'Listening to recorded lectures on repeat'
        ],
        correct: 1,
        explanation: 'Active Recall means closing your notes and actively trying to retrieve information from memory. This strengthens neural pathways far more than passive re-reading.'
      },
      {
        question: 'In Spaced Repetition, what is the ideal review schedule?',
        options: [
          'Every day for a month straight',
          'Only the night before the exam',
          'At increasing intervals: 1 day, 3 days, 7 days, 14 days',
          'Once a week on the same day'
        ],
        correct: 2,
        explanation: 'Spaced Repetition uses increasing intervals (1, 3, 7, 14 days) to review material just before your brain is about to forget it, locking it into long-term memory.'
      },
      {
        question: 'How long is one Pomodoro study session?',
        options: ['15 minutes', '25 minutes', '45 minutes', '1 hour'],
        correct: 1,
        explanation: 'A standard Pomodoro session is 25 minutes of focused work followed by a 5-minute break. After 4 sessions, you take a longer 15-30 minute break.'
      },
      {
        question: 'The Feynman Technique requires you to:',
        options: [
          'Memorize formulas word for word',
          'Copy notes from the smartest student in class',
          'Explain a concept in simple terms as if teaching a child',
          'Watch tutorial videos at 2x speed'
        ],
        correct: 2,
        explanation: 'The Feynman Technique involves explaining concepts in the simplest possible language. If you can\'t explain it simply, you don\'t truly understand it.'
      },
      {
        question: 'Why is re-reading notes considered an ineffective study method?',
        options: [
          'It takes too long',
          'It\'s a passive activity that doesn\'t engage your brain in retrieval',
          'Notes are always incomplete',
          'It only works for math'
        ],
        correct: 1,
        explanation: 'Re-reading is passive — your brain recognizes the text and tricks you into thinking you know it. Active methods like recall and self-testing are far more effective.'
      }
    ]
  },

  // ========== QUEST 3 ==========
  {
    id: 2,
    title: 'Note-Taking Mastery',
    subtitle: 'Cornell, Mind Maps, and Outline methods',
    icon: '✏️',
    xpReward: 100,
    badgeId: 'quest3',
    content: `
<h2>QUEST 3: NOTE-TAKING MASTERY</h2>
<p>Your notes are your weapons. Bad notes = going into battle unarmed. Good notes = having a cheat code for exams. Here are three proven systems.</p>

<h3>📋 The Cornell Method</h3>
<p><strong>The Setup:</strong> Divide your page into three sections:</p>
<ul>
<li><strong>Right side (large):</strong> Main notes during lecture</li>
<li><strong>Left side (narrow column):</strong> Key questions and cue words — add these AFTER the lecture</li>
<li><strong>Bottom section:</strong> Summary — write a 2-3 sentence summary of the page</li>
</ul>
<p><strong>Why it works:</strong> The left column becomes your self-testing tool. Cover the right side and use the cues to recall the content. Built-in Active Recall.</p>
<div class="callout">Cornell is perfect for lecture-heavy classes. The summary section forces you to process what you wrote instead of just copying mindlessly.</div>

<h3>🧠 Mind Mapping</h3>
<p><strong>The Setup:</strong> Start with the main topic in the center. Branch out into subtopics. Each branch can have its own sub-branches.</p>
<p><strong>How to do it:</strong></p>
<ul>
<li>Write the main concept in the center of a blank page</li>
<li>Draw branches for each major subtopic</li>
<li>Add smaller branches for details, examples, and connections</li>
<li>Use colors and simple drawings to make it memorable</li>
</ul>
<p><strong>Why it works:</strong> Your brain doesn't think in straight lines. Mind maps mirror how your brain naturally connects ideas. They're visual, creative, and way easier to remember than plain text.</p>
<div class="callout">Mind mapping is best for subjects with lots of connections — biology, history, literature, psychology. It helps you see the big picture.</div>

<h3>📝 The Outline Method</h3>
<p><strong>The Setup:</strong> Organize notes hierarchically using indentation:</p>
<ul>
<li><strong>Main Topic</strong> — no indent</li>
<li>&nbsp;&nbsp;&nbsp;&nbsp;<strong>Subtopic</strong> — indented once</li>
<li>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<strong>Detail/Example</strong> — indented twice</li>
</ul>
<p><strong>Why it works:</strong> It creates a clear hierarchy. You can see relationships between topics at a glance. It's organized and easy to review.</p>
<p><strong>Best for:</strong> Subjects that follow a logical structure — math, engineering, computer science, law.</p>

<h3>🎯 Which Method Should You Use?</h3>
<ul>
<li><strong>Cornell</strong> → Lectures, review-heavy subjects, any class where the professor talks a lot</li>
<li><strong>Mind Map</strong> → Creative subjects, brainstorming, understanding connections between concepts</li>
<li><strong>Outline</strong> → Structured subjects, textbook reading, step-by-step processes</li>
</ul>

<div class="callout"><em>Pro Tip:</em> Don't just take notes — process them. Within 24 hours, review and reorganize. Add the cue column (Cornell), add colors (Mind Map), or fill in gaps (Outline). Notes you never review are notes you wasted time writing.</div>
    `,
    quiz: [
      {
        question: 'In the Cornell Method, what goes in the narrow left column?',
        options: [
          'The full lecture notes',
          'Key questions and cue words added AFTER the lecture',
          'The date and subject name',
          'A summary of the entire lecture'
        ],
        correct: 1,
        explanation: 'The left column is for key questions and cue words, added after the lecture. It becomes a self-testing tool when you cover the main notes.'
      },
      {
        question: 'Mind Mapping starts with:',
        options: [
          'A list of subtopics at the top of the page',
          'The main topic in the center, branching outward',
          'An outline with Roman numerals',
          'A summary paragraph'
        ],
        correct: 1,
        explanation: 'Mind Mapping places the central concept in the middle and branches outward, mirroring how the brain naturally connects ideas.'
      },
      {
        question: 'The Outline Method organizes information using:',
        options: [
          'Colors and drawings',
          'Questions and answers',
          'Hierarchical indentation',
          'Numbered flashcards'
        ],
        correct: 2,
        explanation: 'The Outline Method uses indentation to show hierarchy: main topics, subtopics, and details at increasing indent levels.'
      },
      {
        question: 'Which note-taking method is best for subjects with many connections between concepts?',
        options: [
          'Cornell Method',
          'Outline Method',
          'Mind Mapping',
          'Copy-paste from slides'
        ],
        correct: 2,
        explanation: 'Mind Mapping excels at showing connections between concepts because of its visual, branching structure.'
      },
      {
        question: 'What should you do with your notes within 24 hours of taking them?',
        options: [
          'Throw them away and take new ones',
          'Share them with classmates',
          'Review and reorganize them while the content is fresh',
          'Type them word-for-word into a computer'
        ],
        correct: 2,
        explanation: 'Reviewing and processing notes within 24 hours helps transfer information to long-term memory. Unreviewed notes lose most of their value.'
      }
    ]
  },

  // ========== QUEST 4 ==========
  {
    id: 3,
    title: 'Daily Quest System',
    subtitle: 'Build your weekly planner like a quest log',
    icon: '📋',
    xpReward: 100,
    badgeId: 'quest4',
    content: `
<h2>QUEST 4: DAILY QUEST SYSTEM</h2>
<p>Gamers plan their raids. Athletes plan their training. The best students? They plan their days. But not with boring planners. <strong>You're building a quest log.</strong></p>

<h3>🌅 Morning Quest</h3>
<p>Every day starts with one question: <strong>"What is my main objective today?"</strong></p>
<p>Not five goals. Not ten. ONE clear mission. Everything else supports this.</p>
<div class="callout">Example: "Today's main objective: Finish Chapter 5 of Physics and understand all practice problems."</div>

<h3>⚔️ Main Quests (3 per day)</h3>
<p>These are your primary tasks — the things that MUST get done today. Maximum three. No more.</p>
<p>Why only three? Because:</p>
<ul>
<li>More than three and you'll feel overwhelmed</li>
<li>Overwhelm leads to paralysis</li>
<li>Paralysis leads to Netflix</li>
<li>Netflix leads to failing grades</li>
</ul>
<p><strong>Examples:</strong></p>
<ul>
<li>Study Calculus Chapter 3 using Active Recall (2 Pomodoros)</li>
<li>Write first draft of English essay (3 Pomodoros)</li>
<li>Review Biology notes from this week using spaced repetition</li>
</ul>

<h3>🎯 Side Quests (Optional)</h3>
<p>These are bonus tasks. If you finish your main quests and have energy left, tackle these. No guilt if you skip them.</p>
<p><strong>Examples:</strong></p>
<ul>
<li>Organize notes from last week</li>
<li>Read ahead for tomorrow's lecture</li>
<li>Work on group project slides</li>
</ul>

<h3>👹 Boss Prep</h3>
<p>Always keep your upcoming exams and deadlines visible. This section is for anything due within the next 2 weeks.</p>
<p>Seeing it daily prevents the panic of "I forgot the exam is tomorrow."</p>

<h3>🔮 Daily Reflection</h3>
<p>At the end of each day, answer: <strong>"What did I actually complete today?"</strong></p>
<p>This builds self-awareness. You'll start noticing patterns — which days you're productive, what time you focus best, and what keeps derailing you.</p>

<div class="callout"><em>System Update:</em> You now have access to the Daily Quest Log in this app. Use it every day. Consistency compounds. One good day means nothing. Thirty good days in a row changes your life.</div>
    `,
    quiz: [
      {
        question: 'How many Main Quests should you set per day?',
        options: ['1', '3', '5', 'As many as possible'],
        correct: 1,
        explanation: 'Maximum 3 Main Quests per day. More than three leads to overwhelm, which leads to paralysis, which leads to doing nothing.'
      },
      {
        question: 'What is the Morning Quest?',
        options: [
          'A list of everything you need to do this week',
          'Your single main objective for the day',
          'A motivational quote to read',
          'A workout routine'
        ],
        correct: 1,
        explanation: 'The Morning Quest is answering one question: "What is my main objective today?" — one clear mission that everything else supports.'
      },
      {
        question: 'What should you do if you don\'t complete your Side Quests?',
        options: [
          'Feel guilty and stay up late to finish them',
          'Nothing — Side Quests are optional with no guilt',
          'Move them to tomorrow\'s Main Quests',
          'Give up on the system entirely'
        ],
        correct: 1,
        explanation: 'Side Quests are bonus tasks. No guilt if you skip them. The priority is always your Main Quests.'
      },
      {
        question: 'Why is Boss Prep important to track daily?',
        options: [
          'It gives you extra XP',
          'It prevents the panic of forgetting about upcoming exams',
          'Your professor requires it',
          'It replaces studying'
        ],
        correct: 1,
        explanation: 'Keeping exams and deadlines visible daily prevents last-minute panic. You can\'t prepare for what you forget exists.'
      },
      {
        question: 'What is the purpose of the Daily Reflection?',
        options: [
          'To complain about your day',
          'To plan tomorrow in advance',
          'To build self-awareness about your productivity patterns',
          'To memorize what you studied'
        ],
        correct: 2,
        explanation: 'Daily Reflection builds self-awareness. You notice patterns — your best focus times, biggest distractions, and what actually gets done vs. what you planned.'
      }
    ]
  },

  // ========== QUEST 5 ==========
  {
    id: 4,
    title: 'Boss Fight Prep',
    subtitle: 'Your exam preparation battle plan',
    icon: '👹',
    xpReward: 100,
    badgeId: 'quest5',
    content: `
<h2>QUEST 5: BOSS FIGHT PREP</h2>
<p>Exams are boss fights. You don't walk into a boss fight without preparation, buffs, and a strategy. Here's your battle plan.</p>

<h3>📅 3 Days Before — The Setup Phase</h3>
<p><strong>Mission: Map the battlefield.</strong></p>
<ul>
<li>Gather ALL materials — notes, slides, textbooks, past exams</li>
<li>Create a topic checklist — everything that could be on the exam</li>
<li>Identify your weak points — what do you understand least?</li>
<li>Start reviewing with Active Recall — don't just re-read</li>
<li>Create summary sheets or mind maps for each major topic</li>
</ul>
<div class="callout">Day -3 is about seeing everything clearly. You can't fight what you can't see. Lay out every topic and know exactly what needs work.</div>

<h3>📅 1 Day Before — The Training Phase</h3>
<p><strong>Mission: Sharpen your weapons.</strong></p>
<ul>
<li>Do practice problems and past exam questions under timed conditions</li>
<li>Use the Feynman Technique on your weakest topics</li>
<li>Review your summary sheets one more time</li>
<li>Prepare your exam kit: pens, calculator, ID, water</li>
<li><strong>STOP studying by 9 PM.</strong> Your brain needs rest to consolidate memories.</li>
</ul>
<div class="callout">The night before the exam is NOT for learning new material. It's for reinforcing what you already know. Cramming new stuff at this point creates confusion, not clarity.</div>

<h3>📅 Day Of — The Boss Fight</h3>
<p><strong>Mission: Execute with confidence.</strong></p>
<ul>
<li><strong>Morning:</strong> Wake up early. Eat a real breakfast. Hydrate.</li>
<li><strong>Pre-exam:</strong> Quick 15-minute review of your summary sheet. No deep studying.</li>
<li><strong>Mindset:</strong> "I prepared. I'm ready. Whatever comes, I'll handle it."</li>
<li><strong>During the exam:</strong></li>
</ul>
<ul>
<li>Read ALL questions first before answering anything</li>
<li>Start with questions you know well — build confidence</li>
<li>Don't spend more than 2 minutes stuck on one question — move on and come back</li>
<li>Review your answers if time allows</li>
</ul>

<h3>🏆 Post-Boss Fight</h3>
<p>After the exam, regardless of the result:</p>
<ul>
<li>Don't obsess over answers you're unsure about</li>
<li>Rest. You earned it.</li>
<li>Review what worked and what didn't for next time</li>
</ul>

<div class="callout"><em>Final Quest Complete:</em> You now have the complete system. Know your enemy. Study smart. Take powerful notes. Plan your days. Crush your exams. You're not just surviving college anymore — you're conquering it.</div>
    `,
    quiz: [
      {
        question: 'What should you do 3 days before an exam?',
        options: [
          'Start learning the material for the first time',
          'Relax and trust that you\'ll remember everything',
          'Map the battlefield — gather materials, create checklists, identify weak points',
          'Ask classmates for their notes'
        ],
        correct: 2,
        explanation: 'Three days before is the Setup Phase: gather all materials, create topic checklists, identify weak areas, and begin active review.'
      },
      {
        question: 'What time should you stop studying the night before an exam?',
        options: [
          'Midnight',
          '2 AM — cram as much as possible',
          '9 PM — your brain needs rest to consolidate',
          'You should study all night'
        ],
        correct: 2,
        explanation: 'Stop studying by 9 PM. Your brain consolidates memories during sleep. Cramming late creates confusion, not clarity.'
      },
      {
        question: 'On exam day, how long should your pre-exam review be?',
        options: [
          '2 hours of deep study',
          'A quick 15-minute review of summary sheets',
          'No review at all',
          '30 minutes of learning new concepts'
        ],
        correct: 1,
        explanation: 'On exam day, do a quick 15-minute review of your summary sheet. No deep studying or new material — just reinforce what you already know.'
      },
      {
        question: 'During the exam, what should you do when stuck on a question?',
        options: [
          'Spend as long as needed until you figure it out',
          'Leave it blank immediately',
          'Move on after 2 minutes and come back later',
          'Ask the person next to you'
        ],
        correct: 2,
        explanation: 'Don\'t spend more than 2 minutes stuck on one question. Move on to others, build momentum, and come back with fresh perspective.'
      },
      {
        question: 'What is the most important thing to do on exam morning?',
        options: [
          'Cram last-minute notes',
          'Skip breakfast to get there early',
          'Wake up early, eat breakfast, hydrate, and do a quick review',
          'Call in sick and skip the exam'
        ],
        correct: 2,
        explanation: 'Wake up early, eat a real breakfast, hydrate, and do a quick 15-minute review. Your body and brain need fuel to perform at their best.'
      }
    ]
  }
];
