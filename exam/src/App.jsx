import React, { useState, useEffect } from 'react';


const questions = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  question: index === 0 
    ? "Which river part has turbulent flow, intense erosion and low temperatures?" 
    : `This is a sample question number ${index + 1} for the exam interface?`,
  options: [
    { id: 'A', text: index === 0 ? "Spring" : "Sample Option A" },
    { id: 'B', text: index === 0 ? "Upper river" : "Sample Option B" },
    { id: 'C', text: index === 0 ? "Middle and lower river" : "Sample Option C" },
    { id: 'D', text: index === 0 ? "“A” and “B”" : "Sample Option D" },
  ]
}));


const StartPage = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 font-sans text-gray-800">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-lg w-full border border-gray-200">
        <div className="mb-6">
          {/* Icon or Logo placeholder */}
          <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-2">Ethiopian University Exit Exam</h1>
          <p className="text-gray-500">Mock Exam Platform</p>
        </div>

        <div className="space-y-2 text-left bg-gray-50 p-4 rounded mb-8 text-sm">
          <p><strong>• Questions:</strong> 20</p>
          <p><strong>• Time Limit:</strong> 30 Minutes</p>
          <p><strong>• Instructions:</strong> Choose the best answer. You can flag questions to review later.</p>
        </div>

        <button 
          onClick={onStart}
          className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold text-lg hover:bg-indigo-700 transition shadow-md"
        >
          Start Exam
        </button>
      </div>
    </div>
  );
};


const ExamInterface = ({ onBack }) => {
  
  const [currentIndex, setCurrentIndex] = useState(0); 
  const [answers, setAnswers] = useState({}); 
  const [timeLeft, setTimeLeft] = useState(29 * 60 + 49); 
  const [flagged, setFlagged] = useState([]); 
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  
  const handleOptionSelect = (optionId) => {
    setAnswers({ ...answers, [currentIndex]: optionId });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowSubmitModal(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const toggleFlag = () => {
    if (flagged.includes(currentIndex)) {
      setFlagged(flagged.filter(i => i !== currentIndex));
    } else {
      setFlagged([...flagged, currentIndex]);
    }
  };

  const handleClearChoice = () => {
    const newAnswers = { ...answers };
    delete newAnswers[currentIndex];
    setAnswers(newAnswers);
  };

  const confirmSubmit = () => {
    alert("Exam Submitted Successfully!");
    setShowSubmitModal(false);
    onBack(); 
  };

  const currentQ = questions[currentIndex];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 relative">
      
      {/* --- HEADER --- */}
      <header className="flex justify-between items-center p-4 border-b border-gray-200">
        {/* Back Button triggers the onBack prop passed from App */}
        <button 
          onClick={onBack}
          className="px-4 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100 transition"
        >
          Back
        </button>
        
        <div className="flex items-center gap-2 border border-red-500 text-red-600 px-3 py-1 rounded">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">Time left {formatTime(timeLeft)}</span>
        </div>
      </header>

      {/* --- MAIN CONTENT GRID --- */}
      <div className={`flex flex-col md:flex-row h-[calc(100vh-70px)] ${showSubmitModal ? 'blur-sm' : ''}`}>
        
        {/* --- LEFT COLUMN --- */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="flex flex-col md:flex-row gap-6">
            
            <div className="md:w-48 flex flex-col gap-4">
              <div className="bg-gray-200 p-4 rounded text-center">
                <h2 className="text-2xl font-bold text-gray-600">Question</h2>
                <p className="text-3xl font-bold text-gray-700">{currentIndex + 1}/{questions.length}</p>
              </div>
              <button 
                onClick={toggleFlag}
                className={`text-sm font-medium ${flagged.includes(currentIndex) ? 'text-red-600' : 'text-blue-600'}`}
              >
                {flagged.includes(currentIndex) ? '★ Flagged' : '⚑ Flag Question'}
              </button>
            </div>

            <div className="flex-1 bg-teal-50/50 p-6 rounded-lg min-h-[400px] flex flex-col">
              <p className="text-xl text-gray-700 mb-8">
                {currentQ.question}
              </p>

              <div className="space-y-4 mb-auto">
                {currentQ.options.map((opt) => (
                  <label 
                    key={opt.id} 
                    className="flex items-center gap-3 cursor-pointer group hover:bg-teal-100/50 p-2 rounded transition"
                  >
                    <input 
                      type="radio" 
                      name={`question-${currentIndex}`} 
                      value={opt.id}
                      checked={answers[currentIndex] === opt.id}
                      onChange={() => handleOptionSelect(opt.id)}
                      className="w-5 h-5 text-blue-600 cursor-pointer"
                    />
                    <span className="text-lg text-gray-800">{opt.id}. {opt.text}</span>
                  </label>
                ))}
              </div>

              <div className="mt-6 flex justify-between items-center">
                <button 
                  onClick={handleClearChoice}
                  className="text-gray-500 text-sm hover:text-gray-800 underline"
                >
                  Clear Choice
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-between">
            <button 
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`px-6 py-2 rounded text-white font-medium ${
                currentIndex === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-gray-400 hover:bg-gray-500'
              }`}
            >
              Previous
            </button>

            <button 
              onClick={handleNext}
              className="px-6 py-2 rounded bg-indigo-600 text-white font-medium hover:bg-indigo-700"
            >
              {currentIndex === questions.length - 1 ? 'Finish Attempt' : 'Next'}
            </button>
          </div>
        </main>

        {/* --- RIGHT COLUMN --- */}
        <aside className="w-full md:w-80 bg-gray-100 border-l border-gray-300 p-4 overflow-y-auto">
          <div className="mb-2 font-bold text-gray-700 text-center">Exam Navigation</div>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, index) => {
              let bgColor = "bg-gray-200"; 
              if (index === currentIndex) bgColor = "bg-blue-200 border-2 border-blue-500";
              else if (answers[index]) bgColor = "bg-gray-400 text-white"; 
              
              const isFlagged = flagged.includes(index);

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-10 w-full flex items-center justify-center text-sm font-semibold rounded relative ${bgColor}`}
                >
                  {index + 1}
                  {isFlagged && (
                     <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full -mr-1 -mt-1"></div>
                  )}
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* --- CONFIRMATION MODAL --- */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
          <div className="bg-white rounded-lg shadow-2xl p-8 w-[400px] flex flex-col gap-6 animate-in fade-in zoom-in duration-200">
            
            <h3 className="text-xl text-gray-600 text-center font-normal">
              Are you sure you want to submit?
            </h3>

            <div className="flex flex-col gap-3">
              <button 
                onClick={confirmSubmit}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition-colors"
              >
                Confirm
              </button>
              <button 
                onClick={() => setShowSubmitModal(false)}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition-colors"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}


export default function App() {
  const [isExamStarted, setIsExamStarted] = useState(false);

  return (
    <>
      {isExamStarted ? (
        
        <ExamInterface onBack={() => setIsExamStarted(false)} />
      ) : (
       
        <StartPage onStart={() => setIsExamStarted(true)} />
      )}
    </>
  );
}