import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/card'

function App() {
  return (
    <div className="flex justify-around p-40">
      <Card
        price='$ 50'
        artno='328'
        imageURL='https://res.cloudinary.com/ddcg0rzlo/image/upload/v1652470298/9StaF0UBJfih_df0248.gif'
      />
      <Card
        price='$ 54'
        artno='399'
        imageURL='https://media4.giphy.com/media/1gbqIc1fK8QgR3bHL7/giphy.gif?cid=790b7611a2f696d51a46ce892e420e77735707466a4abd3b&rid=giphy.gif&ct=g'
      />
      <Card />

    </div>
  )
}

export default App
