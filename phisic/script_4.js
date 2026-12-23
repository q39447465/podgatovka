function on_lamp_2(){
    document.body.style.backgroundColor = "rgb(255, 234, 113)";
}
function off_lamp_2(){
    document.body.style.backgroundColor = "rgb(82, 82, 82)";
}

////////////////////////////
////// Генераторы задач ////
////////////////////////////

// 1. Теория: Сила
function genZad1() {
  return {
    text: 'Сила — это ... (укажите, что это за величина, что она характеризует и в каких единицах измеряется).',
    answers: [
      'векторная величина, мера взаимодействия тел, измеряется в ньютонах',
      'мера взаимодействия тел, измеряется в ньютонах',
      'сила это векторная величина'
    ]
  };
}

// 2. Теория: Сила тяжести
function genZad2() {
  return {
    text: 'Сила тяжести — это ... (укажите, со стороны чего и на что она действует, куда направлена и по какой формуле вычисляется).',
    answers: [
      'сила, с которой земля притягивает к себе тело, направлена вертикально вниз, f=mg',
      'сила притяжения земли, направлена вниз, f=mg',
      'земля притягивает тело, вниз, f=mg'
    ]
  };
}

// 3. Теория: Сила упругости
function genZad3() {
  return {
    text: 'Сила упругости — это ... (укажите, при каком условии она возникает, куда направлена и каким законом описывается).',
    answers: [
      'сила, возникающая при деформации тела, направлена против деформации, закон гука f=kx',
      'сила при деформации, направлена против деформации, f=kx',
      'возникает при деформации, закон гука'
    ]
  };
}

// 4. Задача 1: статуэтка (золото / полость)
function genZad4() {
  const V = 300 + Math.floor(Math.random() * 5) * 100; // 300..700 см³
  const F = 40 + Math.floor(Math.random() * 5) * 5;    // 40..60 Н
  const rho = 19300; // золото
  const m = F / 10; // кг
  const Vreal = Math.round((m / rho) * 1000000); // см³
  const hollow = V - Vreal;
  return {
    text: `На золотую статуэтку объёмом ${V} см³ действует сила тяжести, равная ${F} Н. Есть ли в статуэтке полость? Если есть, то определите её объём. Плотность золота ${rho} кг/м³.`,
    answers: [
      hollow > 0 ? `есть, ${hollow}` : 'нет',
      hollow > 0 ? `${hollow}` : '0',
      hollow > 0 ? `есть ${hollow} см³` : 'нет полости',
      hollow > 0 ? `есть, ${hollow} см³` : 'сплошная'
    ]
  };
}

// 5. Задача 2: пружина (жёсткость + сила)
function genZad5() {
  const dx = 2 + Math.floor(Math.random() * 4); // 2..5 см
  const k = 300 + Math.floor(Math.random() * 5) * 50; // 300..500 Н/м
  const F = (k * dx) / 100; // Н
  return {
    text: `Один конец пружины закреплён. С какой силой нужно тянуть за другой конец пружины, чтобы растянуть её на ${dx} см? Коэффициент упругости пружины равен ${k} Н/м.`,
    answers: [String(F), `${F} Н`, `${F}Н`]
  };
}

// 6. Задача 3: вес на Земле и на Луне
function genZad6() {
  const V = 1 + Math.floor(Math.random() * 5); // 1..5 л
  const rho = 800 + Math.floor(Math.random() * 5) * 100; // 800..1200 кг/м³
  const gL = 1.6;
  const m = rho * (V / 1000); // кг
  const Pz = Math.round(m * 10 * 10) / 10;
  const Pl = Math.round(m * gL * 10) / 10;
  return {
    text: `Чему равен вес ${V} л подсолнечного масла на Земле и на Луне? Плотность масла ${rho} кг/м³, ускорение свободного падения на Луне ${gL} м/с².`,
    answers: [
      `${Pz} ${Pl}`,
      `${Pz} Н, ${Pl} Н`,
      `${Pz}; ${Pl}`,
      `${Pz} ${Pl} Н`
    ]
  };
}

// 7. Задача 4: ящик (равнодействующая сила)
function genZad7() {
  const m = 100 + Math.floor(Math.random() * 5) * 50; // 100..300 кг
  const F1 = 200 + Math.floor(Math.random() * 5) * 20; // 200..280 Н
  const F2 = 150 + Math.floor(Math.random() * 5) * 20; // 150..230 Н
  const Ftr = Math.round(0.3 * m * 10); // 30% веса
  const F = F1 + F2 - Ftr;
  return {
    text: `Два человека передвигают ящик массой ${m} кг, прикладывая горизонтальные силы, направленные вдоль одной прямой. Один человек тянет за ручку с силой ${F1} Н, другой толкает с силой ${F2} Н. Сила трения при движении составляет 30% от веса. Смогут ли они сдвинуть ящик с места? Если да, то чему равна равнодействующая сила, действующая на ящик?`,
    answers: [
      F > 0 ? `да, ${F}` : 'нет',
      F > 0 ? `${F}` : '0',
      F > 0 ? `да ${F} Н` : 'нет',
      F > 0 ? `да, ${F} Н` : 'нет'
    ]
  };
}

// 8. Задача 5: коэффициент трения по графику
function genZad8() {
  const Ftr = 1 + Math.floor(Math.random() * 5) * 0.5; // 1..3 Н
  const P = 2 + Math.floor(Math.random() * 5) * 0.5;   // 2..4 Н
  const mu = Math.round((Ftr / P) * 100) / 100;
  return {
    text: `Для исследования зависимости силы трения скольжения от веса бруска, скользящего по горизонтальной поверхности, помещают грузы разной массы. По результатам опыта был построен график. Определите, чему равен коэффициент трения.`,
    answers: [
      String(mu),
      mu.toFixed(2),
      mu.toFixed(2).replace('.', ',')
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
  zad_8: genZad8
};

const titles = {
  zad_1: 'Задание 1: Сила',
  zad_2: 'Задание 2: Сила тяжести',
  zad_3: 'Задание 3: Сила упругости',
  zad_4: 'Задача 1: Золотая статуэтка',
  zad_5: 'Задача 2: Пружина и сила',
  zad_6: 'Задача 3: Вес на Земле и Луне',
  zad_7: 'Задача 4: Ящик и равнодействующая',
  zad_8: 'Задача 5: Коэффициент трения'
};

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
    feedbackEl.textContent = '✅ Верно!';
    feedbackEl.style.color = 'green';
  } else {
    feedbackEl.textContent = '❌ Неверно, попробуй ещё раз.';
    feedbackEl.style.color = 'red';
  }
}

document.addEventListener('DOMContentLoaded', () => {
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
});