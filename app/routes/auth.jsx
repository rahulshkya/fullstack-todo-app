import { useState } from "react";
import "../static/app.css";
export default function AuthForm({
  title,
  buttonText,
  showConfirmPassword = false,
  bottomText,
  bottomLinkText,
  onBottomLinkClick,
  onSubmit
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      username,
      password,
      confirmPassword
    });
  };

  return (
    <section>

      <div className="color"></div>
      <div className="color"></div>
      <div className="color"></div>

      <div className="box">

        <div className="square" style={{ "--i": 0 }}></div>
        <div className="square" style={{ "--i": 1 }}></div>
        <div className="square" style={{ "--i": 2 }}></div>
        <div className="square" style={{ "--i": 3 }}></div>
        <div className="square" style={{ "--i": 4 }}></div>

        <div className="container">

          <div className="form">

            <h2>{title}</h2>

            <form onSubmit={handleSubmit}>

              <div className="inputBox">
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="inputBox">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {showConfirmPassword && (
                <div className="inputBox">
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    required
                  />
                </div>
              )}

              <div className="inputBox">
                <input
                  type="submit"
                  value={buttonText}
                />
              </div>

              <p className="forget">
                {bottomText}{" "}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onBottomLinkClick();
                  }}
                >
                  {bottomLinkText}
                </a>
              </p>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}