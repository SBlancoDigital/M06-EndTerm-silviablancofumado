export interface Auth{
    id: number;
    email: string;
    username: string;
    firstName: string;

}

export interface AuthState{
    isAuthenticated: boolean;
    user: Auth | null;
    token: string | null;
}

export type AuthAction =
    | { type: "LOGIN_SUCCESS"; payload: { user: Auth; token: string } }
    | { type: "LOGOUT" };