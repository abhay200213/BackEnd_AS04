import { authorize } from "../src/api/v1/middleware/authorize";

describe("authorize middleware", () => {
  const mockResponse = {} as any;

  let mockRequest: any;
  let nextFunction: jest.Mock;

  beforeEach(() => {
    mockRequest = {
      user: undefined,
    };

    nextFunction = jest.fn();
    jest.clearAllMocks();
  });

  it("should return TOKEN_NOT_FOUND when req.user is missing", () => {
    const middleware = authorize({ allowedRoles: ["admin"] });

    middleware(mockRequest, mockResponse, nextFunction);

    expect(nextFunction).toHaveBeenCalledTimes(1);

    const error = nextFunction.mock.calls[0][0];
    expect(error.message).toBe("Unauthorized: No token provided");
    expect(error.code).toBe("TOKEN_NOT_FOUND");
    expect(error.statusCode).toBe(401);
  });

  it("should return INSUFFICIENT_ROLE when user role is not allowed", () => {
    mockRequest.user = {
      uid: "user-123",
      email: "officer@pixell-river.com",
      role: "officer",
    };

    const middleware = authorize({ allowedRoles: ["admin"] });

    middleware(mockRequest, mockResponse, nextFunction);

    expect(nextFunction).toHaveBeenCalledTimes(1);

    const error = nextFunction.mock.calls[0][0];
    expect(error.message).toBe("Forbidden: Insufficient role");
    expect(error.code).toBe("INSUFFICIENT_ROLE");
    expect(error.statusCode).toBe(403);
  });

  it("should call next when user role is allowed", () => {
    mockRequest.user = {
      uid: "user-456",
      email: "admin@pixell-river.com",
      role: "admin",
    };

    const middleware = authorize({ allowedRoles: ["admin"] });

    middleware(mockRequest, mockResponse, nextFunction);

    expect(nextFunction).toHaveBeenCalledWith();
  });

  it("should support multiple allowed roles", () => {
    mockRequest.user = {
      uid: "user-789",
      email: "manager@pixell-river.com",
      role: "manager",
    };

    const middleware = authorize({
      allowedRoles: ["manager", "admin"],
    });

    middleware(mockRequest, mockResponse, nextFunction);

    expect(nextFunction).toHaveBeenCalledWith();
  });
});