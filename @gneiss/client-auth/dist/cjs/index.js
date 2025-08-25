"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AuthGneissCore: () => AuthGneissCore_default,
  ExpressAuthGneissClient: () => ExpressAuthGneissClient_default
});
module.exports = __toCommonJS(index_exports);

// src/core/AuthGneissCore.ts
var import_axios = __toESM(require("axios"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
var import_axios2 = require("axios");
import_dotenv.default.config();
var AuthGneissCore = class {
  constructor(config) {
    this.config = config;
    this.gneissEnpoint = process.env.GNEISS_ENDPOINT;
    this.loginUrl = this.gneissEnpoint ? `${this.gneissEnpoint}/auth/login` : void 0;
    this.logoutUrl = this.gneissEnpoint ? `${this.gneissEnpoint}/auth/logout` : void 0;
    let errorMsgs = [];
    if (!process.env.GNEISS_ENDPOINT) {
      errorMsgs.push("GNEISS_ENDPOINT is not set in environment variables");
    }
    if (!process.env.NODE_ENV) {
      errorMsgs.push("NODE_ENV is not set in environment variables");
    }
    if (errorMsgs.length > 0) {
      throw new Error(errorMsgs.join("\n"));
    }
  }
  /**
   * getTokens is a method that exchanges an authentication code for access and refresh tokens.
   * The client id and secret are passed as basic auth headers to authenticate the client itself.
   * @param authCode - The authentication code received from the Gneiss authentication service.
   * @returns A promise that resolves to an object containing the access and refresh tokens.
   */
  async getTokens(authCode) {
    try {
      const url = `${this.gneissEnpoint}/auth/access_token?auth_code=${authCode}`;
      const encodedClientId = btoa(this.config.clientId);
      const encodedClientSecret = btoa(this.config.clientSecret);
      const response = await import_axios.default.post(url, {}, {
        headers: {
          "Authorization": `Basic ${encodedClientId}:${encodedClientSecret}`
        }
      });
      return {
        accessToken: response.data.access_token,
        refreshToken: response.data.refresh_token,
        tokenType: response.data.token_type
      };
    } catch (error) {
      throw error;
    }
  }
  /**
   * refreshToken is a method that refreshes the access token using the refresh token.
   * @param refreshToken - The refresh token to be used for token refresh.
   * @returns A promise that resolves to the refreshed access token.
   */
  async refreshToken(refreshToken) {
    try {
      const url = `${this.gneissEnpoint}/auth/refresh`;
      const response = await import_axios.default.post(url, {}, {
        headers: {
          "Authorization": `Bearer ${refreshToken}`
        }
      });
      return response.data.access_token;
    } catch (error) {
      return null;
    }
  }
  /**
   * getUserData is a method that fetches user data using the access token.
   * @param accessToken - The access token to be used for user data fetching.
   * @returns A promise that resolves to the user data.
   */
  async getUserData(accessToken) {
    const url = `${this.gneissEnpoint}/resource/user_data`;
    const response = await import_axios.default.get(url, {
      headers: {
        "Authorization": `Bearer ${accessToken}`
      }
    });
    if (response.status === 200) {
      return response.data;
    }
    throw new Error("Failed to fetch user data");
  }
  /**
   * validateToken is a method that validates the access token.
   * @param token - The access token to be validated.
   * @returns A promise that resolves to a boolean indicating the validity of the token.
   */
  async validateToken(token) {
    try {
      console.log("DEBUG: token", token);
      if (!token) {
        return false;
      }
      const url = `${this.gneissEnpoint}/auth/validate_token`;
      const response = await import_axios.default.get(url, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      return response.status === 200;
    } catch (error) {
      if (error instanceof import_axios2.AxiosError && error.response?.status === 401) {
        return false;
      } else {
        throw error;
      }
    }
  }
  /**
   * getLoginUrl is a method that returns the login URL.
   * @returns The login URL.
   */
  getLoginUrl() {
    return this.loginUrl;
  }
  /**
   * deleteUser deletes the user
   * */
  async deleteUserData(accessToken) {
    const response = await import_axios.default.post(`${this.gneissEnpoint}/resource/delete_user`, {}, {
      headers: {
        "Authorization": `Bearer ${accessToken}`
      }
    });
    return response.data;
  }
};
var AuthGneissCore_default = AuthGneissCore;

// src/utils/storage/cookieHandling.ts
var import_jsonwebtoken = require("jsonwebtoken");
function setAccessToken(res, accessToken) {
  const decodedToken = (0, import_jsonwebtoken.decode)(accessToken);
  if (!decodedToken.exp) {
    throw new Error("Access token does not contain an expiration time");
  }
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: decodedToken.exp * 1e3 - Date.now()
  });
}
function setRefreshToken(res, refreshToken) {
  const decodedToken = (0, import_jsonwebtoken.decode)(refreshToken);
  if (!decodedToken.exp) {
    throw new Error("Refresh token does not contain an expiration time");
  }
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: decodedToken.exp * 1e3 - Date.now()
  });
}
function parseCookies(req) {
  const cookies = req.headers.cookie;
  if (!cookies) {
    return {};
  }
  return cookies.split(";").reduce((acc, cookie) => {
    const [key, value] = cookie.split("=").map((s) => s.trim());
    acc[key] = value;
    return acc;
  }, {});
}
function clearCookies(res) {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/"
  });
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/"
  });
}

// src/frameworks/express/middleware/ExpressAuthGneissClient.ts
var import_axios3 = require("axios");
var import_axios4 = __toESM(require("axios"), 1);
var ExpressAuthGneissClient = class extends AuthGneissCore_default {
  constructor(config) {
    super(config);
    this.requireAuth = this.requireAuth.bind(this);
    this.handleCallBack = this.handleCallBack.bind(this);
    this.login = this.login.bind(this);
    this.logout = this.logout.bind(this);
    this.getUser = this.getUser.bind(this);
    this.deleteUser = this.deleteUser.bind(this);
  }
  /**
   * requireAuth is a middleware function that checks if the access token is valid.
   * If the access token is not valid, it attempts to refresh the token using the refresh token.
   * If the refresh token is not valid, it redirects the user to the login page.
   * @param req - The request object.
   * @param res - The response object.
   * @param next - The next middleware function.
   */
  async requireAuth(req, res, next) {
    const cookies = parseCookies(req);
    console.log("DEBUG: cookies", cookies);
    try {
      const isAccessTokenValid = await this.validateToken(cookies?.accessToken);
      if (!isAccessTokenValid) {
        const newAccessToken = await this.refreshToken(cookies?.refreshToken);
        if (newAccessToken) {
          setAccessToken(res, newAccessToken);
          res.redirect(req.originalUrl);
        } else {
          const returnToUrl = req.originalUrl;
          res.redirect(`${this.loginUrl}?redirect_url=${this.config.baseUrl}${this.config.redirectUrl}&return_to_url=${returnToUrl}`);
        }
      } else {
        next();
      }
    } catch (error) {
      if (error instanceof import_axios3.AxiosError) {
        res.status(error.response?.status || 500).send(error.response?.data || "Internal server error");
      } else {
        res.status(500).send("Internal server error");
      }
    }
  }
  /**
   * getUserData is a middleware function that fetches user data using the access token.
   * @param req - The request object.
   * @param res - The response object.
   * @param next - The next middleware function.
   */
  async getUser(req, res) {
    const cookies = parseCookies(req);
    const accessToken = cookies?.accessToken;
    if (!accessToken) {
      throw new Error("No access token found in request cookies");
    }
    const userData = await this.getUserData(accessToken);
    res.status(200).send(userData);
  }
  /**
   * handleCallBack is a middleware function that handles the callback from the authentication service.
   * It extracts the auth code from the request URL parameters, exchanges it for tokens, and sets the access and refresh tokens in the response cookies.
   * @param req - The request object.
   * @param res - The response object.
   * @param next - The next middleware function.
   */
  async handleCallBack(req, res, next) {
    try {
      const authCode = req.query.auth_code;
      const returnToUrl = req.query.return_to_url;
      if (!authCode) {
        throw new Error("No auth code found in request url parameters");
      }
      const tokens = await this.getTokens(authCode);
      setAccessToken(res, tokens.accessToken);
      setRefreshToken(res, tokens.refreshToken);
      if (returnToUrl) {
        res.redirect(returnToUrl);
      } else {
        res.redirect("/");
      }
    } catch (error) {
      if (error instanceof import_axios3.AxiosError) {
        res.status(error.response?.status || 500).send(error.response?.data || "Internal server error");
        console.error("DEBUG: error", error);
      } else {
        res.status(500).send("Internal server error");
        console.error("DEBUG: error", error);
      }
    }
  }
  /**
   * login is a function that redirects the user to the Gneiss authentication service for authentication.
   * @param req - The request object.
   * @param res - The response object.
   */
  login(req, res) {
    try {
      if (!this.loginUrl) {
        throw new Error("Login URL is not configured. Check if GNEISS_ENDPOINT environment variable is set.");
      }
      res.redirect(this.loginUrl + `?redirect_url=${this.config.baseUrl}${this.config.redirectUrl}`);
    } catch (error) {
      console.error("Error in login middleware:", error);
      res.status(500).send("Internal server error");
    }
  }
  /**
   * logout is a function that redirects the user to the Gneiss logout service.
   * @param req - The request object.
   * @param res - The response object.
   */
  logout(req, res) {
    const cookies = parseCookies(req);
    try {
      if (!this.logoutUrl) {
        throw new Error("Logout URL is not configured. Check if GNEISS_ENDPOINT environment variable is set.");
      }
      if (cookies?.accessToken) {
        import_axios4.default.post(this.logoutUrl, {}, {
          // Logout
          headers: {
            "Authorization": `Bearer ${cookies?.accessToken}`
          }
        });
      }
      clearCookies(res);
      res.redirect("/");
    } catch (error) {
      console.error("Error in logout middleware:", error);
      res.status(500).send("Internal server error");
    }
  }
  /**
   * Utility route handler for deleting a user
   * This ensures that the user is fully logged out before 
   * deleting the user's data
   * 
   * @param req - The request object.
   * @param res - The response object.
   */
  deleteUser(req, res) {
    const cookies = parseCookies(req);
    this.logout(req, res);
    this.deleteUserData(cookies?.accessToken);
  }
};
var ExpressAuthGneissClient_default = ExpressAuthGneissClient;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AuthGneissCore,
  ExpressAuthGneissClient
});
//# sourceMappingURL=index.js.map