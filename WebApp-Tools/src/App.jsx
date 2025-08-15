import { useState } from 'react'
import './App.css'
import Navbar  from './Navbar'
import HomeHead from './HomeHead';
import Footer from './Footer';
import HoverGallery from './HoverGallery';
import HoverGallery2 from './HoverGallery2';
import Imageslider from './Imageslider'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <HomeHead />
      <HoverGallery2 />
      <HoverGallery />
      <Imageslider />
      <Footer />
    </>
  )
}

export default App;
