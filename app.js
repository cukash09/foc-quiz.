// Quiz content is based on the four supplied chapter slide decks.
const QUIZ = {
  "title": "Quiz: Discovering Computers",
  "description": "35 questions from Chapters 1–4",
  "sections": [
    {
      "title": "Chapter 1 · Digital Foundations",
      "subtitle": "Questions 1–6",
      "type": "mcq",
      "questions": [
        [
          "What does digital literacy mean?",
          [
            "Knowing how to use only one app",
            "Having current knowledge and understanding of computers, mobile devices, and the web",
            "Learning only how to write code",
            "Using a computer without Internet access"
          ],
          1
        ],
        [
          "What is a computer?",
          [
            "An electronic device that operates under instructions stored in its memory",
            "A printing device only",
            "A connected network",
            "A game program"
          ],
          0
        ],
        [
          "What is the first step when a computer is given data?",
          [
            "Output",
            "Storage",
            "Input",
            "Printing"
          ],
          2
        ],
        [
          "Which device converts printed text and images into a form a computer can process?",
          [
            "Speaker",
            "Scanner",
            "Printer",
            "Monitor"
          ],
          1
        ],
        [
          "Which device produces text and images on paper?",
          [
            "Keyboard",
            "Mouse",
            "Printer",
            "Microphone"
          ],
          2
        ],
        [
          "What is the pointer on a screen?",
          [
            "A small symbol controlled by a pointing device",
            "The name of a website",
            "A power cable",
            "A saved file"
          ],
          0
        ]
      ]
    },
    {
      "title": "Chapter 2 · The Internet",
      "subtitle": "Questions 7–13",
      "type": "mcq",
      "questions": [
        [
          "What is the Internet?",
          [
            "A word-processing program",
            "A worldwide collection of networks connecting people and organizations",
            "One large website",
            "A type of printer"
          ],
          1
        ],
        [
          "According to the slides, when did ARPANET become functional?",
          [
            "1950",
            "1969",
            "1984",
            "2001"
          ],
          1
        ],
        [
          "What is an ISP?",
          [
            "A business that provides people and organizations with Internet access",
            "A type of IP address",
            "A browser program",
            "An audio recording device"
          ],
          0
        ],
        [
          "What does bandwidth represent?",
          [
            "The number of computers in a home",
            "The amount of data that travels over a network",
            "The size of a screen",
            "The speed of a printer"
          ],
          1
        ],
        [
          "What does an IP address do?",
          [
            "It uniquely identifies a device connected to the Internet",
            "It converts text into an image",
            "It shuts down a computer",
            "It manages a calendar"
          ],
          0
        ],
        [
          "What does a DNS server do?",
          [
            "It translates a domain name into its associated IP address",
            "It makes a printed copy",
            "It charges a battery",
            "It stores only pictures"
          ],
          0
        ],
        [
          "What is a Wi-Fi hot spot?",
          [
            "A wireless network location that provides Internet access to mobile devices",
            "A type of hard drive",
            "The first page of a book",
            "A cable that connects a printer"
          ],
          0
        ]
      ]
    },
    {
      "title": "Chapter 3 · Computers & Devices",
      "subtitle": "Questions 14–21",
      "type": "mcq",
      "questions": [
        [
          "What is a portable computer designed to be carried from place to place called?",
          [
            "Mainframe",
            "Mobile computer",
            "Server farm",
            "Desktop"
          ],
          1
        ],
        [
          "Which describes a laptop?",
          [
            "A screen in its lid and a keyboard in its base",
            "It has only a touch screen",
            "It dispenses cash to people",
            "It is a large server in a room"
          ],
          0
        ],
        [
          "Which describes a tablet?",
          [
            "A stationary computer that cannot be carried",
            "A lightweight device with a touch screen",
            "It is a printing device",
            "It is a server that provides services"
          ],
          1
        ],
        [
          "What is the purpose of a server?",
          [
            "To let one person play a game only",
            "To provide services to other computers or devices on a network",
            "To scan papers",
            "To create domain names"
          ],
          1
        ],
        [
          "What does a terminal usually enable a user to do?",
          [
            "Send data to or receive information from a server/host",
            "Generate electricity",
            "Disconnect a network from the Internet",
            "Add a touch screen to a printer"
          ],
          0
        ],
        [
          "An ATM is an example of which type of device?",
          [
            "Special-purpose terminal",
            "Operating system",
            "Search engine",
            "Database"
          ],
          0
        ],
        [
          "What does server virtualization enable?",
          [
            "Software to make one physical server emulate one or more virtual servers",
            "A laptop to become a printer",
            "An IP address to become a domain name",
            "Data to be deleted"
          ],
          0
        ],
        [
          "Where is an embedded computer commonly found?",
          [
            "Inside another device to perform a specific task",
            "Only in a server farm",
            "On every web page",
            "On printed paper"
          ],
          0
        ]
      ]
    },
    {
      "title": "Chapter 4 · Programs & Apps",
      "subtitle": "Questions 22–30",
      "type": "mcq",
      "questions": [
        [
          "What is a program, or software?",
          [
            "A series of related instructions that tells a computer what tasks to perform",
            "A device used to connect to a network",
            "A domain name",
            "A type of data input"
          ],
          0
        ],
        [
          "What does an operating system do?",
          [
            "It coordinates activities among a computer or mobile device’s hardware",
            "It creates the Internet",
            "It only writes emails",
            "It prints papers"
          ],
          0
        ],
        [
          "What is an application, or app, generally designed to do?",
          [
            "Help users be productive or complete personal tasks",
            "Become a cable",
            "Replace an ISP",
            "Turn off the screen"
          ],
          0
        ],
        [
          "What is word-processing software used for?",
          [
            "Creating and editing documents",
            "Managing a network only",
            "Printing money",
            "Changing DNS"
          ],
          0
        ],
        [
          "What does presentation software help users create?",
          [
            "Visual aids for communicating ideas to a group",
            "Managing server hardware",
            "Entering data only by voice",
            "Creating an IP address"
          ],
          0
        ],
        [
          "How does spreadsheet software organize data?",
          [
            "In rows and columns, and it can perform calculations",
            "Only pictures and audio",
            "Only web addresses",
            "Cables and ports"
          ],
          0
        ],
        [
          "What is a database?",
          [
            "A collection of data organized for access, retrieval, and use",
            "A device with a screen",
            "A type of wireless connection",
            "A game program only"
          ],
          0
        ],
        [
          "What does freeware mean?",
          [
            "Software available to use at no cost",
            "Software that works without instructions",
            "A hardware device",
            "Paid Internet access"
          ],
          0
        ],
        [
          "Which is an example of a productivity application?",
          [
            "Calendar and contact management",
            "A cable router",
            "IP address",
            "Hot spot"
          ],
          0
        ]
      ]
    },
    {
      "title": "Fill in the blanks",
      "subtitle": "Questions 31–35",
      "type": "fill",
      "questions": [
        [
          "Entering data into a computer is called ______.",
          [
            "input"
          ]
        ],
        [
          "The text name that corresponds to an IP address is called a ______.",
          [
            "domain name",
            "domain"
          ]
        ],
        [
          "A network of several servers in one location is called a ______.",
          [
            "server farm"
          ]
        ],
        [
          "Software that coordinates hardware activities is called an ______.",
          [
            "operating system",
            "os"
          ]
        ],
        [
          "Software that organizes data in rows and columns is called a ______.",
          [
            "spreadsheet"
          ]
        ]
      ]
    }
  ],
  "questionsTotal": 35
};
const FORMSUBMIT_EMAIL = "sacidahmed987@gmail.com";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const LETTERS = ["A", "B", "C", "D"];
let submitted = false;
let toastTimer;

function escapeHTML(value) {
  return String(value).replace(/[&<>\"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function normalize(value) {
  return String(value).toLowerCase().trim().replace(/[’']/g, "'").replace(/\s+/g, " ").replace(/[.?!,]/g, "");
}
function flatQuestions() {
  let number = 0;
  return QUIZ.sections.flatMap((section, sectionIndex) => section.questions.map(question => ({section, sectionIndex, question, number: ++number})));
}
const allQuestions = flatQuestions();

function renderQuiz() {
  const container = $("#quizContainer");
  let number = 0;
  container.innerHTML = QUIZ.sections.map((section, sectionIndex) => {
    const heading = `<div class="chapter-heading"><span class="chapter-kicker">${section.subtitle}</span>${section.title}</div>`;
    const cards = section.questions.map((question, localIndex) => {
      number += 1;
      const card = `<article class="question-card" id="question-${number}" data-question="${number}" style="animation-delay:${Math.min(localIndex * 35, 210)}ms">
        <p class="question-title"><span class="question-index">${String(number).padStart(2,"0")}</span><span>${escapeHTML(question[0])}</span></p>
        ${section.type === "mcq" ? `<div class="question-options">${question[1].map((option, optionIndex) => `<label class="option" data-option="${optionIndex}"><input type="radio" name="q${number}" value="${optionIndex}" aria-label="${LETTERS[optionIndex]}: ${escapeHTML(option)}"><span class="option-letter">${LETTERS[optionIndex]}</span><span>${escapeHTML(option)}</span></label>`).join("")}</div>` : `<input class="fill-input" type="text" name="q${number}" placeholder="Type your answer…" autocomplete="off" aria-label="Answer to question ${number}"><p class="answer-hint">One word or phrase is enough.</p>`}
      </article>`;
      return card;
    }).join("");
    return heading + cards;
  }).join("");
  renderQuestionMap();
}

function renderQuestionMap() {
  $("#questionMap").innerHTML = allQuestions.map(({number}) => `<button class="map-button" type="button" data-jump="${number}" aria-label="Go to question ${number}">${number}</button>`).join("");
}
function isAnswered(number) {
  const selected = $(`[name="q${number}"]:checked`);
  const fill = $(`[name="q${number}"]`);
  return Boolean(selected || (fill && fill.value.trim()));
}
function updateProgress() {
  const answered = allQuestions.filter(({number}) => isAnswered(number)).length;
  const percent = Math.round(answered / QUIZ.questionsTotal * 100);
  $("#answeredCount").textContent = answered;
  $("#sideAnswered").textContent = answered;
  $("#progressPercent").textContent = `${percent}%`;
  $("#progressFill").style.width = `${percent}%`;
  $("#progressRing").style.setProperty("--ring-angle", `${percent * 3.6}deg`);
  allQuestions.forEach(({number}) => {
    const button = $(`[data-jump="${number}"]`);
    if (button) button.classList.toggle("answered", isAnswered(number));
  });
}

function readAnswer(item) {
  const {section, question, number} = item;
  if (section.type === "mcq") {
    const selected = $(`[name="q${number}"]:checked`);
    return selected ? Number(selected.value) : null;
  }
  return $(`[name="q${number}"]`).value.trim();
}
function correctAnswer(item) {
  const {section, question} = item;
  return section.type === "mcq" ? question[1][question[2]] : question[1][0];
}
function checkAnswer(item, answer) {
  const {section, question} = item;
  if (section.type === "mcq") return answer !== null && answer === question[2];
  return question[1].some(correct => normalize(correct) === normalize(answer));
}
function printableAnswer(item, answer) {
  if (answer === null || answer === "") return "No answer";
  if (item.section.type === "mcq") return `${LETTERS[answer]}. ${item.question[1][answer]}`;
  return answer;
}

function showResults() {
  const answers = allQuestions.map(item => ({...item, answer: readAnswer(item)}));
  const score = answers.filter(item => checkAnswer(item, item.answer)).length;
  const wrong = answers.length - score;
  const percent = Math.round(score / QUIZ.questionsTotal * 100);
  answers.forEach(item => {
    const card = $(`#question-${item.number}`);
    const correct = checkAnswer(item, item.answer);
    card.classList.toggle("is-correct", correct);
    card.classList.toggle("is-wrong", !correct);
    if (item.section.type === "mcq") {
      $$(`.option`, card).forEach((option, index) => {
        option.classList.toggle("correct-answer", index === item.question[2]);
        option.classList.toggle("wrong-answer", item.answer === index && !correct);
        option.classList.toggle("selected", item.answer === index);
      });
    } else {
      const input = $(".fill-input", card);
      input.classList.add(correct ? "correct-answer" : "wrong-answer");
      const hint = $(".answer-hint", card);
      hint.innerHTML = correct ? "Correct answer." : `Correct answer: <b>${escapeHTML(correctAnswer(item))}</b>`;
    }
    const mapButton = $(`[data-jump="${item.number}"]`);
    mapButton.classList.remove("answered");
    mapButton.classList.add(correct ? "correct" : "incorrect");
  });
  const name = $("#studentName").value.trim();
  const heading = percent >= 85 ? "Outstanding work." : percent >= 60 ? "Good progress." : "Keep learning.";
  const message = percent >= 85 ? "You have a strong grasp of these chapters." : percent >= 60 ? "Review the questions you missed to build confidence." : "Use the answer review below, then try again.";
  const review = answers.map(item => {
    const correct = checkAnswer(item, item.answer);
    const yourAnswer = printableAnswer(item, item.answer);
    const expected = correctAnswer(item);
    return `<div class="review-row ${correct ? "is-correct" : "is-wrong"}"><div class="review-status"><span>Q${String(item.number).padStart(2,"0")} · ${escapeHTML(item.question[0])}</span><em>${correct ? "✓ Correct" : "✕ Incorrect"}</em></div><div class="review-answer">Your answer: <b>${escapeHTML(yourAnswer)}</b>${correct ? "" : ` &nbsp;·&nbsp; Correct answer: <b>${escapeHTML(expected)}</b>`}</div></div>`;
  }).join("");
  const result = $("#resultPanel");
  result.innerHTML = `<div class="result-top"><div class="result-score" style="--score-angle:${percent * 3.6}deg"><strong>${score}/35</strong></div><div class="result-copy"><span class="eyebrow">${name ? `NICE WORK, ${escapeHTML(name.toUpperCase())}` : "QUIZ COMPLETE"}</span><h2>${heading}</h2><p>${message}</p></div></div><div class="result-summary"><div class="result-stat"><b>${percent}%</b><span>Overall score</span></div><div class="result-stat"><b>${score}</b><span>Correct answers</span></div><div class="result-stat"><b>${wrong}</b><span>To review</span></div></div><h3 class="review-heading">YOUR ANSWER REVIEW · ${wrong} TO REVIEW</h3><div class="review-list">${review}</div>`;
  result.style.display = "block";
  result.scrollIntoView({behavior:"smooth", block:"start"});
  submitted = true;
  $("#submitQuiz").querySelector("span:first-child").textContent = "Update results";
  sendResult(answers, score, percent, name);
}

async function sendResult(answers, score, percent, name) {
  const status = $("#emailStatus");
  status.className = "email-status";
  status.textContent = "Sending your results…";
  const detail = answers.map(item => {
    const correct = checkAnswer(item, item.answer);
    return `Q${item.number}: ${item.question[0]}\nYour answer: ${printableAnswer(item, item.answer)}\nCorrect answer: ${correctAnswer(item)}\nResult: ${correct ? "Correct" : "Incorrect"}`;
  }).join("\n\n");
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
      method: "POST", headers: {"Content-Type":"application/json", "Accept":"application/json"},
      body: JSON.stringify({
        subject: `Discovering Computers Quiz Result — ${score}/35${name ? ` — ${name}` : ""}`,
        student: name || "Not provided", score: `${score}/35 (${percent}%)`,
        message: `Student: ${name || "Not provided"}\nScore: ${score}/35 (${percent}%)\n\n${detail}`
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Email could not be sent.");
    status.textContent = "Your score and answer review have been emailed.";
    status.classList.add("success");
    showToast("Results emailed successfully");
  } catch (error) {
    status.textContent = "Your results are shown above. Email delivery needs an Internet connection and FormSubmit verification.";
    status.classList.add("error");
  }
}

function showToast(message) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("quiz-theme", theme);
  const isDark = theme === "dark";
  $("#themeIcon").textContent = isDark ? "☼" : "☾";
  $("#themeLabel").textContent = isDark ? "Light mode" : "Night mode";
}

renderQuiz();
updateProgress();
setTheme(localStorage.getItem("quiz-theme") || "dark");
document.addEventListener("change", event => {
  if (event.target.matches("input[type=radio]")) {
    const card = event.target.closest(".question-card");
    $$(".option", card).forEach(option => option.classList.toggle("selected", $("input", option).checked));
  }
  if (event.target.matches("input[name^=q]")) updateProgress();
});
document.addEventListener("input", event => { if (event.target.matches("input[name^=q]")) updateProgress(); });
$("#questionMap").addEventListener("click", event => {
  const button = event.target.closest("[data-jump]"); if (!button) return;
  $(`#question-${button.dataset.jump}`).scrollIntoView({behavior:"smooth",block:"center"});
});
$("#submitQuiz").addEventListener("click", showResults);
$("#themeToggle").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
