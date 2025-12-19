import React from 'react'
import Navbar from './components/Navbar'
import News from './page/News'
import Category from './components/Category'
import Footer from './components/Footer'
const App = () => {
  return (
    <>
    <Navbar className={'sticky top-0 z-10'}/>
    <Category className={'py-5 sticky top-15 z-10 bg-base-100'}/>
    <News className={'py-10'}/>
    <Footer/>
    </>
  )
}

export default App