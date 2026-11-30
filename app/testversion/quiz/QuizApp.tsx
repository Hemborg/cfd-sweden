"use client";
import { useEffect } from "react";
import { startQuiz } from "./engine";
import { quizMarkup } from "./markup";

export function QuizApp() {
  useEffect(() => startQuiz(), []);
  return <div className="uapq" dangerouslySetInnerHTML={{ __html: quizMarkup }} />;
}
