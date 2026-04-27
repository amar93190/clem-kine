const questions = [
  {
    text: "Est-ce que tu peux plier tes doigts en arrière facilement, plus que la plupart des gens ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Je ne sais pas", value: "unknown" },
    ],
  },
  {
    text: "Est-ce que tu te fais souvent des entorses, aux chevilles ou aux poignets par exemple, même sans vraiment tomber ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Parfois", value: "maybe" },
    ],
  },
  {
    text: "Est-ce que tu ressens des douleurs dans les articulations, comme les genoux, les hanches ou les épaules, au quotidien ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Parfois", value: "maybe" },
    ],
  },
  {
    text: "Est-ce que tu te sens souvent très fatigué(e), même après une bonne nuit de sommeil ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Parfois", value: "maybe" },
    ],
  },
  {
    text: "Est-ce que tu as déjà eu l'impression qu'une articulation se déboîte ou lâche pendant un mouvement ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Je ne suis pas sûr(e)", value: "unknown" },
    ],
  },
  {
    text: "Est-ce que ta peau est très souple ou élastique comparée à celle de tes amis ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Je n'ai jamais remarqué", value: "unknown" },
    ],
  },
  {
    text: "Est-ce que tu évites certains sports ou certaines activités parce que tu as peur de te blesser ou d'avoir mal ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Parfois", value: "maybe" },
    ],
  },
  {
    text: "Est-ce que quelqu'un dans ta famille a les mêmes douleurs ou la même souplesse extrême que toi ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Je ne sais pas", value: "unknown" },
    ],
  },
  {
    text: "Est-ce que tu as déjà consulté un médecin pour des douleurs articulaires et qu'on t'a dit que tout était normal ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Je n'ai jamais consulté pour ça", value: "unknown" },
    ],
  },
  {
    text: "Est-ce que ces symptômes impactent ta vie scolaire ou sociale, par exemple cours ratés ou sorties évitées ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Parfois", value: "maybe" },
    ],
  },
];

const quizModal = document.querySelector("#quizModal");
const quizStart = document.querySelector("#quizStart");
const quiz = document.querySelector("#quiz");
const startQuiz = document.querySelector("#startQuiz");
const openQuizButtons = document.querySelectorAll("[data-open-quiz]");
const closeQuizButtons = document.querySelectorAll("[data-close-quiz]");
const progressLabel = document.querySelector("#progressLabel");
const answeredLabel = document.querySelector("#answeredLabel");
const progressBar = document.querySelector("#progressBar");
const questionCount = document.querySelector("#questionCount");
const questionText = document.querySelector("#questionText");
const answerOptions = document.querySelector("#answerOptions");
const validationMessage = document.querySelector("#validationMessage");
const prevQuestion = document.querySelector("#prevQuestion");
const nextQuestion = document.querySelector("#nextQuestion");
const result = document.querySelector("#result");
const resultTitle = document.querySelector("#resultTitle");
const resultText = document.querySelector("#resultText");
const restartQuiz = document.querySelector("#restartQuiz");

let currentQuestion = 0;
let responses = Array(questions.length).fill(null);

function openQuiz() {
  quizModal.classList.add("is-open");
  document.body.classList.add("modal-open");
}

function closeQuiz() {
  quizModal.classList.remove("is-open");
  document.body.classList.remove("modal-open");
}

function showStart() {
  quizStart.classList.add("is-active");
  quiz.classList.remove("is-active");
  result.hidden = true;
}

function showQuestion(index) {
  currentQuestion = index;
  quizStart.classList.remove("is-active");
  quiz.classList.add("is-active");
  result.hidden = true;
  validationMessage.hidden = true;

  const question = questions[currentQuestion];
  const answered = responses.filter(Boolean).length;
  const progress = Math.round((answered / questions.length) * 100);

  progressLabel.textContent = `Question ${currentQuestion + 1} sur ${questions.length}`;
  answeredLabel.textContent = `${progress}%`;
  progressBar.style.width = `${progress}%`;
  questionCount.textContent = `Question ${currentQuestion + 1}`;
  questionText.textContent = question.text;
  answerOptions.replaceChildren();

  question.answers.forEach((answer) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "current-question";
    input.value = answer.value;
    input.checked = responses[currentQuestion] === answer.value;

    input.addEventListener("change", () => {
      responses[currentQuestion] = answer.value;
      validationMessage.hidden = true;
      updateProgressOnly();
    });

    label.append(input, document.createTextNode(answer.label));
    answerOptions.append(label);
  });

  prevQuestion.disabled = currentQuestion === 0;
  nextQuestion.textContent =
    currentQuestion === questions.length - 1 ? "Voir mon résultat" : "Suivant";

  const slide = document.querySelector(".question-slide");
  slide.classList.remove("is-changing");
  window.requestAnimationFrame(() => {
    slide.classList.add("is-changing");
  });
}

function updateProgressOnly() {
  const answered = responses.filter(Boolean).length;
  const progress = Math.round((answered / questions.length) * 100);
  answeredLabel.textContent = `${progress}%`;
  progressBar.style.width = `${progress}%`;
}

function showResult() {
  const yes = responses.filter((value) => value === "yes").length;
  const uncertain = responses.filter(
    (value) => value === "maybe" || value === "unknown",
  ).length;

  quiz.classList.remove("is-active");
  result.hidden = false;
  result.className = "quiz-step result-card";
  progressBar.style.width = "100%";
  answeredLabel.textContent = "100%";

  if (yes >= 6) {
    result.classList.add("warning");
    resultTitle.textContent = "Plusieurs signes peuvent faire penser à une hypermobilité symptomatique.";
    resultText.textContent =
      "Tu as répondu oui à beaucoup de questions. Cela ne veut pas dire que tu as forcément un hEDS, mais ce serait pertinent d'en parler à un médecin ou à un professionnel de santé. Tu peux lire la suite du site pour mieux comprendre la pathologie et l'orientation possible.";
  } else if (yes >= 3 || uncertain >= 4) {
    result.classList.add("neutral");
    resultTitle.textContent = "Certaines réponses méritent d'être observées.";
    resultText.textContent =
      "Tes réponses montrent quelques signes ou plusieurs incertitudes. Le mieux est de te renseigner, de noter tes symptômes, puis d'en parler si les douleurs, la fatigue ou l'instabilité te gênent dans la vie quotidienne.";
  } else {
    result.classList.add("low");
    resultTitle.textContent = "Tes réponses correspondent peu aux signes décrits.";
    resultText.textContent =
      "D'après ce questionnaire, tu sembles peu concerné(e) par les signes présentés ici. Si tu as quand même des douleurs ou des inquiétudes, un professionnel de santé reste la bonne personne pour t'aider.";
  }
}

openQuizButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openQuiz();
    showStart();
  });
});

closeQuizButtons.forEach((button) => {
  button.addEventListener("click", closeQuiz);
});

startQuiz.addEventListener("click", () => {
  showQuestion(0);
});

prevQuestion.addEventListener("click", () => {
  if (currentQuestion > 0) {
    showQuestion(currentQuestion - 1);
  }
});

nextQuestion.addEventListener("click", () => {
  if (!responses[currentQuestion]) {
    validationMessage.hidden = false;
    return;
  }

  if (currentQuestion === questions.length - 1) {
    showResult();
    return;
  }

  showQuestion(currentQuestion + 1);
});

restartQuiz.addEventListener("click", () => {
  responses = Array(questions.length).fill(null);
  showQuestion(0);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && quizModal.classList.contains("is-open")) {
    closeQuiz();
  }
});

const animatedElements = document.querySelectorAll(
  ".intro-band, .section, .content-grid article, .info-card, .tip, .closing-note",
);

animatedElements.forEach((element, index) => {
  element.classList.add("reveal-on-scroll");
  element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 80}ms`);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -70px 0px",
    },
  );

  animatedElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  animatedElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}

openQuiz();
showStart();
