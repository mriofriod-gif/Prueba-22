'use strict';

const QUESTIONS = [
  {
    topic: 'FRECUENCIAS WI-FI',
    question: '¿Cuál es una característica habitual de la banda Wi-Fi de 2.4 GHz?',
    options: ['Tiene mayor alcance y suele atravesar mejor algunos obstáculos', 'Siempre ofrece más velocidad que 5 GHz', 'No sufre interferencias', 'Solo funciona a pocos centímetros del router'],
    answer: 0,
    explanation: 'La banda de 2.4 GHz suele cubrir distancias mayores y atravesar obstáculos mejor, aunque puede estar más congestionada.'
  },
  {
    topic: 'FRECUENCIAS WI-FI',
    question: '¿Qué ventaja suele ofrecer la banda de 5 GHz frente a 2.4 GHz?',
    options: ['Mayor alcance en cualquier situación', 'Más velocidad potencial y menos congestión en muchos entornos', 'Atraviesa muros gruesos con mayor facilidad', 'No necesita un router compatible'],
    answer: 1,
    explanation: '5 GHz suele permitir velocidades más altas y tener menos interferencias, pero su alcance efectivo suele ser menor.'
  },
  {
    topic: 'COBERTURA Y ALCANCE',
    question: '¿Qué sucede normalmente cuando nos alejamos mucho del router Wi-Fi?',
    options: ['La señal siempre aumenta', 'La señal puede debilitarse y bajar la velocidad', 'El router cambia automáticamente a datos móviles', 'La contraseña deja de ser necesaria'],
    answer: 1,
    explanation: 'La intensidad de la señal normalmente disminuye con la distancia y puede reducir el rendimiento.'
  },
  {
    topic: 'OBSTÁCULOS',
    question: '¿Qué elemento puede reducir considerablemente la señal Wi-Fi?',
    options: ['Una hoja de papel', 'Un muro grueso de hormigón o concreto', 'El nombre de la red', 'El color de la luz del router'],
    answer: 1,
    explanation: 'Los materiales densos, como hormigón, ladrillo y metal, pueden atenuar bastante la señal inalámbrica.'
  },
  {
    topic: 'UBICACIÓN DEL ROUTER',
    question: '¿Dónde conviene ubicar un router para lograr una cobertura más uniforme?',
    options: ['Dentro de un armario metálico', 'En el suelo y detrás de muebles', 'En una zona central, elevada y despejada', 'Junto a muchos aparatos eléctricos'],
    answer: 2,
    explanation: 'Una ubicación central, elevada y despejada suele distribuir mejor la señal por el espacio.'
  },
  {
    topic: 'INTERFERENCIAS',
    question: '¿Cuál de estos dispositivos puede interferir con una red Wi-Fi de 2.4 GHz?',
    options: ['Un horno microondas en funcionamiento', 'Un teclado desconectado', 'Un cable HDMI sin conectar', 'Una memoria USB guardada'],
    answer: 0,
    explanation: 'Algunos hornos microondas y otros dispositivos pueden generar interferencias en la banda de 2.4 GHz.'
  },
  {
    topic: 'VELOCIDAD Y RENDIMIENTO',
    question: 'Si el plan de internet es rápido, ¿significa que todos los dispositivos tendrán esa misma velocidad por Wi-Fi?',
    options: ['Sí, siempre', 'No; influyen la señal, distancia, interferencias y capacidad del dispositivo', 'Sí, si la red tiene contraseña', 'No; el Wi-Fi nunca puede alcanzar buenas velocidades'],
    answer: 1,
    explanation: 'La velocidad real depende de varios factores: router, dispositivo, distancia, obstáculos, interferencias y congestión.'
  },
  {
    topic: 'CANALES WI-FI',
    question: '¿Para qué sirven los canales en una red Wi-Fi?',
    options: ['Para elegir la contraseña', 'Para organizar el uso del espectro de radio y reducir interferencias', 'Para aumentar físicamente el tamaño del router', 'Para conectar únicamente impresoras'],
    answer: 1,
    explanation: 'Los canales dividen el espectro disponible. Elegir uno menos congestionado puede mejorar el rendimiento.'
  },
  {
    topic: 'SEGURIDAD',
    question: '¿Cuál es una buena práctica para proteger una red Wi-Fi doméstica?',
    options: ['Dejar la red sin contraseña', 'Usar una contraseña fuerte y seguridad WPA2 o WPA3', 'Compartir la contraseña públicamente', 'Usar 12345678 como contraseña'],
    answer: 1,
    explanation: 'Una contraseña robusta y protocolos modernos como WPA2 o WPA3 ayudan a proteger la red.'
  },
  {
    topic: 'EXTENSIÓN DE COBERTURA',
    question: '¿Qué equipo puede ayudar a ampliar la cobertura Wi-Fi en una zona donde la señal es débil?',
    options: ['Un repetidor o un sistema mesh correctamente ubicado', 'Un mouse inalámbrico', 'Un monitor de mayor tamaño', 'Un cable de audio'],
    answer: 0,
    explanation: 'Un repetidor o un sistema mesh puede extender la cobertura. La ubicación y la calidad del enlace son importantes.'
  }
];

const STORAGE_KEY = 'evaluacion_wifi_intento_v2';
const $ = (id) => document.getElementById(id);

let studentName = '';
let quizQuestions = [];
let currentIndex = 0;
let selectedAnswer = null;
let secondsLeft = 30;
let timerId = null;
let answersLog = [];
let finished = false;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function showScreen(screenId) {
  ['welcome-screen', 'quiz-screen', 'result-screen'].forEach(id => $(id).classList.toggle('hidden', id !== screenId));
}

function startQuiz() {
  const name = $('student-name').value.trim().replace(/\s+/g, ' ');
  if (name.length < 3) {
    $('name-error').textContent = 'Ingresa tu nombre completo para continuar.';
    $('student-name').focus();
    return;
  }
  if (localStorage.getItem(STORAGE_KEY)) {
    showPreviousAttempt();
    return;
  }

  studentName = name;
  quizQuestions = shuffle(QUESTIONS);
  currentIndex = 0;
  answersLog = [];
  finished = false;
  // Se marca el intento antes de comenzar para evitar reinicios por recarga.
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    status: 'in_progress',
    studentName,
    startedAt: new Date().toISOString()
  }));
  showScreen('quiz-screen');
  renderQuestion();
}

function renderQuestion() {
  clearInterval(timerId);
  selectedAnswer = null;
  secondsLeft = 30;
  const q = quizQuestions[currentIndex];

  $('question-count').textContent = `PREGUNTA ${String(currentIndex + 1).padStart(2, '0')} / 10`;
  $('progress-fill').style.width = `${(currentIndex / quizQuestions.length) * 100}%`;
  $('question-topic').textContent = q.topic;
  $('question-text').textContent = q.question;
  $('answered-label').textContent = 'Selecciona una respuesta';
  $('next-btn').disabled = true;
  $('next-btn').innerHTML = currentIndex === quizQuestions.length - 1 ? 'Finalizar evaluación <span>✓</span>' : 'Continuar <span>→</span>';
  $('answers').innerHTML = '';

  q.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.querySelector('span:last-child').textContent = option;
    button.addEventListener('click', () => selectAnswer(index));
    $('answers').appendChild(button);
  });

  updateTimer();
  timerId = setInterval(() => {
    secondsLeft -= 1;
    updateTimer();
    if (secondsLeft <= 0) {
      clearInterval(timerId);
      goNext(true);
    }
  }, 1000);
}

function updateTimer() {
  $('time-left').textContent = `00:${String(secondsLeft).padStart(2, '0')}`;
  $('timer').classList.toggle('warning', secondsLeft <= 10);
}

function selectAnswer(index) {
  if (selectedAnswer !== null || finished) return;
  selectedAnswer = index;
  [...$('answers').children].forEach((button, i) => {
    button.classList.toggle('selected', i === index);
    button.disabled = true;
  });
  $('answered-label').textContent = 'Respuesta seleccionada';
  $('next-btn').disabled = false;
}

function recordAnswer(answer, timedOut = false) {
  const q = quizQuestions[currentIndex];
  answersLog.push({
    question: q.question,
    options: q.options,
    selected: answer,
    correct: q.answer,
    explanation: q.explanation,
    timedOut
  });
}

function goNext(timedOut = false) {
  if (selectedAnswer === null && secondsLeft > 0 && !timedOut) return;
  clearInterval(timerId);

  // Si el tiempo termina después de seleccionar una opción, se conserva esa respuesta.
  // Solo se marca como tiempo agotado cuando no se eligió ninguna alternativa.
  const unanswered = timedOut && selectedAnswer === null;
  recordAnswer(selectedAnswer, unanswered);
  currentIndex += 1;
  if (currentIndex >= quizQuestions.length) {
    finishQuiz();
  } else {
    renderQuestion();
  }
}

function finishQuiz() {
  clearInterval(timerId);
  finished = true;
  const correct = answersLog.filter(item => item.selected === item.correct).length;
  const timedOut = answersLog.filter(item => item.timedOut).length;
  const wrong = answersLog.length - correct - timedOut;
  const score = correct; // Cada pregunta vale 1 punto.
  const result = {
    status: 'completed',
    studentName,
    score: Number(score.toFixed(1)),
    correct,
    wrong,
    timedOut,
    completedAt: new Date().toISOString(),
    answers: answersLog
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
  showResult(result);
}

function showResult(result) {
  showScreen('result-screen');
  $('result-student').textContent = `Estudiante: ${result.studentName}`;
  $('final-score').textContent = Number(result.score).toFixed(1);
  $('score-fill').style.width = `${result.score * 10}%`;
  $('correct-count').textContent = result.correct;
  $('wrong-count').textContent = result.wrong;
  $('timeout-count').textContent = result.timedOut;

  let message = 'Sigue practicando: cada intento es una oportunidad para aprender.';
  if (result.score >= 9) message = '¡Excelente! Dominas muy bien los fundamentos de Wi-Fi.';
  else if (result.score >= 7) message = '¡Muy bien! Tienes una buena comprensión de las redes Wi-Fi.';
  else if (result.score >= 5) message = 'Buen esfuerzo. Repasa los temas y fortalece tus conocimientos.';
  $('score-message').textContent = message;
  $('result-title').textContent = result.score >= 7 ? '¡Buen trabajo!' : 'Evaluación finalizada';
  $('result-icon').textContent = result.score >= 7 ? '✓' : '↗';
  $('review-list').classList.add('hidden');
  $('review-btn').textContent = 'Revisar respuestas';
}

function showPreviousAttempt() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (saved.status === 'completed') {
    showResult(saved);
  } else {
    $('name-error').textContent = 'Ya existe un intento iniciado en este navegador. No se puede comenzar otro.';
  }
}

function toggleReview() {
  const list = $('review-list');
  const isHidden = list.classList.contains('hidden');
  if (!isHidden) {
    list.classList.add('hidden');
    $('review-btn').textContent = 'Revisar respuestas';
    return;
  }
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  list.innerHTML = '';
  (saved.answers || []).forEach((item, i) => {
    const correctText = item.options[item.correct];
    const selectedText = item.selected === null ? 'Sin respuesta (tiempo agotado)' : item.options[item.selected];
    const good = item.selected === item.correct;
    const article = document.createElement('article');
    article.className = 'review-item';
    const title = document.createElement('strong');
    title.textContent = `${i + 1}. ${item.question}`;
    const response = document.createElement('p');
    response.className = good ? 'good' : 'bad';
    response.textContent = `Tu respuesta: ${selectedText}`;
    const correct = document.createElement('p');
    correct.textContent = `Respuesta correcta: ${correctText}. ${item.explanation}`;
    article.append(title, response, correct);
    list.appendChild(article);
  });
  list.classList.remove('hidden');
  $('review-btn').textContent = 'Ocultar revisión';
}

$('start-btn').addEventListener('click', startQuiz);
$('student-name').addEventListener('keydown', event => {
  if (event.key === 'Enter') startQuiz();
});
$('student-name').addEventListener('input', () => $('name-error').textContent = '');
$('next-btn').addEventListener('click', () => goNext(false));
$('review-btn').addEventListener('click', toggleReview);

// Si se vuelve a cargar la página, no se permite reiniciar una prueba en curso.
// Se informa al estudiante en lugar de conceder un segundo intento.
window.addEventListener('load', () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;
  const attempt = JSON.parse(saved);
  if (attempt.status === 'completed') {
    showResult(attempt);
  } else {
    $('name-error').textContent = 'Ya existe una evaluación iniciada en este navegador. Si fue un error, solicita ayuda al docente.';
  }
});
