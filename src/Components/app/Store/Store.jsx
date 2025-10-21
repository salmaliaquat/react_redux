// import { configureStore } from '@reduxjs/toolkit'
// import CounterSlice from '../Features/CounterSlice'
// import CartSlice from '../Features/CartSlice'
// import { WeatherData } from '../Features/WeatherApi'
// import {JsonUsers} from "../Features/JsonUser"


// export const Store = configureStore({
//   reducer: {
//     Count: CounterSlice,
//     Cart: CartSlice,
//     [WeatherData.reducerPath]: WeatherData.reducer,
//     [JsonUsers.reducerPath] : JsonUsers.reducer,
//   },

//   middleware: getDefaultMiddleware =>
//     getDefaultMiddleware().concat(WeatherData.middleware,JsonUsers.middleware)
 
// })


import {configureStore} from '@reduxjs/toolkit'
import { fakestore } from '../Features/Product'
import ProductcartSlice from "../Features/ProductcartSlice"

export const Store= configureStore({
  reducer:{
    cart: ProductcartSlice,
    [fakestore.reducerPath] : fakestore.reducer
  },
  middleware: getDefaultMiddleware=> getDefaultMiddleware().concat(fakestore.middleware)

})
