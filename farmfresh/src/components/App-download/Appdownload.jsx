import React from 'react'
import './Appdownload.css'
import {assets} from '../../assets/assets'

const Appdowmload = () => {
  return (
    <div className='appdownload' id='app-download'>
      <p>For better experience download <br/>Farmfresh App</p>
      <div className="download-images">
        <img src={assets.play_store}  alt=''/>
        <img src={assets.app_store} alt=''/>
      </div>
    </div>
  )
}

export default Appdowmload
