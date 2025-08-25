import { Request } from "express";
interface AuthGneissCoreConfig {
    clientId: string;
    clientSecret: string;
    baseUrl: string;
    redirectUrl: string;
}
interface Tokens {
    accessToken: string;
    refreshToken: string;
    tokenType: string;
}
interface RequestWithTokens extends Request {
    cookies: {
        accessToken: string;
        refreshToken: string;
    };
}
export { AuthGneissCoreConfig, Tokens, RequestWithTokens };
//# sourceMappingURL=types.d.ts.map