import {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { useProductsContext } from '../Context/ProductsContext'


function AddProductPage(){
    const {addProduct} = useProductsContext()
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "",
        stock: "",
        image: "",
    })

    function handleChange(e){
        setFormData({...formData, [e.target.name]: e.target.value})
    }

    async function handleSubmit(e){
        e.preventDefault()
        const response = await fetch("http://localhost:3001/products", {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({
                ...formData,
                price: parseFloat(formData.price),
                stock:parseInt(formData.stock)
            })
        })

        const newProduct = await response.json()
        addProduct(newProduct)

        navigate("/products")
        
    }
    return(
        <div className='form-page'>
            <h1>Add New Product</h1>
            <form className='form' onSubmit={handleSubmit}>
                <label> Product Name
                <input 
                   type="text" 
                   name= "name"
                   placeholder="Product name" 
                   value={formData.name}
                   onChange={handleChange}
                   required
                   />
                </label>

                <label> Price
                <input 
                   type="number" 
                   name= "price"
                   placeholder="e.g. 35.00" 
                   value={formData.price}
                   onChange={handleChange}
                   required
                   step = "0.01"
                   />
                </label>

                <label>Category
                <input 
                   type="text" 
                   name= "category"
                   placeholder="e.g. Whisky, Vodka, Gin" 
                   value={formData.category}
                   onChange={handleChange}
                   required
                   />
                </label>

                <label>Stock Quantity
                <input
                    type="number"
                    name="stock"
                    placeholder="e.g. 50"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                    min="0"
                    />
                 </label>

                 <label>Image URL 
                <input
                    type="text"
                    name="image"
                    placeholder="https://..."
                    value={formData.image}
                    onChange={handleChange}
                    />
                </label>

            <button type='submit' className='btn-primary'>Add to Inventory</button>
            
            </form>
        </div>
    )
}

export default AddProductPage