import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    prepareHeaders: (headers, { getState }) => {
      // Correct token access based on your auth slice structure
      const token = getState().auth.userInfo?.token;
      
      // console.log('Token from Redux state:', token); // Debug log
      
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
        console.log('Authorization header set with token'); // Debug log
      } else {
        console.log('No token found in Redux state'); // Debug log
      }
      
      return headers;
    },
  }),


  tagTypes: [ 'Product', 'User'],
  endpoints: (builder) => ({
    // Your endpoints will be defined here
  }),
});