
const VideoPlayer = ({ videoId, lessonId, onVideoComplete, isAlreadyCompleted }) => {
  if (!videoId) {
    return (
      <div
        className="bg-light d-flex align-items-center justify-content-center rounded"
        style={{ aspectRatio: "16 / 9", width: "100%" }}
      >
        <p className="text-muted mb-0">Video not available.</p>
      </div>
    );
  }

  const videoSrc = `https://go.screenpal.com/player/${videoId}?width=100%&height=100%&ff=1&title=0`;

  const handleMarkComplete = () => {
    onVideoComplete(lessonId);
  };

  return (
    <div>
      {/* Responsive video container */}
      <div className="position-relative w-100" style={{ paddingTop: '56.25%' }}>
        <iframe
          className="position-absolute top-0 start-0 w-100 h-100 rounded shadow-sm"
          src={videoSrc}
          title="Course Video Player"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      </div>

      {/* Action Section */}
      <div className="mt-4 text-end">
        {isAlreadyCompleted ? (
          <span className="badge bg-success bg-opacity-10 text-success p-3">
            ✅ Lesson Complete
          </span>
        ) : (
          <button
            onClick={handleMarkComplete}
            className="btn btn-primary px-4 py-2"
          >
            Mark as Complete
          </button>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;
