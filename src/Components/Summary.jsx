import completeImg from "../assets/quiz-complete.png";
import QUESTIONS from "../questions";

export default function Summary({ userAnswers }) {
  const skipped = userAnswers.filter((answer) => answer === null);
  const correct = userAnswers.filter(
    (answer, index) => answer === QUESTIONS[index].answers[0],
  );
  const skippedShare = Math.round((skipped.length / QUESTIONS.length) * 100);
  const correctShare = Math.round((correct.length / QUESTIONS.length) * 100);
  const incorrectShare = 100 - skippedShare - correctShare;
  return (
    <div id="summary">
      <img src={completeImg} alt="Trophy icon" />
      <h2>Quiz Completed!</h2>
      <div id="summary-stats">
        <p>
          <span className="number">{skippedShare}%</span>
          <span className="text">skipped</span>
        </p>
        <p>
          <span className="number">{correctShare}%</span>
          <span className="text">answered correctly</span>
        </p>
        <p>
          <span className="number">{incorrectShare}%</span>
          <span className="text">answered incorrectly</span>
        </p>
      </div>
      <ol>
        {userAnswers.map((answer, index) => {
          let cssClass = "user-answer";
          if (answer === null) cssClass += " skipped";
          else if (answer === QUESTIONS[index].answers[0])
            cssClass += " correct";
          else cssClass += " wrong";

          return (
            <li>
              <h3>{index}</h3>
              <p className="question">{QUESTIONS[index].text}</p>
              <p className={cssClass}>{answer || "skipped"}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
