import {createApi , fetchBaseQuery} from "@reduxjs/toolkit/query/react"

export const JsonUsers = createApi({
    reducerPath :"user",
    baseQuery : fetchBaseQuery({baseUrl : "https://jsonplaceholder.typicode.com/"}),
    endpoints : (builder)=>({
        JsonUser : builder.query({
            query  : ()=> "/users"
        })
    })
})
export const {useJsonUserQuery} = JsonUsers
