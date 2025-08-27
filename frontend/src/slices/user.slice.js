import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    users: []
};

const userslice = createSlice({
    name: "userslice",
    initialState,
    reducers: {
        loadallusers: (state, action) => {
            state.users = action.payload
        },
        loadcrruser: (state, action) => {
            state.users = action.payload
        }
    }
});

export default userslice.reducer;

export const { loadallusers,loadcrruser } = userslice.actions;