import { AuthGneissCore, AuthGneissCoreConfig } from "@core";
import { Request, Response, NextFunction } from "express";
/**
 * ExpressAuthGneissClient extends AuthGneissCore to provide Express-specific authentication middleware
 * and functionality for handling OAuth2 authentication flow with Gneiss authentication service.
 *
 * @extends AuthGneissCore
 * @example
 * const authClient = new ExpressAuthGneissClient({
 *   clientId: 'your-client-id',
 *   clientSecret: 'your-client-secret',
 *   redirectUrl: 'your-redirect-url'
 * });
 */
declare class ExpressAuthGneissClient extends AuthGneissCore {
    constructor(config: AuthGneissCoreConfig);
    /**
     * requireAuth is a middleware function that checks if the access token is valid.
     * If the access token is not valid, it attempts to refresh the token using the refresh token.
     * If the refresh token is not valid, it redirects the user to the login page.
     * @param req - The request object.
     * @param res - The response object.
     * @param next - The next middleware function.
     */
    requireAuth(req: Request, res: Response, next: NextFunction): Promise<void>;
    /**
     * getUserData is a middleware function that fetches user data using the access token.
     * @param req - The request object.
     * @param res - The response object.
     * @param next - The next middleware function.
     */
    getUser(req: Request, res: Response): Promise<void>;
    /**
     * handleCallBack is a middleware function that handles the callback from the authentication service.
     * It extracts the auth code from the request URL parameters, exchanges it for tokens, and sets the access and refresh tokens in the response cookies.
     * @param req - The request object.
     * @param res - The response object.
     * @param next - The next middleware function.
     */
    handleCallBack(req: Request, res: Response, next: NextFunction): Promise<void>;
    /**
     * login is a function that redirects the user to the Gneiss authentication service for authentication.
     * @param req - The request object.
     * @param res - The response object.
     */
    login(req: Request, res: Response): void;
    /**
     * logout is a function that redirects the user to the Gneiss logout service.
     * @param req - The request object.
     * @param res - The response object.
     */
    logout(req: Request, res: Response): void;
    /**
     * Utility route handler for deleting a user
     * This ensures that the user is fully logged out before
     * deleting the user's data
     *
     * @param req - The request object.
     * @param res - The response object.
     */
    deleteUser(req: Request, res: Response): void;
}
export default ExpressAuthGneissClient;
//# sourceMappingURL=ExpressAuthGneissClient.d.ts.map