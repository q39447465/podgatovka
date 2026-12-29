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
///// § 29. По фото листа /////
////////////////////////////

// Задача 1: мальчик прыгает с лодки
function genZad1() {
  const mB = rnd(30, 60, 5);            // масса мальчика, кг
  const ratio = rnd(2, 8);              // во сколько раз скорость лодки меньше
  const mL = mB * ratio;                // масса лодки
  return {
    text: `Мальчик из покоящейся лодки прыгает на берег. Масса мальчика ${mB} кг. Определи массу лодки, если она стала двигаться со скоростью, в ${ratio} раз меньшей скорости мальчика.`,
    answers: [String(mL), `${mL} кг`, `${mL}кг`]
  };
}

// Задача 2: бензобак
function genZad2() {
  const V = rnd(30, 80, 5);             // литры
  const rho = 700 + rnd(0, 4) * 10;     // 700..740 кг/м³
  const m = round2((V * rho) / 1000);   // кг
  return {
    text: `Бензобак автомобиля вмещает ${V} л бензина. Определи массу бензина в бензобаке, если плотность бензина ${rho} кг/м³.`,
    answers: [String(m), `${m} кг`, `${m}кг`]
  };
}

// Задача 3: полая медная деталь
function genZad3() {
  const V = rnd(30, 60);                // см³
  const rho = 8900;                     // медь
  const Vreal = rnd(10, V - 5);         // объём меди, см³
  const m = round2((Vreal * rho) / 1000); // г (но в ответе просят объём полости)
  const hollow = V - Vreal;
  return {
    text: `Медная деталь имеет внутри полость. Чему равен объём полости, если объём детали ${V} см³, масса детали ${m} г, плотность меди 8900 кг/м³?`,
    answers: [String(hollow), `${hollow} см³`, `${hollow}см³`]
  };
}

// Задача 4: смесь кислоты и воды
function genZad4() {
  const V = rnd(2, 5);                  // литры смеси
  const a = rnd(1, 3);                  // часть кислоты
  const b = rnd(4, 7);                  // часть воды
  const rhoC = 1800;                    // серная кислота
  const rhoV = 1000;                    // вода
  const rhoMix = round1((a * rhoC + b * rhoV) / (a + b));
  return {
    text: `Серную кислоту смешали с водой в отношении ${a} : ${b}, в результате объём смеси получился равным ${V} л. Считая, что объём смеси жидкостей равен сумме их объёмов, определи плотность смеси. Плотность серной кислоты 1800 кг/м³, воды — 1000 кг/м³.`,
    answers: [String(rhoMix), `${rhoMix} кг/м³`, `${rhoMix}кг/м³`]
  };
}

// Задача 5: график массы от объёма
function genZad5() {
  const V = rnd(1, 3);                  // 1..3 * 10^-3 м³
  const m = rnd(6, 12);                 // кг
  const rho = round1((m / (V * 1e-3)) / 100) * 100; // кг/м³, округление
  const V2 = 1.5;                       // 1,5 * 10^-3 м³
  const m2 = round1((rho * V2 * 1e-3));
  return {
    text: `На рисунке изображён график зависимости массы m тела от его объёма V. Чему равна плотность данного тела? Какую массу будет иметь тело объёмом 1,5 · 10⁻³ м³? Изменится ли при этом плотность тела?`,
    answers: [
      `${rho} ${m2}`,
      `${rho} кг/м³, ${m2} кг`,
      `${rho}, ${m2}`,
      `${rho} ${m2} кг`
    ]
  };
}

////////////////////////////
///// § 41. Инерция, взаимодействие, сила упругости /////
////////////////////////////

function genZad1_41() {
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

function genZad2_41() {
  const dx = rnd(2, 5);
  const k = rnd(300, 500, 50);
  const F = (k * dx) / 100;
  return {
    text: `Один конец пружины закреплён. С какой силой нужно тянуть за другой конец, чтобы растянуть пружину на ${dx} см? Жёсткость пружины ${k} Н/м.`,
    answers: [String(F), `${F} Н`, `${F}Н`]
  };
}

function genZad3_41() {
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

function genZad4_41() {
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

function genZad5_41() {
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
  zad_6: genZad1_41,
  zad_7: genZad2_41,
  zad_8: genZad3_41,
  zad_9: genZad4_41,
  zad_10: genZad5_41
};

const titles = {
  zad_1: '§ 29, Задача 1: Мальчик и лодка',
  zad_2: '§ 29, Задача 2: Бензобак',
  zad_3: '§ 29, Задача 3: Полая деталь',
  zad_4: '§ 29, Задача 4: Смесь кислоты и воды',
  zad_5: '§ 29, Задача 5: График массы от объёма',
  zad_6: '§ 41, Задача 1: Золотая статуэтка',
  zad_7: '§ 41, Задача 2: Пружина и сила',
  zad_8: '§ 41, Задача 3: Вес на Земле и Луне',
  zad_9: '§ 41, Задача 4: Ящик и равнодействующая',
  zad_10: '§ 41, Задача 5: Коэффициент трения'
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

function printTasks(section = 'all') {
  const allCards = document.querySelectorAll('#tasks-list .task-card');
  if (!allCards.length) return;

  const cards = [];
  allCards.forEach((card) => {
    const title = card.querySelector('h3')?.textContent || '';
    if (section === 'all' || title.includes('§ ' + section)) {
      cards.push(card);
    }
  });

  if (!cards.length) return;

  const heading =
    section === '29' ? 'Задания по физике — § 29' :
    section === '41' ? 'Задания по физике — § 41' :
    'Задания по физике (7 класс)';

  const win = window.open('', '_blank');
  if (!win) return;

  // Собираем HTML каждой задачи
  const tasksHtml = cards.map((card) => {
    const title = card.querySelector('h3')?.textContent || '';
    const text = card.querySelector('.task-text')?.textContent || '';
    return `
      <div class="task">
        <div class="task-title">${title}</div>
        <div class="task-text">${text}</div>
        <div class="answer-space"></div>
      </div>
    `;
  });

  // Разбиваем по 2 задачи на страницу A5
  const pages = [];
  for (let i = 0; i < tasksHtml.length; i += 2) {
    const part = tasksHtml.slice(i, i + 2).join('');
    pages.push(`
      <div class="page">
        ${i === 0 ? `<div class="page-header">${heading}</div>` : ''}
        ${part}
        <img class="cat-corner" src="cat_phisic.jpg" alt="">
      </div>
    `);
  }

  // Собираем развороты A4: слева страница 1, справа страница 2 и т. д.
  let sheets = '';
  for (let i = 0; i < pages.length; i += 2) {
    const left = pages[i] || '<div class="page"></div>';
    const right = pages[i + 1] || '<div class="page"></div>';
    sheets += `
      <div class="sheet">
        <div class="side left">${left}</div>
        <div class="side right">${right}</div>
      </div>
    `;
  }

  const html = `
    <!DOCTYPE html>
    <html lang="ru">
    <head>
      <meta charset="UTF-8">
      <title>${heading}</title>
      <style>
        @page {
          size: A4 landscape;
          margin: 0;
        }

        * { box-sizing: border-box; }

        html, body {
          margin: 0;
          padding: 0;
        }

        body {
          font-family: Arial, sans-serif;
          color: #000;
          font-size: 11px;
          line-height: 1.3;
        }

        .sheet {
          display: flex;
          width: 297mm;
          height: 210mm;
          page-break-after: always;
        }

        .side {
          width: 50%;
          height: 100%;
          padding: 8mm;
          border-right: 1px dashed #aaa;
          position: relative;
          overflow: hidden;
          display: flex;
        }

        .side.right {
          border-right: none;
        }

        .page {
          display: flex;
          flex-direction: column;
          height: 100%;
          width: 100%;
          position: relative;
        }

        .page-header {
          font-size: 14px;
          font-weight: bold;
          text-align: center;
          margin-bottom: 6px;
        }

        .task {
          display: flex;
          flex-direction: column;
          flex: 1;
          margin-bottom: 6px;
        }

        .task:last-of-type {
          margin-bottom: 0;
        }

        .task-title {
          font-weight: bold;
          font-size: 12px;
          margin-bottom: 2px;
        }

        .task-text {
          margin-bottom: 4px;
        }

        .answer-space {
          flex: 1;
          border: 1px solid #999;
          background-image:
            linear-gradient(to right, #d3d3d3 1px, transparent 1px),
            linear-gradient(to bottom, #d3d3d3 1px, transparent 1px);
          background-size: 4.2mm 4.2mm;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        .cat-corner {
          position: absolute;
          right: 3mm;
          bottom: 2mm;
          width: 20mm;
          opacity: 0.18;
          pointer-events: none;
        }
      </style>
    </head>
    <body>
      ${sheets}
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
