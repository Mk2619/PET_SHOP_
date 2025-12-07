import React from 'react'
import  './Sidebar.css'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='sidebar'>
      <div className="sidebar-options">
        <NavLink to='/add' className="sidebar-option">
            <img src={assets.add_icon} alt="" />
            <p>Add Items</p>
        </NavLink>
        <NavLink to='/list' className="sidebar-option">
            <img src={assets.order_icon} alt="" />
            <p>List Items</p>
        </NavLink>
        <NavLink to='/orders' className="sidebar-option">
            <img src={assets.order_icon} alt="" />
            <p>Orders</p>
        </NavLink>

        <NavLink to='/consultdata' className="sidebar-option">
            <img src={assets.order_icon} alt="" />
            <p>Vet Consults</p>
        </NavLink>
         <NavLink to='/petgrooming' className="sidebar-option">
            <img src={assets.order_icon} alt="" />
            <p>PetGrooming</p>
        </NavLink>

        <NavLink to='/dogboarding' className="sidebar-option">
            <img src={assets.order_icon} alt="" />
            <p>Dog Boarding</p>
        </NavLink>

        
      </div>
    </div>
  )
}

export default Sidebar
