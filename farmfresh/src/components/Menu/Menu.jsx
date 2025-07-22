import React from 'react'
import './Menu.css'
import {menu_list} from '../../assets/assets'

const Menu = ({category,setCategory}) => {
  return (
    <div className='main-menu' id='explore-menu'>
        <h1>Explore our menu</h1>
        <p className='menu-para'>From garden-picked veggies to refreshing drinks, explore our handpicked menu crafted for your health and taste. Choose freshness — choose FarmFresh.</p>
        <div className='menu-list'>
            {menu_list.map((item,index)=>{
                return(
                    <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)}   key={index} className='menu-item'>
                        <img className={category===item.menu_name?"active":""} src={item.menu_image}></img>
                        <p>{item.menu_name}</p>
                    </div>
                )
            })}
        </div>
        <hr/>
    </div>
  )
}

export default Menu
