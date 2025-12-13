//const is for variable that won't be reassigned , let can be ressigned
//var is same as let but its scope is different , let is block scoped , var is function scoped
//var is taken as undefined if accessed before initialization , let and const give reference error if accessed before initialization
// var is attached to window or globalThis , var can be redeclared
const arr = [1, 2, 3, 4];
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }
arr.map((item) => {
  console.log(item);
});

//FILTER
// const arr = [1, 2, 3, 4, 5, 6, 7];
const filtered = arr.filter((x) => x % 2 != 0 && x % 3 != 0);
filtered.map((i) => console.log(i));
//REDUCE
async function Func() {
  const result = await fetch(
    'https://ecda021eb6794323a877fc84af1bcbc2.api.mockbin.io/'
  );
  const data = await result.json();
  console.log(data);
}
setTimeout(() => {
  console.log("mohan's deeks");
}, 2000);
Func();
console.log("mohan's deeks1");

//arrow function

const func = () => {
  console.log('aa');
};
func();
function funci() {
  console.log('bb');
}
funci();

//try catch

try {
  function func() {
    console.log(aa);
  }
  func();
} catch (e) {
  console.log(e);
} finally {
  console.log('this will execute anyway');
}

//components 
function Funci(){
  return <h1>deeks</h1>
}
//with props
//props let u pass data into a component
function Funcii({name}){
  return <h1>{name} </h1>
}
<Funcii name="deekshita" />

//another example
//Props are how a parent component sends data or functions down to a child component.
//Think of props like arguments passed to a function
//“Hey React, when you draw me, also draw this child component here and give it this data to use.”
function Help(){
  const name ="aman"

return <Child username={name}/>
}
function Child({username}){
  return <h1>{username}</h1>
}
//to render the component or function we use <Help> if it is small case it treats it as html tag
//State
//State is how React lets your components remember information and update the UI when that information changes.
import {useState} from 'react';
function State(){
  const [count,setCount]=useState(0);
  return(
    <>
    <p>count is {count}</p>
    <button onClick ={()=>setCount(count+1 )}>
      +
    </button>
    </>
  )
}
//<> and </> is called fragment ,unlike wrapping in div it doesn't create an extra node in the DOM
//{} anything wrapped in this is javascript expression
//onClick is event handler , onClick ={()=>setCount(count+1 )} is arrow function
//onClick={setCount(count+1)} this will call the function immediately when rendered
//so we use arrow function to call it only when button is clicked
//useEffect
//used to rerender after UI changes
useEffect(()=>{
  const id=setInterval(()=>{console.log('tick')},1000)
  return ()=>clearInterval(id)
},[])
//cleanup function is used to clear previous side effects
//useref
//stores values that does not cause rerender when changed
//Without useRef, React doesn’t give you access to the actual DOM node, because React normally manages the DOM for you
function Handleclick(){
  const inputRef=useRef(null);
  const handleClick=()=>{
    inputRef.current.focus();
  };
  return(
    <>
    <button onClick={handleClick}>Focus Input</button>
    <input ref={inputRef} />
    </>
  )
}