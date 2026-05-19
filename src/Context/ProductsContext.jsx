import {createContext} from 'react'

const ProductsContext = createContext()

export function ProductProvider({children}){
    return (
        <ProductsContext.Provider value={{}}>
            {children}
        </ProductsContext.Provider>
    )
}

export function useProductsContext(){
    return{}
    
}