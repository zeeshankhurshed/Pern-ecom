import { CATEGORY_URL } from "../constant";
import { apiSlice } from "./apiSlice";

export const categoryAPiSlice = apiSlice.injectEndpoints({
   endpoints: (builder) => ({
    create: builder.mutation({
      query: (data) => ({
        url: `${CATEGORY_URL}`, // This should be just CATEGORY_URL
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Category"], // refresh getAll after create
    }),
    getAll: builder.query({
      query: () => ({
        url: `${CATEGORY_URL}/get`,
        method: "GET",
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.categories.map(({ id }) => ({ type: 'Category', id })),
              'Category',
            ]
          : ['Category'],
    }),
    getSingleCategory: builder.query({
      query: (id) => ({
        url: `${CATEGORY_URL}/${id}`,
        method: "GET",
      }),
      providesTags: ["Category"],
    }),
    update: builder.mutation({
      query: ({ id, data }) => ({
        url: `${CATEGORY_URL}/${id}`, // pass the id dynamically
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Category"], // refresh getAll after update
    }),
    delete: builder.mutation({
      query: (id) => ({
        url: `${CATEGORY_URL}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Category"], // ensures UI refresh
    }),
  }),
});

export const {
  useCreateMutation: useCreateCategoryMutation,
  useGetAllQuery: useGetAllCategoriesQuery,
  useGetSingleCategoryQuery,
  useUpdateMutation: useUpdateCategoryMutation,
  useDeleteMutation: useDeleteCategoryMutation,
} = categoryAPiSlice;
