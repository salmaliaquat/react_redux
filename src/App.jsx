import React from 'react'
import { BrowserRouter as Router, Routes, Route  } from 'react-router-dom'
import Navbar from './Components/Navbar'
import { Home } from 'lucide-react'
import Product from './Components/Pages/Product'
import Cart from './Components/cart/Cart'

const App = () => {
  return (
   <Router>
    <Navbar/>
    <Routes>
      <Route path='/' element= {<Product/>} />
      <Route path='/products' element= { <Product/>} />
    </Routes>
   </Router>
  )
}

export default App


// import Counter from './Components/Pages/Counter'
// import Website from './Components/Ecommerce/Website'
// import User from './Components/Api/User'
// import SwiperSection from './Components/Swiper/Swiper'
// import CityWeather from './Components/CityCurrentWeather/CityWeather'
// import JsonUsers from './Components/Pages/JsonUsers'


// const App = () => {
//   return (
//     <div>
//       <Counter/>
//       <Website/>
//       <User/>
//       <SwiperSection/>
     

//       <CityWeather/>

//       <JsonUsers/>
//     </div>
//   )
// }

// export default App