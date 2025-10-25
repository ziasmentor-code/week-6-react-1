// // import React,{useEffect} from "react";
// // function User(){
// //     useEffect(()=>{
// //         console.log("component mounted");
// //     },[]);
// //     return<h1>hello world</h1>
// // }
// // export default User;

// // import React,{useState,useEffect} from "react";
// // function Counter(){
// //     const[count,setcount]=useState(0);
// //     useEffect(()=>{
// //         console.log("count value changed:", count);
// //     },[count]);
// //     return(
// //         <div>
// //             <h2>count:{count}</h2>
// //             <button onClick={()=>setcount(count+1)}>add</button>
// //         </div>
// //     );
  
// // }
// // export default Counter;

// // import React from "react";
// // function Counter(){
// //     const[count,setcount]=usestate(0);
// //     useeffect(()=>{
// //         console.log("count value changed:"count);
// //     },[count]);
// //     return(
// //         <div>
// //             <h2>count:{count}</h2>
// //             <button onClick={()=>setcount(count+1)}>add</button>
// //         </div>
// //     );
// // }
// // export default Counter;

// // import React,{usestate,useeffect} from "react";
// // function Counter(){
// //     const[count,setcount]=usestate(0);
// //     useeffect(()=>{
// //         console.log("count value changed:",count);
// //     }[count]);
// //     return(
// //         <div>
// //             <h2>count:{count}</h2>
// //             <button onClick={()=>setcount(count+1)}>add</button>
// //         </div>
// //     );
// // }
// // export default Counter;


// import React,{useState,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=useState(0);
//     useEffect(()=>{
//         console.log("count value changed:",count);
//     },[count]);
//     return(
//         <div>
//             <h2>count:{count}</h2>
//             <button onClick={()=>setcount(count+1)}>add</button>

//         </div>
//     );
// }

// import React,{useState,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=usestate(0);
//     useEffect(()=>{
//         console.log("count value changed:",count);
//     },[count]);
//     return(
//         <div>
//             <h2>count:{count}</h2>
//             <button onClick={()=>setcount(count+1)}>add</button>
//         </div>
//     );
// }
// import React,{usestate,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=usestate(0);
//     useEffect(()=>{
//         console.log("count value changed:",count)
//     },[count]);
//     return(
//         <div>
//             <h2>count:{count}</h2>
//             <button onClick={()=>setcount(count+1)}>add</button>
//         </div>
//     );
// }

// import React,{usestate,useEffect} from "react";
// function Counter(){
//     const[count,setCount]=usestate(0);
//     useEffect(()=>{
//         console.log("count value changed:count");
//     },[count]);
//     return(
//         <div>
//              <h2>count:{count}</h2>
//              <button onClick={()=>setcount(count+1)}>add</button>
//         </div>    
        
//     );
// }


// import React,{usestate,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=usestate
// useEffect(()=>{
//     console.log("counter value changed:",count);
// },
// [count]);
// return(
//     <div>
//         <h2>count:{count}</h2>
//         <button onClick={()=>setcount(count+1)}>add</button>
//     </div>
// );

// }
// import React,{usestate,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=usestate(0);
//     useEffect(()=>{
//         console.log("counter value changed:",count);
//     },);
//     return(
//         <div>
//             <h2>count:{count}</h2>
//             <button onClick={()=>setcount(count+1)}>add</button>
//         </div>
//     );
// }

// import React,{usestate,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=usestate(0);
//     useEffect(()=>{
//         console.log("counter value changed:",count);
//     },);
//     return(
//         <div>
//             <h2>counter:{count}</h2>
//             <button onClick={()=>setcount(count+1)}>add</button>
//         </div>
//     );
// }

// import React,{useState,useEffect} from "react";
// function Counter(){
//     const[count,setcount]=useState(0);
//     useEffect(()=>{
//         ("count value changed:",count);
//      },);
//      return(
//         <div>
//             <h2>count:{count}</h2>
//             <button onClick={()=>setcount(count+1)}>add</button>
//         </div>
//      );
// }
// export default Counter;


// import React,{useState,useEffect} from "react";
// function User(){
//     const[users,setusers]=useState(0);
//     useEffect(()=>{
//         fetch('https://jsonplaceholder.typicode.com/todos/1')
//         .then((response)=>response.json())
//         .then((data)=>setusers(data))
// },[]);
// return(
//     <div>
//         <h2>user list</h2>
//         <ul>
//             {users.map((user)=>(
//                 <li key={user.id}>{user.name}</li>
//             ))}
//         </ul>
//     </div>
// );
// }



// import React,{useRef} from "react";
// function App(){
//     const inputRef=useRef(null);
//     const handleFocus=()=>{
//         inputRef.current.focus();
//     };
//     return(
//         <div>
//             <input ref={inputRef} type="text" placeholder="typing"/>
//             <button onClick={handleFocus}>focus</button>
//         </div>
//     );
// }
// export default App;


// import React,{useState} from "react";
// function form(){
//     const[name,setName]=useState("");
//     const[error,setError]=useState("");

//     const handleSubmit =(e)=>{
//         e.preventDefault();

//         if(name==="" ){
//             setError("please enter your name");
//     }else{
//         setError("");
//         alert("form submitted successfully")
//     }
// };
// return(
//     <form onSubmit={handleSubmit}>
//         <h2>simple Form</h2>

//         {error && <p>{error}</p>}
//         <input type="text" placeholder="enter name" value={name} onChange={(e)}
// )
// }










































































































































