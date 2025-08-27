import API from "../api/index"
import { loadallusers, loadcrruser } from "../slices/user.slice"

export const getallusers = () => async (dispatch) => {
    const users = await API.get("/user");
    dispatch(loadallusers(users.data.allusers));
}

export const loginuser = (user) => async (dispatch) => {
    try {
        const loginuser = await API.post("/user/login", user);
        window.location.href = "http://localhost:5173/"
    } catch (error) {
        console.log(error);
    }
}

export const getloginuser = () => async (dispatch) => {
    try {
        const crrloginuser = await API.get("/user/loginuser");
        dispatch(loadcrruser(crrloginuser.data.crruser));
    } catch (error) {
        console.log(error);
        window.location.href = "http://localhost:5173/login"
    }
}