import { useRef } from "react";
import QUESTIONS from "../questions";
import Answer from "./Answer";

export default function Answers({ userAnswer, getAnswer, userAnswers }) {
  const shuffledAnswers = useRef();

  if (!shuffledAnswers.current)
    shuffledAnswers.current = [...QUESTIONS[userAnswers.length].answers].sort(
      () => Math.random() - 0.5,
    );

  return (
    <ul id="answers">
      {shuffledAnswers.current.map((questionAnswer) => {
        const isSelected = userAnswer.answer === questionAnswer;
        return (
          <Answer
            key={questionAnswer}
            questionAnswer={questionAnswer}
            userAnswer={userAnswer}
            getAnswer={getAnswer}
            isSelected={isSelected}
          />
        );
      })}
    </ul>
  );
}
