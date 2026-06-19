import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState("");

  const handleRegister = () => {
    if (!name || !email) {
      setMessage("Please fill all fields");
      return;
    }

    const exists = participants.find(
      (user) => user.email === email
    );

    if (exists) {
      setMessage("User Already Registered");
      return;
    }

    const newUser = { name, email };

    setParticipants([...participants, newUser]);
    setMessage("Registration Successful");

    setName("");
    setEmail("");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Workshop Registration App</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={handleRegister}>
        Register
      </button>

      <h3>{message}</h3>

      <h2>Participants List</h2>

      <ul>
        {participants.map((user, index) => (
          <li key={index}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;