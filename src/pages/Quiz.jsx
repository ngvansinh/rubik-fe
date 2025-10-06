import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);

  const questions = [
    {
      question: 'CFOP là viết tắt của gì?',
      options: [
        'Cross, F2L, OLL, PLL',
        'Corner, Face, Orient, Permute',
        'Cube, Fast, Original, Professional',
        'Cross, First, One, Position'
      ],
      correct: 0
    },
    {
      question: 'Có bao nhiêu công thức OLL trong tổng số?',
      options: ['41', '57', '78', '21'],
      correct: 1
    },
    {
      question: 'Có bao nhiêu công thức PLL trong tổng số?',
      options: ['15', '18', '21', '24'],
      correct: 2
    },
    {
      question: 'Ký hiệu R trong công thức Rubik có nghĩa là gì?',
      options: [
        'Xoay mặt Trái (Left) thuận chiều kim đồng hồ',
        'Xoay mặt Phải (Right) thuận chiều kim đồng hồ',
        'Xoay mặt Trước (Front) ngược chiều',
        'Xoay mặt Sau (Back) thuận chiều'
      ],
      correct: 1
    },
    {
      question: "Ký hiệu U' có nghĩa là gì?",
      options: [
        'Xoay mặt Trên 2 lần',
        'Xoay mặt Dưới thuận chiều',
        'Xoay mặt Trên ngược chiều kim đồng hồ',
        'Xoay mặt Trên thuận chiều kim đồng hồ'
      ],
      correct: 2
    },
    {
      question: 'F2L là viết tắt của gì?',
      options: [
        'Fast Two Layers',
        'First Two Layers',
        'Front Two Layers',
        'Final Two Layers'
      ],
      correct: 1
    },
    {
      question: 'Bước nào trong CFOP tốn nhiều thời gian nhất?',
      options: ['Cross', 'F2L', 'OLL', 'PLL'],
      correct: 1
    },
    {
      question: 'Mục tiêu số nước đi cho Cross là bao nhiêu?',
      options: ['4-6 nước', '8 hoặc ít hơn', '12-15 nước', '20 nước'],
      correct: 1
    },
    {
      question: 'OLL là viết tắt của gì?',
      options: [
        'Orient Last Layer',
        'Orientation of Last Layer',
        'Order Last Layer',
        'Original Last Layer'
      ],
      correct: 1
    },
    {
      question: 'Phương pháp CFOP được phát triển bởi ai?',
      options: [
        'Erno Rubik',
        'Jessica Fridrich',
        'Feliks Zemdegs',
        'Max Park'
      ],
      correct: 1
    }
  ];

  const handleAnswerClick = (selectedIndex) => {
    setSelectedAnswer(selectedIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === questions[currentQuestion].correct;
    
    setAnsweredQuestions([
      ...answeredQuestions,
      {
        question: questions[currentQuestion].question,
        selected: selectedAnswer,
        correct: questions[currentQuestion].correct,
        isCorrect
      }
    ]);

    if (isCorrect) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedAnswer(null);
    } else {
      setShowScore(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setAnsweredQuestions([]);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) return { emoji: '🏆', title: 'Xuất sắc!', message: 'Bạn là chuyên gia CFOP!' };
    if (percentage >= 80) return { emoji: '🎉', title: 'Tuyệt vời!', message: 'Bạn đã nắm vững CFOP!' };
    if (percentage >= 60) return { emoji: '👍', title: 'Khá tốt!', message: 'Còn một chút nữa thôi!' };
    if (percentage >= 40) return { emoji: '📚', title: 'Cần cố gắng thêm!', message: 'Hãy xem lại kiến thức nhé!' };
    return { emoji: '💪', title: 'Đừng bỏ cuộc!', message: 'Hãy học lại từ đầu!' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
            Quiz kiểm tra CFOP 📝
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Kiểm tra kiến thức của bạn về phương pháp CFOP
          </p>
        </motion.div>

        {showScore ? (
          /* Score Section */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <div className="text-8xl mb-6">{getScoreMessage().emoji}</div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {getScoreMessage().title}
              </h2>
              <p className="text-2xl text-gray-600 dark:text-gray-300 mb-6">
                {getScoreMessage().message}
              </p>
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
                <div className="text-6xl font-extrabold mb-2">
                  {score} / {questions.length}
                </div>
                <div className="text-2xl">
                  {((score / questions.length) * 100).toFixed(0)}% Chính xác
                </div>
              </div>
            </div>

            {/* Review Answers */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Xem lại câu trả lời 📋
              </h3>
              <div className="space-y-4">
                {answeredQuestions.map((item, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border-2 ${
                      item.isCorrect
                        ? 'bg-green-50 dark:bg-green-900/20 border-green-500'
                        : 'bg-red-50 dark:bg-red-900/20 border-red-500'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="text-2xl">
                        {item.isCorrect ? '✅' : '❌'}
                      </div>
                      <div className="flex-grow">
                        <p className="font-semibold text-gray-900 dark:text-white mb-2">
                          {index + 1}. {item.question}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Bạn chọn: <span className="font-semibold">{questions[index].options[item.selected]}</span>
                        </p>
                        {!item.isCorrect && (
                          <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                            Đáp án đúng: <span className="font-semibold">{questions[index].options[item.correct]}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={resetQuiz}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                Làm lại Quiz 🔄
              </button>
              <Link to="/">
                <button className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors w-full">
                  Về trang chủ 🏠
                </button>
              </Link>
            </div>
          </motion.div>
        ) : (
          /* Question Section */
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12"
          >
            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                  Câu {currentQuestion + 1} / {questions.length}
                </span>
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  Điểm: {score}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">
              {questions[currentQuestion].question}
            </h2>

            {/* Options */}
            <div className="space-y-4 mb-8">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(index)}
                  className={`w-full p-6 rounded-xl text-left font-semibold transition-all transform hover:scale-102 ${
                    selectedAnswer === index
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-102'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      selectedAnswer === index
                        ? 'bg-white text-blue-600'
                        : 'bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <div className="flex-grow">{option}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <Link to="/">
                <button className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                  ← Thoát
                </button>
              </Link>
              <button
                onClick={handleNextQuestion}
                disabled={selectedAnswer === null}
                className={`px-8 py-3 font-bold rounded-xl shadow-lg transition-all ${
                  selectedAnswer === null
                    ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-xl transform hover:scale-105'
                }`}
              >
                {currentQuestion === questions.length - 1 ? 'Xem kết quả 🎯' : 'Câu tiếp theo →'}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
