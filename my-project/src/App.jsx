import React from 'react'
import DatalisProduct from './DatalisProduct'
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'

function App() {
  return (
 <Router>
  <div>
   
    <nav className='nav'>
    <ul>
        <li>
          <Link to='/products/7'>Product 1</Link>
        </li>
        <li>
          <Link to='/products/6'>Product 2</Link>
        </li>
        <li>
          <Link to='/products/8'>Product 3</Link>
        </li>
      </ul>
    </nav>
    <Routes>
      <Route path='/products/:id' element={<DatalisProduct/>}/>
    </Routes>
  </div> 
 </Router>
  )
}

export default App
