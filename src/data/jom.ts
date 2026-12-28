import type { CaseStudy } from '../types';

/**
 * Every number and claim here comes from the Jom repository on 28 Dec 2026:
 * docs/adr (decisions), docs/devlog (what happened) and docs/uat (testing).
 * Screens show sample trips, never a tester's.
 */
const img = (name: string) => `/work/jom/${name}.webp`;
const REPO = 'https://github.com/kahwaichew/jom';
const adr = (file: string) => `${REPO}/blob/main/docs/adr/${file}.md`;

export const JOM: CaseStudy = {
  slug: 'jom',
  title: 'Jom',
  tagline:
    'A travel planner for people who plan their own trips. An AI agent builds a day-by-day plan from real places, and code checks it against opening hours and travel times before anyone sees it.',
  platform: 'Web & Mobile',
  role: 'Product owner and designer: product direction, design decisions and acceptance testing. Code written with Claude Code.',
  timeline: '12 to 28 December 2026, five phases',
  tools: ['Next.js', 'TypeScript', 'Supabase', 'Claude API', 'Inngest', 'Figma', 'Claude Code'],
  tags: ['Agentic AI', 'Full stack', 'Product design', 'PWA', 'UAT'],
  accent: '#4D7C0F',
  repoUrl: REPO,
  appUrl: 'https://jom.global',
  cover: { src: img('cover'), alt: 'Jom trip outline, day plan and group poll on three phones, on the lime brand colour' },
  sections: [
    {
      id: 'overview',
      kind: 'insights',
      phase: 'discover',
      title: 'Overview',
      body: [
        '“Jom” is Malay for “let’s go”. You tell it where, when and how you like to travel, or paste the rough plan you already have. It returns a plan with sights, meals, travel times and an area to stay, which your group can then discuss, change, pay for and take along as a PDF guide.',
        'I took it from an idea to a working product with real testers in 17 days. The app is online to try, but it hasn’t had a public launch. I closed the first test round as a record of the process, and planning the running costs comes before any launch.',
      ],
      items: [
        { label: 'pull requests merged', value: '81' },
        { label: 'architecture decisions written down', value: '41' },
        { label: 'automated tests passing', value: '430' },
      ],
    },
    {
      id: 'problem',
      kind: 'text',
      phase: 'discover',
      title: 'The problem',
      body: [
        'Independent travellers collect ideas on RedNote and Instagram, then do the hard part by hand: which places are near each other, what is open that day, how long the ride really takes, and where to eat on the way.',
        'Asking an AI chatbot gives a nice-looking answer quickly, but it works from memory. It can send you to a museum on the day it closes, or call an hour’s drive 15 minutes. For a travel plan, being plausible isn’t enough.',
      ],
    },
    {
      id: 'role',
      kind: 'steps',
      phase: 'define',
      title: 'How I worked with AI',
      body: [
        'Claude Code wrote the code and I ran the product. The work moved in small pull requests, and the reason behind each big choice was written down so it could be questioned later.',
      ],
      steps: [
        { title: 'I set the direction', detail: 'What Jom is, who it is for, the order of the five phases, and a monthly budget of US$20.' },
        { title: 'I chose the design', detail: 'I drew the logo, and chose the slogan, colours and screens from drafts made with Claude.' },
        { title: 'I overruled the AI', detail: 'I rejected guest accounts, dropped a planner that let code make the decisions, and removed a privacy filter that hid real homestays.' },
        { title: 'I tested with people', detail: 'I tried it on my own trips, ran the test round with four testers, and decided what to fix and what to leave.' },
      ],
    },
    {
      id: 'principles',
      kind: 'steps',
      phase: 'define',
      title: 'Rules the product had to follow',
      steps: [
        { title: 'Real places only', detail: 'The AI may suggest a place, but it has to be found on a map before it goes in a plan.' },
        { title: 'Ask before spending', detail: 'Every plan or AI edit shows what it will use and waits for a tap. If it fails, the credit comes back.' },
        { title: 'The right map for the country', detail: 'Google by default, Amap for mainland China, NAVER for South Korea.' },
        { title: 'The traveller stays in charge', detail: 'An AI edit is always a preview, with Apply, Discard and a free Undo.' },
      ],
    },
    {
      id: 'wireframes',
      kind: 'gallery',
      layout: 'mobile',
      screenRatio: 280 / 540,
      phase: 'ideate',
      title: 'Wireframes',
      body: [
        'The design started in greyscale to settle the structure: five main tabs, and five tabs inside a trip. One early decision shaped the rest. Voting got no screen of its own. Polls live in the group chat, where the discussion already happens.',
      ],
      images: [
        { src: img('wire-plan'), alt: 'Wireframe of a day plan with stops, travel time and a stay suggestion', caption: 'Plan: stops, travel time and where to stay' },
        { src: img('wire-import'), alt: 'Wireframe for checking the places found in a RedNote post', caption: 'Import: check what was found before saving' },
        { src: img('wire-chat'), alt: 'Wireframe of the group chat with a poll about dinner', caption: 'Chat: the poll sits in the conversation' },
      ],
    },
    {
      id: 'design-system',
      kind: 'palette',
      phase: 'design',
      title: 'Visual language',
      body: [
        'The first palettes were built around teal, which I found boring. I asked for something livelier, and we settled on lime with a deep forest green. Lime is unreadable as text on white (1.3:1), so it is kept for buttons and large areas, with forest text on top (9.7:1). Links use a darker lime that passes at 5:1.',
        'Place names appear in English and the local script, so the type had to cover both.',
      ],
      colors: [
        { name: 'Lime', hex: '#C6F432' },
        { name: 'Forest', hex: '#0E3B2E' },
        { name: 'Coral', hex: '#FF6B5B' },
        { name: 'Lime text', hex: '#4D7C0F' },
        { name: 'Mist', hex: '#F7FAEF' },
      ],
      fonts: ['Plus Jakarta Sans', 'Noto Sans SC'],
    },
    {
      id: 'hifi',
      kind: 'gallery',
      layout: 'mobile',
      screenRatio: 320 / 680,
      phase: 'design',
      title: 'High-fidelity designs',
      body: ['I approved 14 screens before any interface was built. These are the designs. The finished app is further down.'],
      images: [
        { src: img('hifi-plan'), alt: 'Design of the day plan screen in lime and forest', caption: 'Plan' },
        { src: img('hifi-import'), alt: 'Design of the screen for reviewing places found in a post', caption: 'Import review' },
        { src: img('hifi-chat'), alt: 'Design of the group chat with a dinner poll', caption: 'Group chat' },
      ],
    },
    {
      id: 'planner',
      kind: 'versions',
      phase: 'build',
      title: 'Four versions of the planner',
      body: ['The planner is the heart of Jom, and the first three versions weren’t good enough. Each one moved the line between what the AI decides and what code decides.'],
      versions: [
        {
          when: '12 December',
          title: 'Code plans, AI writes the words',
          detail: 'Code picked places, grouped them by area and set the times. A small model wrote one note per stop. It was cheap and easy to test.',
          outcome: 'The plans weren’t good. One of them put dinner at a ferry jetty.',
        },
        {
          when: '13 December',
          title: 'AI picks the places, code builds the days',
          detail: 'The AI listed each city’s famous spots and the map confirmed they exist. Code still did the routing and timing.',
          outcome: 'A hilltop resort that takes a full day got one hour, because code gave every sight the same length.',
        },
        {
          when: '13 December',
          title: 'AI plans the whole trip in one go',
          detail: 'I described how I plan a trip myself, and that became the AI’s instructions. Code only gathered real places and checked they exist.',
          outcome: 'The plans read like a guide’s, but the AI answered once and could not notice its own mistakes.',
        },
        {
          when: '21 December',
          title: 'An agent that checks its own work',
          detail: 'The AI now looks up what it is unsure of, submits a plan, hears which facts are wrong, and fixes them until the plan passes.',
          outcome: 'The testers’ final ratings are for this version.',
        },
      ],
      links: [
        { label: 'Decision: Claude plans the whole trip', url: adr('0013-claude-plans-the-trip') },
        { label: 'Decision: the planning agent', url: adr('0021-planning-agent') },
      ],
    },
    {
      id: 'agent',
      kind: 'agent',
      phase: 'build',
      title: 'How the planning agent works',
      body: [
        'Claude makes every planning decision. Plain code holds it to facts. The checker’s first version also blocked plans on matters of taste, such as “use a taxi here”. I didn’t want code steering the plan again, so now only facts can block. Everything else is a hint the AI may ignore.',
        'Each AI turn is saved as its own step, so a crash carries on from the last finished turn instead of paying for the work twice.',
      ],
      limits: [
        { label: 'AI turns at most', value: '10' },
        { label: 'checks at most', value: '4' },
        { label: 'spending cap per plan', value: 'US$0.25' },
        { label: 'estimated for a typical 3-day plan', value: 'US$0.10–0.16' },
      ],
      tools: [
        { name: 'search_places', detail: 'Find more real places on the map' },
        { name: 'get_opening_hours', detail: 'Check hours on the days of this trip' },
        { name: 'get_travel_times', detail: 'Compare how long it takes to get between places' },
        { name: 'submit_plan', detail: 'Hand in the whole plan and get back what is wrong' },
        { name: 'revise_days', detail: 'Replace only the days that need fixing' },
      ],
      blocks: [
        'A stop outside its listed opening hours',
        'Two stops that overlap',
        'Travel faster than physically possible',
        'A stop during a booked train or flight',
        'A night with nowhere to stay',
      ],
      hints: [
        'More sights than the chosen pace usually has',
        'An expensive meal on a low budget',
        'Public transport where it is known to be poor',
        'A tight gap before a train',
        'A saved place left out',
      ],
      links: [{ label: 'The checker’s code', url: `${REPO}/blob/main/src/lib/planner/agent/check-plan.ts` }],
    },
    {
      id: 'architecture',
      kind: 'stack',
      phase: 'build',
      title: 'Architecture',
      body: [
        'One Next.js app, split into modules with clear edges, because one person has to be able to run it. Maps, AI, storage and background jobs each sit behind an interface, so a provider can change without touching the rest.',
        'Access rules live in the database itself. Automated tests run them on a real Postgres for every pull request, so a mistake in the app’s code isn’t enough to open someone else’s trip.',
      ],
      layers: [
        { layer: 'App', parts: [{ name: 'Next.js 16 and React 19' }, { name: 'TypeScript' }, { name: 'Tailwind CSS 4' }, { name: 'PWA', note: 'installs, works offline' }, { name: 'MapLibre', note: 'maps' }] },
        { layer: 'AI', parts: [{ name: 'Claude Sonnet 5.5', note: 'planning agent and edits' }, { name: 'Claude Haiku 5.5', note: 'posts, receipts and guide text' }, { name: 'Zod', note: 'checks AI answers' }] },
        { layer: 'Data', parts: [{ name: 'Supabase Postgres', note: 'row-level security' }, { name: 'Auth', note: 'Google and email link' }, { name: 'Realtime', note: 'chat and polls' }] },
        { layer: 'Services', parts: [{ name: 'Google Maps' }, { name: 'Amap' }, { name: 'NAVER' }, { name: 'Wikimedia', note: 'free photos' }] },
        { layer: 'Operations', parts: [{ name: 'Vercel' }, { name: 'Inngest', note: 'durable jobs' }, { name: 'Sentry' }, { name: 'GitHub Actions', note: 'code and database tests' }] },
      ],
      links: [{ label: 'Architecture notes', url: `${REPO}/blob/main/docs/architecture.md` }],
    },
    {
      id: 'problems',
      kind: 'findings',
      phase: 'build',
      title: 'Problems worth telling',
      findings: [
        {
          title: 'A plan that loaded for 13 hours',
          problem: 'A tester’s trip was still “planning” the next day, and no error had been logged.',
          cause: 'The job service had never been connected to the live app, so the job never started. A job that never runs can’t report its own failure.',
          fix: 'Jobs now report progress and have time limits. If one goes silent, the trip is marked failed when next opened, and the credit is returned.',
        },
        {
          title: 'The agent refused to continue',
          problem: 'Trips with booked hotels failed on the second AI turn.',
          cause: 'The job service returned saved data with its fields in a different order. Claude needs the earlier conversation repeated exactly, and rejected it.',
          fix: 'The conversation is stored as text, word for word. The test for resuming a job now reorders fields the way the live service does.',
        },
        {
          title: 'Dinner across the lake',
          problem: 'On one of my own trips, a “15-minute” taxi to dinner was over an hour in the map app.',
          cause: 'Travel times were estimated from a straight line, which went across a lake.',
          fix: 'Mainland China trips now use the map’s real driving times, and a ride planned well under them has to be fixed. Elsewhere it is behind a switch with a daily limit.',
        },
      ],
      links: [
        { label: 'Decision: plans never hang', url: adr('0031-plans-never-hang') },
        { label: 'Decision: real road times', url: adr('0040-real-road-times') },
      ],
    },
    {
      id: 'product',
      kind: 'gallery',
      layout: 'mobile',
      phase: 'build',
      title: 'The finished app',
      body: ['These are screenshots of the running app with sample trips and people.'],
      images: [
        { src: img('plan'), alt: 'Day 1 of a Tokyo plan with opening hours, travel times and a stay area', caption: 'Plan: timed stops, closing times and how to get between them' },
        { src: img('map'), alt: 'Map of Tokyo with each day’s route in its own colour', caption: 'Map: each day has its own colour' },
        { src: img('confirm'), alt: 'Confirmation sheet saying the plan uses 1 of 3 free plans', caption: 'Cost first: what it uses, before anything runs' },
        { src: img('edit-preview'), alt: 'Preview of an AI edit with Discard and Apply buttons', caption: 'AI edit: see the change, then apply or discard' },
        { src: img('poll'), alt: 'Group chat with a poll on whether to keep Tokyo Skytree', caption: 'Ask the group: a poll on any stop, for free' },
        { src: img('budget'), alt: 'Budget tab with a trip total, your share and expenses', caption: 'Split bill: settle up in the fewest payments' },
        { src: img('loader'), alt: 'Loading screen with a suitcase packing itself and a list of planning steps', caption: 'Planning takes minutes, so the wait shows real progress' },
        { src: img('guide-tab'), alt: 'Guide tab with a free basic guide and a full guide for one AI edit', caption: 'PDF guide: a free basic one, or a full one written by AI' },
        { src: img('share'), alt: 'Share publicly screen listing what is public and what is always left out', caption: 'Public plans: a cleaned copy, never the trip itself' },
      ],
    },
    {
      id: 'desktop',
      kind: 'gallery',
      layout: 'web',
      phase: 'build',
      title: 'On a larger screen',
      body: ['On desktop, the plan and the map sit side by side.'],
      images: [{ src: img('desktop'), alt: 'Desktop view of a Tokyo plan with the day’s stops beside the map', caption: 'Plan and map together' }],
    },
    {
      id: 'uat',
      kind: 'insights',
      phase: 'test',
      title: 'Testing with real travellers',
      body: [
        'I ran a small acceptance test with four people on their own devices: two iPhones, an Android phone and a Windows laptop. They planned trips, changed them, invited friends, split costs and shared a plan. I wrote down what they reported, and fixes were checked again by a tester or by me.',
        'The test plan has 65 must-pass cases. Nine of them reached three or more testers, and eight of those met the 80% pass bar. The ninth asks whether people would follow their plan. Three of four rated it 4 or higher, which is just under the bar.',
        'The other 56 did not get enough testers, and 40 of those were not run at all. I accepted that because there is no launch yet. The record says so plainly, and none of the 40 is counted as a pass.',
      ],
      items: [
        { label: '“I would follow this plan”, average of four testers', value: '4.0 / 5' },
        { label: 'defects closed after a tester’s retest', value: '14 of 20' },
        { label: 'critical or high defects still open', value: '0' },
      ],
      links: [{ label: 'Test plan, cases and results', url: `${REPO}/tree/main/docs/uat` }],
    },
    {
      id: 'feedback',
      kind: 'gallery',
      layout: 'web',
      phase: 'test',
      title: 'The feedback that changed the design most',
      body: [
        'One tester already had a rough plan, with a hired car and day trips out from one hotel. They pasted it all in. Jom lost the car, moved the day trips into the wrong town, and showed its notes in red, so they read as errors.',
        'The form only understood “days per city”. I approved a redesign the same day: paste a plan or answer three questions, and both lead to one outline that says where you sleep and where you go each day. On a retest, the car showed up and the day trips were in the right place.',
      ],
      images: [
        { src: img('form-before'), alt: 'The earlier form with cities and a number of days for each', caption: 'Before: cities and a number of days' },
      ],
    },
    {
      id: 'feedback-after',
      kind: 'gallery',
      layout: 'mobile',
      phase: 'test',
      title: 'After: one outline, day by day',
      images: [
        { src: img('paste'), alt: 'Screen for pasting a rough plan in your own words', caption: 'Paste a plan in any form' },
        { src: img('outline'), alt: 'Outline with one row per day and a question about the last day', caption: 'One row per day, with questions instead of red notes' },
        { src: img('day-editor'), alt: 'Editor for a day trip to Nara while sleeping in Kyoto', caption: 'Sleep in one place, spend the day in another' },
      ],
    },
    {
      id: 'findings',
      kind: 'findings',
      phase: 'test',
      title: 'More from testers',
      findings: [
        {
          title: '“There are two dinner missing in the plan.”',
          problem: 'Tester 2’s 10-day Tokyo plan had days without dinner.',
          cause: 'Our own instructions skipped city meals on full-day outings, and restaurants the map couldn’t find were dropped without telling anyone.',
          fix: 'Every day now has a dinner or says why not. A tester confirmed it on a new plan.',
        },
        {
          title: 'Votes that never arrived',
          problem: 'Tester 3 made a poll on an iPhone and saw no votes until refreshing.',
          cause: 'The live connection was lost while the app was in the background.',
          fix: 'Votes now update when the app comes back. “The poll looks ok now.”',
        },
        {
          title: 'Worry about credits',
          problem: 'Asked what would stop them using Jom, all four testers said nearly the same thing: almost every action seems to cost a credit.',
          cause: 'Showing the cost first is honest, but seeing it so often makes people careful.',
          fix: 'Not fixed yet. It is the main input for the pricing work, which comes next.',
        },
      ],
    },
    {
      id: 'learnings',
      kind: 'text',
      phase: 'test',
      title: 'What I learned',
      body: [
        'Give the AI the judgement and give code the facts. The planner improved when I stopped asking code to plan and asked it only to say what was impossible.',
        'A rough number next to a real map link gets checked. Show the real one, or none.',
        'The test had limits. It was four people, some reports were brief, and three of the four rated the same trip. I haven’t collected a usability score or measured how often the agent passes on its first try, so I don’t claim either.',
        'Next: work out the running costs and the subscription, then run the remaining tests before any launch.',
      ],
    },
  ],
};
