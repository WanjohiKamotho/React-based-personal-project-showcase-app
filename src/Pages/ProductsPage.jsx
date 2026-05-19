import {useState} from "react"
import {useNavigate} from "react-router-dom"
import { useProductsContext } from "../Context/ProductsContext"
import ProductCard from "../Components/ProductCard"
import SearchBar from "../Components/SearchBar"

function ProductsPage(){
    const {products, loading, error} = useProductsContext()
    const [searchTerm, setSearchTerm] = useState("")
    const navigate = useNavigate()

    const filteredProducts = products.filter((product) => 
     product.name.toLowerCase(). includes(searchTerm.toLowerCase()))

    if(loading) return <p className="status-message">Loading inventory...</p>
    if (error) return <p className="status-message error">{error}</p>

    return(
        <div className="products-page">
            <div className="products-header">
                <h1>Inventory</h1>
                <button className="btn-primary" onClick={()=>navigate("/products/new")}>
                    + Add Product
                </button>
            </div>
            <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
            <p className="products-count"> {filteredProducts.length} product(s) found</p>

         <div className="products-grid">
            {filteredProducts.map((product)=>(
                <ProductCard
                key={product.id}
                product = {product}
                onClick = {() => navigate(`/products/${product.id}`)} />
            ))}

            </div>
            
        </div>
    )
}

export default ProductsPage