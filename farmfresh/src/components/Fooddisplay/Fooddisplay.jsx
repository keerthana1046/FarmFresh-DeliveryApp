import React, { useContext } from 'react'
import './Fooddisplay.css'
import { StoreContext } from '../../Context/Context'
import Fooditems from '../Fooditems/Fooditems';


const Fooddisplay = ({category}) => {

    const {food_list}=useContext(StoreContext);

  return (
    <div className='food-items' id='food-items'>
      <h2>Explore Our Fresh Picks for You</h2>
      <div className="food-display">
        {food_list.map((item,index)=>
        {
          if(category==="All"|| category===item.category){
            return <Fooditems key={index} id={item._id} name={item.name} price={item.price} description={item.description} image={item.image}/>
          }
        })}
      </div>
    </div>
  )
}

export default Fooddisplay
