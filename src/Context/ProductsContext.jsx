import {createContext, useContext} from 'react'
import useProducts from '../Hooks/useProducts'


const ProductsContext = createContext()

export function ProductsProvider({children}){
    const { products, loading, error, addProduct, updateProduct, deleteProduct } = useProducts()
    return (
        <ProductsContext.Provider value={{products, loading, error, addProduct, updateProduct, deleteProduct}}>
            {children}
        </ProductsContext.Provider>
    )
}

export function useProductsContext(){
    const context = useContext(ProductsContext)
    if(!context){
        throw new Error("useProductsContext must be used within a ProductsProvider")
    }
    return context

}