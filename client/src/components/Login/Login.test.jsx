
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

// A simple fake login component for UI testing
const FakeLogin = ({ user = null }) => {
  return (
    <div>
      {user ? (
        <>
          <h3>User: {user.displayName}</h3>
          <p>Email: {user.email}</p>
          <button>Sign Out</button>
          <button>Fetch Secure Data</button>
        </>
      ) : (
        <>
          <button>Google Login</button>
          <button>Github Login</button>
        </>
      )}
    </div>
  );
};

describe("Login UI", () => {
  // Test 1: Show Google and GitHub buttons when logged out
  it("shows Google and GitHub login buttons when no user is logged in", () => {
    render(<FakeLogin />);

    expect(screen.getByRole("button", { name: "Google Login" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Github Login" })).toBeInTheDocument();
  });

  // Test 2: Hide Google and GitHub buttons when logged in
  it("hides social login buttons when a user is logged in", () => {
    render(
      <FakeLogin
        user={{ displayName: "John Doe", email: "john@example.com" }}
      />
    );

    expect(screen.queryByRole("button", { name: "Google Login" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Github Login" })).not.toBeInTheDocument();
  });

  // Test 3: Show the logged-in user's display name
  it("shows the logged-in user's display name", () => {
    render(
      <FakeLogin
        user={{ displayName: "John Doe", email: "john@example.com" }}
      />
    );

    expect(screen.getByText("User: John Doe")).toBeInTheDocument();
  });

  // Test 4: Show the Sign Out button
  it("shows the Sign Out button when logged in", () => {
    render(
      <FakeLogin
        user={{ displayName: "John Doe", email: "john@example.com" }}
      />
    );

    expect(screen.getByRole("button", { name: "Sign Out" })).toBeInTheDocument();
  });

  // Test 5: Show the Fetch Secure Data button
  it("shows the Fetch Secure Data button when logged in", () => {
    render(
      <FakeLogin
        user={{ displayName: "John Doe", email: "john@example.com" }}
      />
    );

    expect(screen.getByRole("button", { name: "Fetch Secure Data" })).toBeInTheDocument();
  });

  // Test 6: Additional student-written test
  it("shows the logged-in user's email address", () => {
    render(
      <FakeLogin
        user={{ displayName: "John Doe", email: "john@example.com" }}
      />
    );

    expect(screen.getByText("Email: john@example.com")).toBeInTheDocument();
  });
});
