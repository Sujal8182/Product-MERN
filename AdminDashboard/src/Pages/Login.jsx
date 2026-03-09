import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AdminLogin } from "../Redux/Reducer/Login";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { error, message } = useSelector((state) => state.admin);

  const handleSubmit = () => {
    dispatch(AdminLogin({ email, password }));
  };

  useEffect(() => {
    if (error) {
      console.log(error);
    }

    if (message) {
      console.log(message);
      navigate("/dashboard");
    }
  }, [error, message]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white w-[400px] p-10 rounded-lg shadow-lg">

        <h2 className="text-center text-2xl font-semibold text-gray-800 mb-8">
          Admin Login
        </h2>

        <div className="flex flex-col gap-4">

          <div className="flex flex-col">
            <label className="mb-1 font-medium">Email</label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPass(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition duration-200"
          >
            Login
          </button>

        </div>
      </div>

    </div>
  );
};

export default Login;