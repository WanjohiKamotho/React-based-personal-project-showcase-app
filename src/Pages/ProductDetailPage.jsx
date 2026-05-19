import {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProductsContext } from '../Context/ProductsContext'


function ProductDetailPage (){
    const {id} = useParams()
    const navigate = useNavigate()
    const {updateProduct, deleteProduct} = useProductsContext()
    const [product, setProduct] = useState(null)
    const [newPrice, setNewPrice] = useState("")
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchProduct(){
            try{
                const response = await fetch (`http://localhost:3001/products/${id}`)
                const data = await response.json()
                setProduct(data)
                setNewPrice(data.price)

            }catch (err){
            setError('Failed to load product')

        } finally{
            setLoading(false)
        }
        }
        fetchProduct()
    }, [id])

    async function handlePriceUpdate(){
        const response = await fetch (`http://localhost:3001/products/${id}`,{
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ price: parseFloat(newPrice) }),
        })
        const updatedProduct= await response.json()
        setProduct(updatedProduct)
        updateProduct(updatedProduct)
        alert ("PriceUpdated!")
    }

    async function handleDelete() {
        const confirmed = window.confirm("Remove this product from inventory?")
        if (!confirmed) return
        await fetch(`http://localhost:3001/products/${id}`, { method: "DELETE" })

        deleteProduct(id)
        navigate("/products")
    }

        if (loading) return <p className="status-message">Loading product...</p>
        if (error) return <p className="status-message error">{error}</p>
        if (!product) return <p className="status-message">Product not found.</p>

    return(
        <div className='detail-page'>
           <button className='btn-back' onClick={() => navigate("/products")}>
            Back to Inventory
            </button>
            <img src={product.image} alt={product.name} />
            <h1>{product.name}</h1>
            <p className="detail-info">Category: {product.category}</p>
            <p className="detail-info">Stock: {product.stock} units</p>
            <p className="detail-price">${product.price}</p>

            <div className='price-update-box'>
              <h3>Update Price</h3>
                 <div className='price-update-row'>
                    <input
                        type="number"
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        min="0"
                        step="0.01"
                        className="price-input"
                     />

                     <button className='btn-update' onClick={handlePriceUpdate}>Update</button>   
                                
                 </div>
            </div>

                    <button className='btn-dlt' onClick={handleDelete}>Remove</button>
        </div>
    )
}

export default ProductDetailPage