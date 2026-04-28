/* ====== FOUNDER.JS — Founder story page renderer ====== */

const Founder = (() => {
  function render() {
    const container = document.getElementById('founder-content');
    if (!container) return;

    container.innerHTML = `
<p>I never thought I'd be building something like this.</p>
<p>Four years ago, I was just another Engineering student who thought college would figure itself out. Spoiler: it didn't.</p>

<h2>THE BEGINNING</h2>
<p>I came into college with zero systems. No study habits. No time management. No discipline. Just vibes and the belief that I was smart enough to wing it.</p>
<p>Freshman year went by in a blur. I passed. Barely. But I told myself it was fine. "I'll do better next semester." Sound familiar?</p>

<h2>THE SPIRAL</h2>
<p>Second year hit different. The subjects got harder. The freedom got sweeter. And my habits got worse.</p>
<p>My daily schedule looked like this:</p>
<ul>
<li>Wake up late. Skip morning class.</li>
<li>Go to the internet cafe with friends. "Just one game."</li>
<li>Three games later, it's 5 PM.</li>
<li>Tell myself I'll study tonight.</li>
<li>Watch videos until 2 AM instead.</li>
<li>Repeat.</li>
</ul>
<p>I wasn't failing dramatically. I was failing slowly. The kind of failing where you don't notice until it's too late.</p>

<div class="founder-quote">"Ang hirap pala pag ikaw na lang yung naiwan."</div>

<h2>THE WAKE-UP CALL</h2>
<p>Third year. Then fourth year. I watched my batchmates walk across the graduation stage. People I used to eat lunch with. People I studied with (when I actually studied). People who started the journey with me.</p>
<p>They were moving on. Getting jobs. Starting their lives. And I was still in the same classroom, surrounded by students younger than me, pretending I was okay.</p>
<p>I wasn't okay.</p>
<p>The shame was real. My parents never said it, but I could feel their worry. Every "Kailan ka grumagraduate?" from relatives hit like a punch. Every Facebook post from a batchmate's new job was a reminder of how far behind I was.</p>

<h2>THE TURNING POINT</h2>
<p>One night, alone in my dorm room after another wasted day, something clicked. Not motivation — that's temporary. Something deeper. Anger. Not at anyone else. At myself.</p>
<p>I was angry at the version of me that chose comfort every single day. The version that said "later" a thousand times. The version that played games while my future burned.</p>
<p>I opened my laptop and started searching: "How to study effectively." "How to stop procrastinating." "How to discipline yourself." I read everything. Books, articles, research papers, Reddit threads, YouTube videos.</p>
<p>And I found the tools. Active Recall. Spaced Repetition. The Pomodoro Technique. Time blocking. Habit loops. All the things nobody taught me in school. All the things that actually worked.</p>

<h2>THE REBUILD</h2>
<p>I didn't transform overnight. That's a lie people tell on social media. It was slow. Messy. I failed a lot of mornings. Skipped a lot of plans. But I kept showing up. Not perfectly. Just consistently.</p>
<p>I started treating every day like a quest. Every study session like a mission. Every exam like a boss fight. The gaming language I wasted years on? I turned it into my weapon.</p>
<p>And slowly — very slowly — things changed. My grades improved. My confidence grew. My parents' worry turned into surprise, then pride.</p>

<h2>WHY COLLEGEQUEST EXISTS</h2>
<p>I built CollegeQuest because I wish something like this existed when I was at my lowest. Not another boring study app. Not another lecture about "just work hard." Something that speaks the language of students who grew up on games, anime, and manhwa. Something that turns the overwhelming college experience into a quest you can actually win.</p>
<p>If you're reading this and you see yourself in my story — good. That means you're already ahead of where I was. I didn't look for help until year four. You're looking now.</p>

<div class="founder-quote">"You don't have to be great to start. But you have to start to be great."</div>

<h2>THIS IS YOUR QUEST</h2>
<p>CollegeQuest isn't magic. It's a system. It works if you use it. Every quest, every daily log, every chapter in the ebook — they're all weapons I wish I had.</p>
<p>You're not alone in this. Every student who opens this app is fighting the same boss. And now you have the tools to win.</p>
<p>Level up. For real this time.</p>
<p style="margin-top: 32px; color: var(--accent-purple); font-weight: 700;">— The Founder</p>
<p style="color: var(--text-muted); font-size: 0.8rem;">CollegeQuest V1.0 • Built with purpose</p>
    `;
  }

  return { render };
})();
