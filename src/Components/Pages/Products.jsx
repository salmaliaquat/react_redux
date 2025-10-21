import React from "react";
import {useSelector, useDispatch} from "react-redux"
import {addProduct } from "../app/Features/CartSlice"

const products = [
  {
    id: 1,
    name: "Modern Wooden Chair",
    price: 120,
    quantity: 15,
    qty: 1,
    image: "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg",
    description: "A stylish wooden chair perfect for living rooms and dining areas."
  },
  {
    id: 2,
    name: "Minimalist Sofa",
    price: 650,
    quantity: 8,
    qty: 1,
    image: "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg",
    description: "Comfortable 3-seater sofa with modern minimalist design."
  },
  {
    id: 3,
    name: "Elegant Table Lamp",
    price: 45,
    quantity: 30,
    qty: 1,
    image: "https://images.pexels.com/photos/157145/pexels-photo-157145.jpeg",
    description: "Soft warm light table lamp with a sleek contemporary style."
  },
  {
    id: 4,
    name: "Wooden Dining Table",
    price: 480,
    quantity: 5,
    qty: 1,
    image: "https://images.pexels.com/photos/279646/pexels-photo-279646.jpeg",
    description: "Premium oak dining table for six, perfect for family dinners."
  },
  {
    id: 5,
    name: "Black Leather Office Chair",
    price: 220,
    quantity: 12,
    qty: 1,
    image: "https://images.pexels.com/photos/813691/pexels-photo-813691.jpeg",
    description: "Ergonomic leather office chair for maximum comfort and style."
  },
  {
    id: 6,
    name: "Round Wall Mirror",
    price: 75,
    quantity: 20,
    qty: 1,
    image: "https://images.pexels.com/photos/620781/pexels-photo-620781.jpeg",
    description: "Minimalist round mirror that adds depth to any room."
  },
  {
    id: 7,
    name: "Decorative Floor Vase",
    price: 55,
    quantity: 18,
    qty: 1,
    image: "https://images.pexels.com/photos/1235532/pexels-photo-1235532.jpeg",
    description: "Tall ceramic floor vase for fresh or artificial flowers."
  },
  {
    id: 8,
    name: "Modern Bookshelf",
    price: 300,
    quantity: 7,
    qty: 1,
    image: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg",
    description: "Spacious wooden bookshelf with multiple storage compartments."
  },
  {
    id: 9,
    name: "Cozy Bed Frame",
    price: 520,
    quantity: 10,
    qty: 1,
    image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg",
    description: "Queen-size wooden bed frame with premium build quality."
  },
  {
    id: 10,
    name: "Wool Area Rug",
    price: 150,
    quantity: 25,
    qty: 1,
    image: "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg",
    description: "Soft wool area rug for a warm and cozy feel in your space."
  },
  {
    id: 11,
    name: "Ceramic Coffee Mug Set",
    price: 35,
    quantity: 40,
    qty: 1,
    image: "https://images.pexels.com/photos/1235701/pexels-photo-1235701.jpeg",
    description: "Set of 4 ceramic coffee mugs with elegant glaze finish."
  },
  {
    id: 12,
    name: "Kitchen Bar Stool",
    price: 90,
    quantity: 14,
    qty: 1,
    image: "https://images.pexels.com/photos/279611/pexels-photo-279611.jpeg",
    description: "Modern adjustable-height bar stool with cushioned seating."
  },
  {
    id: 13,
    name: "Outdoor Patio Set",
    price: 750,
    quantity: 6,
    qty: 1,
    image: "https://images.pexels.com/photos/534172/pexels-photo-534172.jpeg",
    description: "Durable outdoor furniture set for gardens and balconies."
  },
  {
    id: 14,
    name: "Glass Coffee Table",
    price: 200,
    quantity: 9,
    qty: 1,
    image: "https://images.pexels.com/photos/963486/pexels-photo-963486.jpeg",
    description: "Modern glass-top coffee table with wooden frame."
  },
  {
    id: 15,
    name: "Hanging Pendant Light",
    price: 110,
    quantity: 16,
    qty: 1,
    image: "https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg",
    description: "Stylish pendant light for kitchens, dining, or living spaces."
  },
  {
    id: 16,
    name: "Linen Throw Blanket",
    price: 40,
    quantity: 22,
    qty: 1,
    image: "https://images.pexels.com/photos/1125130/pexels-photo-1125130.jpeg",
    description: "Soft linen blanket to keep you warm on chilly nights."
  },
  {
    id: 17,
    name: "Rustic Wall Clock",
    price: 65,
    quantity: 11,
    qty: 1,
    image: "https://images.pexels.com/photos/707676/pexels-photo-707676.jpeg",
    description: "Large rustic-style wall clock to enhance your home decor."
  },
  {
    id: 18,
    name: "Bamboo Cutting Board",
    price: 25,
    quantity: 35,
    qty: 1,
    image: "https://images.pexels.com/photos/329654/pexels-photo-329654.jpeg",
    description: "Eco-friendly bamboo cutting board for kitchen use."
  },
  {
    id: 19,
    name: "Velvet Accent Chair",
    price: 250,
    quantity: 13,
    qty: 1,
    image: "https://images.pexels.com/photos/1866144/pexels-photo-1866144.jpeg",
    description: "Luxurious velvet accent chair for a stylish living space."
  },
  {
    id: 20,
    name: "Portable Table Fan",
    price: 55,
    quantity: 28,
    qty: 1,
    image: "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg",
    description: "Compact and powerful table fan for cooling comfort."
  }
];


const Products = () => {

    const data = useSelector((state)=>state.Cart)

    console.log(data);

    const dispatch = useDispatch()
    
  

  return (
    <div className="bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8 mt-12">Our Products</h1>
      <div className="max-w-7xl mx-auto grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-gray-500 text-sm mt-1">{product.description}</p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-indigo-600 font-bold text-lg">
                  ${product.price}
                </span>
                <button
                  onClick={() => dispatch(addProduct(product))}
                  className="bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
