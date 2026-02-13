import { useState, useEffect } from "react";

function QuizeApplication() {
  const quizzes = {
    tamil: [
      { q: "தமிழ் நாடு தலைநகர் எது?", options: ["சென்னை", "மதுரை", "திருச்சி"], answer: "சென்னை" },
      { q: "தமிழ் மொழியின் தந்தை யார்?", options: ["திருவள்ளுவர்", "அவ்வையார்", "கம்பர்"], answer: "திருவள்ளுவர்" }
    ],

    english: [
      { q: "Opposite of 'Big'?", options: ["Small", "Tall", "Large"], answer: "Small" },
      { q: "Past tense of 'Go'?", options: ["Went", "Gone", "Goes"], answer: "Went" }
    ],

    maths: [
      { q: "10 + 5 = ?", options: ["12", "15", "20"], answer: "15" },
      { q: "9 * 3 = ?", options: ["27", "21", "30"], answer: "27" }
    ],

    social: [
      { q: "India's first Prime Minister?", options: ["Gandhi", "Nehru", "Patel"], answer: "Nehru" },
      { q: "Taj Mahal is located in?", options: ["Delhi", "Agra", "Mumbai"], answer: "Agra" }
    ],

    science: [
      { q: "H2O means?", options: ["Water", "Oxygen", "Hydrogen"], answer: "Water" },
      { q: "Earth revolves around?", options: ["Moon", "Mars", "Sun"], answer: "Sun" }
    ]
  };

  const [quiz, setQuiz] = useState([]);
  const [category, setCategory] = useState("");
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState(10);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!quiz.length || finished) return;

    if (time === 0) {
      nextQuestion();
      return;
    }

    const timer = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(timer);
  }, [time, quiz, finished]);

  const startQuiz = (cat) => {
    setQuiz(quizzes[cat]);
    setCategory(cat);
    setIndex(0);
    setScore(0);
    setTime(10);
    setFinished(false);
  };

  const answerCheck = (option) => { 
    if (option === quiz[index].answer) {
      setScore(score + 1);
    }
    nextQuestion();
  };

  const nextQuestion = () => {
    if (index + 1 < quiz.length) {
      setIndex(index + 1);
      setTime(10);
    } else {
      setFinished(true);
    }
  };

  return (
    
    <div className="quiz-wrapper">
      <div className="quiz-container">
        <h2 className="quiz-title"> Quiz App</h2>

        
        {!quiz.length && (
          <div className="home">
            <h3>Select Any Subject</h3>

            <button className="btn" onClick={() => startQuiz("tamil")}>Tamil Quiz</button>
            <button className="btn" onClick={() => startQuiz("english")}>English Quiz</button>
            <button className="btn" onClick={() => startQuiz("maths")}>Maths Quiz</button>
            <button className="btn" onClick={() => startQuiz("social")}>Social Quiz</button>
            <button className="btn" onClick={() => startQuiz("science")}>Science Quiz</button>
          </div>
        )}

        {quiz.length > 0 && !finished && (
          <div className="quiz-screen">
            <h3 className="category">Category: {category.toUpperCase()}</h3>

            <div className="timer">{time}s</div>

            <div className="question-box">{quiz[index].q}</div>

            {quiz[index].options.map((opt, i) => (
              <button key={i} className="btn option-btn" onClick={() => answerCheck(opt)}>
                {opt}
              </button>
            ))}

            <p className="count">
              Question {index + 1} / {quiz.length} — etha easy thaa 
            </p>
          </div>
        )}

        {finished && (
          <div className="result-box">
            <h2 className="result-title">Quiz Finished!</h2>

            <h3 className="result-score">
              Your Score: <span>{score}</span> / {quiz.length}
            </h3>

            <button className="result-btn" onClick={() => setQuiz([])}>
              Go Home
            </button>
          </div>
        )}
      </div>
    </div>
    
  );
}

export default QuizeApplication;
