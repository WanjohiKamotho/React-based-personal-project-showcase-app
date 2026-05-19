function AddProductPage(){
    return(
        <div>
            <h1>Add New Product</h1>
            <form>
                <input type="text" name= "name" placeholder="Product name" />
                <input type="number" name= "price" placeholder="Price" />
                <input type="text" name= "category" placeholder="Category" />
                <input type="number" name= "stock" placeholder="Stock quantity" />
                <input type="text" name= "image" placeholder="Image URL" />
                <button type="submit">Add Product</button>

            </form>
        </div>
    )
}

export default AddProductPage