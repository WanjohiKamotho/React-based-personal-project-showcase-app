import { NavLink } from "react-router-dom";
 
function Navbar(){
    return(
         <nav className= "navbar">
        <span className = "navbar-brand"> Wine Not ?</span>
        <NavLink to='/'
         end
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >Home</NavLink>

        <NavLink to='/products'
           className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >Products</NavLink>

        <NavLink to= '/products/new'
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >Add Products</NavLink>
    </nav>

    )
}

export default Navbar
   