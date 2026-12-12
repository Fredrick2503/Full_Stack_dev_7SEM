import { useState } from "react";
import "./App.css";

function App() {
  const [state, setState] = useState('login');
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim() === "" || passwird.trim() === "") {
      alert("PLease fill in all fields");
      return;
    }
    alert(`Successfully logged in with email: ${email} !!`);
  };
  const handleSignUp = (e) => {
    e.preventDefault();
    if (email.trim() === "" || passwird.trim() === "") {
      alert("PLease fill in all fields");
      return;
    }
    alert(`Successfully logged in with email: ${email} !!`);
  };

  return (
    <>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
        }}
      />
      {state === "login" ? (
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
      ) : null}
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
      />
      {state === "signup" ? (
        <button onClick={handleLogin}>Login</button>
      ) : (
        <button onClick={handleSignUp}>Sign Up</button>
      )}
      <p>{state === "signup" ? "Dont have an account?" : "Already have an account?"}</p>
      <button
        onClick={() => {
          setState(state === "login" ? "signup" : "login");
        }}
      >
        {state === "signup" ? "click to Sign Up" : "Click to login"}
      </button>
    </>
  );
}

export default App;
