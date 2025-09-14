import React, { useState } from "react";

function QuizApp() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const questions = [
    {
      questionText: "1. Who is currently USA President?",
      answerOptions: [
        { answerText: "Michael Jordan", isCorrect: false },
        { answerText: "Donald Trump", isCorrect: true },
        { answerText: "Barack Obama", isCorrect: false },
        { answerText: "John F. Kennedy", isCorrect: false },
      ],
    },
    {
      questionText: "2. What empire is the greatest?",
      answerOptions: [
        { answerText: "British", isCorrect: true },
        { answerText: "France", isCorrect: false },
        { answerText: "China", isCorrect: false },
        { answerText: "USA", isCorrect: false },
      ],
    },
    {
      questionText: "3. How many colors on Rainbow?",
      answerOptions: [
        { answerText: "10", isCorrect: false },
        { answerText: "5", isCorrect: false },
        { answerText: "4", isCorrect: false },
        { answerText: "7", isCorrect: true },
      ],
    },
    {
      questionText: "4. What the total of 2+2?",
      answerOptions: [
        { answerText: "10", isCorrect: false },
        { answerText: "4", isCorrect: true },
        { answerText: "0", isCorrect: false },
        { answerText: "84", isCorrect: false },
      ],
    },
    {
      questionText: "5. What is King of Musical Intrument?",
      answerOptions: [
        { answerText: "Piano", isCorrect: true },
        { answerText: "Violin", isCorrect: false },
        { answerText: "Xylophone", isCorrect: false },
        { answerText: "Guitar", isCorrect: false },
      ],
    },
    {
      questionText: "6. What color is relate to war?",
      answerOptions: [
        { answerText: "Black", isCorrect: false },
        { answerText: "Red", isCorrect: true },
        { answerText: "Orange", isCorrect: false },
        { answerText: "Yellow", isCorrect: false },
      ],
    },
    {
      questionText:
        "7. Who is the most richest in the work according to current?",
      answerOptions: [
        { answerText: "Elon Musk", isCorrect: true },
        { answerText: "Jack Ma", isCorrect: false },
        { answerText: "Bill Gate", isCorrect: false },
        { answerText: "Tim Cook", isCorrect: false },
      ],
    },
    {
      questionText: "8. What K-Pop band is the most successful?",
      answerOptions: [
        { answerText: "TVXQ", isCorrect: false },
        { answerText: "BTS", isCorrect: true },
        { answerText: "SNSD", isCorrect: false },
        { answerText: "NCT", isCorrect: false },
      ],
    },
    {
      questionText: "9. Who is the first human who was stand on moon surface?",
      answerOptions: [
        { answerText: "Albert Einstein", isCorrect: false },
        { answerText: "Neil Armstrong", isCorrect: true },
        { answerText: "Yuri Gagarin", isCorrect: false },
        { answerText: "Tom Cruse", isCorrect: false },
      ],
    },
    {
      questionText: "10. Who is Pirate King?",
      answerOptions: [
        { answerText: "Monkey D Garp", isCorrect: false },
        { answerText: "Kaido", isCorrect: false },
        { answerText: "Gol D Roger", isCorrect: true },
        { answerText: "Roronoa Zoro", isCorrect: false },
      ],
    },
  ];

  const handleAnswerButtonClick = (isCorrect) => {
    if (isCorrect) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestionIndex(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
    if (score >= 0) {
      setScore(score-1)
    } else {
      setScore(score+1)
    }
  };

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen w-screen p-5 transition-colors duration-300 ${
        isDark ? "bg-slate-900 text-white" : "bg-white text-slate-900"
      }`}
    >
      <div
        className={`flex flex-col w-full max-w-xl mx-auto h-full p-8 rounded-xl shadow-2xl transition-colors duration-300 ${
          isDark ? "bg-slate-800" : "bg-white"
        }`}
      >
        {showResult ? (
          <div className="text-center">
            <h1 className="text-[15rem]">{score >= 7 ? "😍" : "😢"}</h1>
            <h1 className={`text-5xl font-bold mb-8 ${isDark ? 'bg-gradient-to-r from-[#3396D3] to-[#FFF0CE] bg-clip-text text-transparent' : 'bg-gradient-to-r from-[#06629b] to-[#4fa75a] bg-clip-text text-transparent'}`}>
              Quiz Finished!
            </h1>
            <p className="text-md">
              You scored {score} out of {questions.length}
            </p>
            <button
              onClick={handleRestartQuiz}
              className="btn btn-success mt-6 w-full font-xl"
            >
              Play Again
            </button>
          </div>
        ) : (
          <>
            <button
              onClick={() => setIsDark(!isDark)}
              className={`absolute top-4 right-4 p-2 rounded-full ${isDark ? 'bg-gray-200 text-gray-900' : 'bg-slate-600 text-white'}`}
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            <h1 className="text-5xl font-bold mb-6 text-center bg-gradient-to-r from-[#91ADC8] to-[#A3CCDA] bg-clip-text text-transparent">
              Quiz App
            </h1>
            <h1 className={`text-lg font-medium mb-9 text-center ${isDark ? 'bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent' : 'bg-gradient-to-r from-[#96b309] to-[#02691c] bg-clip-text text-transparent'}`}>
              Current Score : {score}
            </h1>
            <div className="mb-8">
              <h2 className="text-2xl font-semibold">
                {questions[currentQuestionIndex].questionText}
              </h2>
            </div>
            <div className="flex flex-col space-y-4">
              {questions[currentQuestionIndex].answerOptions.map(
                (option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerButtonClick(option.isCorrect)}
                    className={`w-full py-3 rounded-lg shadow-md transition-colors duration-200 font-medium ${
                      isDark
                        ? "bg-slate-700 hover:bg-slate-600 text-white"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                    }`}
                  >
                    {option.answerText}
                  </button>
                )
              )}
              <h1 className="mx-0 my-3 text-center">
                Question {currentQuestionIndex + 1} of {questions.length}
              </h1>
              <div className="flex justify-center mt-4">
                <button
                  onClick={handlePreviousQuestion}
                  disabled={currentQuestionIndex === 0}
                  className={`py-2 px-4 rounded-lg shadow-md flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 font-medium ${
                    isDark ? "bg-gray-700 text-white" : "bg-white text-gray-700"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="currentColor"
                      d="M11.8 13H15q.425 0 .713-.288T16 12t-.288-.712T15 11h-3.2l.9-.9q.275-.275.275-.7t-.275-.7t-.7-.275t-.7.275l-2.6 2.6q-.3.3-.3.7t.3.7l2.6 2.6q.275.275.7.275t.7-.275t.275-.7t-.275-.7zm.2 9q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22"
                    />
                  </svg>
                  <span>Previous Question</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default QuizApp;
