/* ====== LIBRARY-DATA.JS — 10 Articles, 5 Categories, 3 Tiers ====== */

const LIBRARY_CATEGORIES = [
  { id: 'study', name: '\u2694\uFE0F Study Skills', articles: ['active-recall','exam-strategies'] },
  { id: 'finance', name: '\uD83D\uDCB0 Financial Skills', articles: ['financial-literacy','savings-challenge'] },
  { id: 'health', name: '\uD83D\uDCAA Physical Health', articles: ['gym-training','sleep-optimization'] },
  { id: 'mental', name: '\uD83E\uDDE0 Mental Strength', articles: ['mental-health','academic-pressure'] },
  { id: 'career', name: '\uD83D\uDE80 Career and Future', articles: ['time-management','good-habits'] },
];

const LIBRARY_COMING_SOON = {
  study: ['Group Study That Actually Works','Studying for Board Exams'],
  finance: ['Freelancing as a Student','Understanding Scholarships'],
  health: ['Desk Posture and Eye Strain','Studying While Fasting'],
  mental: ['How to Handle Failing a Subject','Loneliness in College'],
  career: ['LinkedIn for College Students','What to Do If Lost Career-wise'],
};

const LIBRARY_DATA = [
  {
    id: 'gym-training',
    title: 'Gym Training Basics for Students',
    subtitle: 'Build strength, boost brainpower',
    icon: '\uD83D\uDCAA',
    category: 'health',
    tier: 'tier2',
    xpReward: 25,
    isNew: false,
    dailyQuests: [
      { icon: '\u2694\uFE0F', text: 'Complete your workout \u2014 even 10 minutes counts' },
      { icon: '\uD83D\uDCA7', text: 'Drink your full water intake today' },
      { icon: '\uD83D\uDE34', text: 'Protect your 7-hour sleep tonight' },
      { icon: '\uD83D\uDD25', text: 'Show up \u2014 no skipping today' },
    ],
    content: `
<p>Your brain and body run on the same engine. When your body is weak, your brain suffers. When your body is strong, everything gets easier \u2014 focus, memory, mood, sleep.</p>
<p>This isn't about six-pack abs. This is about building a body that supports a brain under pressure.</p>

<h2>WHY EXERCISE MAKES YOU STUDY BETTER</h2>
<p>Exercise floods your brain with BDNF \u2014 a protein that literally grows new brain cells. It increases blood flow to the prefrontal cortex (your focus center). It reduces cortisol (your stress hormone). It improves sleep quality.</p>
<p>Students who exercise 3x per week score higher on exams. Not because they're smarter. Because their brain is better fueled.</p>

<h2>NO GYM? NO PROBLEM</h2>
<p>You don't need a membership. You need a floor and 20 minutes.</p>

<div class="visual-weekly-grid">
  <div class="vwg-day active">Mon<span>\uD83D\uDCAA Train</span></div>
  <div class="vwg-day rest">Tue<span>\u26A1 Walk</span></div>
  <div class="vwg-day active">Wed<span>\uD83D\uDCAA Train</span></div>
  <div class="vwg-day rest">Thu<span>\u26A1 Walk</span></div>
  <div class="vwg-day active">Fri<span>\uD83D\uDCAA Train</span></div>
  <div class="vwg-day light">Sat<span>\uD83C\uDFC3 Light</span></div>
  <div class="vwg-day off">Sun<span>\uD83D\uDE34 Rest</span></div>
</div>

<h2>THE STUDENT STARTER WORKOUT</h2>
<div class="visual-exercise-cards">
  <div class="vec-card"><span class="vec-name">Push-ups</span><span class="vec-reps">3x10</span></div>
  <div class="vec-card"><span class="vec-name">Squats</span><span class="vec-reps">3x15</span></div>
  <div class="vec-card"><span class="vec-name">Plank</span><span class="vec-reps">3x30s</span></div>
  <div class="vec-card"><span class="vec-name">Lunges</span><span class="vec-reps">3x10</span></div>
</div>
<p>Do this 3x per week. Add reps weekly. After 4 weeks, you'll feel it \u2014 sharper mornings, longer focus, better sleep.</p>

<h2>NUTRITION: THE BASICS</h2>
<ul><li><strong>Protein every meal.</strong> Eggs, chicken, fish, tofu.</li><li><strong>Water.</strong> 2 liters minimum.</li><li><strong>Cut junk food gradually.</strong> 80/20 rule.</li></ul>

<div class="callout"><strong>Quest Tip:</strong> Exercise is the only XP boost that works on your real-life stats \u2014 HP, Focus, Stamina, and Sleep Quality. Don't skip it.</div>
`
  },
  {
    id: 'financial-literacy',
    title: 'Financial Literacy for Beginners',
    subtitle: "Money skills they don't teach in school",
    icon: '\uD83D\uDCB0',
    category: 'finance',
    tier: 'tier2',
    xpReward: 25,
    isNew: false,
    dailyQuests: [
      { icon: '\uD83D\uDCB0', text: 'Track every peso you spend today' },
      { icon: '\uD83D\uDEAB', text: 'Skip one unnecessary purchase today' },
      { icon: '\uD83C\uDFAF', text: 'Review your budget for 5 minutes' },
      { icon: '\uD83D\uDCB5', text: 'Save at least \u20B120 today' },
    ],
    content: `
<p>Nobody teaches you this in school. How to save. How to budget. How to stop being broke by the 15th of the month. Financial literacy isn't about getting rich. It's about not being controlled by money.</p>

<h2>THE 50/30/20 RULE</h2>
<div class="visual-budget-wheel">
  <div class="vbw-ring"><div class="vbw-segment needs">50%</div><div class="vbw-segment wants">30%</div><div class="vbw-segment savings">20%</div></div>
  <div class="vbw-legend-item"><span class="vbw-dot needs"></span> 50% Needs \u2014 Food, transport, school supplies</div>
  <div class="vbw-legend-item"><span class="vbw-dot wants"></span> 30% Wants \u2014 Milk tea, games, clothes</div>
  <div class="vbw-legend-item"><span class="vbw-dot savings"></span> 20% Savings \u2014 Emergency fund, goals</div>
</div>

<h2>THE 3-ENVELOPE SYSTEM</h2>
<p>Get 3 envelopes. Label them NEEDS, WANTS, SAVINGS. When your allowance comes in, divide it immediately. This forces you to think before spending.</p>

<h2>TRACKING YOUR MONEY</h2>
<p>For one week, write down every single peso you spend. You'll be shocked. That \u20B150 milk tea 3x a week? That's \u20B17,800 per year. You could buy a tablet with that.</p>
<div class="visual-bar-chart">
  <div class="vbc-bar" style="--bar-height:80px"><span class="vbc-value">35%</span><span class="vbc-label">Food</span></div>
  <div class="vbc-bar" style="--bar-height:50px"><span class="vbc-value">22%</span><span class="vbc-label">Transport</span></div>
  <div class="vbc-bar" style="--bar-height:60px"><span class="vbc-value">28%</span><span class="vbc-label">Wants</span></div>
  <div class="vbc-bar" style="--bar-height:30px"><span class="vbc-value">15%</span><span class="vbc-label">Saved</span></div>
</div>

<div class="callout"><strong>+XP Insight:</strong> Financial literacy at 19 is worth more than financial literacy at 30. Start now. Your future self will thank you.</div>
`
  },
  {
    id: 'mental-health',
    title: 'Mental Health Awareness for Students',
    subtitle: "Your invisible HP bar matters most",
    icon: '\uD83E\uDDE0',
    category: 'mental',
    tier: 'readonly',
    xpReward: 25,
    isNew: false,
    content: `
<p>Your mental health is your invisible HP bar. When it's full, you can take on quests, face challenges, and keep moving. When it's low, everything becomes harder \u2014 studying, socializing, even getting out of bed.</p>

<h2>SIGNS YOUR HP IS LOW</h2>
<div class="visual-comparison"><div class="visual-comparison-left"><div class="visual-comparison-header green">HEALTHY</div><ul><li>Motivated to study</li><li>Sleeping normally</li><li>Social and connected</li><li>Handling stress okay</li></ul></div><div class="visual-comparison-right"><div class="visual-comparison-header red">STRUGGLING</div><ul><li>Can't start anything</li><li>Sleeping too much/little</li><li>Withdrawing from friends</li><li>Constantly overwhelmed</li></ul></div></div>

<h2>THE 5-4-3-2-1 GROUNDING</h2>
<div class="visual-5senses"><div class="v5s-row"><span class="v5s-num">5</span> things you can SEE</div><div class="v5s-row"><span class="v5s-num">4</span> things you can TOUCH</div><div class="v5s-row"><span class="v5s-num">3</span> things you can HEAR</div><div class="v5s-row"><span class="v5s-num">2</span> things you can SMELL</div><div class="v5s-row"><span class="v5s-num">1</span> thing you can TASTE</div></div>

<h2>BOX BREATHING</h2>
<div class="visual-breathing"><div class="vb-box"><span class="vb-side top">INHALE 4s</span><span class="vb-side right">HOLD 4s</span><span class="vb-side bottom">EXHALE 4s</span><span class="vb-side left">HOLD 4s</span></div></div>
<p>Four seconds in. Four seconds hold. Four seconds out. Four seconds hold. Repeat 4 times. This activates your parasympathetic nervous system and physically calms your body down.</p>

<h2>WHEN TO ASK FOR HELP</h2>
<p>If your HP has been low for more than 2 weeks straight \u2014 talk to someone. A friend. A guidance counselor. A hotline. Asking for help isn't weakness. It's intelligence.</p>

<div class="callout"><strong>System Note:</strong> Mental health isn't a side quest. It's your main stat. Everything else depends on it.</div>
`
  },
  {
    id: 'time-management',
    title: 'Time Management That Actually Works',
    subtitle: 'Stop wasting time. Start owning it.',
    icon: '\u23F0',
    category: 'career',
    tier: 'readonly',
    xpReward: 25,
    isNew: false,
    content: `
<p>You don't have a time problem. You have a priority problem. Every student gets the same 24 hours. The difference is how you spend them.</p>

<h2>THE EISENHOWER MATRIX</h2>
<div class="visual-matrix"><div class="vm-cell urgent-important"><div class="vm-label">DO FIRST</div><div class="vm-desc">Due tomorrow, exams, deadlines</div></div><div class="vm-cell not-urgent-important"><div class="vm-label">SCHEDULE</div><div class="vm-desc">Studying, exercise, projects</div></div><div class="vm-cell urgent-not-important"><div class="vm-label">DELEGATE</div><div class="vm-desc">Messages, group chat tasks</div></div><div class="vm-cell not-urgent-not-important"><div class="vm-label">ELIMINATE</div><div class="vm-desc">Doom scrolling, random YouTube</div></div></div>

<h2>TIME BLOCKING</h2>
<p>Don't use a to-do list. Use a schedule. Block your day into chunks:</p>
<div class="visual-time-blocks"><div class="vtb-block study">6:00 - 8:00 AM <span>Deep Study</span></div><div class="vtb-block class">8:00 - 12:00 PM <span>Classes</span></div><div class="vtb-block break">12:00 - 1:00 PM <span>Lunch + Rest</span></div><div class="vtb-block study">1:00 - 3:00 PM <span>Study Block 2</span></div><div class="vtb-block exercise">3:00 - 4:00 PM <span>Exercise</span></div><div class="vtb-block free">4:00 - 6:00 PM <span>Free Time</span></div><div class="vtb-block review">6:00 - 7:00 PM <span>Review</span></div></div>

<h2>THE 2-MINUTE RULE</h2>
<p>If a task takes less than 2 minutes \u2014 do it now. Reply to that email. Submit that form. Wash that dish. Small tasks pile up and become mental weight.</p>

<div class="callout"><strong>Quest Tip:</strong> You don't need to manage all 24 hours. Just protect 3 deep focus hours per day. That alone will change your grades.</div>
`
  },
  {
    id: 'good-habits',
    title: 'Building Good Habits',
    subtitle: 'The system behind every successful student',
    icon: '\uD83D\uDD25',
    category: 'career',
    tier: 'readonly',
    xpReward: 25,
    isNew: false,
    content: `
<p>Motivation fades. Habits don't. The students who succeed aren't the most talented \u2014 they're the most consistent. This article shows you how to build habits that stick.</p>

<h2>THE HABIT LOOP</h2>
<div class="visual-habit-loop"><div class="vhl-node cue">\uD83D\uDD14 CUE<span>Trigger</span></div><span class="vhl-arrow">\u2192</span><div class="vhl-node routine">\u2699\uFE0F ROUTINE<span>Action</span></div><span class="vhl-arrow">\u2192</span><div class="vhl-node reward">\uD83C\uDFC6 REWARD<span>Payoff</span></div></div>
<p>Every habit follows this loop. Cue triggers the routine. Routine earns the reward. Reward reinforces the cue. Change the routine \u2014 keep the cue and reward.</p>

<h2>HABIT STACKING</h2>
<p>Attach new habits to existing ones:</p>
<div class="visual-habit-stack"><div class="vhs-block">\u2615 After coffee</div><span class="vhs-plus">+</span><div class="vhs-block new">\uD83D\uDCDD Review notes</div></div>
<div class="visual-habit-stack"><div class="vhs-block">\uD83C\uDF73 After breakfast</div><span class="vhs-plus">+</span><div class="vhs-block new">\uD83D\uDCCB Plan afternoon</div></div>

<div class="callout"><strong>+XP Insight:</strong> 1% better every day = 37x better in one year. Habits compound. The quest isn't to change everything overnight \u2014 it's to change one thing today.</div>
`
  },
  {
    id: 'sleep-optimization',
    title: 'Sleep Optimization for Students',
    subtitle: 'Your #1 study tool is your pillow',
    icon: '\uD83D\uDE34',
    category: 'health',
    tier: 'readonly',
    xpReward: 25,
    isNew: true,
    content: `
<p>Sleep is not a reward for finishing your work. Sleep IS the work. Your brain consolidates memory while you sleep. Skip it and everything falls apart.</p>
<h2>WHAT HAPPENS DURING SLEEP</h2>
<p>Your brain replays what you studied and moves it to long-term memory. Eight hours study + 4 hours sleep = less retained than 4 hours study + 8 hours sleep.</p>
<div class="visual-comparison"><div class="visual-comparison-left"><div class="visual-comparison-header green">8 HOURS SLEEP</div><ul><li>\uD83E\uDDE0 Sharp focus</li><li>\uD83D\uDCDA Strong memory</li><li>\uD83D\uDE0A Stable mood</li><li>\u26A1 Full energy</li></ul></div><div class="visual-comparison-right"><div class="visual-comparison-header red">4 HOURS SLEEP</div><ul><li>\uD83C\uDF2B\uFE0F Brain fog</li><li>\uD83D\uDCC9 Poor recall</li><li>\uD83D\uDE24 Irritable</li><li>\u2615 Caffeine dependent</li></ul></div></div>
<h2>YOUR SLEEP PROTOCOL</h2>
<ul><li><strong>Same wake time every day.</strong> Even weekends.</li><li><strong>Phone away 30 min before bed.</strong></li><li><strong>No caffeine after 2 PM.</strong></li><li><strong>Target: 10 PM to 6 AM.</strong></li></ul>
<h2>THE 20-MINUTE POWER NAP</h2>
<p>Set an alarm. Don't go over 30 minutes. Twenty minutes. Sharp. Like a weapon reload.</p>
<div class="callout"><strong>Quest Tip:</strong> Tonight, set your alarm for the same time you'll wake up tomorrow. Put your phone across the room.</div>
`
  },
  {
    id: 'academic-pressure',
    title: 'Dealing With Academic Pressure',
    subtitle: "It's real \u2014 and you're not weak for feeling it",
    icon: '\uD83D\uDEE1\uFE0F',
    category: 'mental',
    tier: 'tier3',
    xpReward: 25,
    isNew: true,
    content: `
<p>Academic pressure is real. It's the weight of expectations \u2014 from your family, your professors, your barkada, and yourself.</p>
<h2>HEALTHY VS. TOXIC PRESSURE</h2>
<div class="visual-pressure-gauge"><div class="vpg-bar"><div class="vpg-zone green">Healthy<span>Motivates you</span></div><div class="vpg-zone yellow">Warning<span>Anxiety building</span></div><div class="vpg-zone red">Toxic<span>Shutting down</span></div></div></div>
<p><strong>Healthy pressure</strong> pushes you to prepare. <strong>Toxic pressure</strong> paralyzes you.</p>
<h2>THE FILIPINO PRESSURE TRAP</h2>
<p>"Honor ng pamilya." "Wag kang magpapahiya." Your degree isn't just for you \u2014 it's for your parents, your lola, your entire family. Here's the truth: your family wants you to succeed, but they also want you to survive.</p>
<h2>REFRAMING FAILURE</h2>
<div class="visual-comparison"><div class="visual-comparison-left"><div class="visual-comparison-header red">FIXED VIEW</div><ul><li>"I failed. I am a failure."</li><li>"I'm not smart enough."</li></ul></div><div class="visual-comparison-right"><div class="visual-comparison-header green">REFRAMED VIEW</div><ul><li>"I failed this. I learn from this."</li><li>"I haven't found the method yet."</li></ul></div></div>
<h2>BUILDING YOUR INNER CIRCLE</h2>
<p>You need at least one person you can talk to when pressure builds. Isolation makes pressure worse. Connection makes it survivable.</p>
<div class="callout"><strong>Player Note:</strong> Every boss fight allows party members. Don't solo this if you don't have to.</div>
<p class="scholar-quest-cta">\uD83D\uDCDA Scholar Quest Available</p>
`
  },
  {
    id: 'active-recall',
    title: 'Active Recall Deep Dive',
    subtitle: 'The most powerful study weapon \u2014 mastered',
    icon: '\uD83E\uDDE0',
    category: 'study',
    tier: 'tier2+tier3',
    xpReward: 25,
    isNew: true,
    dailyQuests: [
      { icon: '\u2694\uFE0F', text: 'Do a 15-minute blank page recall session' },
      { icon: '\uD83D\uDCDD', text: 'Convert one set of notes into questions' },
      { icon: '\uD83E\uDDE0', text: 'Teach one topic out loud to yourself' },
      { icon: '\uD83C\uDFAF', text: 'Identify and re-study your biggest gap today' },
    ],
    content: `
<p>Active Recall is the single most powerful study technique. Over 100 studies confirm it. Yet almost no student uses it. Because it's uncomfortable.</p>
<h2>WHY RETRIEVAL BEATS RE-READING</h2>
<p>Re-reading = recognition. Active Recall = retrieval. That retrieval effort builds strong neural pathways. No effort = no learning.</p>
<h2>5 WAYS TO PRACTICE</h2>
<div class="visual-method-cards"><div class="vmc-card"><span class="vmc-icon">\uD83D\uDCC4</span><span class="vmc-name">Blank Page</span><span class="vmc-desc">Write everything you remember</span></div><div class="vmc-card"><span class="vmc-icon">\uD83C\uDCCF</span><span class="vmc-name">Flashcards</span><span class="vmc-desc">Question front, answer back</span></div><div class="vmc-card"><span class="vmc-icon">\uD83D\uDCDD</span><span class="vmc-name">Question Notes</span><span class="vmc-desc">Convert notes into questions</span></div><div class="vmc-card"><span class="vmc-icon">\uD83D\uDDE3\uFE0F</span><span class="vmc-name">Teach It Back</span><span class="vmc-desc">Explain to imaginary student</span></div><div class="vmc-card"><span class="vmc-icon">\u270D\uFE0F</span><span class="vmc-name">Practice Tests</span><span class="vmc-desc">Past exams, no peeking</span></div></div>
<h2>THE 15-MINUTE DAILY SESSION</h2>
<div class="visual-session-timer"><div class="vst-block recall">5 min \u2014 blank page recall</div><div class="vst-block check">5 min \u2014 check your gaps</div><div class="vst-block restudy">5 min \u2014 re-study the gaps</div></div>
<p>Fifteen minutes. Every day. On your hardest subject.</p>
<div class="callout"><strong>System Warning:</strong> If studying feels easy, you're not learning. That discomfort is your neural pathways getting stronger.</div>
<p class="scholar-quest-cta">\uD83D\uDCDA Scholar Quest Available</p>
`
  },
  {
    id: 'exam-strategies',
    title: 'Exam Strategies by Subject Type',
    subtitle: "One strategy doesn't fit all subjects",
    icon: '\uD83D\uDCDA',
    category: 'study',
    tier: 'tier2+tier3',
    xpReward: 25,
    isNew: true,
    dailyQuests: [
      { icon: '\uD83D\uDCDA', text: 'Complete one timed practice problem set' },
      { icon: '\uD83D\uDDC2\uFE0F', text: 'Review only your weak areas today' },
      { icon: '\uD83E\uDDE0', text: 'Create one formula sheet or argument map' },
      { icon: '\uD83D\uDE34', text: 'Protect your sleep \u2014 no cramming past midnight' },
    ],
    content: `
<p>The biggest mistake: studying every subject the same way. Each type demands a different strategy.</p>
<h2>MATCH YOUR SUBJECT TYPE</h2>
<div class="visual-subject-cards"><div class="vsc-card blue"><div class="vsc-type">\uD83D\uDD22 Math / Science</div><ul><li>Practice problems over re-reading</li><li>Hand-made formula sheets</li><li>Timed problem sets</li></ul></div><div class="vsc-card purple"><div class="vsc-type">\uD83D\uDCDD Essay / Social Science</div><ul><li>Argument mapping</li><li>Key theorist flashcards</li><li>Past paper practice</li></ul></div><div class="vsc-card gold"><div class="vsc-type">\uD83D\uDCD6 Memorization Heavy</div><ul><li>Spaced repetition</li><li>Mnemonics and acronyms</li><li>Group recitation</li></ul></div></div>
<h2>THE 3-DAY EXAM SYSTEM</h2>
<div class="visual-countdown"><div class="vcd-day d3"><span class="vcd-num">DAY 3</span><span class="vcd-task">Full review \u2014 cover everything</span></div><div class="vcd-connector"></div><div class="vcd-day d2"><span class="vcd-num">DAY 2</span><span class="vcd-task">Weak areas only</span></div><div class="vcd-connector"></div><div class="vcd-day d1"><span class="vcd-num">DAY 1</span><span class="vcd-task">Light review then rest</span></div><div class="vcd-connector"></div><div class="vcd-day exam"><span class="vcd-num">EXAM</span><span class="vcd-task">Rested and confident</span></div></div>
<div class="callout"><strong>Quest Tip:</strong> Before your next exam, write a 3-day battle plan. You'll be shocked how much calmer you feel.</div>
<p class="scholar-quest-cta">\uD83D\uDCDA Scholar Quest Available</p>
`
  },
  {
    id: 'savings-challenge',
    title: 'The \u20B120 a Day Savings Challenge',
    subtitle: 'Your first step to financial freedom',
    icon: '\uD83C\uDFE6',
    category: 'finance',
    tier: 'readonly',
    xpReward: 25,
    isNew: true,
    content: `
<p>This is the companion to Financial Literacy. That article taught theory. This one gives you the system.</p>
<h2>THE RULES</h2>
<p>Save \u20B120 every day. No exceptions. Put it somewhere you can't easily touch.</p>
<h2>THE MATH</h2>
<div class="visual-savings-grid"><div class="vsg-row"><span class="vsg-period">Week 1</span><span class="vsg-amount">\u20B1140</span></div><div class="vsg-row"><span class="vsg-period">Month 1</span><span class="vsg-amount">\u20B1600</span></div><div class="vsg-row"><span class="vsg-period">6 Months</span><span class="vsg-amount">\u20B13,600</span></div><div class="vsg-row highlight"><span class="vsg-period">1 Year</span><span class="vsg-amount">\u20B17,200</span></div></div>
<p>\u20B17,200 from twenty pesos a day. An emergency fund. Freedom from utang.</p>
<h2>WHEN IT GETS HARD</h2>
<p>On days when \u20B120 feels impossible, save \u20B15 or \u20B11. The amount doesn't matter \u2014 the habit does.</p>
<div class="callout"><strong>+XP Insight:</strong> Wealth isn't built in big moments. It's built in \u20B120 decisions. Start today.</div>
`
  },
];
