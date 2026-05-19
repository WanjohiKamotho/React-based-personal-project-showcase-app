import {useNavigate} from "react-router-dom"

function LandingPage(){
    const navigate = useNavigate()

    return(
        <div className="landing">
            <h1>Wine  Not</h1>
            <p>Admin Portal</p>
            <div className="landing-buttons">
            <button className="btn-primary" onClick={()=> navigate("/products")}>View Inventory</button>
            <button className="btn-secondary" onClick={()=> navigate ("/products/new")}>Add Product</button>
            </div>
        </div>
    )
}

export default LandingPage