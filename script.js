const box = document.getElementById('myBox');
const button = document.getElementById('colorButton');

function on_lamp_2(){
    document.body.style.backgroundColor = "rgb(255, 234, 113)";
}
function off_lamp_2(){
    document.body.style.backgroundColor = "rgb(82, 82, 82)";
}

////////////////////////////
///////// Задачи ///////////
////////////////////////////
const allTasks = {
  zad_1: {
    title: 'Задание 1: Проценты. Две покупки',
    items: [
      {
        text: 'Куртка и кроссовки вместе стоили 9000 рублей. После скидки 20% на куртку и 10% на кроссовки они стали стоить 7600 рублей. Найди первоначальную цену куртки (руб.).',
        answers: ['5000']
      },
      {
        text: 'Куртка и кроссовки вместе стоили 9000 рублей. После скидки 20% на куртку и 10% на кроссовки они стали стоить 7600 рублей. Найди первоначальную цену кроссовок (руб.).',
        answers: ['4000']
      }
    ]
  },
  zad_2: {
    title: 'Задание 2: Проценты. Смешивание растворов',
    items: [
      {
        text: 'Смешали 15%-й и 25%-й растворы соли и получили 400 г 20%-го раствора. Сколько граммов 15%-го раствора взяли?',
        answers: ['200']
      }
    ]
  },
  zad_3: {
    title: 'Задание 3: Проценты. Чтение книги',
    items: [
      {
        text: 'В первый день ученик прочитал 25% книги, во второй — 40% оставшихся страниц, а в третий — ещё 20 страниц. После этого осталось прочитать 80 страниц. Сколько страниц в книге?',
        answers: ['200']
      }
    ]
  },
  zad_4: {
    title: 'Задание 4: Движение. Поезд и мост',
    items: [
      {
        text: 'Поезд движется с постоянной скоростью. Мимо столба он проходит за 8 секунд, а мост длиной 500 м — за 33 секунды. Найди длину поезда (м).',
        answers: ['160']
      }
    ]
  },
  zad_5: {
    title: 'Задание 5: Движение. Вдогонку',
    items: [
      {
        text: 'Первый велосипедист выехал из посёлка. Через 30 минут вслед за ним выехал второй, скорость которого на 5 км/ч больше. Он догнал первого через 1,5 часа после своего выезда. Найди скорость первого велосипедиста (км/ч).',
        answers: ['10']
      }
    ]
  },
  zad_6: {
    title: 'Задание 6: Движение. По реке',
    items: [
      {
        text: 'Катер прошёл путь между двумя пристанями по течению за 2 часа, а обратно — за 3 часа. Скорость течения 3 км/ч. Найди собственную скорость катера (км/ч).',
        answers: ['15']
      }
    ]
  },
  zad_7: {
    title: 'Задание 7: Проценты. Две покупки (вариант 2)',
    items: [
      {
        text: 'Куртка и кроссовки вместе стоили 12000 рублей. После скидки 15% на куртку и 20% на кроссовки они стали стоить 10100 рублей. Найди первоначальную цену куртки (руб.).',
        answers: ['3000']
      }
    ]
  },
  zad_8: {
    title: 'Задание 8: Одночлены',
    items: [
      {
        text: 'Упрости: (-3x²y)³ · (2xy²)². В ответе запиши коэффициент и степени через пробел: коэффициент степень_x степень_y (например: -108 8 7)',
        answers: ['-108 8 7', '-108;8;7']
      }
    ]
  },
  zad_9: {
    title: 'Задание 9: Многочлены',
    items: [
      {
        text: 'Раскрой скобки и упрости: (3x - 2)(x + 5) - (x - 3)(x + 3). В ответе запиши многочлен без пробелов.',
        answers: ['2x^2+13x-1', '2x2+13x-1', '2x^2 + 13x - 1']
      }
    ]
  }
};

let currentCategory = 'zad_1';
let currentTask = null;

function showRandomTask(categoryKey = currentCategory) {
  currentCategory = categoryKey;
  const category = allTasks[categoryKey];
  const picEl = document.getElementById('pic');
  const textEl = document.getElementById('task-text');
  const titleEl = document.getElementById('task-title');
  const inputEl = document.getElementById('answer-input');
  const feedbackEl = document.getElementById('feedback');

  if (!category) return;

  titleEl.textContent = category.title;

  const index = Math.floor(Math.random() * category.items.length);
  currentTask = category.items[index];

  if (currentTask.text) {
    textEl.textContent = currentTask.text;
    textEl.style.display = 'block';
  } else {
    textEl.textContent = '';
    textEl.style.display = 'none';
  }

  if (currentTask.src) {
    picEl.src = currentTask.src;
    picEl.style.display = 'block';
  } else {
    picEl.src = '';
    picEl.style.display = 'none';
  }

  inputEl.value = '';
  feedbackEl.textContent = '';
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

  if (currentTask.answers.includes(userAnswer)) {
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