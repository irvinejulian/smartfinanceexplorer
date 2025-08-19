function showPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
}

let totalBudget = 0;

function startBudgetGame() {
  totalBudget = parseInt(document.getElementById("totalMoney").value) || 0;
  if (totalBudget > 0) {
    document.getElementById("budgetInputs").style.display = "block";
    document.getElementById("budgetAdvice").innerText = "";
    document.getElementById("budgetUsed").innerText = "";
  } else {
    alert("Please enter a valid amount of money.");
  }
}

function checkBudget() {
  let food = parseInt(document.getElementById("food").value) || 0;
  let savings = parseInt(document.getElementById("savings").value) || 0;
  let fun = parseInt(document.getElementById("fun").value) || 0;
  let emergency = parseInt(document.getElementById("emergency").value) || 0;

  let used = food + savings + fun + emergency;

  document.getElementById("budgetUsed").innerText =
    `You used RM${used} out of RM${totalBudget}.`;

  if (used > totalBudget) {
    document.getElementById("budgetAdvice").innerText =
      "⚠️ You overspent! Try to stay within your budget.";
  } else if (savings < totalBudget * 0.2) {
    document.getElementById("budgetAdvice").innerText =
      "💡 Try saving at least 20% of your money!";
  } else if (emergency < totalBudget * 0.1) {
    document.getElementById("budgetAdvice").innerText =
      "💡 It's good to keep at least 10% for emergencies.";
  } else {
    document.getElementById("budgetAdvice").innerText =
      "✅ Great job! Your allocation looks balanced.";
  }
}

let questions = [
  { q: "What is the best way to save money?", options: ["Spend first, save later", "Save first, spend later", "Never save"], answer: 1 },
  { q: "Why is an emergency fund important?", options: ["For fun", "For unexpected costs", "For shopping"], answer: 1 },
  { q: "How can you avoid scams?", options: ["Share passwords", "Keep info private", "Trust all emails"], answer: 1 },
  { q: "If you get RM50, how much should you save (10%)?", options: ["RM5", "RM10", "RM15"], answer: 1 },
  { q: "Which is a good budgeting rule?", options: ["100% spend", "50-30-20 rule", "Never budget"], answer: 1 },
];

let currentQuestion = -1;
let score = 0;

function nextQuestion() {
  if (questions.length === 0) {
    document.getElementById("quizContainer").innerHTML = "🎉 Quiz finished!";
    document.getElementById("quizScore").innerText = `Your score: ${score}`;
    return;
  }

  let index = Math.floor(Math.random() * questions.length);
  let q = questions.splice(index, 1)[0];
  currentQuestion = q;

  let html = `<p>${q.q}</p>`;
  q.options.forEach((opt, i) => {
    html += `<button onclick="checkAnswer(${i})">${opt}</button><br>`;
  });

  document.getElementById("quizContainer").innerHTML = html;
}

function checkAnswer(choice) {
  if (choice === currentQuestion.answer) {
    score++;
    alert("✅ Correct!");
  } else {
    alert("❌ Wrong! The correct answer is: " + currentQuestion.options[currentQuestion.answer]);
  }
  document.getElementById("quizScore").innerText = `Score: ${score}`;
}

let tips = [
  "💡 Save 10% of your allowance each time.",
  "💡 Always compare prices before buying.",
  "💡 Don’t share bank details or passwords.",
  "💡 Keep an emergency fund.",
  "💡 Differentiate between needs and wants.",
  "💡 Track your daily spending.",
  "💡 Avoid borrowing money unnecessarily."
];

function showRandomTip() {
  let tip = tips[Math.floor(Math.random() * tips.length)];
  document.getElementById("tipText").innerText = tip;
}

showRandomTip();