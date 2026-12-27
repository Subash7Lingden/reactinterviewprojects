import { useState } from "react";
import './quiz.css';

const questions = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "Berlin", "Madrid", "Rome"],
    correctAnswer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Mars", "Venus", "Jupiter", "Saturn"],
    correctAnswer: "Mars",
  },
  {
    question: 'Who wrote "Romeo and Juliet"?',
    options: [
      "Charles Dickens",
      "Jane Austen",
      "William Shakespeare",
      "Mark Twain",
    ],
    correctAnswer: "William Shakespeare",
  },
  {
    question: "What is the largest mammal?",
    options: ["Elephant", "Whale Shark", "Blue Whale", "Giraffe"],
    correctAnswer: "Blue Whale",
  },
  {
    question: "In which year did the Titanic sink?",
    options: ["1905", "1912", "1920", "1931"],
    correctAnswer: "1912",
  },
  {
    question: "What is the currency of Japan?",
    options: ["Yen", "Won", "Ringgit", "Baht"],
    correctAnswer: "Yen",
  },
  {
    question: "Which programming language is also a gem?",
    options: ["Ruby", "Python", "Java", "C++"],
    correctAnswer: "Ruby",
  },
  {
    question: "What is the largest ocean on Earth?",
    options: [
      "Atlantic Ocean",
      "Indian Ocean",
      "Southern Ocean",
      "Pacific Ocean",
    ],
    correctAnswer: "Pacific Ocean",
  },
  {
    question: "Who painted the Mona Lisa?",
    options: [
      "Pablo Picasso",
      "Vincent van Gogh",
      "Leonardo da Vinci",
      "Claude Monet",
    ],
    correctAnswer: "Leonardo da Vinci",
  },
  {
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    correctAnswer: "Canberra",
  },
];

// currentquestion
// score
// selectedOptions
// showresult

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState(
    new Array(questions.length).fill(null),
  );
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (optionItem) => {
    const updatedOptions = [...selectedOptions];
    updatedOptions[currentQuestion] = optionItem;
    setSelectedOptions(updatedOptions);
  };

  const handleNext = () => {
    if (selectedOptions[currentQuestion] === null) {
      alert("Please select an answer!");
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const finalScore = questions.reduce((total, question, index) => {
        return (
          total + (selectedOptions[index] === question.correctAnswer ? 1 : 0)
        );
      }, 0);

      setScore(finalScore);
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOptions(new Array(questions.length).fill(null));
    setShowResult(false);
  };

  return (
    <div className="quiz">
      <h1>Quiz App</h1>

      {!showResult ? (
        <div className="options-wrapper">
          <h2>
            Question {currentQuestion + 1} of {questions.length}
          </h2>

          <p>{questions[currentQuestion].question}</p>

          <div className="options">
            {questions[currentQuestion].options.map((optionItem) => (
              <button
                key={optionItem}
                className={`option ${
                  selectedOptions[currentQuestion] === optionItem
                    ? "selected"
                    : ""
                }`}
                onClick={() => handleOptionClick(optionItem)}
              >
                {optionItem}
              </button>
            ))}
          </div>

          <button onClick={handleNext}>
            {currentQuestion === questions.length - 1
              ? "Submit Quiz"
              : "Next Question"}
          </button>
        </div>
      ) : (
        <div className="button-container">
          <h3>Quiz Completed!</h3>
          <p>
            Your Score: {score} / {questions.length}
          </p>
          <button className="restart-button" onClick={handleRestart}>
            Restart Quiz
          </button>
        </div>
      )}
    </div>
  );
}

export default Quiz;
