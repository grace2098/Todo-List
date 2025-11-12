import React, {useState} from 'react'
import Header from '../src/components/Header';
import Todolist from '../src/components/Todolist';
import Todoitem from '../src/components/Todoitem';
import Addtodo from '../src/components/Addtodo';
import './App.css'

 const App = () => {
  const [todo, setTodo] = useState([
    {id: 1, text: 'Cook dinner', done: false},
    {id: 2, text: 'Clean up', done: true}
  ])
  const addTodo = (text) => {
    if(!text.trim()) return
     const newTodo = {
      id: Date.now(),
      text,
      done: false,
     }
     setTodo(prev => [newTodo, ...prev])
  }
  const toggleTodo = (id) => {
    setTodo(prev =>
      prev.map(t => t.id == id ? { ...t, done: !t.done} : t)
    )
  }
    const removeTodo = (id) => {
    setTodo(prev => prev.filter(t => t.id !== id))
  }
   return (
      <div className="app">
      <Header count={todo.length} />
      <main>
        <Addtodo onAdd={addTodo} />
        <Todolist todo={todo} onToggle={toggleTodo} onRemove={removeTodo} />
      </main>
    </div>
   )
 }
 
 export default App
 

// function App() {
//   return (
//     <>

//       <div className='container'>
//         <div className='mainItem'>
//           <div className='inputSection'>
//                 <div className='topic'>
//                   <h3>Mortgage Calculator</h3>
//                   <p className=''>Clear all</p>
//                 </div>
//                 <div className='mortage-amt'>
//                       <p>Mortage Amount</p>
//                       <div className='inputs'>
//                         <span>&euro;</span>
//                         <input type="number" />
                        
//                       </div>
//                 </div>
//                       <div className='term&interest'>
//                             <div className='term'>
//                               <p>Mortage Term</p>
//                               <div className='inputs'>
//                                 <input type="number" />
//                                 <span>Years</span>
//                               </div>
//                             </div>
//                             <div className='interest'>
//                               <p>Interest Rate</p>
//                               <div className='inputs'>
//                                 <input type="number" />
//                                 <span>%</span>
//                               </div>
//                             </div>
//                       </div>
//                       <div className='mortagetype'>
//                             <p>Mortage Type</p>
//                             <div><input type="radio" /> Repayment</div>
//                             <div><input type="radio" /> Interest Only</div>
//                       </div>
//            <div>
//             <img src="icon-calculator.svg" />
//             <p>Calculate Repayment</p>
//             </div>   
                
//           </div>
//           <div className='outputSection'>
//             <img src="illustration-empty.svg" alt="" />
//             <div>
//               <h3>Result shown here</h3>
//               <p>Complete the form and click the"Calculate Repayment" to see what your monthly repayment would be</p>
//             </div>
//           </div>
//         </div>

//       </div>
//     </>
//   )
// }

// export default App
