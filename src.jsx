import React, {useEffect,useState} from 'react'; import {createRoot} from 'react-dom/client'; import './style.css';
function App(){const [items,setItems]=useState([]),[text,setText]=useState('');
const load=()=>fetch('http://localhost:5000/api/items').then(r=>r.json()).then(setItems);
useEffect(()=>{load()},[]);
async function add(e){e.preventDefault(); if(!text.trim())return; await fetch('http://localhost:5000/api/items',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});setText('');load()}
async function remove(id){await fetch('http://localhost:5000/api/items/'+id,{method:'DELETE'});load()}
return <main><h1>Project Dashboard</h1><p>Manage your records with a MERN REST API.</p><form onSubmit={add}><input value={text} onChange={e=>setText(e.target.value)} placeholder="Enter a new item"/><button>Add</button></form><ul>{items.map(x=><li key={x._id||x.id}>{x.text}<button onClick={()=>remove(x._id||x.id)}>Delete</button></li>)}</ul></main>}
createRoot(document.getElementById('root')).render(<App/>);