import logo from '../assets/logo.png'
import { NavLink } from 'react-router-dom'

const Navbar = () => {

  return (
    <div className='navbar'>
      <img src={logo} alt="" width="130px" />
      <div className='navbar-div'>
        <ul>
          <NavLink to='/'><li>Home</li></NavLink>
          <NavLink to='/products'><li>Products</li></NavLink>
          <NavLink to='/about'><li>About</li></NavLink>
          <NavLink to='/jobs'><li>Jobs</li></NavLink>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
