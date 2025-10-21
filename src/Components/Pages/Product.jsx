import React from "react"
import { useFakestoreQuery } from "../app/Features/Product"
import { ShoppingCart, Star } from "lucide-react"
import { addtocart } from "../app/Features/ProductcartSlice"
import { useDispatch } from "react-redux"

const Product = () => {
    const { data, error, isLoading } = useFakestoreQuery()

    const dispatch= useDispatch()

    if (isLoading) {
        return <p className="text-blue-500 text-2xl text-center mt-30">Loading Products...</p>
    }

    if (error) {
        return <p className="text-red-500 text-3xl text-center mt-20">Something went wrong! </p>
    }

    return (
        <div className="p-8 max-w-6xl mx-auto mt-20">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
                🛒 Featured Products
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden"
                    >
                        <div className="relative">
                            <img
                                src={product.image}
                                alt={""}
                                className="w-full h-60 object-contain p-6 bg-gray-50 transition-transform duration-300 ease-in-out hover:rotate-3 hover:scale-105"
                            />

                            <span className="absolute top-3 left-3 bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-1 rounded-md">
                                {product.category}
                            </span>
                        </div>

                        <div className="p-5">
                            <h3 className="font-semibold text-lg text-gray-800 line-clamp-2">
                                {product.title}
                            </h3>

                            <div className="flex items-center justify-between mt-3">
                                <p className="text-xl font-bold text-blue-600">${product.price}</p>
                                <div className="flex items-center gap-1 text-yellow-500">
                                    <Star className="w-4 h-4 fill-yellow-400" />
                                    <span className="text-gray-600 text-sm">
                                        {product.rating?.rate ?? "4.5"}
                                    </span>
                                </div>
                            </div>
                            <button onClick={()=> dispatch(addtocart(product))}
                             className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300">
                                <ShoppingCart className="w-5 h-5" /> Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Product


// Product.jsx
// import React, { useState } from "react"
// import { 
//     useFakestoreQuery, 
//     useAddProductMutation,
//     useDeleteProductMutation 
// } from "../app/Features/Product"
// import { ShoppingCart, Star, Plus, Trash2 } from "lucide-react"

// const Product = () => {
//     const { data, error, isLoading } = useFakestoreQuery()
    
//     // Add product mutation
//     const [addProduct, { isLoading: isAdding }] = useAddProductMutation()
    
//     // Delete product mutation  
//     const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation()

//     const [showAddForm, setShowAddForm] = useState(false)
//     const [newProduct, setNewProduct] = useState({
//         title: '',
//         price: '',
//         description: '',
//         image: '',
//         category: 'electronics'
//     })

//     const handleAddProduct = async (e) => {
//         e.preventDefault()
//         try {
//             await addProduct({
//                 ...newProduct,
//                 price: parseFloat(newProduct.price)
//             }).unwrap()
            
//             // Reset form
//             setNewProduct({
//                 title: '',
//                 price: '',
//                 description: '',
//                 image: '',
//                 category: 'electronics'
//             })
//             setShowAddForm(false)
            
//             // RTK Query will automatically refetch products due to cache invalidation!
//         } catch (err) {
//             console.error('Failed to add product:', err)
//         }
//     }

//     const handleDeleteProduct = async (productId) => {
//         if (window.confirm('Are you sure you want to delete this product?')) {
//             try {
//                 await deleteProduct(productId).unwrap()
//                 // Products list will automatically refetch!
//             } catch (err) {
//                 console.error('Failed to delete product:', err)
//             }
//         }
//     }

//     if (isLoading) {
//         return <p className="text-blue-500 text-2xl text-center mt-10">Loading Products...</p>
//     }

//     if (error) {
//         return <p className="text-red-500 text-3xl text-center mt-10">Something went wrong! </p>
//     }

//     return (
//         <div className="p-8 max-w-6xl mx-auto">
//             <div className="flex justify-between items-center mb-10">
//                 <h2 className="text-3xl font-bold text-gray-800">
//                     🛒 Featured Products ({data?.length || 0})
//                 </h2>
//                 <button 
//                     onClick={() => setShowAddForm(!showAddForm)}
//                     className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
//                 >
//                     <Plus className="w-5 h-5" /> Add Product
//                 </button>
//             </div>

//             {/* Add Product Form */}
//             {showAddForm && (
//                 <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-gray-200">
//                     <h3 className="text-xl font-semibold mb-4">Add New Product</h3>
//                     <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <input
//                             type="text"
//                             placeholder="Product Title"
//                             value={newProduct.title}
//                             onChange={(e) => setNewProduct({...newProduct, title: e.target.value})}
//                             className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             required
//                         />
//                         <input
//                             type="number"
//                             placeholder="Price"
//                             value={newProduct.price}
//                             onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
//                             className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             step="0.01"
//                             required
//                         />
//                         <input
//                             type="text"
//                             placeholder="Image URL"
//                             value={newProduct.image}
//                             onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
//                             className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2"
//                         />
//                         <textarea
//                             placeholder="Description"
//                             value={newProduct.description}
//                             onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
//                             className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2"
//                             rows="3"
//                             required
//                         />
//                         <div className="flex gap-4 md:col-span-2">
//                             <button 
//                                 type="submit" 
//                                 disabled={isAdding}
//                                 className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-all disabled:opacity-50"
//                             >
//                                 {isAdding ? 'Adding...' : 'Add Product'}
//                             </button>
//                             <button 
//                                 type="button"
//                                 onClick={() => setShowAddForm(false)}
//                                 className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition-all"
//                             >
//                                 Cancel
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             )}

//             {/* Products Grid */}
//             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
//                 {data?.map((product) => (
//                     <div
//                         key={product.id}
//                         className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden"
//                     >
//                         <div className="relative">
//                             <img
//                                 src={product.image}
//                                 alt={product.title}
//                                 className="w-full h-60 object-contain p-6 bg-gray-50 transition-transform duration-300 ease-in-out hover:rotate-3 hover:scale-105"
//                             />
//                             <span className="absolute top-3 left-3 bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-1 rounded-md">
//                                 {product.category}
//                             </span>
//                             <button
//                                 onClick={() => handleDeleteProduct(product.id)}
//                                 disabled={isDeleting}
//                                 className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white p-1 rounded-md transition-all disabled:opacity-50"
//                             >
//                                 <Trash2 className="w-4 h-4" />
//                             </button>
//                         </div>

//                         <div className="p-5">
//                             <h3 className="font-semibold text-lg text-gray-800 line-clamp-2">
//                                 {product.title}
//                             </h3>

//                             <div className="flex items-center justify-between mt-3">
//                                 <p className="text-xl font-bold text-blue-600">${product.price}</p>
//                                 <div className="flex items-center gap-1 text-yellow-500">
//                                     <Star className="w-4 h-4 fill-yellow-400" />
//                                     <span className="text-gray-600 text-sm">
//                                         {product.rating?.rate ?? "4.5"}
//                                     </span>
//                                 </div>
//                             </div>
//                             <button className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300">
//                                 <ShoppingCart className="w-5 h-5" /> Add to Cart
//                             </button>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     )
// }

// export default Product