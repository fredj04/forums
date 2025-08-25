import { AuthGneissCoreConfig } from "@core/types";
import { Tokens } from "@core/types";
/**
 * AuthGneissCore provides core functionality for OAuth2 authentication flow with Gneiss authentication service.
 * It handles token exchange, token refresh, user data fetching, and token validation.
 *
 * This class serves as a base class that can be extended by framework-specific implementations
 * to provide authentication middleware and handlers.
 */
declare class AuthGneissCore {
    protected config: AuthGneissCoreConfig;
    protected gneissEnpoint: string | undefined;
    protected loginUrl: string | undefined;
    protected logoutUrl: string | undefined;
    constructor(config: AuthGneissCoreConfig);
    /**
     * getTokens is a method that exchanges an authentication code for access and refresh tokens.
     * The client id and secret are passed as basic auth headers to authenticate the client itself.
     * @param authCode - The authentication code received from the Gneiss authentication service.
     * @returns A promise that resolves to an object containing the access and refresh tokens.
     */
    protected getTokens(authCode: string): Promise<Tokens>;
    /**
     * refreshToken is a method that refreshes the access token using the refresh token.
     * @param refreshToken - The refresh token to be used for token refresh.
     * @returns A promise that resolves to the refreshed access token.
     */
    protected refreshToken(refreshToken: string): Promise<string | null>;
    /**
     * getUserData is a method that fetches user data using the access token.
     * @param accessToken - The access token to be used for user data fetching.
     * @returns A promise that resolves to the user data.
     */
    protected getUserData(accessToken: string): Promise<any>;
    /**
     * validateToken is a method that validates the access token.
     * @param token - The access token to be validated.
     * @returns A promise that resolves to a boolean indicating the validity of the token.
     */
    protected validateToken(token: string): Promise<boolean>;
    /**
     * getLoginUrl is a method that returns the login URL.
     * @returns The login URL.
     */
    getLoginUrl(): string | undefined;
    /**
     * deleteUser deletes the user
     * */
    protected deleteUserData(accessToken: string): Promise<object>;
}
export default AuthGneissCore;
//# sourceMappingURL=AuthGneissCore.d.ts.map