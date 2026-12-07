import { beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";

const { verifyIdToken } = vi.hoisted(() => ({
  verifyIdToken: vi.fn(),
}));

vi.mock("./firebaseAdmin.js", () => ({
  default: {
    auth: () => ({
      verifyIdToken,
    }),
  },
}));

import app from "./app.js";

describe("GET /secure-data", () => {
  beforeEach(() => {
    verifyIdToken.mockReset();
  });

  it("returns 401 when no token is provided", async () => {
    const response = await request(app).get("/secure-data");
    expect(response.status).toBe(401);
    expect(response.body.message).toBe("No token provided");
    expect(verifyIdToken).not.toHaveBeenCalled();
  });

  it("returns 401 when the token is invalid", async () => {
    verifyIdToken.mockRejectedValue(new Error("Invalid token"));
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      const response = await request(app)
        .get("/secure-data")
        .set("Authorization", "Bearer invalid-token");
      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Unauthorized");
      expect(verifyIdToken).toHaveBeenCalledWith("invalid-token");
    } finally {
      spy.mockRestore();
    }
  });

  it("returns 200 when the token is valid", async () => {
    verifyIdToken.mockResolvedValue({
      uid: "test-user",
      email: "test@example.com",
    });
    const response = await request(app)
      .get("/secure-data")
      .set("Authorization", "Bearer valid-token");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      message: "This is protected data",
      user: {
        uid: "test-user",
        email: "test@example.com",
      },
    });
  });

  it("returns 401 when the Bearer token is missing", async () => {
    const response = await request(app)
      .get("/secure-data")
      .set("Authorization", "Bearer");
    expect(response.status).toBe(401);
    expect(response.body.message).toBe("No token provided");
    expect(verifyIdToken).not.toHaveBeenCalled();
  });
});
