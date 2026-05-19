function ProductCard({product, onClick}){
    return(
        <div className="product-card" onClick={onClick}>
            <img src={product.image} alt={product.name} />

            <div className="product-card-body">
                <h3>{product.name}</h3>
                <p className="price">${product.price}</p>
                <p className="category">{product.category}</p>
                <p className="stock">Stock:{product.stock}  units</p>
            </div>
         
        </div>
    )
}

export default ProductCard