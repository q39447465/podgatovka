function on_lamp_2(){
    document.body.style.backgroundColor = "rgb(255, 234, 113)";
}
function off_lamp_2(){
    document.body.style.backgroundColor = "rgb(82, 82, 82)";
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Second Conditional (рандомные пары)
const condPairs = [
  { v1: 'go', f1: 'went', v2: 'want', f2: 'would want' },
  { v1: 'work', f1: 'worked', v2: 'earn', f2: 'would earn' },
  { v1: 'have', f1: 'had', v2: 'be', f2: 'would be' },
  { v1: 'spend', f1: 'spent', v2: 'improve', f2: 'would improve' },
  { v1: 'do', f1: 'did', v2: 'get', f2: 'would get' },
  { v1: 'live', f1: 'lived', v2: 'travel', f2: 'would travel' },
  { v1: 'study', f1: 'studied', v2: 'find', f2: 'would find' },
  { v1: 'take', f1: 'took', v2: 'save', f2: 'would save' }
];

// Модальные глаголы
const modalTasks = [
  { text: "You ______ take office documents home without permission, or you could get the sack.", answers: ["mustn't", 'must not'] },
  { text: "Employees ______ take their five weeks' paid holiday at once, they can split it.", answers: ["don't have to", 'do not have to'] },
  { text: "A self-employed person ______ find their own clients.", answers: ['needs to', 'has to'] },
  { text: "Mark ______ work indoors, his job is outdoors.", answers: ["doesn't need to", 'does not need to'] },
  { text: "You ______ tell your manager if you are going to be late. It is an important rule.", answers: ['must', 'have to'] },
  { text: "You ______ be reliable if you want to keep this job.", answers: ['need to', 'have to'] },
  { text: "We ______ work overtime to finish the project before Friday; the deadline is fixed.", answers: ['have to', 'need to'] },
  { text: "Tom ______ work outdoors anymore; he has moved to an office job.", answers: ["doesn't have to", 'does not have to'] },
  { text: "We ______ work on Sunday, it's our day off.", answers: ["don't have to", 'do not have to'] }
];

// -ed / -ing
const adjTasks = [
  { text: "It's ______ (disappoint) that my first job is so badly paid.", answer: 'disappointing' },
  { text: "Working and studying at the same time is often quite ______ (challenge).", answer: 'challenging' },
  { text: "Kasia is quite ______ (excite) about the idea of being self-employed.", answer: 'excited' },
  { text: "Getting the sack can be ______ (depress) and stressful.", answer: 'depressing' },
  { text: "It's ______ (disgust) that Elizabeth had to resign from her job after twenty-five years.", answer: 'disgusting' },
  { text: "I'm really ______ (encourage) by the fact that I won the competition.", answer: 'encouraged' }
];

// Профессии
const jobs = [
  { desc: "I take care of children when their parents are away.", answer: 'babysitter' },
  { desc: "I clean houses, offices and other places.", answer: 'cleaner' },
  { desc: "I grow crops and look after farm animals.", answer: 'farmer' },
  { desc: "I take photos of people, places and events.", answer: 'photographer' },
  { desc: "I support people who need help in their everyday lives.", answer: 'social worker' },
  { desc: "I create computer programs and apps.", answer: 'software developer' },
  { desc: "I help customers find and buy things in a shop.", answer: 'shop assistant' },
  { desc: "I help passengers during a flight and make sure they are safe.", answer: 'flight attendant' },
  { desc: "I install and repair electrical systems and equipment.", answer: 'electrician' },
  { desc: "I fix water pipes, taps and toilets.", answer: 'plumber' }
];

// Глаголы do / work / get / have / take / be
const verbTasks = [
  { phrase: "night shifts", answer: ['work'] },
  { phrase: "employed", answer: ['get', 'be'] },
  { phrase: "a day off", answer: ['take'] },
  { phrase: "well paid", answer: ['be'] },
  { phrase: "the sack", answer: ['get'] },
  { phrase: "indoors", answer: ['work'] },
  { phrase: "a job", answer: ['get', 'have'] },
  { phrase: "responsible for", answer: ['be'] }
];

// Слова и фразы C
const phraseTasks = [
  { text: "Nurses ______ people who are ill.", answer: ['care for'] },
  { text: "At this new job, you can ______ and meet new people.", answer: ['learn new skills'] },
  { text: "We need a ______ to check the boats every morning.", answer: ['water rescue'] },
  { text: "This quiet job gives you ______ between busy shifts.", answer: ['plenty of alone time'] },
  { text: "It isn't always ______ when you have a lot of choices.", answer: ['easy to make decisions'] },
  { text: "Can you ______ my dog while I'm away?", answer: ['look after', 'care for'] },
  { text: "The course teaches you ______ and how to help people in the water.", answer: ['water rescue'] }
];

function makeCard(title, text, answersArr) {
  const card = document.createElement('div');
  card.className = 'task-card';

  const h = document.createElement('h3');
  h.textContent = title;
  card.appendChild(h);

  const p = document.createElement('p');
  p.className = 'task-text';
  p.textContent = text;
  card.appendChild(p);

  const controls = document.createElement('div');
  controls.className = 'controls';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'answer-input';
  input.placeholder = 'Введите ответ';
  input.dataset.answer = answersArr.join('|');

  const feedback = document.createElement('p');
  feedback.className = 'feedback';

  controls.appendChild(input);
  card.appendChild(controls);
  card.appendChild(feedback);

  return card;
}

function renderAllTasks() {
  const container = document.getElementById('tasks-list');
  if (!container) return;
  container.innerHTML = '';

  // A. Second Conditional — 2 случайных задания
  shuffle(condPairs).slice(0, 2).forEach((pair, i) => {
    const text = `If everybody ______ (${pair.v1}) to university, nobody ______ (${pair.v2}) to do hard physical work.`;
    const answers = [pair.f1 + ' ' + pair.f2, pair.f1 + ', ' + pair.f2];
    container.appendChild(makeCard(`A${i + 1}. Second Conditional`, text, answers));
  });

  // B. Модальные глаголы — 2 случайных задания
  shuffle(modalTasks).slice(0, 2).forEach((task, i) => {
    container.appendChild(makeCard(`B${i + 1}. Modal verb`, task.text, task.answers));
  });

  // C. -ed / -ing — 2 случайных задания
  shuffle(adjTasks).slice(0, 2).forEach((task, i) => {
    container.appendChild(makeCard(`C${i + 1}. -ed / -ing`, task.text, [task.answer]));
  });

  // Vocabulary A — 2 случайных профессии
  shuffle(jobs).slice(0, 2).forEach((job, i) => {
    container.appendChild(makeCard(`Voc A${i + 1}`, `______ — ${job.desc}`, [job.answer]));
  });

  // Vocabulary B — 2 случайных фразы
  shuffle(verbTasks).slice(0, 2).forEach((task, i) => {
    container.appendChild(makeCard(`Voc B${i + 1}`, `______ ${task.phrase}`, task.answer));
  });

  // Vocabulary C — 2 случайных задания
  shuffle(phraseTasks).slice(0, 2).forEach((task, i) => {
    container.appendChild(makeCard(`Voc C${i + 1}`, task.text, task.answer));
  });
}

function checkAllAnswers() {
  const cards = document.querySelectorAll('.task-card');
  cards.forEach((card) => {
    const input = card.querySelector('.answer-input');
    const feedback = card.querySelector('.feedback');
    if (!input || !feedback) return;

    const correctList = (input.dataset.answer || '').split('|').map(a => a.trim().toLowerCase());
    const userAnswer = input.value.trim().toLowerCase();

    if (!userAnswer) {
      feedback.textContent = 'Сначала введите ответ!';
      feedback.style.color = 'orange';
      return;
    }

    if (correctList.includes(userAnswer)) {
      feedback.textContent = 'Верно!';
      feedback.style.color = 'green';
    } else {
      feedback.textContent = 'Неверно, попробуй ещё раз.';
      feedback.style.color = 'red';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderAllTasks();
  const btn = document.getElementById('check-all-btn');
  if (btn) btn.addEventListener('click', checkAllAnswers);
});