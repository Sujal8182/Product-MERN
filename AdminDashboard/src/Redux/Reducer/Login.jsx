import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const URL = "http://localhost:5000/api"

const AdminLogin = createAsyncThunk(
  "admin/login",
  async ({email, password}, thunkAPI)=>{
    try {
        const res = await axios.post(`${URL}/login`, {email , password},{
          withCredentials : true,
          headers : {
            "Content-Type" : "application/json"
          }
        })
        return res?.data
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Login Failed"
      )
    }
  }
)

const AdminSlice = createSlice({
  name : "admin",
  initialState : {
    loading : false,
    error : null,
    message : null,
    isAuth : false
  },
  extraReducers : (builder)=>{
    builder.
      addCase(AdminLogin.pending , (state)=>{
        state.loading = true,
        state.error = null
        state.message = null
      })
      .addCase(AdminLogin.fulfilled , (state , action)=>{
        state.loading = false,
        state.error = null,
        state.message = action.payload
      })
      .addCase(AdminLogin.rejected , (state, action)=>{
        state.loading = false,
        state.error = action.payload
        state.message = action.payload
      })

  }
})

export { AdminLogin }
export default AdminSlice.reducer