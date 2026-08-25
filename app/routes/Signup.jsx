import AuthForm from "./auth";

export default function Signup({
  onSignupSuccess,
  onSwitchToLogin
}) {

  const handleSignup = async ({
    username,
    password,
    confirmPassword
  }) => {

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/api/signup",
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
        throw new Error(data.detail || "Signup failed");
      }

      alert("Account created successfully!");

      onSignupSuccess();

    } catch (error) {
      alert(`Signup failed: ${error.message}`);
    }
  };

  return (
    <AuthForm
      title="Sign Up"
      buttonText="Sign Up"
      showConfirmPassword={true}
      bottomText="Already have an account?"
      bottomLinkText="Login"
      onBottomLinkClick={onSwitchToLogin}
      onSubmit={handleSignup}
    />
  );
}