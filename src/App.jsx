// // // import { useState } from 'react'

// // // import './App.css'
// // // import Form from './Form.jsx'

// // // function App() {
// // //   const [count, setCount] = useState(0)
// // //   const [name,setName]=useState("deekshita")
// // //   return (
// // //     <>
     
// // //       <Form/>
      
// // //       <div className="card">
// // //         <h1>count =
// // //         <button onClick={() => setCount((count)=>count + 1)}>
// // //           {count}
// // //         </button>
// // //         </h1>
// // //         <>
// // //         <h1> hello {name}</h1>
// // //         <input
// // //         value={name} onChange={(e)=>setName(e.target.value)}
// // //         />
// // //         </>
// // //       </div>
      
// // //     </>
// // //   )
// // // }

// // // export default App
// // import React, { useEffect, useState, useCallback, useMemo } from "react";
// // import AddTodoForm from "./AddTodoForm.jsx";
// // import TodoTable from "./TodoTable.jsx";

// // /**
// //  * App - main component
// //  * - manages todos state
// //  * - persists to localStorage (shows useEffect)
// //  * - provides add, update, delete callbacks (props -> children)
// //  * - uses useMemo when computing derived data (e.g. memoized count/rows)
// //  */
// // export default function App() {
// //   const [todos, setTodos] = useState(() => {
// //     try {
// //       const raw = localStorage.getItem("todos_v1");
// //       return raw ? JSON.parse(raw) : [];
// //     } catch {
// //       return [];
// //     }
// //   });

// //   // persist todos to localStorage
// //   useEffect(() => {
// //     localStorage.setItem("todos_v1", JSON.stringify(todos));
// //   }, [todos]);

// //   const addTodo = useCallback((todo) => {
// //     setTodos((prev) => [
// //       ...prev,
// //       { id: Date.now().toString(), title: todo.title.trim(), desc: todo.desc.trim() },
// //     ]);
// //   }, []);

// //   const updateTodo = useCallback((id, updatedFields) => {
// //     setTodos((prev) => prev.map(t => (t.id === id ? { ...t, ...updatedFields } : t)));
// //   }, []);

// //   const deleteTodo = useCallback((id) => {
// //     setTodos((prev) => prev.filter(t => t.id !== id));
// //   }, []);

// //   // memoized derived value (for example number display or rendering optimization)
// //   const todoCountText = useMemo(() => {
// //     return `You have ${todos.length} todo${todos.length !== 1 ? "s" : ""}`;
// //   }, [todos.length]);

// //   return (
// //     <div className="app">
// //       <h1>Todo </h1>
// //       <p className="count">{todoCountText}</p>

// //       <AddTodoForm onAdd={addTodo} />

// //       <TodoTable
// //         todos={todos}
// //         onUpdate={updateTodo}
// //         onDelete={deleteTodo}
// //       />
// //     </div>
// //   );
// // }
// // import {useState,useEffect} from 'react';
// // import React from 'react';
// // import TodoItem from './TodoItem.jsx';
// // //  import {getDatabase} from 'firebase/database';
// // // import {app} from './firebase.js'
// // import {db} from './firebase.js'
// // import {auth} from './firebase.js'
// // import { onAuthStateChanged } from 'firebase/auth';
// // import Auth from './Auth.jsx'
// // import {
// //   collection,
// //   addDoc,
// //   deleteDoc,
// //   doc,
// //   onSnapshot,
// //   query,
// //   where
// // } from 'firebase/firestore';
// // //  const db=getDatabase(app);
// // export default function App(){
// //   // const putData=()=>{
// //   //   set(ref(db,'users/1'),{
// //   //     id:1,
// //   //     name:"deekshita",
// //   //     age:20,
// //   //   })
// //   // }
// //   const [user,setUser]=useState(null);
// //   const [todos, setTodos]=useState([]);//array containing todos
// //   const [title,setTitle]=useState("")// title is string
// //    const [loading, setLoading] = useState(true);
// //   useEffect(()=>{
// //     const unsub=onAuthStateChanged(auth,(currentUser)=>{
// //       setUser(currentUser);
// //       setLoading(false);
// //     })
// //     return unsub;
// //   },[]);
// //   if (loading) {
// //   return <p>Loading...</p>;  // or spinner
// // }
// // if (!user) return <Auth user={user} />;
// //   async function addTodo(e){
// //     e.preventDefault();//does not refresh page when todo is added
// //     if(!title.trim()) return; //if this is not there, blank todos can be added
// //     // setTodos([...todos,{id:Date.now(),title}]);//adding new todo to todos array , ...todos is the spread operator ,new array is [...todos,newTodo]
// //     //with spread operator we are creating a new array with all previous todos and the new todo , if we just do todos.push(newTodo) , setTodos(todos)react will not detect the change
// //     await addDoc(collection(db,"todos"),{
// //       title:title,
// //       uid:user.uid,
// //       created:Date.now()
// //     });
// //     setTitle("");//clearing input field after adding todo
// //   }
// //  async function deleteTodo(id){
// //     // setTodos(todos.filter(t=>t.id!==id));//filtering out the todo with the given id
// //     await deleteDoc(doc(db,"todos",id));
// //   }
// //    useEffect(() => {
// //     if (!user) {
// //       setTodos([]);
// //       return;
// //     }

// //     const q = query(
// //       collection(db, "todos"),
// //       where("uid", "==", user.uid)
// //     );

// //     const unsub = onSnapshot(q, (snapshot) => {
// //       const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
// //       setTodos(list);
// //     });

// //     return unsub;
// //   }, [user]);
// //   if (!user) return <Auth user={user} />;
// //   return(
// //     <>
// //     {/* <button onClick={putData}>put data</button> */}
// //     <h2> Welcome {user.email}</h2>
// //     <form onSubmit={addTodo}>
// //       <input 
// //       className="input"
// //       placeholder="give title"
// //       value={title}
// //       onChange={(e)=>setTitle(e.target.value)}
// //       />
// //       <button 
// //       className="button add" 
// //       type="submit">Add</button>
     
// //     </form>
// //      {todos.length===0 ? 
// //      (<p className="empty">no todos</p>):
// //      (<table className="todo-table">
// //       <thead>
// //         <tr>
// //           <th>Todo</th>
// //           <th style={{width:80}}>Action </th>
// //         </tr>
// //       </thead>
// //           <tbody>
// //           {todos.map((todo)=>
// //           <TodoItem
// //         key={todo.id}
// //         todo={todo}
// //         onDelete={deleteTodo}
// //           />
// //           )} 
// //           </tbody>
// //         </table>
// //       )}
// //     </>
// //   ) 
// // }


// import { useState, useEffect } from "react";
// import React from "react";
// import TodoItem from "./TodoItem.jsx";
// import Auth from "./Auth.jsx";
// import { auth, db } from "./firebase.js";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import { serverTimestamp } from "firebase/firestore";
// import {
//   collection,
//   addDoc,
//   deleteDoc,
//   doc,
//   onSnapshot,
//   query,
//   where,
//   orderBy,
// } from "firebase/firestore";

// export default function App() {
//   const [user, setUser] = useState(null);
//   const [todos, setTodos] = useState([]);
//   const [title, setTitle] = useState("");
//   const [loading, setLoading] = useState(true);

//   // Listen for login/logout
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (currentUser) => {
//       console.log("Auth state changed, currentUser:", currentUser);
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return unsub;
//   }, []);
//   // right after your hooks and effects, before the "if (loading)" check:
// console.log("RENDER - user:", user, "loading:", loading, "todos:", todos);

//  if (loading) {
//   return (
//     <div>
//       <p>Loading...</p>
//       <pre>{JSON.stringify({ user, loading, todos }, null, 2)}</pre>
//     </div>
//   );
// }


//   // Not logged in
//   if (!user) return <Auth user={user} />;

//   // Add todo
//   async function addTodo(e) {
//     e.preventDefault();
//     if (!title.trim()) return;

//     try {
//       await addDoc(collection(db, "todos"), {
//         title,
//         uid: user.uid,
//         created: serverTimestamp(),
//       });
//       console.log("Todo added:", title);
//       setTitle("");
//     } catch (err) {
//       console.error("Error adding todo:", err);
//     }
//   }

//   // Delete todo
//   async function deleteTodo(id) {
//     try {
//       await deleteDoc(doc(db, "todos", id));
//       console.log("Todo deleted:", id);
//     } catch (err) {
//       console.error("Error deleting todo:", err);
//     }
//   }

//   // Real-time subscription to todos
//   const [snapshotError, setSnapshotError] = useState(null);

// useEffect(() => {
//   if (!user) return;
//   const q = query(
//     collection(db, "todos"),
//     where("uid", "==", user.uid),
//     orderBy("created", "desc")
//   );

//   const unsub = onSnapshot(
//     q,
//     (snapshot) => {
//       const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//       setTodos(list);
//       setSnapshotError(null);
//     },
//     (error) => {
//       console.error("SNAPSHOT ERROR =", error);
//       setSnapshotError(error.message || String(error));
//     }
//   );

//   return unsub;
// }, [user]);

// // Then in render (temporary):
// {snapshotError && <div style={{color:'red'}}>Subscription error: {snapshotError}</div>}



//   return (
//     <div className="app">
//        <h2>Welcome {user?.email ?? "(no email)"} (uid: {user?.uid})</h2>
//     <pre>{JSON.stringify(todos, null, 2)}</pre>
//       <button onClick={() => signOut(auth)}>Logout</button>

//       <form onSubmit={addTodo} style={{ marginTop: 20 }}>
//         <input
//           className="input"
//           placeholder="Enter todo"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//         <button className="button add" type="submit">
//           Add
//         </button>
//       </form>

//       {todos.length === 0 ? (
//         <p className="empty">No todos</p>
//       ) : (
//         <table className="todo-table" style={{ marginTop: 20 }}>
//           <thead>
//             <tr>
//               <th>Todo</th>
//               <th style={{ width: 120 }}>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {todos.map((todo) => (
//               <TodoItem key={todo.id} todo={todo} onDelete={deleteTodo} />
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// App.jsx
import { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  query,
  where,
} from "firebase/firestore";
import TodoItem from "./TodoItem";

export default function App() {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [mode, setMode] = useState("login");

  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);

  // ----------------------------------------
  // AUTH LISTENER
  // ----------------------------------------
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u || null);
      setLoadingUser(false);
    });
    return unsub;
  }, []);

  // ----------------------------------------
  // TODOS LISTENER - Must be before conditional returns!
  // ----------------------------------------
  useEffect(() => {
    if (!user) return; 
    
    const q = query(collection(db, "todos"), where("uid", "==", user.uid));

    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort(
          (a, b) =>
            (b.created?.seconds || 0) - (a.created?.seconds || 0)
        );
        console.log("Todos updated:", list);
        setTodos(list);
      },
      (error) => {
        console.error("Firestore snapshot error:", error);
        alert("Error loading todos: " + error.message);
      }
    );

    return unsub;
  }, [user]);

  // ----------------------------------------
  // AUTH FORM
  // ----------------------------------------
  async function handleAuth(e) {
    e.preventDefault();

    try {
      if (mode === "signup") {
        await createUserWithEmailAndPassword(auth, email, pass);
      } else {
        await signInWithEmailAndPassword(auth, email, pass);
      }
    } catch (err) {
      alert(err.message);
    }
  }

  if (loadingUser) return <p>Loading...</p>;

  if (!user) {
    return (
      <div style={{ padding: 20 }}>
        <h2>{mode === "signup" ? "Create Account" : "Login"}</h2>

        <form onSubmit={handleAuth}>
          <input
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="input"
            placeholder="Password"
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />

          <button className="button add" type="submit">
            {mode === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>

        <p onClick={() => setMode(mode === "signup" ? "login" : "signup")}>
          {mode === "signup"
            ? "Already have an account? Login"
            : "Don't have an account? Sign up"}
        </p>
      </div>
    );
  }

  // ----------------------------------------
  // ADD TODO
  // ----------------------------------------
  async function addTodo(e) {
    e.preventDefault();
    if (!title.trim()) return;

    console.log("Adding todo:", title, "for user:", user.uid);
    
    await addDoc(collection(db, "todos"), {
      title,
      uid: user.uid,
      created: serverTimestamp(),
    });

    console.log("Todo added successfully");
    setTitle("");
  }

  // ----------------------------------------
  // LOGGED IN UI
  // ----------------------------------------
  return (
    <div style={{ padding: 20 }}>
      <h2>Welcome {user.email}</h2>
      <button onClick={() => signOut(auth)}>Logout</button>

      <form onSubmit={addTodo} style={{ marginTop: 20 }}>
        <input
          placeholder="Enter todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <p style={{ marginTop: 10 }}>Total todos: {todos.length}</p>

      {todos.length === 0 ? (
        <p>No todos</p>
      ) : (
        <table style={{ marginTop: 20, border: '1px solid #ccc' }}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
