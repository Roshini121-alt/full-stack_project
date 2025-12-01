import React from 'react';
import VideoPlayer from './videoPlayer';
import MCQPlayer from './MCQPlayer';

const ContentPlayer = ({ lesson, onQuizAttempt, onVideoComplete, isAlreadyCompleted }) => {
  if (!lesson) {
    return (
      <div className="card p-4 shadow-sm text-center text-muted">
        <h2 className="h4 fw-semibold">Welcome!</h2>
        <p>Select a lesson from the sidebar to begin your learning journey.</p>
      </div>
    );
  }

  return (
    <div className="card p-4 shadow-sm">
      <h1 className="h3 fw-bold mb-4 border-bottom pb-3">
        {lesson.title}
      </h1>

      {lesson.type === 'video' && (
        <VideoPlayer
          videoId={lesson.content.videoId}
          lessonId={lesson._id}
          onVideoComplete={onVideoComplete}
          isAlreadyCompleted={isAlreadyCompleted}
        />
      )}

      {lesson.type === 'quiz' && (
        <MCQPlayer
          quizData={lesson.content}
          lessonId={lesson._id}
          onQuizAttempt={onQuizAttempt}
          isAlreadyCompleted={isAlreadyCompleted}
        />
      )}
    </div>
  );
};

export default ContentPlayer;

//if lesson is quiz 
// lessons:[{
//   _id: "lesson456",
//   title: "HTML Basics Quiz",
//   type: "quiz",
//   content: {
//     questions: [
//       {
//         question: "What does HTML stand for?",
//         options: [
//           "Hyper Transfer Markup Language",
//           "Hyper Text Markup Language",
//           "Home Tool Markup Language",
//           "High Text Machine Language"
//         ],
//         correctAnswer: "Hyper Text Markup Language"
//       }
//     ]
//   }
// }]
