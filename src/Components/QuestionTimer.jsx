import { useEffect, useState } from "react";

export default function QuestionTimer({
  time,
  setUserAnswers,
  userAnswers,
  userAnswer,
  mode,
}) {
  const [remainingTimer, setRemainingTimer] = useState(time);

  useEffect(() => {
    console.log(userAnswers);
    const timeout = setTimeout(() => {
      if (userAnswer.answer === "") setUserAnswers((prev) => [...prev, null]);
    }, time);

    const interval = setInterval(() => {
      setRemainingTimer((prev) => prev - 50);
    }, 50);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return <progress value={remainingTimer} max={time} className={mode} />;
}
