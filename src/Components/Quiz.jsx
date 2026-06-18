import { useState } from "react";
import QUESTIONS from "../questions";
import Qusetion from "./Qusetion";
import Summary from "./Summary";

export default function Quiz() {
  const [userAnswers, setUserAnswers] = useState([]);
  const quizFinished = userAnswers.length === QUESTIONS.length;
  return (
    <>
      {quizFinished && <Summary userAnswers={userAnswers} />}
      {!quizFinished && (
        <div id="quiz">
          <div id="question-overview">
            <Qusetion
              key={userAnswers.length}
              userAnswers={userAnswers}
              setUserAnswers={setUserAnswers}
            />
          </div>
        </div>
      )}
    </>
  );
}
