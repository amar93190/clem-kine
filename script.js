const questions = [
  {
    text: "Est-ce que tu peux plier tes doigts en arriere facilement, plus que la plupart des gens ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Je ne sais pas", value: "unknown" },
    ],
  },
  {
    text: "Est-ce que tu te fais souvent des entorses, aux chevilles ou aux poignets par exemple, meme sans vraiment tomber ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Parfois", value: "maybe" },
    ],
  },
  {
    text: "Est-ce que tu ressens des douleurs dans les articulations, comme les genoux, les hanches ou les epaules, au quotidien ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Parfois", value: "maybe" },
    ],
  },
  {
    text: "Est-ce que tu te sens souvent tres fatigue(e), meme apres une bonne nuit de sommeil ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Parfois", value: "maybe" },
    ],
  },
  {
    text: "Est-ce que tu as deja eu l'impression qu'une articulation se deboite ou lache pendant un mouvement ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Je ne suis pas sur(e)", value: "unknown" },
    ],
  },
  {
    text: "Est-ce que ta peau est tres souple ou elastique comparee a celle de tes amis ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Je n'ai jamais remarque", value: "unknown" },
    ],
  },
  {
    text: "Est-ce que tu evites certains sports ou certaines activites parce que tu as peur de te blesser ou d'avoir mal ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Parfois", value: "maybe" },
    ],
  },
  {
    text: "Est-ce que quelqu'un dans ta famille a les memes douleurs ou la meme souplesse extreme que toi ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Je ne sais pas", value: "unknown" },
    ],
  },
  {
    text: "Est-ce que tu as deja consulte un medecin pour des douleurs articulaires et qu'on t'a dit que tout etait normal ?",
    answers: [
      { label: "Oui", value: "yes" },
      { label: "Non", value: "no" },
      { label: "Je n'ai jamais consulte pour ca", value: "unknown" },
    ],
  },
  {
    text: "Est-ce que ces symptomes impactent ta vie scolaire ou sociale, par exemple cours rates ou sorties evitees ?",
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
    currentQuestion === questions.length - 1 ? "Voir mon resultat" : "Suivant";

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
    resultTitle.textContent = "Plusieurs signes peuvent faire penser a une hypermobilite symptomatique.";
    resultText.textContent =
      "Tu as repondu oui a beaucoup de questions. Cela ne veut pas dire que tu as forcement un hEDS, mais ce serait pertinent d'en parler a un medecin ou a un professionnel de sante. Tu peux lire la suite du site pour mieux comprendre la pathologie et l'orientation possible.";
  } else if (yes >= 3 || uncertain >= 4) {
    result.classList.add("neutral");
    resultTitle.textContent = "Certaines reponses meritent d'etre observees.";
    resultText.textContent =
      "Tes reponses montrent quelques signes ou plusieurs incertitudes. Le mieux est de te renseigner, de noter tes symptomes, puis d'en parler si les douleurs, la fatigue ou l'instabilite te genent dans la vie quotidienne.";
  } else {
    result.classList.add("low");
    resultTitle.textContent = "Tes reponses correspondent peu aux signes decrits.";
    resultText.textContent =
      "D'apres ce questionnaire, tu sembles peu concerne(e) par les signes presentes ici. Si tu as quand meme des douleurs ou des inquietudes, un professionnel de sante reste la bonne personne pour t'aider.";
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
