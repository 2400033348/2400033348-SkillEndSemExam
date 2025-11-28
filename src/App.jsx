import React, { useState } from "react";

function App() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div>
      <h2>Student Registration Form</h2>

      {step === 1 && (
        <div>
          <h3>Step 1: Enter Details</h3>

          <label>Name:</label><br />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          /><br /><br />

          <label>Email:</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          /><br /><br />

          <button onClick={() => setStep(2)}>Next</button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3>Step 2: Summary</h3>

          <p><b>Name:</b> {name}</p>
          <p><b>Email:</b> {email}</p>

          <button onClick={() => setStep(1)}>Back</button>
        </div>
      )}
    </div>
  );
}

export default App;
