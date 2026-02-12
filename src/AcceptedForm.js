import "./form.css";

export default function Accepted({ isVisible, error }) {
  if (!isVisible) return null;

  return (
    <div className="success-overlay">
      <div className="success-box">
        {/* Close button */}
        <button
          className="close-btn"
          onClick={(e) => {
            e.stopPropagation();
            window.location.reload(); // أو بدك نغيرها لاحقًا
          }}
        >
          ×
        </button>

        <h1 style={{ color: error ? "red" : "green" }}>
          {error
            ? error
            : "The form has been submitted successfully"}
        </h1>
      </div>
    </div>
  );
}
