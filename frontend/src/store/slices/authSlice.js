import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api.js'

const userFromStorage = JSON.parse(localStorage.getItem('cw_user') || 'null')
const tokenFromStorage = localStorage.getItem('cw_token') || null

export const login = createAsyncThunk('auth/login', async (payload) => {
  const { data } = await api.post('/auth/login', payload)
  return data
})

export const signup = createAsyncThunk('auth/signup', async (payload) => {
  const { data } = await api.post('/auth/register', payload)
  return data
})

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: userFromStorage, token: tokenFromStorage, status: 'idle', error: null },
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      localStorage.removeItem('cw_user')
      localStorage.removeItem('cw_token')
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.token = action.payload.token
        localStorage.setItem('cw_user', JSON.stringify(action.payload.user))
        localStorage.setItem('cw_token', action.payload.token)
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.token = action.payload.token
        localStorage.setItem('cw_user', JSON.stringify(action.payload.user))
        localStorage.setItem('cw_token', action.payload.token)
      })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer


