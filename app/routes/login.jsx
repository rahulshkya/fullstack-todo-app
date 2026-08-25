import AuthForm from "./auth";

export default function Login({ onLogin, onSwitchToSignup }) {

  const handleLogin = async ({
    username,
    password
  }) => {

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username,
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Login failed");
      }

      alert("Login successful!");

      onLogin();

    } catch (error) {
      alert(`Login failed: ${error.message}`);
    }
  };

  return (
    <AuthForm
      title="Login Form"
      buttonText="Login"
      bottomText="Don't have an account?"
      bottomLinkText="Sign up"
      onBottomLinkClick={onSwitchToSignup}
      onSubmit={handleLogin}
    />
  );
}