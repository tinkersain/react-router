import logo from '../assets/logo.png'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {

  return (
    <div className='navbar'>
      <img src={logo} alt="" width="130px" />
      <div class='navbar-div'>
        <ul>
          <NavLink to='/'><li>Home</li></NavLink>
          <NavLink to='/products'><li>Products</li></NavLink>
          <NavLink to='/about'><li>About</li></NavLink>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
