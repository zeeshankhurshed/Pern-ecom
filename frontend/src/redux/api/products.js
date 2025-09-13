import { PRODUCT_URL } from "../constant";
import { apiSlice } from "./apiSlice";

export const productApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    create: builder.mutation({
      query: (data) => ({
        url: `${PRODUCT_URL}/create`, // This should match your backend route
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Product"],
    }),
    getAll: builder.query({
      query: () => ({
        url: `${PRODUCT_URL}/get`,
        method: "GET",
      }),
      providesTags: ["Product"],
    }),
    getSingleProduct: builder.query({
      query: (id) => ({
        url: `${PRODUCT_URL}/${id}`,
        method: "GET",
      }),
      providesTags: ["Product"],
    }),
    update: builder.mutation({
      query: ({ id, data }) => ({
        url: `${PRODUCT_URL}/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Product"],
    }),
    delete: builder.mutation({
      query: (id) => ({
        url: `${PRODUCT_URL}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product"],
    }),
  }),
});
export const {
  useCreateMutation: useCreateProductMutation,
  useGetAllQuery: useGetAllProductsQuery,
  useGetSingleProductQuery,
  useUpdateMutation: useUpdateProductMutation,
  useDeleteMutation: useDeleteProductMutation,
} = productApiSlice;

