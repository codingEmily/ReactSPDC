import { NavLink } from "react-router-dom"

export default function Nav() {
  return (
    <nav className='nav-bar'>
      {/* <div className='navbar-brand'>
        <NavLink to='/'>PP_Data</NavLink>
      </div> */}
      <ul className='nav-list'>
        <li className='nav-links'>
          <NavLink to='/PP_Data'>PP_Data</NavLink>
        </li>
        <li>
          <NavLink to='/Form_Data'>Form_Data</NavLink>
        </li>
        <li>
          <NavLink to='/Form_Config'>Form_Config</NavLink>
        </li>
        <li>
          <NavLink to='/Form_Log'>Form_Log</NavLink>
        </li>
        <li>
          <NavLink to='/Error_Pivot'>Error_Pivot</NavLink>
        </li>
        <li>
          <NavLink to='/Decision_Config'>Decision_Config</NavLink>
        </li>
      </ul>
    </nav>
  )
}
