import React, { useEffect, useRef, useState } from "react";
import SuccessIcon from "../../assets/icons/SuccessIcon";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [step, setStep] = useState(1); // 1 - email, 2 - code, 3 - new password, 4 - success
  const [email, setEmail] = useState("");
  const [code, setCode] = useState(["", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [codeError, setCodeError] = useState(""); // warning message
  const [invalidCode, setInvalidCode] = useState(false); // qizil ramka uchun

  const navigate = useNavigate();

  const inputRefs = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value;

    if (!/^\d?$/.test(value)) return; // faqat bitta raqam yoki bo'sh

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Avtomatik next inputga o'tish
    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    }

    // Agar oxirgi input to'ldi va to'liq kod yozilgan bo‘lsa — onVerify
    if (index === 3 && value && newCode.every((val) => val !== "")) {
      console.log("ortiq yozolmaysiz");
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      // Backspace bosilib va input bo'sh bo‘lsa — oldingisiga o'tish
      inputRefs.current[index - 1].focus();
    }
  };

  const [seconds, setSeconds] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const timerRef = useRef(null);

  const startTimer = () => {
    setSeconds(30);
    setCanResend(false);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev === 1) {
          clearInterval(timerRef.current);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    if (step === 2) {
      startTimer();
    }

    return () => {
      clearInterval(timerRef.current);
    };
  }, [step]);

  const handleContinueEmail = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email.");
    } else {
      setError("");
      console.log("Code sent to email:", email);
      setStep(2);
    }
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();

    if (code.some((digit) => digit === "")) {
      setCodeError("Please enter all 4 digits.");
      setInvalidCode(false);
      return;
    }

    // Hammasi to‘g‘ri bo‘lsa:
    setCodeError("");
    setInvalidCode(false);
    setStep(3);
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault(); // Sahifa yangilanmasin

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
    } else if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
    } else {
      setError("");
      console.log("Password updated");
    }
    setStep(4);
  };

  const handleNavigate = () => {
    navigate("/login");
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <h1 className="forgot-password-title">Forgot Password</h1>
            <p className="forgot-password-subtitle">
              Enter your email for the verification proccess,we will send 4
              digits code to your email.
            </p>
            <form className="form" onSubmit={handleContinueEmail}>
              <div className="input-wrap">
                <label htmlFor="email" className="email-label">
                  E-mail
                </label>
                <input
                  className="email-input"
                  id="email"
                  type="email"
                  placeholder="YourEmail@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {error && email === "" ? (
                <p className="warning-message">Please enter your email!</p>
              ) : (
                <p>&nbsp;</p>
              )}
              <button type="submit" className="continue-btn">
                continue
              </button>
            </form>
          </>
        );

      case 2:
        return (
          <>
            <h1 className="forgot-password-title">Verification</h1>
            <p className="forgot-password-subtitle">
              Enter your 4 digits code that you received on your email.
            </p>
            <form className="form" onSubmit={handleVerifyCode}>
              <div
                style={{
                  display: "flex",
                  gap: "24px",
                  justifyContent: "center",
                }}
              >
                {code.map((val, idx) => (
                  <input
                    className={`code-input ${invalidCode ? "error" : ""}`}
                    key={idx}
                    ref={(el) => (inputRefs.current[idx] = el)}
                    type="text"
                    maxLength={1}
                    value={val}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    onChange={(e) => handleChange(e, idx)}
                  />
                ))}
              </div>
              <p
                style={{
                  textAlign: "center",
                  color: "erd",
                  marginTop: "20px",
                  padding: 0,
                }}
              >
                {seconds > 0
                  ? `00:${seconds.toString().padStart(2, "0")}`
                  : null}
                {codeError && (
                  <p style={{ marginTop: "10px", padding: 0 }}>
                    Iltimos kodni kiriting!
                  </p>
                )}
              </p>
              <button type="submit" className="continue-btn">
                Verify
              </button>
              <div className="resend-wrap">
                {canResend ? (
                  <button
                    type="button"
                    onClick={() => {
                      startTimer();
                    }}
                    style={{
                      color: "#2da884",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Resend code
                  </button>
                ) : (
                  <span style={{ color: "#ccc" }}>
                    You can resend after timer ends
                  </span>
                )}
              </div>
            </form>
          </>
        );

      case 3:
        return (
          <>
            <>
              <h1 className="forgot-password-title">New Password</h1>
              <p className="forgot-password-subtitle">
                Set the new password for your account so you can login and
                access all featuress.
              </p>
              <form className="form" onSubmit={handleUpdatePassword}>
                <div className="input-wrap" style={{ marginTop: "20px" }}>
                  <label htmlFor="email" className="email-label">
                    Enter a new password
                  </label>
                  <input
                    className="email-input"
                    id="email"
                    type="password"
                    placeholder="8 symbls at least"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
                <div className="input-wrap" style={{ marginTop: "30px" }}>
                  <label htmlFor="email" className="email-label">
                    Confirm password
                  </label>
                  <input
                    className="email-input"
                    id="password"
                    type="password"
                    placeholder="8 symbls at least"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
                <button type="submit" className="continue-btn">
                  Update password
                </button>
              </form>
            </>
          </>
        );

      case 4:
        return (
          <>
            <div className="success-wrap">
              <SuccessIcon />
              <h1 className="success-title">Successfully</h1>
              <p className="success-subtitle">
                Your password has been reset successfully
              </p>
              <button className="continue-btn" onClick={() => handleNavigate()}>
                Continue
              </button>
            </div>
          </>
        );
    }
  };

  console.log(step);

  return (
    <div className="container">
      <div className="forgot-password">
        <div className="forgot-password-wrap">
          {/* <h1 className="forgot-password-title">Forgot Password</h1>
          <p className="forgot-password-subtitle">
            Enter your email for the verification proccess,we will send 4 digits
            code to your email.
          </p>
          <form className="form" onSubmit={handleSubmit}>
            <div className="input-wrap">
              <label htmlFor="email" className="email-label">
                E-mail
              </label>
              <input
                className="email-input"
                id="email"
                type="email"
                placeholder="YourEmail@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {error && email === "" ? (
              <p className="warning-message">Please enter your email!</p>
            ) : (
              <p>&nbsp;</p>
            )}
            <button type="submit" className="continue-btn">
              continue
            </button>
          </form> */}
          {renderStep()}
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
