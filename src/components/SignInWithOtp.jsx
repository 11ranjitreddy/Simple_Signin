import React, { useState } from "react";

export default function SignInWithOtp() {
  const [step, setStep] = useState("email"); // email → otp
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    // Call backend API to send OTP
    console.log("Send OTP to:", email);
    setStep("otp");
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    // Call backend API to verify OTP
    console.log("Verify OTP:", otp);
    alert("OTP Verified Successfully!");
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <div style={{ width: "300px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
        {step === "email" ? (
          <form onSubmit={handleEmailSubmit}>
            <h3>Sign In</h3>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <button type="submit" style={{ width: "100%", padding: "8px" }}>
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit}>
            <h3>Verify OTP</h3>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <button type="submit" style={{ width: "100%", padding: "8px" }}>
              Verify OTP
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
