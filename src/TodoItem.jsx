// // import React , {useState} from "react";
// // export default function TodoItem({todo,onDelete}){
// //     const [isEditing,setIsEditing]=useState(false);
// //     const [text,setText]=useState(todo.title);
// //     function save(){
// //         if(!text.trim()) return;
// //         todo.title=text;
// //         setIsEditing(false);
// //     }
// //     return (
// //         <tr>
// //             <td>
// //                 {isEditing?(
// //                     <input value={text} onChange={(e)=>setText(e.target.value)}/>
// //                 ):(
// //                     <span>{todo.title}</span>
// //                 )}
// //             </td>
// //             <td>
// //                 {isEditing?(
// //                     <>
// //                     <button className="save" onClick={save}>Save</button>
// //                     <button className="cancel" onClick={()=>setIsEditing(false)}>Cancel</button>
// //                     </>
// //                 ):(
// //                     <>
// //                     <button className="edit" onClick={()=>setIsEditing(true)}>Edit</button>
// //                     <button className="delete" onClick={()=>onDelete(todo.id)}>Delete</button>
// //                     </>
// //                 )}
// //             </td>
// //         </tr>
// //     )
    
// // }

// import React, { useState } from "react";
// import { doc, updateDoc } from "firebase/firestore";
// import { db } from "./firebase.js";

// export default function TodoItem({ todo, onDelete }) {
//   const [isEditing, setIsEditing] = useState(false);
//   const [text, setText] = useState(todo.title);

//   async function save() {
//     const newText = text.trim();
//     if (!newText) return;

//     // Update Firestore
//     const todoRef = doc(db, "todos", todo.id);
//     await updateDoc(todoRef, { title: newText });

//     setIsEditing(false);
//   }

//   return (
//     <tr>
//       <td>
//         {isEditing ? (
//           <input value={text} onChange={(e) => setText(e.target.value)} />
//         ) : (
//           <span>{todo.title}</span>
//         )}
//       </td>

//       <td>
//         {isEditing ? (
//           <>
//             <button className="save" onClick={save}>
//               Save
//             </button>
//             <button className="cancel" onClick={() => setIsEditing(false)}>
//               Cancel
//             </button>
//           </>
//         ) : (
//           <>
//             <button className="edit" onClick={() => setIsEditing(true)}>
//               Edit
//             </button>
//             <button className="delete" onClick={() => onDelete(todo.id)}>
//               Delete
//             </button>
//           </>
//         )}
//       </td>
//     </tr>
//   );
// }

// TodoItem.jsx
import { useState } from "react";
import { db } from "./firebase";
import { updateDoc, deleteDoc, doc } from "firebase/firestore";

export default function TodoItem({ todo }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.title);

  async function save() {
    if (!text.trim()) return;
    await updateDoc(doc(db, "todos", todo.id), { title: text });
    setEditing(false);
  }

  async function remove() {
    await deleteDoc(doc(db, "todos", todo.id));
  }

  return (
    <tr>
      <td>
        {editing ? (
          <input value={text} onChange={(e) => setText(e.target.value)} />
        ) : (
          todo.title
        )}
      </td>

      <td>
        {editing ? (
          <>
            <button onClick={save}>Save</button>
            <button onClick={() => setEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={remove}>Delete</button>
          </>
        )}
      </td>
    </tr>
  );
}

