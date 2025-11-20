import { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";
import "./auth.css";

export default function AuthPage() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" ? (
        <Login navigateToSignup={() => setPage("signup")} />
      ) : (
        <Signup navigateToLogin={() => setPage("login")} />
      )}
    </>
  );
}
