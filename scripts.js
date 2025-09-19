let questions = [
  {
    "question_en": "What time do you usually wake up?",
    "question_pt": "Que horas você geralmente acorda?",
    "options": {
      "a": "I usually wake up at 7 a.m.",
      "b": "I waking up at 7 a.m.",
      "c": "I will wake up at 7 a.m.",
      "d": "I woke up at 7 a.m."
    },
    "answer": "a",
    "topic": "Present Simple"
  },
  {
    "question_en": "Where does she live?",
    "question_pt": "Onde ela mora?",
    "options": {
      "a": "She living in London.",
      "b": "She lives in London.",
      "c": "She live in London.",
      "d": "She will lives in London."
    },
    "answer": "b",
    "topic": "Present Simple"
  },
  {
    "question_en": "When do they play football?",
    "question_pt": "Quando eles jogam futebol?",
    "options": {
      "a": "They play football on Sundays.",
      "b": "They playing football on Sundays.",
      "c": "They are play football on Sundays.",
      "d": "They played football on Sundays."
    },
    "answer": "a",
    "topic": "Present Simple"
  },
  {
    "question_en": "Who teaches you English?",
    "question_pt": "Quem te ensina inglês?",
    "options": {
      "a": "My teacher teach me English.",
      "b": "My teacher teaching me English.",
      "c": "My teacher teaches me English.",
      "d": "My teacher will teach me English."
    },
    "answer": "c",
    "topic": "Present Simple"
  }
];

let currentQuestion = {};

document.addEventListener("DOMContentLoaded", () => {
  // Carregar primeira pergunta diretamente
  loadNewQuestion();

  document.getElementById("show-translation").addEventListener("click", () => {
    document.getElementById("translation").classList.remove("hidden");
  });

  document.getElementById("next-btn").addEventListener("click", () => {
    loadNewQuestion();
  });
});

function loadNewQuestion() {
  // Reset
  document.getElementById("options-container").innerHTML = "";
  document.getElementById("translation").classList.add("hidden");
  document.getElementById("next-btn").classList.add("hidden");

  // Escolher pergunta aleatória
  currentQuestion = questions[Math.floor(Math.random() * questions.length)];

  // Mostrar pergunta
  document.getElementById("question").innerText = currentQuestion.question_en;
  document.getElementById("translation").innerText = currentQuestion.question_pt;

  // Mostrar alternativas
  for (let key in currentQuestion.options) {
    let btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.innerText = `${key}) ${currentQuestion.options[key]}`;
    btn.addEventListener("click", () => checkAnswer(key, btn));
    document.getElementById("options-container").appendChild(btn);
  }
}

function checkAnswer(selected, btn) {
  let correctAnswer = currentQuestion.answer;

  if (selected === correctAnswer) {
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
    // Destacar a resposta correta
    let buttons = document.querySelectorAll(".option-btn");
    buttons.forEach(b => {
      if (b.innerText.startsWith(correctAnswer)) {
        b.classList.add("correct");
      }
    });
  }

  // Desabilitar todos os botões
  let buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(b => (b.disabled = true));

  // Mostrar botão próxima pergunta
  document.getElementById("next-btn").classList.remove("hidden");
}