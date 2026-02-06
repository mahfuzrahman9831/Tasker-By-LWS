
import './App.css'
import Footer from './assets/components/Footer'
import Header from './assets/components/Header'
import Hero from './assets/components/Hero'
import TaskBoard from './assets/components/TaskBoard/TaskBoard'

function App() {
 

  return (
    <>
     
      
      <Header></Header>
     <div className='max-w-7xl mx-auto'>
       <Hero></Hero>
       <TaskBoard></TaskBoard>
     </div>
      <Footer></Footer>
      
    </>
  )
}

export default App
