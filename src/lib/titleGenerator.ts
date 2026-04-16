const templates: Record<string, string[]> = {
  Education: [
    "{topic} Explained in {n} Minutes — You'll Finally Get It",
    "{n} {topic} Mistakes That Are Holding You Back",
    "I Studied {topic} for {n} Hours — Here's What I Learned",
    "The Ultimate {topic} Guide for Beginners ({year})",
    "Why Nobody Teaches {topic} Like This",
    "{topic}: {n} Things I Wish I Knew Sooner",
    "How to Master {topic} Without a Degree",
    "Stop Learning {topic} the Wrong Way — Do THIS Instead",
    "{n} Mind-Blowing {topic} Facts You Never Knew",
    "The {topic} Cheat Sheet Every Student Needs",
    "How {topic} Actually Works (Simple Explanation)",
    "{topic} 101: Everything You Need to Know in {n} Minutes",
  ],
  Tech: [
    "{topic} in {year} — Is It Still Worth It?",
    "I Built a {topic} Project in {n} Hours (Here's How)",
    "{n} {topic} Tools That Will Blow Your Mind",
    "Why Every Developer Needs to Learn {topic} NOW",
    "{topic} vs Everything Else — The Honest Truth",
    "The Future of {topic} Is Here (And It's Insane)",
    "{n} {topic} Hacks That Save Me Hours Every Week",
    "I Tried {topic} for 30 Days — Was It Worth It?",
    "Stop Ignoring {topic} — Here's Why It Matters",
    "{topic}: The Complete Beginner's Guide ({year})",
    "How {topic} Is Changing Everything in {year}",
    "The {n} Best {topic} Resources You're Missing",
  ],
  Vlog: [
    "A Day in My Life: {topic} Edition",
    "I Tried {topic} for a Week — Here's What Happened",
    "{topic} Changed My Life (Not Clickbait)",
    "The Truth About {topic} Nobody Talks About",
    "My Honest {topic} Experience — {n} Months Later",
    "I Can't Believe This Happened During {topic}",
    "{topic} Vlog: You Won't Believe What Happened Next",
    "Why I Quit Everything for {topic}",
    "{n} Things That Surprised Me About {topic}",
    "My {topic} Journey — From Zero to Here",
    "Reacting to My {topic} Experience",
    "How {topic} Completely Transformed My Routine",
  ],
  Finance: [
    "How to Make Money with {topic} in {year}",
    "{topic}: {n} Wealth-Building Secrets the Rich Won't Tell You",
    "I Made ${n}K with {topic} — Here's My Strategy",
    "The {topic} Mistake That's Costing You Thousands",
    "{n} {topic} Rules That Changed My Financial Life",
    "Why {topic} Is the Best Investment Right Now",
    "{topic} for Beginners: Start with Just $100",
    "The Hidden Truth About {topic} Nobody Mentions",
    "How I Retired Early Using {topic}",
    "{topic} Crash Course: {n} Minutes to Financial Freedom",
    "Stop Losing Money — {n} {topic} Tips That Actually Work",
    "{topic} in {year}: What Smart Investors Are Doing",
  ],
  Fitness: [
    "{n}-Minute {topic} Workout That Actually Works",
    "I Did {topic} Every Day for 30 Days — The Results Shocked Me",
    "The Best {topic} Routine for Beginners ({year})",
    "{n} {topic} Mistakes You're Probably Making",
    "How {topic} Transformed My Body in {n} Weeks",
    "The Only {topic} Guide You'll Ever Need",
    "{topic} vs {topic}: Which Burns More Fat?",
    "My {topic} Transformation — Before & After",
    "Why {topic} Is the #1 Way to Get Fit in {year}",
    "{n} {topic} Tips From a Personal Trainer",
    "The Science Behind {topic} (Why It Works So Well)",
    "Full {topic} Workout — No Equipment Needed",
  ],
  Gaming: [
    "{n} {topic} Tips That Will Make You a Pro Overnight",
    "I Played {topic} for {n} Hours Straight — Here's What Happened",
    "{topic} Is BROKEN — And Here's Why",
    "The Ultimate {topic} Strategy Guide ({year})",
    "Why {topic} Is the Best Game of {year}",
    "{n} {topic} Secrets the Devs Don't Want You to Know",
    "{topic}: Noob vs Pro vs Hacker",
    "I Went From Bronze to Diamond in {topic} — My Story",
    "The Most INSANE {topic} Clutch You'll Ever See",
    "{topic} Tips: {n} Things I Wish I Knew Before Playing",
    "Is {topic} Pay to Win? The Honest Answer",
    "Ranking Every {topic} Update from Worst to Best",
  ],
};

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateTitles(topic: string, category: string): string[] {
  const year = new Date().getFullYear();
  const pool = templates[category] || templates.Education;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 10);

  return selected.map((t) =>
    t
      .replace(/\{topic\}/g, topic.trim())
      .replace(/\{year\}/g, String(year))
      .replace(/\{n\}/g, String(pick([3, 5, 7, 10, 12, 15, 20, 30])))
  );
}
