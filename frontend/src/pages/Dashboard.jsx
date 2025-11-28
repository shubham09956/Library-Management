import React from 'react';
export default function Dashboard(){
return <div>Welcome to Library Management System</div>;
}


// frontend/src/pages/Reports.jsx
import React, {useEffect, useState} from 'react';
import API from '../api/api';
export default function Reports(){
const [books,setBooks] = useState([]);
useEffect(()=>{ API.get('/books').then(r=>setBooks(r.data)).catch(()=>{}); },[]);
return (
<div>
<h3>Books</h3>
<table border="1" cellPadding="6"><thead><tr><th>Title</th><th>Author</th><th>Type</th><th>Serial</th><th>Available</th></tr></thead>
<tbody>
{books.map(b=> <tr key={b._id}><td>{b.title}</td><td>{b.author}</td><td>{b.type}</td><td>{b.serial_no}</td><td>{b.available?'Yes':'No'}</td></tr>)}
</tbody></table>
</div>
);
}