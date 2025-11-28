import React, {useState} from 'react';
import API from '../api/api';
export default function AddBook(){
const [title,setTitle]=useState('');
const [author,setAuthor]=useState('');
const [serial,setSerial]=useState('');
const [type,setType]=useState('book');
const submit=async(e)=>{
e.preventDefault();
if (!title||!author||!serial) return alert('All fields mandatory');
await API.post('/books',{title,author,type,serial_no:serial});
alert('Added'); window.location='/reports';
};
return (
<div>
<h3>Add Book/Movie</h3>
<form onSubmit={submit}>
<div>Type: <label><input type="radio" checked={type==='book'} onChange={()=>setType('book')} /> Book</label> <label><input type="radio" checked={type==='movie'} onChange={()=>setType('movie')} /> Movie</label></div>
<div><input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /></div>
<div><input placeholder="Author" value={author} onChange={e=>setAuthor(e.target.value)} /></div>
<div><input placeholder="Serial No" value={serial} onChange={e=>setSerial(e.target.value)} /></div>
<div><button>Add</button></div>
</form>
</div>
);
}