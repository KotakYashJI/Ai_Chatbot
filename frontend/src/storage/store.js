import {configureStore} from "@reduxjs/toolkit"
import Userslice from "../slices/user.slice"

const store = configureStore({
    reducer:{
        user:Userslice
    }
});

export default store;