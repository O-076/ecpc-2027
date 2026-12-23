// Change the dates here once the real ECPC 2027 dates are announced.
window.PHASES = [
  {n: 1, name: 'Foundations', start: '2026-12-24', end: '2027-01-10', level: 1,
   goal: 'Solve problems A to C in a Codeforces Div. 4 round',
   todo: ['Finish every Core problem at level 1.', 'Learn the STL: vector, map, set, priority_queue, sort.', 'Learn to estimate running time from the limits.', 'Make accounts on Codeforces, CSES and VJudge.']},
  {n: 2, name: 'Core techniques', start: '2027-01-11', end: '2027-03-07', level: 2,
   goal: 'Codeforces rating around 1200',
   todo: ['Finish every Core problem at level 2.', 'Join one Codeforces round a week, Div. 3 or Div. 4 first.', 'Watch the Mansoura Level 1 sessions beside each topic.', 'Form a team of three and agree on a weekly slot.']},
  {n: 3, name: 'Standard algorithms', start: '2027-03-08', end: '2027-05-31', level: 3,
   goal: 'Codeforces rating around 1400 to 1500',
   todo: ['Finish every Core problem at level 3.', 'Start weekly team sessions on one computer.', 'Run the first two ECPC mocks (2013 and 2015).', 'Slow down during finals, but solve one problem a day.']},
  {n: 4, name: 'Contest level', start: '2027-06-01', end: '2027-07-25', level: 4,
   goal: 'Codeforces rating 1600 or more, and 5 problems solved in a mock',
   todo: ['Finish every Core problem at level 4.', 'Run one 5-hour team mock every week.', 'Give each teammate topics to own: math, graphs and trees, DP and structures.', 'Use level 5 problems on the topics you own.']},
  {n: 5, name: 'Qualifier prep', start: '2027-07-26', end: '2027-08-22', level: null,
   goal: '6 problems solved in a qualifier mock',
   todo: ['Solve the real 2026 ECPC problems.', 'Run two team mocks a week.', 'Print a team notebook with your own templates.', 'Clear the Redo list. Learn nothing new in the last week.']}
];
window.WEEK = [
  ['Three or four days', 'Two or three new Core problems a day. Give each one 45 to 60 minutes before you read the editorial.'],
  ['One day', 'One Codeforces round, then solve the next one or two problems you missed.'],
  ['One day', 'Team session. Before phase 3, use it for a new lesson.'],
  ['One day', 'Redo list: solve old problems again from a blank file.'],
  ['One day', 'Rest.']
];
window.RESULTS = [
  ['Final', 'Winner', '11 of 15'], ['Final', 'Rank 10', '8'], ['Final', 'Rank 20 (AUC)', '7'], ['Final', 'Rank 50', '6'],
  ['Final', 'Rank 61 (AUC)', '5'], ['Final', 'Rank 100', '4'],
  ['Qualifier, day 6', 'Winner', '10 of 14'], ['Qualifier, day 6', 'Rank 10', '6'], ['Qualifier, day 6', 'Rank 20', '5'], ['Qualifier, day 6', 'Rank 50', '4']
];
