import React from "react";
import { useState } from "react";

export default function Form({abc}) {

    const [name,setName] = useState("");
    
    return (
        <>
        <Child name={name}/>
        <form>
            <label>
                Name:
                <input type="text" name={abc} value={name} onChange={e => setName(e.target.value)} />
            </label>
            <h1>{name}</h1>
            <input type="submit" value="Submit" />
        </form>
         </>
    );

}
export function Child({name}){
    return <h2>{name}</h2>
}
