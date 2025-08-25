import { Response } from "express";
import { Request } from "express";
/**
 * Set the access token in the response cookies.
 * @param res - The response object.
 * @param accessToken - The access token to set.
 */
declare function setAccessToken(res: Response, accessToken: string): void;
/**
 * Set the refresh token in the response cookies.
 * @param res - The response object.
 * @param refreshToken - The refresh token to set.
 */
declare function setRefreshToken(res: Response, refreshToken: string): void;
declare function parseCookies(req: Request): {
    [key: string]: string;
};
declare function clearCookies(res: Response): void;
export { setAccessToken, setRefreshToken, parseCookies, clearCookies };
//# sourceMappingURL=cookieHandling.d.ts.map