import {useState, useEffect} from 'react'

function useProducts(){
    const [products, setProducts] = useState([])
    const[loading, setLoading] = useState(true)
    const [error, setError] = useState (null)

    useEffect(()=>{
        async function fetchProducts(){
            try{
                const response = await fetch ("http://localhost:3001/products")
                const data = await response.json()
                setProducts(data)

            } catch(err){
                setError("Failed to fetch products!")

            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    function addProduct(newProduct) {
    setProducts((prev) => [...prev, newProduct])
    }

    function updateProduct(updatedProduct){
        setProducts((prev) =>
        prev.map((product) => (product.id === updatedProduct.id ? updatedProduct : product) )
        )
    }

    function deleteProduct(productId) {
    setProducts((prev) => prev.filter((product) => 
        Number(product.id) !== Number(productId )))
    }
    return {products, loading, error, addProduct, updateProduct, deleteProduct}
}

export default useProducts