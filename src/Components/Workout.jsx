import React from "react";
import { useRef, useState } from "react";
export default function Workout({ title, description, time, onComplete }) {
  let timer = React.useRef();
  let timerIndicatorText = "";
  const [timerStarted, setTimerStarted] = React.useState(false);
  const [timerExpired, setTimerExpired] = React.useState(false);

  function handleStartWorkout() {
    // Todo: Start timer
    setTimerStarted(true);

    timer.current = setTimeout(() => {
      handleStopWorkout();
    }, time);
  }

  function handleStopWorkout() {
    // Todo: Stop timer
    setTimerExpired(true);
    clearTimeout(timer.current);
    onComplete();
  }

  if (timerStarted && !timerExpired) {
    timerIndicatorText = "Timer is running...";
  } else if (timerExpired) {
    timerIndicatorText = "Timer is done";
  }

  return (
    <article className="workout">
      <h3>{title}</h3>
      <p>{description}</p>
      <p>{time}</p>
      <p>{timerIndicatorText}</p>
      <p>
        <button onClick={handleStartWorkout}>Start</button>
        <button onClick={handleStopWorkout}>Stop</button>
      </p>
    </article>
  );
}
