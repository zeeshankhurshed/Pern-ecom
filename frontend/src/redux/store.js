import { configureStore } from '@reduxjs/toolkit'
import authReducer from './features/auth/authSlice'
import {apiSlice} from './api/apiSlice'
import { setupListeners } from '@reduxjs/toolkit/query';

const store=configureStore({
    reducer:{
        auth:authReducer,
        [apiSlice.reducerPath]:apiSlice.reducer,
    },
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware({
  serializableCheck: {
    ignoredActions: ['some/actionType'],
    ignoredPaths: ['auth.token'], // example
  },
})
.concat(apiSlice.middleware),
    devTools:true,
});

setupListeners(store.dispatch);

export default store;