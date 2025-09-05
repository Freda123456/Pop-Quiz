function handleSubmit(event) {
  event.preventDefault();

  const answers = {
    q1: "alkane",
    q2: "alkanol",
    q3: "aldehyde",
    q4: "cnh2n",
    q5: "-oh",
    q6: "-cooh",
    q7: "cnh2n-2",
    q8: "methanal",
    q9: "hcooh",
    q10: "c=o"
  };

  const form = document.getElementById("quizForm");
  const formData = new FormData(form);

  let score = 0;
  const total = Object.keys(answers).length;
  let feedback = "";

  for (let key in answers) {
    let userAnswer = (formData.get(key) || "").trim().toLowerCase();
    if (userAnswer === answers[key]) {
      score++;
    } else {
      feedback += `<p><b>Q${key.replace("q","")}</b>: Your answer = ${userAnswer || "blank"} ❌ | Correct = ${answers[key]}</p>`;
    }
  }

  // Save results in localStorage to show on result.html
  localStorage.setItem("quizScore", `${score} / ${total}`);
  localStorage.setItem("quizFeedback", feedback || "<p>All answers correct ✅</p>");
  localStorage.setItem("studentName", formData.get("name"));
  localStorage.setItem("matno", formData.get("matno"));
  localStorage.setItem("dept", formData.get("dept"));
  localStorage.setItem("course", formData.get("course"));

  // Redirect
  window.location.href = "result.html";
}
