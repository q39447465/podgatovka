function on_lamp_2(){
    document.body.style.backgroundColor = "rgb(255, 234, 113)";
}
function off_lamp_2(){
    document.body.style.backgroundColor = "rgb(82, 82, 82)";
}

// --- ГЕНЕРАТОРЫ (числа рандомные, ответы считаются) ---

// Задача 1: статуэтка (золото / пустота)
function genTask1() {
  const V = 300 + Math.floor(Math.random() * 5) * 100; // 300..700 см³
  const P = 40 + Math.floor(Math.random() * 5) * 5;     // 40..60 Н
  const rho = 19300; // золото
  const m = P / 10; // кг
  const Vreal = Math.round((m / rho) * 1000000); // см³
  const hollow = V - Vreal;
  return {
    text: `На золотую статуэтку объёмом ${V} см³ действует сила тяжести, равная ${P} Н. Есть ли в статуэтке полость? Если есть, то определите её объём. Плотность золота ${rho} кг/м³.`,
    hint: `Сначала найди массу: m = P / g. Потом объём сплошного золота: V_з = m / ρ. Полость: V_пол = V − V_з.`,
    answers: [
      hollow > 0 ? `есть, ${hollow}` : 'нет',
      hollow > 0 ? `${hollow}` : '0',
      hollow > 0 ? `есть ${hollow} см³` : 'нет полости',
      hollow > 0 ? `есть, ${hollow} см³` : 'сплошная'
    ]
  };
}

// Задача 2: пружина (жёсткость + сила)
function genTask2() {
  const dx = 2 + Math.floor(Math.random() * 4); // 2..5 см
  const k = 300 + Math.floor(Math.random() * 5) * 50; // 300..500 Н/м
  const F = (k * dx) / 100; // Н
  return {
    text: `Один конец пружины закреплён. С какой силой нужно тянуть за другой конец пружины, чтобы растянуть её на ${dx} см? Коэффициент упругости пружины равен ${k} Н/м.`,
    hint: `Закон Гука: F = k · Δl. Переведи Δl из см в метры (${dx} см = ${dx/100} м).`,
    answers: [String(F), `${F} Н`, `${F}Н`]
  };
}

// Задача 3: вес на Земле и на Луне
function genTask3() {
  const V = 0.001 + Math.floor(Math.random() * 5) * 0.001; // 1..5 л
  const rho = 800 + Math.floor(Math.random() * 5) * 100;    // 800..1200
  const gL = 1.6;
  const m = rho * V;
  const Pz = Math.round(m * 10 * 10) / 10;
  const Pl = Math.round(m * gL * 10) / 10;
  return {
    text: `Чему равен вес ${V * 1000} л подсолнечного масла на Земле и на Луне? Плотность масла ${rho} кг/м³, ускорение свободного падения на Луне ${gL} м/с².`,
    hint: `Масса m = ρ · V (V в м³). Вес на Земле P_з = m · g, на Луне P_л = m · g_Л.`,
    answers: [
      `${Pz} ${Pl}`,
      `${Pz} Н, ${Pl} Н`,
      `${Pz}; ${Pl}`,
      `${Pz} ${Pl} Н`
    ]
  };
}

// Задача 4: ящик (равнодействующая сила)
function genTask4() {
  const m = 100 + Math.floor(Math.random() * 5) * 50; // 100..300 кг
  const F1 = 200 + Math.floor(Math.random() * 5) * 20; // 200..280 Н
  const F2 = 150 + Math.floor(Math.random() * 5) * 20; // 150..230 Н
  const Ftr = Math.round(0.3 * m * 10); // 30% веса
  const F = F1 + F2 - Ftr;
  return {
    text: `Два человека передвигают ящик массой ${m} кг, прикладывая горизонтальные силы, направленные вдоль одной прямой. Один человек тянет за ручку с силой ${F1} Н, другой толкает с силой ${F2} Н. Сила трения при движении составляет 30% от веса. Смогут ли они сдвинуть ящик с места? Если да, то чему равна равнодействующая сила, действующая на ящик?`,
    hint: `Вес ящика P = m · g. Сила трения F_тр = 0,3 · P. Равнодействующая: F = F1 + F2 − F_тр.`,
    answers: [
      F > 0 ? `да, ${F}` : 'нет',
      F > 0 ? `${F}` : '0',
      F > 0 ? `да ${F} Н` : 'нет',
      F > 0 ? `да, ${F} Н` : 'нет'
    ]
  };
}

// Задача 5: коэффициент трения по графику
function genTask5() {
  const Ftr = 1 + Math.floor(Math.random() * 5) * 0.5; // 1..3 Н
  const P = 2 + Math.floor(Math.random() * 5) * 0.5;   // 2..4 Н
  const mu = Math.round((Ftr / P) * 100) / 100;
  return {
    text: `Для исследования зависимости силы трения скольжения от веса бруска, скользящего по горизонтальной поверхности, помещают грузы разной массы. До результатам опыта был построен график, представленный на рисунке. Определите, чему равен коэффициент трения.`,
    hint: `Коэффициент трения μ = F_тр / P. Возьми любую точку графика: например, F_тр = ${Ftr} Н при P = ${P} Н.`,
    answers: [
      String(mu),
      mu.toFixed(2),
      mu.toFixed(2).replace('.', ',')
    ]
  };
}

const generators = [genTask1, genTask2, genTask3, genTask4, genTask5];
let renderedTasks = [];

function renderPhysicsTasks() {
  const container = document.getElementById('physics-tasks-list');
  if (!container) return;
  container.innerHTML = '';
  renderedTasks = [];

  generators.forEach((gen, i) => {
    const task = gen();
    renderedTasks.push(task);

    const card = document.createElement('div');
    card.className = 'task-card';

    const title = document.createElement('p');
    title.className = 'task-text';
    title.innerHTML = `<strong>Задача ${i + 1}.</strong> ${task.text}`;
    card.appendChild(title);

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

    // Кнопка подсказки
    const hintBtn = document.createElement('button');
    hintBtn.type = 'button';
    hintBtn.textContent = 'Подсказка';
    hintBtn.className = 'hint-btn';

    const hintText = document.createElement('p');
    hintText.className = 'hint-text';
    hintText.style.display = 'none';
    hintText.textContent = task.hint;

    hintBtn.addEventListener('click', () => {
      hintText.style.display = hintText.style.display === 'none' ? 'block' : 'none';
    });

    card.appendChild(hintBtn);
    card.appendChild(hintText);

    card.appendChild(feedback);
    container.appendChild(card);
  });
}

function checkAll() {
  const cards = document.querySelectorAll('#physics-tasks-list .task-card');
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
      feedback.textContent = '✅ Верно!';
      feedback.style.color = 'green';
    } else {
      feedback.textContent = '❌ Неверно, попробуй ещё раз.';
      feedback.style.color = 'red';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderPhysicsTasks();
  const btn = document.getElementById('check-all-btn');
  if (btn) btn.addEventListener('click', checkAll);
});