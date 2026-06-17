const lessons = [
  {
    title: "Account and Property Setup",
    tag: "Foundation",
    text: "Understand the difference between accounts, properties, streams, admin roles, and data retention.",
  },
  {
    title: "Events and Parameters",
    tag: "Tracking",
    text: "Learn how GA4 models behavior through events, recommended event names, and useful parameters.",
  },
  {
    title: "Conversions",
    tag: "Business value",
    text: "Mark meaningful events as conversions and connect them to landing pages, campaigns, and audiences.",
  },
  {
    title: "Traffic Acquisition",
    tag: "Channels",
    text: "Read source, medium, campaign, and default channel groups without mixing user and session views.",
  },
  {
    title: "Explorations",
    tag: "Analysis",
    text: "Build free-form reports, funnels, and path explorations for questions standard reports cannot answer.",
  },
  {
    title: "Reporting Rhythm",
    tag: "Workflow",
    text: "Turn weekly review into a repeatable habit: question, report, segment, insight, action, follow-up.",
  },
];

const goals = {
  acquisition: {
    title: "Acquire better traffic",
    report: "Reports > Acquisition > Traffic acquisition",
    event: "session_start, first_visit, page_view",
    action: "Compare conversion rate by source / medium before increasing spend.",
  },
  engagement: {
    title: "Improve content engagement",
    report: "Reports > Engagement > Pages and screens",
    event: "scroll, click, video_progress, file_download",
    action: "Find high-traffic pages with weak engagement and test clearer next steps.",
  },
  revenue: {
    title: "Increase conversions",
    report: "Reports > Monetization or Engagement > Conversions",
    event: "generate_lead, sign_up, begin_checkout, purchase",
    action: "Segment conversion paths by device category and landing page.",
  },
};

const questions = [
  {
    prompt: "A team wants to know which campaign brought converting sessions. Which report is the best first stop?",
    options: ["Traffic acquisition", "Realtime overview", "Tech details"],
    answer: 0,
  },
  {
    prompt: "In GA4, what is the basic unit used to record user behavior?",
    options: ["A session", "An event", "A dashboard"],
    answer: 1,
  },
  {
    prompt: "What should become a conversion?",
    options: ["Every page view", "A valuable business outcome", "Any metric that increases"],
    answer: 1,
  },
];

let progress = 42;
let currentQuestion = 0;

const lessonGrid = document.querySelector("#lessonGrid");
const labPanel = document.querySelector("#labPanel");
const progressValue = document.querySelector("#progressValue");
const progressBar = document.querySelector("#progressBar");
const quizQuestion = document.querySelector("#quizQuestion");
const quizOptions = document.querySelector("#quizOptions");
const quizResult = document.querySelector("#quizResult");
const nextQuestion = document.querySelector("#nextQuestion");

function renderLessons() {
  lessonGrid.innerHTML = lessons
    .map(
      (lesson, index) => `
        <article class="lesson-card">
          <span>Lesson ${index + 1} / ${lesson.tag}</span>
          <h3>${lesson.title}</h3>
          <p>${lesson.text}</p>
          <button class="button secondary" type="button" data-complete="${index}">Mark studied</button>
        </article>
      `,
    )
    .join("");
}

function renderGoal(goalKey) {
  const goal = goals[goalKey];
  labPanel.innerHTML = `
    <h3>${goal.title}</h3>
    <dl>
      <div>
        <dt>Open this GA4 report</dt>
        <dd>${goal.report}</dd>
      </div>
      <div>
        <dt>Watch these events</dt>
        <dd>${goal.event}</dd>
      </div>
      <div>
        <dt>First decision to make</dt>
        <dd>${goal.action}</dd>
      </div>
    </dl>
  `;
}

function updateProgress(amount) {
  progress = Math.min(100, progress + amount);
  progressValue.textContent = progress;
  progressBar.style.width = `${progress}%`;
}

function renderQuestion() {
  const question = questions[currentQuestion];
  quizResult.textContent = "";
  quizQuestion.textContent = question.prompt;
  quizOptions.innerHTML = question.options
    .map((option, index) => `<button type="button" data-answer="${index}">${option}</button>`)
    .join("");
}

lessonGrid?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-complete]");
  if (!button || button.disabled) return;

  button.textContent = "Studied";
  button.disabled = true;
  updateProgress(6);
});

document.querySelectorAll(".segment-control button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segment-control button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderGoal(button.dataset.goal);
  });
});

quizOptions?.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const question = questions[currentQuestion];
  const selected = Number(button.dataset.answer);
  const isCorrect = selected === question.answer;

  quizOptions.querySelectorAll("button").forEach((optionButton) => {
    optionButton.disabled = true;
    if (Number(optionButton.dataset.answer) === question.answer) {
      optionButton.classList.add("correct");
    }
  });

  if (!isCorrect) button.classList.add("wrong");
  quizResult.textContent = isCorrect ? "Correct. That is the right first move." : "Close. Review the highlighted answer.";
  if (isCorrect) updateProgress(4);
});

nextQuestion?.addEventListener("click", () => {
  currentQuestion = (currentQuestion + 1) % questions.length;
  renderQuestion();
});

renderLessons();
renderGoal("acquisition");
renderQuestion();
