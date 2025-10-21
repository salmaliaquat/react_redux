import {createSlice} from "@reduxjs/toolkit"

const CounterSlice = createSlice({
    name : "count",
    initialState : 0,
    reducers : {

        increment : (state,action)=>{

            // console.log("Hello from Increment");

          return  state += 1
            

        },
        decrement : (state,action)=>{

            // console.log("Hello from decrement");

             return  state -= 1
            

        },
       
    }
})


export const {decrement,increment} = CounterSlice.actions
export default CounterSlice.reducer