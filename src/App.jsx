import { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    email: '',
    rating: 0,
    comment: ''
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || formData.rating === 0) return;

    setIsSubmitting(true);

    // Simulate an API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowPopup(true);
      setFormData({ email: '', rating: 0, comment: '' });

      // Auto close popup after 3 seconds
    }, 1500);
  };

  return (
    <div className="app-wrapper">
      {/* Step 1: Header */}
      <header className="premium-header">
        <h1>iServeu Technology</h1>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="glass-panel">
          <div className="panel-header">
            <h2>We ralue your opinion</h2>
            <p>Please let us know how we did today.</p>
          </div>

          <form onSubmit={handleSubmit} className="feedback-form">
            {/* Step 3: Accept Email */}
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            {/* Step 4: Rating in stars */}
            <div className="input-group">
              <label>Experience Rating</label>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    className={`star-btn ${(hoverRating || formData.rating) >= star ? 'active' : ''}`}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setFormData({ ...formData, rating: star })}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Comment box */}
            <div className="input-group">
              <label htmlFor="comment">Additional Comments (Optional)</label>
              <textarea
                id="comment"
                rows="4"
                placeholder="Tell us more about your experience..."
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              />
            </div>

            {/* Step 6: Submit button */}
            <button
              type="submit"
              className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
              disabled={isSubmitting || !formData.email || formData.rating === 0}
            >
              {isSubmitting ? <span className="spinner"></span> : 'Submit Feedback'}
            </button>
          </form>
        </div>
      </main>

      {/* Step 2: Footer */}
      <footer className="premium-footer">
        <p>React assignment - 4</p>
      </footer>

      {/* Step 7: Popup Modal */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <div className="success-icon">✓</div>
            <h3>Thank You!</h3>
            <p>Thank you for your feedback.</p>
            <button className="close-popup-btn" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
