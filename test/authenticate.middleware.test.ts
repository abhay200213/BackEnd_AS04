import { authenticate } from "../src/api/v1/middleware/authenticate";
import { firebaseAuth } from "../src/config/firebase";

jest.mock("../src/config/firebase", () => ({
  firebaseAuth: {
    verifyIdToken: jest.fn(),
  },
}));

describe("authenticate middleware", () => {
  const mockResponse = {} as any;

  let mockRequest: any;
  let nextFunction: jest.Mock;

  beforeEach(() => {
    mockRequest = {
      headers: {},
      user: undefined,
    };

    nextFunction = jest.fn();
    jest.clearAllMocks();
  });

  it("should return TOKEN_NOT_FOUND when no authorization header is provided", async () => {
    await authenticate(mockRequest, mockResponse, nextFunction);

    expect(nextFunction).toHaveBeenCalledTimes(1);

    const error = nextFunction.mock.calls[0][0];
    expect(error.message).toBe("Unauthorized: No token provided");
    expect(error.code).toBe("TOKEN_NOT_FOUND");
    expect(error.statusCode).toBe(401);
  });

  it("should return TOKEN_INVALID when authorization header is malformed", async () => {
    mockRequest.headers.authorization = "InvalidHeader";

    await authenticate(mockRequest, mockResponse, nextFunction);

    expect(nextFunction).toHaveBeenCalledTimes(1);

    const error = nextFunction.mock.calls[0][0];
    expect(error.message).toBe("Unauthorized: Invalid token");
    expect(error.code).toBe("TOKEN_INVALID");
    expect(error.statusCode).toBe(401);
  });

  it("should attach user to request and call next when token is valid", async () => {
    mockRequest.headers.authorization = "Bearer valid-token";

    (firebaseAuth.verifyIdToken as jest.Mock).mockResolvedValue({
      uid: "user-123",
      email: "officer@pixell-river.com",
      role: "officer",
    });

    await authenticate(mockRequest, mockResponse, nextFunction);

    expect(firebaseAuth.verifyIdToken).toHaveBeenCalledWith("valid-token");
    expect(mockRequest.user).toEqual({
      uid: "user-123",
      email: "officer@pixell-river.com",
      role: "officer",
    });
    expect(nextFunction).toHaveBeenCalledWith();
  });

  it("should return TOKEN_INVALID when verifyIdToken throws", async () => {
    mockRequest.headers.authorization = "Bearer bad-token";

    (firebaseAuth.verifyIdToken as jest.Mock).mockRejectedValue(
      new Error("Invalid token")
    );

    await authenticate(mockRequest, mockResponse, nextFunction);

    expect(nextFunction).toHaveBeenCalledTimes(1);

    const error = nextFunction.mock.calls[0][0];
    expect(error.message).toBe("Unauthorized: Invalid token");
    expect(error.code).toBe("TOKEN_INVALID");
    expect(error.statusCode).toBe(401);
  });
});