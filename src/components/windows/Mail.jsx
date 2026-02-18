import React, { useState } from "react";
import MacWindow from "./MacWindow.jsx";
import "./mail.scss";

const Mail = ({
  windowName,
  setWindowsState,
  onClose,
  isMinimized,
  onMinimize,
  activeWindow,
  onFocus,
}) => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((s) => ({ ...s, [name]: value }));
  };

  return (
    <MacWindow
      width="420px"
      height="480px"
      windowName={windowName}
      setWindowsState={setWindowsState}
      onClose={onClose}
      isMinimized={isMinimized}
      onMinimize={onMinimize}
      activeWindow={activeWindow}
      onFocus={onFocus}
    >
      <div className="mail-window">
        <h3 className="mail-title">New Message</h3>
        {submitted ? (
          <div className="mail-success">
            <p>Thanks! Your message has been submitted.</p>
            <p className="mail-success-note">
              To receive messages, connect this form to a backend (e.g. Formspree, your API).
            </p>
          </div>
        ) : (
          <form
            className="mail-form"
            onSubmit={handleSubmit}
            action="#"
            method="POST"
          >
            <div className="mail-field">
              <label htmlFor="mail-name">Name</label>
              <input
                id="mail-name"
                name="name"
                type="text"
                value={formState.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>
            <div className="mail-field">
              <label htmlFor="mail-email">Email</label>
              <input
                id="mail-email"
                name="email"
                type="email"
                value={formState.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
              />
            </div>
            <div className="mail-field">
              <label htmlFor="mail-message">Message</label>
              <textarea
                id="mail-message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                placeholder="Your message..."
                rows={6}
              />
            </div>
            <button type="submit" className="mail-submit">
              Send
            </button>
          </form>
        )}
      </div>
    </MacWindow>
  );
};

export default Mail;
