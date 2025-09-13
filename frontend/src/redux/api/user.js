import { USER_URL } from "../constant";
import { apiSlice } from "./apiSlice";

export const userAPiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => ({
        url: `${USER_URL}/login`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [],
    }),
    register: builder.mutation({
      query: (data) => ({
        url: `${USER_URL}/register`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [],
    }),
   logout: builder.mutation({
  query: () => ({
    url: `${USER_URL}/logout`,
    method: "POST",
  }),
  invalidatesTags: ["User"],
}),

  }),
});

export const { useLoginMutation, useRegisterMutation, useLogoutMutation } =
  userAPiSlice;
