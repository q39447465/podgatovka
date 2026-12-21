const box = document.getElementById('myBox');
const button = document.getElementById('colorButton');

function on_lamp_2(){
    document.body.style.backgroundColor = "rgb(255, 234, 113)";
}
function off_lamp_2(){
    document.body.style.backgroundColor = "rgb(82, 82, 82)";
}

////////////////////////////
////// Генераторы задач ////
////////////////////////////

// Задание 1: Две покупки (проценты)
function genZad1() {
  const total = 8000 + Math.floor(Math.random() * 5) * 1000;
  const disc1 = 10 + Math.floor(Math.random() * 3) * 5;
  const disc2 = 5 + Math.floor(Math.random() * 3) * 5;
  const price1 = Math.round(total * (0.4 + Math.random() * 0.2));
  const price2 = total - price1;
  const newTotal = Math.round(price1 * (1 - disc1/100) + price2 * (1 - disc2/100));
  return {
    text: `Куртка и кроссовки вместе стоили ${total} рублей. После скидки ${disc1}% на куртку и ${disc2}% на кроссовки они стали стоить ${newTotal} рублей. Найди первоначальную цену куртки (руб.).`,
    answers: [String(price1)]
  };
}

// Задание 2: Смешивание растворов
function genZad2() {
  const p1 = 10 + Math.floor(Math.random() * 2) * 5;
  const p2 = 25 + Math.floor(Math.random() * 2) * 5;
  const mass = 300 + Math.floor(Math.random() * 5) * 100;
  const pMix = Math.round((p1 + p2) / 2);
  const x = Math.round(mass * (p2 - pMix) / (p2 - p1));
  return {
    text: `Смешали ${p1}%-й и ${p2}%-й растворы соли и получили ${mass} г ${pMix}%-го раствора. Сколько граммов ${p1}%-го раствора взяли?`,
    answers: [String(x)]
  };
}

// Задание 3: Чтение книги
function genZad3() {
  const p1 = 20 + Math.floor(Math.random() * 3) * 5;
  const p2 = 30 + Math.floor(Math.random() * 3) * 5;
  const day3 = 10 + Math.floor(Math.random() * 4) * 5;
  const left = 50 + Math.floor(Math.random() * 4) * 10;
  const coef = 1 - p1/100 - (p2/100)*(1 - p1/100);
  const x = Math.round((day3 + left) / coef);
  return {
    text: `В первый день ученик прочитал ${p1}% книги, во второй — ${p2}% оставшихся страниц, а в третий — ещё ${day3} страниц. После этого осталось прочитать ${left} страниц. Сколько страниц в книге?`,
    answers: [String(x)]
  };
}

// Задание 4: Поезд и мост
function genZad4() {
  const L = 100 + Math.floor(Math.random() * 5) * 20;
  const v = 15 + Math.floor(Math.random() * 5) * 2;
  const bridge = 300 + Math.floor(Math.random() * 5) * 50;
  const tStolb = Math.round(L / v);
  const tBridge = Math.round((L + bridge) / v);
  return {
    text: `Поезд движется с постоянной скоростью. Мимо столба он проходит за ${tStolb} секунд, а мост длиной ${bridge} м — за ${tBridge} секунд. Найди длину поезда (м).`,
    answers: [String(L)]
  };
}

// Задание 5: Вдогонку
function genZad5() {
  const diff = 3 + Math.floor(Math.random() * 4);
  const wait = 0.5;
  const chase = 1 + Math.floor(Math.random() * 2) * 0.5;
  const v1Correct = Math.round(diff * chase / wait);
  return {
    text: `Первый велосипедист выехал из посёлка. Через ${Math.round(wait*60)} минут вслед за ним выехал второй, скорость которого на ${diff} км/ч больше. Он догнал первого через ${chase} часа после своего выезда. Найди скорость первого велосипедиста (км/ч).`,
    answers: [String(v1Correct)]
  };
}

// Задание 6: По реке
function genZad6() {
  const flow = 2 + Math.floor(Math.random() * 3);
  const t1 = 2 + Math.floor(Math.random() * 2);
  const t2 = t1 + 1;
  const vCorrect = flow * (t1 + t2);
  return {
    text: `Катер прошёл путь между двумя пристанями по течению за ${t1} часа, а обратно — за ${t2} часа. Скорость течения ${flow} км/ч. Найди собственную скорость катера (км/ч).`,
    answers: [String(vCorrect)]
  };
}

// Задание 7 (с листа, №4): Точки пересечения с осями
function genZad7() {
  const a = 2 + Math.floor(Math.random() * 4); // 2..5
  const b = 3 + Math.floor(Math.random() * 5); // 3..7
  const c = 1 + Math.floor(Math.random() * 4); // 1..4
  // y = ax + b -> Oy (0; b), Ox (-b/a; 0)
  // y = -cx + d -> Oy (0; d), Ox (d/c; 0)
  const d = 2 + Math.floor(Math.random() * 5);
  return {
    text: `Найди точку пересечения графика функции с осями координат:
а) y = ${a}x + ${b}
б) y = -${c}x + ${d}
В ответе укажи: Oy (0; b), Ox (-b/a; 0), Oy (0; d), Ox (d/c; 0) через запятую.`,
    answers: [
      `Oy - (0; ${b}), Ox - (-${b}/${a}; 0), Oy - (0; ${d}), Ox - (${d}/${c}; 0)`,
      `(0;${b}), (-${b}/${a};0), (0;${d}), (${d}/${c};0)`,
      `0;${b} -${b}/${a};0 0;${d} ${d}/${c};0`
    ]
  };
}

// Задание 8 (с листа, №5): Найти k и b по двум точкам
function genZad8() {
  const x1 = 0;
  const y1 = -5 + Math.floor(Math.random() * 11); // -5..5
  const x2 = 1 + Math.floor(Math.random() * 5);   // 1..5
  const k = -3 + Math.floor(Math.random() * 7);   // -3..3
  const y2 = k * x2 + y1;
  return {
    text: `Найди k и b, если график функции проходит через точки (${x1}; ${y1}) и (${x2}; ${y2}). В ответе запиши k и b через пробел.`,
    answers: [`${k} ${y1}`, `${k};${y1}`]
  };
}

// Задание 9 (с листа, №7): Параллельность и пересечение
function genZad9() {
  const k1 = 1 + Math.floor(Math.random() * 4); // 1..4
  const b1 = -5 + Math.floor(Math.random() * 11);
  const k2 = k1; // для параллельности/пересечения
  const b2 = b1 + 1 + Math.floor(Math.random() * 4);
  const parallel = false; // k1 = k2, но b1 != b2 => не параллельны? Нет, параллельны!
  // Уточнение: прямые y=k1x+b1 и y=k2x+b2 параллельны, если k1=k2 и b1!=b2
  return {
    text: `Даны функции y₁ = ${k1}x ${b1 >= 0 ? '+ ' + b1 : '- ' + Math.abs(b1)} и y₂ = ${k2}x ${b2 >= 0 ? '+ ' + b2 : '- ' + Math.abs(b2)}.
а) Параллельны ли их графики? (да/нет)
б) Пересекаются ли графики? (да/нет)
В ответе запиши: а) ..., б) ...`,
    answers: [
      `а) да, б) нет`,
      `а) нет, б) да`,
      `да нет`,
      `нет да`
    ]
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
  zad_8: genZad8,
  zad_9: genZad9
};

const titles = {
  zad_1: 'Задание 1: Проценты. Две покупки',
  zad_2: 'Задание 2: Проценты. Смешивание растворов',
  zad_3: 'Задание 3: Проценты. Чтение книги',
  zad_4: 'Задание 4: Движение. Поезд и мост',
  zad_5: 'Задание 5: Движение. Вдогонку',
  zad_6: 'Задание 6: Движение. По реке',
  zad_7: 'Задание 7: Точки пересечения с осями',
  zad_8: 'Задание 8: Найти k и b по двум точкам',
  zad_9: 'Задание 9: Параллельность и пересечение'
};

let currentCategory = 'zad_1';
let currentTask = null;

function showRandomTask(categoryKey = currentCategory) {
  currentCategory = categoryKey;
  const titleEl = document.getElementById('task-title');
  const picEl = document.getElementById('pic');
  const textEl = document.getElementById('task-text');
  const inputEl = document.getElementById('answer-input');
  const feedbackEl = document.getElementById('feedback');

  if (titleEl) titleEl.textContent = titles[categoryKey] || 'Задание';
  if (picEl) { picEl.src = ''; picEl.style.display = 'none'; }

  const gen = generators[categoryKey];
  if (!gen) return;

  currentTask = gen();
  if (textEl) {
    textEl.textContent = currentTask.text;
    textEl.style.display = 'block';
  }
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
    feedbackEl.textContent = '✅ Верно!';
    feedbackEl.style.color = 'green';
  } else {
    feedbackEl.textContent = '❌ Неверно, попробуй ещё раз.';
    feedbackEl.style.color = 'red';
  }
}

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
