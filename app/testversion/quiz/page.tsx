import { StepBar } from "../StepBar";
import { QuizApp } from "./QuizApp";
import "./quiz.css";

export const metadata = {
  title: "Quiz – CfD Sweden",
  description: "Var befinner du dig? Sju frågor om hur du tänker kring sanning och bevis i UAP-frågan.",
};

export default function QuizPage() {
  return (
    <>
      <div className="tv-page">
        <StepBar />
      </div>
      <QuizApp />
    </>
  );
}
