// import React,{useState} from "react";
// function Counter(){
//   const[count,setCount]=useState(0);
//   return(
//     <div>
//       <h1>Count:{count}</h1>
//       <button onClick={()=>setCount(count+1)}>increase</button>
//       <button onClick={()=>setCount(count-1)}>decrease</button>
//       <button onClick={()=>setCount(0)}>reset</button>
      
//     </div>
//   );
// }
// export default Counter;
  


// function App(props){
//   return(
//     <div>
//   <h1>hello iam {props.name}</h1>
//   <h1> my age is {props.age}</h1>
//   </div>
//   );
// }
// function User(){
//   return(
//     <div>
//       <App name="jhone" age={21}/>
      
//     </div>
//   );
// }
//   export default User;


// import React from "react";
// function Message(props){
//   if(props.isLoggedIn){
//     return<h1>please come here</h1>
//   }else{
//     return<h1>logged in</h1>
//   }
// }
// function App(){
//   return<Message isLoggedIn={false}/>
  
// }
// // export default App;
// import React from "react";
// import Greeting from "./hello";
// function App(){
//     return(
//         <div>
//             <Greeting />
//         </div>
//     );    
// }
// export default App;

// import React from "react";
// import User from "./hello";
// function App(){
//     return(
//         <div>
//             <User />
//         </div>
//     );
// }
// export default App;

// import React from "react";
// import User from "./hello";
// function App(){
//     return(
//         <div>
//             <User />
//         </div>
//     );
// }
// export default App;

// import React from "react";
// import User from "./hello";
// function App(){
//     return(
//         <div>
//             <User />
//         </div>
//     );
// }
// export default App;

// import React from "react";
// import User from "./hello";
// function App(){
//     return(
//         <div>
//             <User />
//         </div>
//     );
// }
// export default App;


// import React from "react";
// import User from "./hello";
// function App(){
//     return(
//         <div>
//             <User />
//         </div>
//     );
// }
// export default App;



// import React from "react";
// function App(){
//     function handleClick(){
//         alert("button clicked")
//     }
//     return(
//         <button onClick={handleClick}>click me</button>
//     );
// }
// export default App;




// import React,{useRef} from "react";
// function App(){
//     const myRef = useRef(initialvalue);
//     return(
//         <div>
//             <input ref={myRef} type="text" />
//         </div>
//     );
// }
// export default App;


// import React, { useRef } from "react";

// function App() {
//   const count = useRef(0);

//   const increase = () => {
//     count.current += 1;
//     alert("Count is: " + count.current);
//   };

//   return (
//     <div>
//       <h2>Simple useRef Example</h2>
//       <button onClick={increase}>Click Me</button>
//     </div>
//   );
// }

// export default App;

// import React from "react";

// import Counter from ".";
// function App(){
//     return(
//         <div>
//             <Counter />
//         </div>
//     );
// }
// export default App;

// import React,{useState,useEffect} from "react";
// function Timer(){
//     const[seconds,setseconds]=useState(0);
//     const[isRunning,setIsRunning]=useState(false);
//     useEffect(()=>{
//        let interval;

//        if (isRunning){
//         console.log("timer started.......");
//         interval = setInterval(() => {
//             setseconds((prev)=>prev +1);
//         },1000  );
//        }

//        return()=>{
//         clearInterval(interval);
//         console.log("timer stopped");
//        };
//     },[isRunning]);
//     return(
//         <div>
//             <h2>time:{seconds}seconds</h2>
//             <button onClick={()=>setIsRunning(true)}>start</button>
//             <button onClick={()=>setIsRunning(false)}>stop</button>
//             <button onClick={()=>setseconds(0)}>Reset</button>
//         </div>
//     );
// }
// export default Timer;


// import React,{useState,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=useState(0);
//     function increment(){
//         setcount((prev)=>prev +1);
//     }
//     function incrementByFive(){
//         for(let i=0; i<5; i++){
//             setcount((prev)=> prev +1);
//         }
//     }
//     return(
//         <div>
//             <h2>count:{count}</h2>
//             <button onClick={increment}>+1 </button>
//             <button onClick={incrementByFive}>+5</button>




//         </div>
//     );
// }
// export default Counter;


// import React,{useState,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=useState(0);
//     function increment(){
//         setcount((prev)=>prev +1);
//     }
//     function incrementByFive(){
//         for(let i=0; i<5; i++){
//             setcount((prev)=> prev +1);
//     }
// }
// return(
//     <div>
//         <h2>count:{count}</h2>
//         <button onClick={increment}>+1</button>
//         <button onClick={incrementByFive}>+5</button>
//     </div>
// );
// }
// export default Counter;
// import React,{useState,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=useState(0);
//     function increment(){
//         setcount((prev)=>prev +1);
//     }
//     function incrementByFive(){
//         for(let i=0; i<5; i++){
//             setcount((prev)=>prev+1);
//         }
//     }
//     return(
//         <div>
//             <h2>count:{count}</h2>
//             <button onClick={increment}>+1</button>
//             <button onClick={incrementByFive}>+5</button>
//         </div>
//     );
// }
// export default Counter;

// import React,{useState,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=useState(0);
//     function increment(){
//         setcount((prev)=>prev +1);
//     }
//     function incrementByFive(){
//         for(let i=0; i<5; i++){
//             setcount((prev)=>prev +1);
//         }
//     }
//     return(
//         <div>
//             <h2>count:{count}</h2>
//             <button onClick={increment}>+1</button>
//             <button onClick={incrementByFive}>5</button>
            
//         </div>
//     );
// }
// export default Counter;


// import React,{useState,useEffect} from "react";
// function    TodoList(){
//     const[items,setItems]=useState([]);
//     const[text,setText]=useState("");
     
//     function addItem(){
//         setItems((prevItems)=>[...prevItems,text]);
//         setText("")
//     }
// }


// import React,{useRef} from "react";
// function App(){
//     const inputRef=useRef(null);
//     function handleFocus(){
//         inputRef.current.focus();

        
//     }
//     return(
//         <div>
//             <input ref={inputRef} type="text" placeholder="type here........."/>
//             <button onClick={handleFocus}>focus input</button>
//         </div>
//     );
// }

// export default App;

// import React from "react";
// import Box from "./hello";
// function App(){
//     return(
//     <div>
//      <Box />
//     </div>
//     );
// }
// export default App;


// import React,{useEffect, useeffect} from "react";
// function Test(){
//     useEffect(()=>{
//         console.log("useEffect ran");
//     },[]);
//     console.log("component rendered");

//     return(
//         <div>
//             <h2>hello</h2>
//         </div>
//     );
// }
// export default Test;
// =====================================PROJECT DAY - 4=================================================================================

// import React,{useState,useEffect} from "react";
// function App(){
//     const[quotes,setQuotes]=useState([]);
//     useEffect(()=>{
//         fetch("https://dummyjson.com/quotes")
//         .then((res)=>res.json())
//         .then((data)=>{
//             setQuotes(data.quotes.slice(0,10));
//         })
//         .catch((err)=>console.error(err));
//     },[]);
//     return(
//         <div>
//             {quotes.map((quote)=>(
//                 <h1 key={quote.id}>{quote.quote}</h1>
//             ))}
//         </div>
//     )
// }
// export default App;

// ==================================================PROJECT DAY 5========================================================================

// import React, { useActionState, useState } from "react";
// function TodoApp(){
//     const[tasks,setTasks]=useState([]);
//     const[taskInput,setTaskInput]=useState("");

//     const addTask=()=>{
//         if(taskInput.trim() !==""){
//             setTasks([...tasks,taskInput]);
//             setTaskInput("");
//         }
//     };
//     const deleteTask=(index)=>{
//         const newTasks=tasks.filter((_,i)=> i !==index);
//         setTasks(newTasks);
//     };
//     return(
//         <div>
//             <nav>
//                     Todo List App
//             </nav>
//             <div>
//                 <h2>add a task</h2>
//                 <div>
//                     <input type="text" placeholder="enter task" value={taskInput} onChange={(e)=> setTaskInput(e.target.value)}/>
//                     <button onClick={addTask}>add task</button>
//                 </div>
//             </div>
//             <div>
//                 <h2>tasks</h2>
//                 <ul>{tasks.length===0 && <p>no tasks yet!</p>}
//                 {tasks.map((task,index)=>(
//                     <li
//                     key={index}>
//                     <span>{task}</span>
//                     <button onClick={()=>deleteTask(index)}>delete</button>

//                     </li>
//                 ))}
//                 </ul>
//             </div>
//             </div>
//     );
    
// }
// export default TodoApp;
// ======================================================================================================================================//



















































































