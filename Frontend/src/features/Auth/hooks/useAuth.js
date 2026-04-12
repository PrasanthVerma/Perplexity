import { useDispatch } from "react-redux"
import { register, login, getMe, logout } from "../Services/auth.api.js"
import { setUser, setLoading, setError } from "../auth.slice.js"


export function UseAuth() {

    const dispatch = useDispatch();

    async function handleRegister({ email, username, password }) {
        let success = false;
        try {
            dispatch(setLoading(true))
            const data = await register({ email, username, password })
            success = true;
        } catch (error) {
            dispatch(setError(error.message))
        } finally {
            dispatch(setLoading(false))
        }
        return success;
    }

    async function handleLogin({ email, password }) {
        let success = false;
        try {
            dispatch(setLoading(true))
            const data = await login({ email, password })
            dispatch(setUser(data.user))
            success = true;
        } catch (error) {
            dispatch(setError(error.message))
        } finally {
            dispatch(setLoading(false))
        }
        return success;
    }
    async function handleGetMe() {
        let success = false;
        try {
            dispatch(setLoading(true))
            const data = await getMe()
            dispatch(setUser(data.user))
            success = true;
        } catch (error) {
            dispatch(setError(error.message))
        } finally {
            dispatch(setLoading(false))
        }
        return success;
    }
    async function handleLogout() {
        let success = false;
        try {
            dispatch(setLoading(true));
            await logout();
            dispatch(setUser(null));
            success = true;
        } catch (error) {
            dispatch(setError(error.message));
        } finally {
            dispatch(setLoading(false));
        }
        return success;
    }

    return { handleRegister, handleLogin, handleGetMe, handleLogout };
}