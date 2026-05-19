import { NavLink } from "react-router-dom";
 
function Navbar(){
    return(
         <nav>
        <span>Admin</span>
        <NavLink to='/'>Home</NavLink>
        <NavLink to='/products'>Products</NavLink>
        <NavLink to= '/products/new'>Add Products</NavLink>
    </nav>

    )
}

export default Navbar
   