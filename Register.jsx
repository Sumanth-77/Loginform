import React, { useState } from "react";

const Register = () => {
  const [name, setName] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [password, setPassword] = useState("");
  const [passwordInput, setPasswordInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setName(nameInput);
    setPassword(passwordInput);
    setNameInput("");
    setPasswordInput("");
    alert(`Registered as ${nameInput}`);
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gradient-to-br from-blue-400 to-blue-600">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg flex flex-col gap-6"
      >
        <h1 className="text-4xl font-bold text-center text-gray-800">Register</h1>

        <div className="flex flex-col">
          <label className="text-lg font-medium mb-2 text-gray-700">Username</label>
          <input
            type="text"
            placeholder="Enter Username"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-lg font-medium mb-2 text-gray-700">Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 mt-4 bg-red-500 hover:bg-green-500 text-white font-bold rounded-xl transition-all duration-300"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default Register;
