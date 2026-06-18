export default function Answer({
  questionAnswer,
  userAnswer,
  getAnswer,
  isSelected,
}) {
  let cssClass = "";
  if (userAnswer.answer) {
    if (userAnswer.isCorrect === null) cssClass = "selected";
    else if (userAnswer.isCorrect) cssClass = "correct";
    else cssClass = "wrong";
  }

  return (
    <li className="answer">
      <button
        onClick={() => getAnswer(questionAnswer)}
        className={isSelected ? cssClass : ""}
        disabled={userAnswer.answer !== ""}
      >
        {questionAnswer}
      </button>
    </li>
  );
}
