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
  const total = 8000 + Math.floor(Math.random() * 5) * 1000; // 8000..12000
  const disc1 = 10 + Math.floor(Math.random() * 3) * 5;      // 10,15,20
  const disc2 = 5 + Math.floor(Math.random() * 3) * 5;       // 5,10,15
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
  const p1 = 10 + Math.floor(Math.random() * 2) * 5; // 10 или 15
  const p2 = 25 + Math.floor(Math.random() * 2) * 5; // 25 или 30
  const mass = 300 + Math.floor(Math.random() * 5) * 100; // 300..700
  const pMix = Math.round((p1 + p2) / 2);
  const x = Math.round(mass * (p2 - pMix) / (p2 - p1));
  return {
    text: `Смешали ${p1}%-й и ${p2}%-й растворы соли и получили ${mass} г ${pMix}%-го раствора. Сколько граммов ${p1}%-го раствора взяли?`,
    answers: [String(x)]
  };
}

// Задание 3: Чтение книги
function genZad3() {
  const p1 = 20 + Math.floor(Math.random() * 3) * 5; // 20,25,30
  const p2 = 30 + Math.floor(Math.random() * 3) * 5; // 30,35,40
  const day3 = 10 + Math.floor(Math.random() * 4) * 5; // 10..25
  const left = 50 + Math.floor(Math.random() * 4) * 10; // 50..80
  // x - p1/100*x - p2/100*(1-p1/100)x - day3 = left
  const coef = 1 - p1/100 - (p2/100)*(1 - p1/100);
  const x = Math.round((day3 + left) / coef);
  return {
    text: `В первый день ученик прочитал ${p1}% книги, во второй — ${p2}% оставшихся страниц, а в третий — ещё ${day3} страниц. После этого осталось прочитать ${left} страниц. Сколько страниц в книге?`,
    answers: [String(x)]
  };
}

// Задание 4: Поезд и мост
function genZad4() {
  const L = 100 + Math.floor(Math.random() * 5) * 20; // 100..180
  const v = 15 + Math.floor(Math.random() * 5) * 2;   // 15..23
  const bridge = 300 + Math.floor(Math.random() * 5) * 50; // 300..500
  const tStolb = Math.round(L / v);
  const tBridge = Math.round((L + bridge) / v);
  return {
    text: `Поезд движется с постоянной скоростью. Мимо столба он проходит за ${tStolb} секунд, а мост длиной ${bridge} м — за ${tBridge} секунд. Найди длину поезда (м).`,
    answers: [String(L)]
  };
}

// Задание 5: Вдогонку
function genZad5() {
  const v1 = 10 + Math.floor(Math.random() * 5) * 2; // 10..18
  const diff = 3 + Math.floor(Math.random() * 4);    // 3..6
  const wait = 0.5;
  const chase = 1 + Math.floor(Math.random() * 2) * 0.5; // 1 или 1.5
  const v2 = v1 + diff;
  // v1*(wait+chase) = v2*chase
  // v1*wait = diff*chase => v1 = diff*chase/wait
  const v1Correct = Math.round(diff * chase / wait);
  return {
    text: `Первый велосипедист выехал из посёлка. Через ${Math.round(wait*60)} минут вслед за ним выехал второй, скорость которого на ${diff} км/ч больше. Он догнал первого через ${chase} часа после своего выезда. Найди скорость первого велосипедиста (км/ч).`,
    answers: [String(v1Correct)]
  };
}

// Задание 6: По реке
function genZad6() {
  const v = 12 + Math.floor(Math.random() * 5) * 2; // 12..20
  const flow = 2 + Math.floor(Math.random() * 3);   // 2..4
  const t1 = 2 + Math.floor(Math.random() * 2);     // 2 или 3
  const t2 = t1 + 1;
  // (v+flow)*t1 = (v-flow)*t2 => v*(t2-t1)=flow*(t1+t2) => v=flow*(t1+t2)
  const vCorrect = flow * (t1 + t2);
  return {
    text: `Катер прошёл путь между двумя пристанями по течению за ${t1} часа, а обратно — за ${t2} часа. Скорость течения ${flow} км/ч. Найди собственную скорость катера (км/ч).`,
    answers: [String(vCorrect)]
  };
}

// Задание 7: Две покупки (вариант 2)
function genZad7() {
  const total = 10000 + Math.floor(Math.random() * 5) * 2000; // 10000..18000
  const disc1 = 10 + Math.floor(Math.random() * 3) * 5;       // 10,15,20
  const disc2 = 15 + Math.floor(Math.random() * 3) * 5;       // 15,20,25
  const price1 = Math.round(total * (0.3 + Math.random() * 0.2));
  const price2 = total - price1;
  const newTotal = Math.round(price1 * (1 - disc1/100) + price2 * (1 - disc2/100));
  return {
    text: `Куртка и кроссовки вместе стоили ${total} рублей. После скидки ${disc1}% на куртку и ${disc2}% на кроссовки они стали стоить ${newTotal} рублей. Найди первоначальную цену куртки (руб.).`,
    answers: [String(price1)]
  };
}

// Задание 8: Одночлены
function genZad8() {
  const a = 2 + Math.floor(Math.random() * 3); // 2..4
  const b = 2 + Math.floor(Math.random() * 3); // 2..4
  const c = 1 + Math.floor(Math.random() * 3); // 1..3
  const d = 1 + Math.floor(Math.random() * 3); // 1..3
  const coef = Math.pow(-a, 3) * Math.pow(b, 2);
  const degX = 6 + 2 * c;
  const degY = 3 + 2 * d;
  return {
    text: `Упрости: (-${a}x²y)³ · (${b}xy²)². В ответе запиши коэффициент и степени через пробел: коэффициент степень_x степень_y`,
    answers: [`${coef} ${degX} ${degY}`, `${coef};${degX};${degY}`]
  };
}

// Задание 9: Многочлены
function genZad9() {
  const a = 2 + Math.floor(Math.random() * 3); // 2..4
  const b = 1 + Math.floor(Math.random() * 4); // 1..4
  const c = 1 + Math.floor(Math.random() * 3); // 1..3
  const d = 1 + Math.floor(Math.random() * 4); // 1..4
  // (ax - b)(x + c) - (x - d)(x + d)
  // = ax^2 + acx - bx - bc - (x^2 - d^2)
  // = (a-1)x^2 + (ac - b)x + (d^2 - bc)
  const A = a - 1;
  const B = a * c - b;
  const C = d * d - b * c;
  const Bstr = B >= 0 ? `+${B}` : `${B}`;
  const Cstr = C >= 0 ? `+${C}` : `${C}`;
  return {
    text: `Раскрой скобки и упрости: (${a}x - ${b})(x + ${c}) - (x - ${d})(x + ${d}). В ответе запиши многочлен без пробелов.`,
    answers: [`${A}x^2${Bstr}x${Cstr}`, `${A}x2${Bstr}x${Cstr}`]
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
  zad_7: 'Задание 7: Проценты. Две покупки (вариант 2)',
  zad_8: 'Задание 8: Одночлены',
  zad_9: 'Задание 9: Многочлены'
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
