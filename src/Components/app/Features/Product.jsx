import { createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'


export const fakestore = createApi({
    reducerPath: "product",
    baseQuery: fetchBaseQuery({baseUrl: "https://fakestoreapi.com",
}),
    endpoints: (builder)=>({
        fakestore : builder.query({
            query: () => "/products",
        })

    })
})
export const {useFakestoreQuery}= fakestore


// Features/Product.js
// import { createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'

// export const fakestore = createApi({
//     reducerPath: "product",
//     baseQuery: fetchBaseQuery({
//         baseUrl: "https://fakestoreapi.com"
//     }),
//     tagTypes: ['Product'], // Define cache tags for invalidation
//     endpoints: (builder)=>({
//         // GET all products (Query)
//         fakestore : builder.query({
//             query: () => "/products",
//             providesTags: ['Product'] // This data is tagged as 'Product'
//         }),

//         // GET single product (Query)
//         getProduct: builder.query({
//             query: (id) => `/products/${id}`,
//             providesTags: (result, error, id) => [{ type: 'Product', id }]
//         }),

//         // CREATE new product (Mutation)
//         addProduct: builder.mutation({
//             query: (newProduct) => ({
//                 url: '/products',
//                 method: 'POST',
//                 body: newProduct
//             }),
//             invalidatesTags: ['Product'] // Invalidates all Product tags
//         }),

//         // UPDATE product (Mutation)
//         updateProduct: builder.mutation({
//             query: ({ id, ...updates }) => ({
//                 url: `/products/${id}`,
//                 method: 'PUT',
//                 body: updates
//             }),
//             invalidatesTags: (result, error, { id }) => [{ type: 'Product', id }]
//         }),

//         // DELETE product (Mutation)
//         deleteProduct: builder.mutation({
//             query: (id) => ({
//                 url: `/products/${id}`,
//                 method: 'DELETE'
//             }),
//             invalidatesTags: ['Product'] // Refetch product list after delete
//         })
//     })
// })

// // Export all generated hooks
// export const { 
//     useFakestoreQuery, 
//     useGetProductQuery,
//     useAddProductMutation,
//     useUpdateProductMutation,
//     useDeleteProductMutation
// } = fakestore