export interface AuthState {
    user: {
        uid: string,
        displayNeme: string | null,
        email: string | null,
        photoURL: string | null
    } | null,
    error: string | null,
    loading: boolean
}