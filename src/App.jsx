import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hotel from './components/Hotels'
import HotelName from './components/HotelByName'
import AddHotel from './components/AddHotelForm'

function App() {
  

  return (
    <>
      <div>
        <Hotel />
        <HotelName name="Lake View" />
        <AddHotel />
        </div>
    </>
  )
}

export default App
