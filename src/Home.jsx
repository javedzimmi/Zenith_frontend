import React, { useContext } from 'react'
import { AppContext } from './context/AppContext'


const Home = () => {
const {name}=useContext(AppContext)


  return (
    <div>
      hemllo{
        name
      }
    </div>
  ) 
}

export default Home
