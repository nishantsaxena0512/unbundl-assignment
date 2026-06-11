import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import Header from "./components/Header";
import Results from "./components/Results";
import HappySmilers from "./components/HappySmilers"
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Results />
      <HappySmilers />
      <FAQ />
      <Footer />
    </>
  )
}

export default App
