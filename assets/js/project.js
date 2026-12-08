/* L2DC02 Digital Footprint Dairy! (Online Activity Journal)
   Aligned with L2DC02_Project sample.pptx:
   - Screen 1: Project Introduction (ILM Title, Project Title, Project Description, Materials Required, & Journal Template choice)
   - Completed in 4 simple hands-on project-building steps (no math keypad quizzes, no character, no VOs)
   - Learners actively build their Online Activity Journal, log Date/Time/Activity/Duration (minutes),
     review habits, and compose their Review, Reflection, and Goal. */
(function () {
'use strict';
var K = window.DP, Kit = window.Kit, X = window.Studio, esc = K.esc;

var VARS = [
  {
    id: 'study',
    name: 'School & Evening Mix Journal',
    problem: 'Track online classes, research, homework, and evening videos across the week.',
    learn: ['1. Setup', '2. Activity Log', '3. Review & Goal'],
    role: 'Digital Footprint Dairy! Creator',
    grade: 'Grade 6',
    reduceGoal: 60
  },
  {
    id: 'sleep',
    name: 'Study, Games & Videos Journal',
    problem: 'Track daily classes alongside video games, YouTube, Netflix, and e-book reading.',
    learn: ['1. Setup', '2. Activity Log', '3. Review & Goal'],
    role: 'Digital Footprint Dairy! Creator',
    grade: 'Grade 6',
    reduceGoal: 60
  },
  {
    id: 'share',
    name: 'Full-Week Digital Habits Journal',
    problem: 'Track weekday study sessions, online chats with friends, and weekend screen time.',
    learn: ['1. Setup', '2. Activity Log', '3. Review & Goal'],
    role: 'Digital Footprint Dairy! Creator',
    grade: 'Grade 6',
    reduceGoal: 60
  }
];

function data(seed, v) {
  return {
    onlineClassMin: 180,
    homeworkMin: 45,
    recMin: 148,
    reduceMin: v.reduceGoal || 60
  };
}

/* Step 1: Set Up Your Online Activity Journal */
function r1(D) {
  var items = X.mix([
    { id: 'c1', t: 'Header: Label the top of your journal with Grade and Start Date of the Week', ans: 'col' },
    { id: 'c2', t: 'Columns: Create columns for Date, Time, Activity, and Duration (minutes)', ans: 'col' },
    { id: 'r1', t: 'Log Both Types: Record both school-related and recreational online sessions', ans: 'rule' },
    { id: 'r2', t: 'Be Honest & Consistent: Log every session across the week before uploading to Ulipsu', ans: 'rule' }
  ], D, 'r1');
  return {
    cats: [{ id: 'col', label: 'Journal Setup' }, { id: 'rule', label: 'Daily Habit' }],
    items: items,
    hint: 'Page headers and columns organize your table; honest daily logging keeps your journal complete.'
  };
}

/* Step 2: Build Your Online Activity Journal Table (Sample Days 1, 2 & 3) */
function r2(D) {
  var choices = X.mix(['8:00 AM', '11:00 AM', 'Playing Video Games', 'Watching YouTube Videos', 'Reading E-Books', '60', '45', '40'], D, 'r2ch');
  return {
    head: ['Date', 'Time', 'Activity', 'Duration (minutes)'],
    rows: [
      { label: 'Day 1', cells: [{ t: 'Day 1 Date' }, { ans: '8:00 AM' }, { t: 'Online Class (Math)' }, { ans: '60' }] },
      { label: 'Day 1', cells: [{ t: 'Day 1 Date' }, { t: '3:00 PM' }, { ans: 'Playing Video Games' }, { ans: '45' }] },
      { label: 'Day 2', cells: [{ t: 'Day 2 Date' }, { ans: '11:00 AM' }, { t: 'Homework' }, { t: '45' }] },
      { label: 'Day 3', cells: [{ t: 'Day 3 Date' }, { t: '4:00 PM' }, { ans: 'Reading E-Books' }, { ans: '40' }] }
    ],
    choices: choices,
    hint: 'Tap each blank journal cell, then choose the matching Time, Activity, or Duration (minutes).'
  };
}

/* Step 3: Practice Logging & Reviewing Your Week */
function r3(D) {
  return {
    seed: D.seed, rounds: 3, metersTitle: 'Journal Progress',
    hint: 'Build a complete, honest journal log across the week and review your habits.',
    meters: [
      { id: 'aw', label: 'Journal Completeness', min: 0, max: 100, start: 40, goal: [70, 100] },
      { id: 'bal', label: 'Healthy Time Balance', min: 0, max: 100, start: 45, goal: [70, 100] }
    ],
    endText: function (mm, ok) { return ok ? 'Your weekly journal entries are complete and ready for your final reflection!' : 'Adjust your journal choices to complete your weekly log.'; },
    events: function (mm, n, seed) {
      var T = [
        {
          title: 'Day 1: Logging School & Recreation',
          text: 'You finish Online Class (Math) (60 mins) and Research for Project (30 mins), then play video games.',
          options: [
            { t: 'Record Date, Time, Activity, and Duration (45 mins) for your game in the journal', fx: { aw: 20, bal: 15 }, say: 'Added to your journal: both school and recreational sessions are recorded.' },
            { t: 'Only write down schoolwork and leave out video games and YouTube', fx: { aw: -10, bal: -10 }, say: 'Remember to include both school-related and recreational activities.' },
            { t: 'Take a short screen break after logging your 40-minute YouTube session', fx: { aw: 15, bal: 20 }, say: 'Session logged and screen break taken!' }
          ]
        },
        {
          title: 'Day 2: Recording Honest Durations',
          text: 'You chat online with friends and read e-books in the evening.',
          options: [
            { t: 'Log Online Chat with Friends (30 mins) and Reading E-Books (50 mins) accurately', fx: { aw: 20, bal: 15 }, say: 'Honest durations recorded in your Day 2 journal table.' },
            { t: 'Skip Day 2 entries because you were busy', fx: { aw: -15, bal: -10 }, say: 'Staying consistent across the week makes your reflection meaningful.' },
            { t: 'Estimate the minutes honestly and check your start and end times', fx: { aw: 15, bal: 10 }, say: 'Great habit—honest estimates keep your journal reliable.' }
          ]
        },
        {
          title: 'End of the Week: Preparing Ulipsu Checklist',
          text: 'You have logged your sessions across the week and are ready to wrap up your project.',
          options: [
            { t: 'Review your Online Class, Homework, and Recreational totals and set a goal', fx: { aw: 20, bal: 20 }, say: 'Totals reviewed and ready for your Reflection & Goal!' },
            { t: 'Close your notebook without reviewing any entries', fx: { aw: -10, bal: -15 }, say: 'Reviewing your entries helps you plan better time management.' },
            { t: 'Prepare a clear photo of your completed journal checklist to upload to Ulipsu', fx: { aw: 15, bal: 15 }, say: 'Your Digital Footprint Dairy! is ready to upload to Ulipsu.' }
          ]
        }
      ][n];
      return Object.assign({}, T, { options: X.mix(T.options, { seed: seed }, '3s' + n) });
    }
  };
}

/* Step 4: Compose Your Review, Reflection & Goal (Open-Ended Project Builder) */
function r4(D) {
  return {
    title: 'Review and Reflection', preview: true, seed: D.seed,
    hint: 'Build your final Review, Reflection, and Goal card just like the project sample.',
    meters: [
      { id: 'cl', label: 'Journal Reflection', min: -3, max: 3, start: 0, goal: [3, 3] },
      { id: 'co', label: 'Action Goal', min: 0, max: 3, start: 0, goal: [2, 3] }
    ],
    sections: [
      {
        id: 'p', label: '1. Weekly Time Review',
        tiles: X.mix([
          { id: 'p1', t: 'Total Online Class Time: 180 mins | Total Homework Time: 45 mins | Total Recreational Time: 148 mins.', fx: { cl: 1, co: 1 } },
          { id: 'p2', t: 'I did not check my journal totals for the week.', fx: { cl: -1 } }
        ], D, 'r4p')
      },
      {
        id: 'f', label: '2. My Reflection',
        tiles: X.mix([
          { id: 'f1', t: 'Reflection: I spent a lot of time on recreational activities. Next week I will reduce gaming and increase study time by 60 minutes.', fx: { cl: 1, co: 1 } },
          { id: 'f2', t: 'Reflection: I will keep spending all my free time on games without any plan.', fx: { cl: -1 } }
        ], D, 'r4f')
      },
      {
        id: 't', label: '3. My Goal & Upload',
        tiles: X.mix([
          { id: 't1', t: 'Goal: Spend an additional hour on homework, limit video games, and upload a picture of my checklist to Ulipsu.', fx: { cl: 1, co: 1 } },
          { id: 't2', t: 'Goal: Stop keeping my Online Activity Journal.', fx: { cl: -1 } }
        ], D, 'r4t')
      }
    ]
  };
}

X.project({
  title: 'Digital Footprint Dairy!',
  short: 'ActivityJournal',
  goal: 'Digital Footprint: Your Online Journey & It’s Traces — Create an Online Activity Journal to track your internet usage, reflect on habits, set time-management goals, and upload to Ulipsu.',
  makes: 'your Online Activity Journal',
  guideName: '',
  reportLabel: 'Digital Footprint Dairy! — Review & Reflection',
  artTitle: 'Digital Footprint Dairy! — Completed Journal',
  variants: VARS,
  data: data,
  themes: [
    { id: 'sky', n: 'Ocean Blue', ink: '#1B3F6A', acc: '#2E8BC0', hi: '#F2994A', paper: '#F2F8FF' },
    { id: 'sage', n: 'Mint Leaf', ink: '#234430', acc: '#3D8B5E', hi: '#E69F00', paper: '#F4FBF6' },
    { id: 'amber', n: 'Warm Sand', ink: '#3D2B14', acc: '#B8742A', hi: '#2E8BC0', paper: '#FFF9F0' }
  ],
  slots: [
    { alts: [{ id: 'r1', name: 'Step 1: Set Up Journal', type: 'sort', build: r1, good: 'Your Online Activity Journal layout and tracking habits are set up!', answer: function () { return 'Label Grade & Start Date; include Date, Time, Activity, and Duration (minutes) columns; log school and recreational sessions honestly.'; } }] },
    { alts: [{ id: 'r2', name: 'Step 2: Log Daily Activities', type: 'tablefill', build: r2, good: 'Your journal table with Date, Time, Activity, and Duration (minutes) is complete!', answer: function () { return 'Day 1: 8:00 AM Online Class (Math) (60 mins), 3:00 PM Playing Video Games (45 mins); Day 2: 11:00 AM Homework (45 mins); Day 3: 4:00 PM Reading E-Books (40 mins).'; } }] },
    { alts: [{ id: 'r3', name: 'Step 3: Track & Review Week', type: 'sim', build: r3, good: 'You completed your weekly journal tracking and habit review!', answer: function () { return 'Log school and recreational activities honestly across the week, review totals, and prepare your checklist for Ulipsu.'; } }] },
    { alts: [{ id: 'r4', name: 'Step 4: Reflection & Goal', type: 'compose', build: r4, good: 'Your Review, Reflection, and Goal are ready for your journal!', answer: function () { return 'Review totals (180m class, 45m homework, 148m recreation), reflect on habits, set a goal to increase study by 60 mins and limit games, and upload to Ulipsu.'; } }] }
  ],
  findings: function (D, v) {
    return 'Digital Footprint Dairy! (' + v.name + ') — Online Class: 180 mins | Homework: 45 mins | Recreational: 148 mins. Reflection: I spent a lot of time on recreation; next week I will reduce gaming and add 60 mins of study. Goal: Spend an extra hour on homework, limit games, and upload to Ulipsu.';
  },
  result: function () {
    return 'Created your Digital Footprint Dairy! with daily Date, Time, Activity, and Duration logs, weekly review, and time-management goal.';
  },
  chain: function (Sx, D, v) {
    return [
      { choice: '1. Project Setup', consequence: v.name + ' — ' + v.problem },
      { choice: '2. Activity Journal Log', consequence: 'Recorded Date, Time, Activity, and Duration (minutes) for school and recreational sessions.' },
      { choice: '3. Review & Reflection', consequence: 'Online Class: 180 mins | Homework: 45 mins | Recreational: 148 mins — planned +60 mins study & reduced gaming.' },
      { choice: '4. Goal & Ulipsu Upload', consequence: 'Spend an additional hour on homework, limit video games, and upload a picture of the checklist to Ulipsu.' }
    ];
  },
  summary: function (D, v, res) {
    return [
      'Project: Digital Footprint Dairy! (' + v.name + ')',
      'Total Online Class Time: 180 minutes',
      'Total Homework Time: 45 minutes',
      'Total Recreational Time (Games/YouTube/Netflix): 148 minutes',
      'Reflection: Aim to reduce gaming time and increase study time by 60 minutes.',
      res.r4 && res.r4.text ? res.r4.text : 'Goal: Spend an additional hour on homework and limit video games.'
    ];
  },
  outro: 'Once completed, upload a picture of your Digital Footprint Dairy! checklist to the Ulipsu platform.'
});
})();
