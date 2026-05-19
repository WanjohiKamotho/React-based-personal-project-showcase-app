import {useRef, useEffect} from "react"

function SearchBar({searchTerm, onSearch}){
    const inputRef = useRef(null)

    useEffect(()=>{
        inputRef.current.focus()
    }, [])

    return(
        <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            placeholder="Search here..."
            onChange={(e) => onSearch(e.target.value)}
            className="search-bar"
            />
    )
}

export default SearchBar