import React, {useState} from 'react';
import API from '../api/api';
export default function SearchBooks(){
const [title,setTitle]=useState('');
const [author,setAuthor]=useState('');
const [results,setResults]=useState([]);
const search = async (e)=>{
e.preventDefault();
if (!title && !author) return alert('Please enter title or author');
const q = new URLSearchParams(); if (title) q.append('title',title); if (author) q.append('author',author);
const r = await API.get('/books?'+q.toString()); setResults(r.data);
};
return (
<div>
<h3>Search Books</h3>
<form onSubmit={search}><input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /> <input placeholder="Author" value={author} onChange={e=>setAuthor(e.target.value)} /> <button>Search</button></form>
<table border="1"><thead><tr><th>Title</th><th>Author</th><th>Serial</th><th>Select</th></tr></thead>
<tbody>{results.map(r=> <tr key={r._id}><td>{r.title}</td><td>{r.author}</td><td>{r.serial_no}</td><td><input type="radio" name="select_book" /></td></tr>)}</tbody>
</table>
</div>
);
}