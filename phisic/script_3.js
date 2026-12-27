function on_lamp_2(){
    document.body.style.backgroundColor = "rgb(255, 234, 113)";
}
function off_lamp_2(){
    document.body.style.backgroundColor = "rgb(82, 82, 82)";
}

function rnd(min, max, step = 1) {
  const count = Math.floor((max - min) / step) + 1;
  return min + Math.floor(Math.random() * count) * step;
}

function round1(x) {
  return Math.round(x * 10) / 10;
}

function round2(x) {
  return Math.round(x * 100) / 100;
}

////////////////////////////
///// § 29. Плотность, масса, объём, сила тяжести /////
////////////////////////////

function genZad1() {
  const substances = [
    { name: 'алюминий', rho: 2700 },
    { name: 'железо', rho: 7800 },
    { name: 'медь', rho: 8900 },
    { name: 'стекло', rho: 2500 },
    { name: 'лёд', rho: 900 },
    { name: 'вода', rho: 1000 }
  ];
  const sub = substances[rnd(0, substances.length - 1)];
  const V = rnd(100, 400, 50);
  const m = (V * sub.rho) / 1000000;
  const F = round2(m * 10);
  return {
    text: `Сплошной брусок объёмом ${V} см³ притягивается к Земле с силой ${F} Н. Определи плотность материала и назови вещество.`,
    answers: [String(sub.rho), sub.name, `${sub.name} ${sub.rho}`, `${sub.rho} кг/м³`]
  };
}

function genZad2() {
  const V = rnd(2, 9);
  const rho = rnd(800, 1200, 100);
  const m = (V * rho) / 1000;
  const F = Math.round(m * 10);
  return {
    text: `Определи силу тяжести, действующую на ${V} л жидкости. Плотность жидкости ${rho} кг/м³.`,
    answers: [String(F), `${F} Н`, `${F}Н`]
  };
}

function genZad3() {
  const m = rnd(2, 10);
  const F = m * 10;
  const rho = rnd(800, 2000, 100);
  const V = Math.round((m / rho) * 1000000);
  return {
    text: `Тело массой ${m} кг имеет объём ${V} см³. Найди плотность вещества и силу тяжести тела.`,
    answers: [
      `${rho}`,
      `${F}`,
      `${rho} ${F}`,
      `${rho}, ${F}`,
      `${F}, ${rho}`
    ]
  };
}

////////////////////////////
///// § 41. Инерция, взаимодействие, сила упругости /////
////////////////////////////

function genZad4() {
  const V = rnd(300, 700, 100);
  const F = rnd(40, 60, 5);
  const rho = 19300;
  const m = F / 10;
  const Vreal = Math.round((m / rho) * 1000000);
  const hollow = V - Vreal;
  return {
    text: `На золотую статуэтку объёмом ${V} см³ действует сила тяжести ${F} Н. Есть ли в статуэтке полость? Если есть — найди её объём. Плотность золота ${rho} кг/м³.`,
    answers: [
      hollow > 0 ? `есть, ${hollow}` : 'нет',
      hollow > 0 ? `${hollow}` : '0',
      hollow > 0 ? `есть ${hollow} см³` : 'нет полости',
      hollow > 0 ? `есть, ${hollow} см³` : 'сплошная'
    ]
  };
}

function genZad5() {
  const dx = rnd(2, 5);
  const k = rnd(300, 500, 50);
  const F = (k * dx) / 100;
  return {
    text: `Один конец пружины закреплён. С какой силой нужно тянуть за другой конец, чтобы растянуть пружину на ${dx} см? Жёсткость пружины ${k} Н/м.`,
    answers: [String(F), `${F} Н`, `${F}Н`]
  };
}

function genZad6() {
  const V = rnd(1, 5);
  const rho = rnd(800, 1200, 100);
  const gL = 1.6;
  const m = rho * (V / 1000);
  const Pz = round1(m * 10);
  const Pl = round1(m * gL);
  return {
    text: `Чему равен вес ${V} л масла на Земле и на Луне? Плотность масла ${rho} кг/м³, ускорение свободного падения на Луне ${gL} м/с².`,
    answers: [
      `${Pz} ${Pl}`,
      `${Pz} Н, ${Pl} Н`,
      `${Pz}; ${Pl}`,
      `${Pz} ${Pl} Н`
    ]
  };
}

function genZad7() {
  const m = rnd(100, 300, 50);
  const F1 = rnd(200, 280, 20);
  const F2 = rnd(150, 230, 20);
  const Ftr = Math.round(0.3 * m * 10);
  const F = F1 + F2 - Ftr;
  return {
    text: `Два человека передвигают ящик массой ${m} кг, прикладывая горизонтальные силы вдоль одной прямой: ${F1} Н и ${F2} Н. Сила трения — 30% от веса. Смогут ли они сдвинуть ящик? Если да — чему равна равнодействующая сила?`,
    answers: [
      F > 0 ? `да, ${F}` : 'нет',
      F > 0 ? `${F}` : '0',
      F > 0 ? `да ${F} Н` : 'нет'
    ]
  };
}

function genZad8() {
  const Ftr = rnd(1, 3);
  const P = rnd(2, 4);
  const mu = round2(Ftr / P);
  return {
    text: `По графику зависимости силы трения скольжения от веса бруска: при весе ${P} Н сила трения равна ${Ftr} Н. Определи коэффициент трения.`,
    answers: [String(mu), mu.toFixed(2), mu.toFixed(2).replace('.', ',')]
  };
}

const generators = {
  zad_1: genZad1,
  zad_2: genZad2,
  zad_3: genZad3,
  zad_4: genZad4,
  zad_5: genZad5,
  zad_6: genZad6,
  zad_7: genZad7,
  zad_8: genZad8
};

const titles = {
  zad_1: '§ 29, Задача 1: Плотность бруска',
  zad_2: '§ 29, Задача 2: Сила тяжести жидкости',
  zad_3: '§ 29, Задача 3: Плотность и сила тяжести',
  zad_4: '§ 41, Задача 1: Золотая статуэтка',
  zad_5: '§ 41, Задача 2: Пружина и сила',
  zad_6: '§ 41, Задача 3: Вес на Земле и Луне',
  zad_7: '§ 41, Задача 4: Ящик и равнодействующая',
  zad_8: '§ 41, Задача 5: Коэффициент трения'
};

////////////////////////////
////// Режим всех задач ////
////////////////////////////

let renderedTasks = [];

function renderAllTasks() {
  const container = document.getElementById('tasks-list');
  if (!container) return;
  container.innerHTML = '';
  renderedTasks = [];

  Object.keys(generators).forEach((key) => {
    const task = generators[key]();
    renderedTasks.push(task);

    const card = document.createElement('div');
    card.className = 'task-card';

    const title = document.createElement('h3');
    title.textContent = titles[key];
    card.appendChild(title);

    const text = document.createElement('p');
    text.className = 'task-text';
    text.textContent = task.text;
    card.appendChild(text);

    const controls = document.createElement('div');
    controls.className = 'controls';

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Введите ответ';
    input.className = 'answer-input';

    const feedback = document.createElement('p');
    feedback.className = 'feedback';

    controls.appendChild(input);
    card.appendChild(controls);
    card.appendChild(feedback);

    container.appendChild(card);
  });
}

function checkAllAnswers() {
  const cards = document.querySelectorAll('#tasks-list .task-card');
  cards.forEach((card, i) => {
    const task = renderedTasks[i];
    const input = card.querySelector('.answer-input');
    const feedback = card.querySelector('.feedback');
    const userAnswer = input.value.trim().toLowerCase();

    if (!userAnswer) {
      feedback.textContent = 'Сначала введите ответ!';
      feedback.style.color = 'orange';
      return;
    }

    if (task && task.answers.map(a => a.toLowerCase()).includes(userAnswer)) {
      feedback.textContent = 'Верно!';
      feedback.style.color = 'green';
    } else {
      feedback.textContent = 'Неверно, попробуй ещё раз.';
      feedback.style.color = 'red';
    }
  });
}

////////////////////////////
////// Режим вкладок ///////
////////////////////////////

let currentCategory = 'zad_1';
let currentTask = null;

function showRandomTask(categoryKey = currentCategory) {
  currentCategory = categoryKey;
  const titleEl = document.getElementById('task-title');
  const textEl = document.getElementById('task-text');
  const inputEl = document.getElementById('answer-input');
  const feedbackEl = document.getElementById('feedback');

  if (titleEl) titleEl.textContent = titles[categoryKey] || 'Задание';

  const gen = generators[categoryKey];
  if (!gen) return;

  currentTask = gen();

  if (textEl) textEl.textContent = currentTask.text;
  if (inputEl) inputEl.value = '';
  if (feedbackEl) feedbackEl.textContent = '';
}

function checkAnswer() {
  const inputEl = document.getElementById('answer-input');
  const feedbackEl = document.getElementById('feedback');
  const userAnswer = inputEl.value.trim().toLowerCase();

  if (!userAnswer) {
    feedbackEl.textContent = 'Сначала введите ответ!';
    feedbackEl.style.color = 'orange';
    return;
  }

  if (currentTask && currentTask.answers.map(a => a.toLowerCase()).includes(userAnswer)) {
    feedbackEl.textContent = 'Верно!';
    feedbackEl.style.color = 'green';
  } else {
    feedbackEl.textContent = 'Неверно, попробуй ещё раз.';
    feedbackEl.style.color = 'red';
  }
}

////////////////////////////
////// Печать //////////////
////////////////////////////

function printTasks() {
  const cards = document.querySelectorAll('#tasks-list .task-card');
  if (!cards.length) return;

  const win = window.open('', '_blank');
  if (!win) return;

  let html = `
    <!DOCTYPE html>
    <html lang="ru">
    <head>
      <meta charset="UTF-8">
      <title>Задания по физике</title>
      <style>
        @page {
          size: A4;
          margin: 12mm 14mm;
        }

        html, body {
          margin: 0;
          padding: 0;
        }

        body {
          font-family: Arial, sans-serif;
          color: #000;
          font-size: 13px;
          line-height: 1.35;
        }

        h1 {
          font-size: 18px;
          margin: 0 0 10px;
          text-align: center;
        }

        .task {
          margin-bottom: 12px;
          page-break-inside: avoid;
        }

        .task-title {
          font-weight: bold;
          font-size: 14px;
          margin-bottom: 4px;
        }

        .task-text {
          margin-bottom: 6px;
        }

        /* Больше места в клетку под каждую задачу */
        .answer-space {
          height: 145px;
          border: 1px solid #999;
          background-image:
            linear-gradient(to right, #d3d3d3 1px, transparent 1px),
            linear-gradient(to bottom, #d3d3d3 1px, transparent 1px);
          background-size: 4.2mm 4.2mm;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        .page-break {
          page-break-before: always;
        }
      </style>
    </head>
    <body>
      <h1>Задания по физике (7 класс)</h1>
  `;

  cards.forEach((card, i) => {
    const title = card.querySelector('h3')?.textContent || '';
    const text = card.querySelector('.task-text')?.textContent || '';

    // По 4 задачи на страницу
    if (i > 0 && i % 4 === 0) {
      html += `<div class="page-break"></div>`;
    }

    html += `
      <div class="task">
        <div class="task-title">${title}</div>
        <div class="task-text">${text}</div>
        <div class="answer-space"></div>
      </div>
    `;
  });

  html += `
    </body>
    </html>
  `;

  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  win.print();
}

////////////////////////////
////// Запуск //////////////
////////////////////////////

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('tasks-list')) {
    renderAllTasks();
    const btn = document.getElementById('check-all-btn');
    if (btn) btn.addEventListener('click', checkAllAnswers);
  }

  if (document.querySelector('.tab-btn')) {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        showRandomTask(btn.dataset.task);
      });
    });

    const checkBtn = document.getElementById('check-btn');
    const answerInput = document.getElementById('answer-input');

    if (checkBtn && answerInput) {
      checkBtn.addEventListener('click', checkAnswer);
      answerInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') checkAnswer();
      });
      showRandomTask('zad_1');
    }
  }
});
