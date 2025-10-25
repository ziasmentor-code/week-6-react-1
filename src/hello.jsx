// import React from "react";
// function User(){
//     function handleClick(){
//         alert("Button Clicked")
//     }
//     return(
//         <div>
//             <button onClick={handleClick}>click me</button>
//         </div>
//     );
// }
// export default User;

// import React from "react";
// function User(){
//     function handleClick(){
//         alert("Button Clicked")
//     }
//     return(
//         <div>
//             <button onClick={handleClick}>click me</button>
//         </div>
//     );
// }



// import React,{useState} from "react";
// function User(){
//     const[name,setname]=useState("");
//     function handlechange(event){
//         setname(event.target.value);
//     }
// return(
//     <div>
//         <h2>Event handling</h2>
//         <input type="text" placeholder="enter your name" onChange={handlechange} />
//         <p>your name is :  {name}</p>
//     </div>
// );
// }
// export default User;

// ==============================================OUTPUT CHANGE EVENT=========================================================================

// import React,{useState} from "react";
// function User(){
//     const[name,setname]=useState("");
//     function handlechange(event){
//         setname(event.target.value);
//     }
//     return(
//         <div>
//             <h2>event handling</h2>
//             <input type="text" placeholder="enter your name" onChange={handlechange}/>
//             <p>your name is : {name}</p>
//         </div>
//     );
// }
// export default User;

// =========================================================================================================================================

// import React,{useState} from "react";
// function User(){
//     const[name,setname]=useState("");
//     function handlechange(event){
//         setname(event.target.value);
//     }
//     return(
//         <div>
//             <h2>event</h2>
//             <input type="text" placeholder="enter your name" onchange={handlechange}/>
//             <p>your name is : {name}</p>
//         </div>
//     );
// }
// export default User;


// =================================================ARRROW FUNCTION EVENT==================================================================
// import React,{useState}from "react";
// function User(){
//     const[count,setcount]=useState(0);
//     return(
//         <div>
//             <h2>count:{count}</h2>
//             <button onClick={()=>setcount(count+1)}>increment</button>
//         </div>
//     );
// }
// export default User;


// import React,{useState} from "react";
// function User(){
//     const[count,setcount]=useState(0);
//     return(
//         <div>
//             <h2>count :{count}</h2>
//             <button onClick={()=>setcount(count+1)}>increment</button>
//         </div>
//     );
// }
// import React,{useState} from "react";
// function App(){
//     const[count,setcount]=useState(0);
//     function increment(){
//         setcount(count+1);
//     }
//     return(
//         <div>
//             <h1>count:{count}</h1>
//             <button onClick={increment}>increment</button>
//         </div>
//     );
// }
// export default App;

// import React,{useState} from "react";
// function App(){
//     const[count,setCount]=useState(0);
//     function increment(){
//         setcount(count+1);
//     }
//     return(
//         <div>
//             <h1>count:{count}</h1>
//             <button onclick={increment}>increment</button>
//         </div>
//     );
// }
// export default App;

// import React,{useState} from "react";
// function User(){
//     const[count,setcount]=useState(0);
//     function increment(){
//         setcount(count+1);
//     }
//     return(
//         <div>
//             <h1>count:{count}</h1>
//             <button onClick={increment}>increment</button>
//         </div>
//     );
// }
// export default User;


// import React from "react";
// function App(){
//     function handleClick(){
//         alert("button clicked");
//     }
//     return(
//         <button onClick={handleClick}>click me</button>
//     );
// }
// export default App;


// import React,{useref, useState} from "react";
// function Counter(){
//     const countRef = ()=>{
//         const [ignored,setIgnored]=useState(0);
//         const incrementRef = () =>{

//         }
//     }
// }
// import React, { useRef } from "react";

// function App() {
//   const count = useRef(0);

//   const increase = () => {
//     count.current += 1;
//     alert("Count is: " + count.current);
//   };

//   return (
//     <div style>
//       <h2>Simple useRef Example</h2>
//       <button onClick={increase}>Click Me</button>
//     </div>
//   );
// }

// export default App;


// import React from "react";
// function Box(){
//     return(
//         <div style={{fontSize: "23px", fontFamily: "ser ",textAlign: "center"}}>
//             <h2>css</h2>
//         </div>
//     );    
// }
// export default Box;














































































































