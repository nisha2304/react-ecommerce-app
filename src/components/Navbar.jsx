import { Link } from "react-router-dom";

const Navbar = ({cartCount}) =>{
    return(
       <nav className="nav">
          <h2>🛒 Shop</h2>

          <div>
            <Link to='/'>Home</Link>
            <Link to='/cart'>Cart({cartCount})</Link>
          </div>
       </nav>
    )
}
export default Navbar;