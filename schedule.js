// The term plan. Edit this list and both the schedule page and "Next meeting" on Home update.
// Give each week a date like '2027-01-20' once the day is settled. The next meeting is
// highlighted automatically; with no dates, that is week 1.
const weeks = [
  { date: '', topic: 'The greatest of all time' },
  { date: '', topic: 'Getting the job or internship' },
  { date: '', topic: 'Is Oxford overrated?' },
  { date: '', topic: 'Surviving exams and deadlines' },
  { date: '', topic: 'What makes a good friend?' },
  { date: '', topic: 'Health and routine' },
  { date: '', topic: 'What is a good life?' },
  { date: '', topic: 'What does it mean to be a man today?' },
];

const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map(n => String(n).padStart(2, '0')).join('-');
const next = weeks.findIndex(w => !w.date || w.date >= today);

const list = document.getElementById('weeks');
if (list) {
  list.replaceChildren(...weeks.map((w, i) => {
    const row = document.createElement('li');
    if (i === next) row.className = 'now';
    else if (w.date && w.date < today) row.className = 'past';
    const week = document.createElement('span');
    week.textContent = 'Week ' + (i + 1);
    const topic = document.createElement('h3');
    topic.className = 'todo'; // draft topics; delete this line once they are final
    topic.textContent = w.topic;
    const date = document.createElement('span');
    date.textContent = w.date
      ? new Date(w.date + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' })
      : 'Date to be decided';
    row.append(week, topic, date);
    return row;
  }));
}

const nextTopic = document.getElementById('next-topic');
if (nextTopic) nextTopic.textContent = next < 0 ? 'To be announced' : weeks[next].topic;
