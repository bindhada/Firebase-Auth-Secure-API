
import {
  GithubAuthProvider,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  getAuth,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import app from "../../firebase/firebase.init";
import { useState } from "react";

const Login = () => {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const auth = getAuth(app);
  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();

  const handleGoogleSignIn = async () => {
    setError("");
    setMessage("");

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedInUser = result.user;
      const token = await loggedInUser.getIdToken(true);

      localStorage.setItem("token", token);
      setUser(loggedInUser);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleGithubSignIn = async () => {
    setError("");
    setMessage("");

    try {
      const result = await signInWithPopup(auth, githubProvider);
      setUser(result.user);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const token = await result.user.getIdToken();
      localStorage.setItem("token", token);
      setUser(result.user);
      setMessage("Registration successful!");
    } catch (error) {
      setError(error.code);
    }
  };

  const handleEmailPasswordLogin = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const token = await result.user.getIdToken();
      localStorage.setItem("token", token);
      setUser(result.user);
      setMessage("Login successful!");
    } catch (error) {
      setError(error.code);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("token");
      setUser(null);
      setMessage("Signed out successfully.");
      setError("");
    } catch (error) {
      setError(error.message);
    }
  };

  const fetchSecureData = async () => {
    try {
      const currentUser = auth.currentUser;

      if (!currentUser) {
        setError("No user is signed in.");
        return;
      }

      const token = await currentUser.getIdToken(true);

      const response = await fetch("http://localhost:5001/secure-data", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch secure data.");
      }

      console.log("Secure data:", data);
      setMessage("Secure data fetched successfully. Check the console.");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div>
      {user ? (
        <>
          <button onClick={handleSignOut}>Sign Out</button>
          <button onClick={fetchSecureData}>Fetch Secure Data</button>

          <div>
            <h3>User: {user.displayName || "Email user"}</h3>
            <p>Email: {user.email}</p>
          </div>
        </>
      ) : (
        <div>
          <button onClick={handleGoogleSignIn}>Google Login</button>
          <button onClick={handleGithubSignIn}>Github Login</button>

          <h3>Email and Password</h3>

          <form onSubmit={handleRegister}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password (at least 6 characters)"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <button type="submit">Register</button>
          </form>

          <form onSubmit={handleEmailPasswordLogin}>
            <button type="submit">Log in</button>
          </form>
        </div>
      )}

      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}
    </div>
  );
};

export default Login;
