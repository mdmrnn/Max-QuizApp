import { useState } from "react";
import Answers from "./Answers";
import QuestionTimer from "./QuestionTimer";
import QUESTIONS from "../questions";

export default function Qusetion({ userAnswers, setUserAnswers }) {
  const [userAnswer, setUserAnswer] = useState({
    answer: "",
    isCorrect: null,
  });

  function getAnswer(questionAnswer) {
    setUserAnswer((prev) => ({ ...prev, answer: questionAnswer }));

    setTimeout(() => {
      setUserAnswer((prev) => ({
        ...prev,
        isCorrect: questionAnswer === QUESTIONS[userAnswers.length].answers[0],
      }));
      setTimeout(() => {
        setUserAnswers((prev) => [...prev, questionAnswer]);
      }, 2000);
    }, 1000);
  }

  let mode = "";
  let time = 10000;
  if (userAnswer.answer !== "")
    if (userAnswer.isCorrect === null) {
      mode = "answered";
      time = 1000;
    } else time = 2000;

  return (
    <div id="question">
      <QuestionTimer
        key={time}
        time={time}
        userAnswers={userAnswers}
        setUserAnswers={setUserAnswers}
        userAnswer={userAnswer}
        mode={mode}
      />
      <h2>{QUESTIONS[userAnswers.length].text}</h2>
      <Answers
        userAnswer={userAnswer}
        getAnswer={getAnswer}
        userAnswers={userAnswers}
      />
    </div>
  );
}
