let currentUser = "";
let currentIndex = 0;
let score = 0;
let selectedAnswer = "";
let timer;
let timeLeft = 900;
let selectedSubject = "";
let currentQuestions = [];

/* 📚 QUESTION BANK */
const questionBank = {

  html: [
    { q:"HTML stands for?", A:"Hyper Text Markup Language", B:"High Text", C:"Hyper Transfer", D:"None", ans:"A"},
    { q:"Tag for link?", A:"<a>", B:"<link>", C:"<href>", D:"<url>", ans:"A"},
    { q:"Image tag?", A:"<img>", B:"<image>", C:"<pic>", D:"<src>", ans:"A"},
    { q:"Heading tag?", A:"<h1>", B:"<head>", C:"<title>", D:"<p>", ans:"A"},
    { q:"Paragraph tag?", A:"<p>", B:"<para>", C:"<text>", D:"<t>", ans:"A"},
    { q:"List tag?", A:"<ul>", B:"<li>", C:"<ol>", D:"All", ans:"D"},
    { q:"Form tag?", A:"<form>", B:"<input>", C:"<submit>", D:"<button>", ans:"A"},
    { q:"Table tag?", A:"<table>", B:"<tr>", C:"<td>", D:"All", ans:"D"},
    { q:"Break line?", A:"<br>", B:"<break>", C:"<lb>", D:"<line>", ans:"A"},
    { q:"Bold text?", A:"<b>", B:"<bold>", C:"<strong>", D:"Both", ans:"D"}
  ],

  css: [
    { q:"CSS stands for?", A:"Cascading Style Sheets", B:"Color Style", C:"Creative Style", D:"None", ans:"A"},
    { q:"Property for color?", A:"font-color", B:"color", C:"text-color", D:"bgcolor", ans:"B"},
    { q:"Background property?", A:"bg", B:"background", C:"color-bg", D:"back", ans:"B"},
    { q:"Center text?", A:"align:center", B:"text-align:center", C:"center", D:"align-text", ans:"B"},
    { q:"Margin property?", A:"margin", B:"space", C:"gap", D:"padding", ans:"A"},
    { q:"Padding means?", A:"outer space", B:"inner space", C:"border", D:"gap", ans:"B"},
    { q:"Flexbox property?", A:"display:flex", B:"flexbox", C:"box:flex", D:"layout:flex", ans:"A"},
    { q:"Grid system?", A:"display:grid", B:"gridbox", C:"layout:grid", D:"grid-system", ans:"A"},
    { q:"Font size?", A:"text-size", B:"font-size", C:"size-font", D:"font", ans:"B"},
    { q:"Border property?", A:"border", B:"line", C:"edge", D:"outline", ans:"A"}
  ],

  js: [
    { q:"JS stands for?", A:"JavaScript", B:"Java", C:"Jscript", D:"None", ans:"A"},
    { q:"Variable keyword?", A:"var", B:"let", C:"const", D:"All", ans:"D"},
    { q:"Function keyword?", A:"function", B:"def", C:"fun", D:"fn", ans:"A"},
    { q:"Array syntax?", A:"{}", B:"[]", C:"()", D:"<>", ans:"B"},
    { q:"DOM stands for?", A:"Document Object Model", B:"Data Object", C:"Doc Model", D:"None", ans:"A"},
    { q:"Console print?", A:"print()", B:"log()", C:"console.log()", D:"echo()", ans:"C"},
    { q:"Boolean values?", A:"true/false", B:"yes/no", C:"1/0", D:"on/off", ans:"A"},
    { q:"JS runs in?", A:"Browser", B:"Server", C:"Both", D:"None", ans:"C"},
    { q:"Event click?", A:"onclick", B:"onpress", C:"onhit", D:"onmouse", ans:"A"},
    { q:"String type?", A:"string", B:"text", C:"char", D:"word", ans:"A"}
  ],

  java: [
    { q:"Java is?", A:"Language", B:"OS", C:"DB", D:"Tool", ans:"A"},
    { q:"JVM stands for?", A:"Java Virtual Machine", B:"Java Variable", C:"Virtual Machine", D:"None", ans:"A"},
    { q:"Keyword for class?", A:"class", B:"define", C:"struct", D:"object", ans:"A"},
    { q:"Main method?", A:"main()", B:"start()", C:"run()", D:"init()", ans:"A"},
    { q:"Inheritance keyword?", A:"extends", B:"implements", C:"inherit", D:"super", ans:"A"},
    { q:"Object creation?", A:"new", B:"create", C:"make", D:"init", ans:"A"},
    { q:"Primitive type?", A:"int", B:"String", C:"Array", D:"Object", ans:"A"},
    { q:"Loop?", A:"for", B:"while", C:"do-while", D:"All", ans:"D"},
    { q:"Package keyword?", A:"package", B:"import", C:"include", D:"lib", ans:"A"},
    { q:"Interface keyword?", A:"interface", B:"class", C:"abstract", D:"extends", ans:"A"}
  ],

  python: [
    { q:"Python is?", A:"Language", B:"Snake", C:"OS", D:"Tool", ans:"A"},
    { q:"Print function?", A:"print()", B:"echo()", C:"log()", D:"write()", ans:"A"},
    { q:"List type?", A:"[]", B:"{}", C:"()", D:"<>", ans:"A"},
    { q:"Dictionary?", A:"{}", B:"[]", C:"()", D:"<>", ans:"A"},
    { q:"Loop?", A:"for", B:"while", C:"Both", D:"None", ans:"C"},
    { q:"Indentation?", A:"Required", B:"Optional", C:"None", D:"Ignore", ans:"A"},
    { q:"Function keyword?", A:"def", B:"func", C:"function", D:"fn", ans:"A"},
    { q:"Boolean?", A:"True/False", B:"Yes/No", C:"1/0", D:"On/Off", ans:"A"},
    { q:"Comment?", A:"#", B:"//", C:"/* */", D:"--", ans:"A"},
    { q:"File extension?", A:".py", B:".java", C:".js", D:".txt", ans:"A"}
  ],

  sql: [
    { q:"SQL stands for?", A:"Structured Query Language", B:"Simple Query", C:"Sequential", D:"None", ans:"A"},
    { q:"Select query?", A:"GET", B:"SELECT", C:"FETCH", D:"SHOW", ans:"B"},
    { q:"Insert data?", A:"ADD", B:"INSERT", C:"PUT", D:"NEW", ans:"B"},
    { q:"Delete data?", A:"REMOVE", B:"DELETE", C:"DROP", D:"CLEAR", ans:"B"},
    { q:"Update data?", A:"CHANGE", B:"UPDATE", C:"MODIFY", D:"EDIT", ans:"B"},
    { q:"Primary key?", A:"Unique", B:"Duplicate", C:"Null", D:"All", ans:"A"},
    { q:"Create table?", A:"CREATE TABLE", B:"NEW TABLE", C:"ADD TABLE", D:"MAKE", ans:"A"},
    { q:"Drop table?", A:"DROP TABLE", B:"DELETE TABLE", C:"REMOVE TABLE", D:"CLEAR", ans:"A"},
    { q:"Where clause?", A:"Condition", B:"Loop", C:"Join", D:"Sort", ans:"A"},
    { q:"Order by?", A:"Sort", B:"Group", C:"Filter", D:"Arrange", ans:"A"}
  ]
};

/* SUBJECT SELECT */
function selectSubject(subject, el) {
  selectedSubject = subject;

  document.querySelectorAll(".subject-card").forEach(c =>
    c.classList.remove("subject-selected")
  );

  el.classList.add("subject-selected");

  document.getElementById("selected-subject").innerText =
    "Selected: " + subject.toUpperCase();
}

/* START QUIZ */
function startQuiz() {
  currentUser = document.getElementById("username").value;

  if (!currentUser || !selectedSubject) {
    alert("Enter name & select subject");
    return;
  }

  currentQuestions = questionBank[selectedSubject];
  currentIndex = 0;
  score = 0;
  timeLeft = 900;

  document.getElementById("start-section").style.display = "none";
  document.getElementById("quiz-section").style.display = "block";

  startTimer();
  loadQuestion();
}

/* TIMER */
function startTimer() {
  timer = setInterval(() => {
    let m = Math.floor(timeLeft / 60);
    let s = timeLeft % 60;

    document.getElementById("timer").innerText =
      `⏳ ${m}:${s < 10 ? '0' : ''}${s}`;

    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timer);
      showResult();
    }
  }, 1000);
}

/* LOAD QUESTION */
function loadQuestion() {
  let q = currentQuestions[currentIndex];

  document.getElementById("question").innerText = q.q;
  document.getElementById("progress").innerText =
    `Question ${currentIndex + 1}/10`;

  let optionsArray = [
    { key:"A", text:q.A },
    { key:"B", text:q.B },
    { key:"C", text:q.C },
    { key:"D", text:q.D }
  ];

  optionsArray.sort(() => Math.random() - 0.5);

  optionsArray.forEach((opt, index) => {
    if (opt.key === q.ans) {
      q.correctIndex = index;
    }
  });

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  optionsArray.forEach((opt, index) => {
    let div = document.createElement("div");
    div.className = "option";
    div.textContent = opt.text;

    div.onclick = function () {
      selectAnswer(index, div);
    };

    optionsDiv.appendChild(div);
  });
}

/* SELECT */
function selectAnswer(index, el) {
  selectedAnswer = index;

  document.querySelectorAll(".option").forEach(o =>
    o.classList.remove("selected")
  );

  el.classList.add("selected");
}

/* NEXT */
function nextQuestion() {
  if (selectedAnswer === "") {
    alert("Select answer");
    return;
  }

  let q = currentQuestions[currentIndex];

  if (selectedAnswer === q.correctIndex) {
    score++;
  }

  currentIndex++;
  selectedAnswer = "";

  if (currentIndex < 10) {
    loadQuestion();
  } else {
    showResult();
  }
}

/* RESULT */
function showResult() {
  clearInterval(timer);

  document.getElementById("quiz-section").style.display = "none";

  let result = document.getElementById("result");
  result.style.display = "block";

  result.innerHTML = `
    <h2>🎯 Result</h2>
    <p>Name: ${currentUser}</p>
    <p>Score: ${score}/10</p>
    <button onclick="location.reload()">Restart</button>
  `;
}