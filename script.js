let currentCategory = "hospital";

const hospitalQuestions = [
  {
    question: "いつからですか。",
    answers: [
      "きのうからです。",
      "おとといからです。",
      "3日前からです。",
      "1週間前からです。"
    ]
  },

  {
    question: "どこが いたいですか。",
    answers: [
      "あたまが いたいです。",
      "おなかが いたいです。",
      "のどが いたいです。",
      "せきが でます。"
    ]
  },

  {
    question: "ねつは ありますか。",
    answers: [
      "はい、あります。",
      "37ど あります。",
      "38ど あります。",
      "いいえ、ありません。"
    ]
  }
];

const pharmacyQuestions = [
  {
    question: "この くすりは いつ のみますか。",
    answers: [
      "あさ のみます。",
      "ひる のみます。",
      "よる のみます。"
    ]
  },

  {
    question: "1日に なんかい のみますか。",
    answers: [
      "1にちに 2かいです。",
      "1にちに 3かいです。"
    ]
  },

  {
    question: "たべたあと のみますか。",
    answers: [
      "はい、のみます。",
      "いいえ、のみません。"
    ]
  }
];

let currentQuestion;

function getQuestions(){
  if(currentCategory === "hospital"){
    return hospitalQuestions;
  }else{
    return pharmacyQuestions;
  }
}

function setCategory(category){
  currentCategory = category;
  newQuestion();
}

function newQuestion(){

  const questions = getQuestions();

  currentQuestion =
    questions[Math.floor(Math.random() * questions.length)];

  document.getElementById("question").innerHTML =
    currentQuestion.question;

  let exampleHTML = "<b>こたえの れい：</b><br>";

  currentQuestion.answers.forEach(answer => {
    exampleHTML += "・" + answer + "<br>";
  });

  document.getElementById("result").innerHTML = exampleHTML;

  document.getElementById("answer").value = "";
}

function checkAnswer(){

  const input =
    document.getElementById("answer").value.trim();

  const result =
    document.getElementById("result");

  if(currentQuestion.answers.includes(input)){

    result.innerHTML = "⭕ いいですね！";

    setTimeout(() => {
      newQuestion();
    }, 1000);

  }else{

    result.innerHTML =
      "❌ れいを みて もういちど！";

  }
}

function speakQuestion(){

  const speech =
    new SpeechSynthesisUtterance(currentQuestion.question);

  speech.lang = "ja-JP";

  speechSynthesis.speak(speech);
}

newQuestion();