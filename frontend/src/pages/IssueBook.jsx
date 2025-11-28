import React, {useState} from 'react';
import API from '../api/api';
export default function IssueBook(){
const [serial,setSerial]=useState('');
const [member,setMember]=useState('');
const today = new Date().toISOString().slice(0,10);
const defaultReturn = new Date(Date.now()+15*24*60*60*1000).toISOString().slice(0,10);
const [issueDate,setIssueDate]=useState(today);
const [returnDate,setReturnDate]=useState(defaultReturn);
const submit = async e =>{
e.preventDefault();
if (!serial||!member) return alert('Book and Member required');
if (new Date(issueDate) < new Date(today)) return alert('Issue date cannot be earlier than today');
const maxReturn = new Date(issueDate); maxReturn.setDate(maxReturn.getDate()+15);
if (new Date(returnDate) > maxReturn) return alert('Return cannot be greater than 15 days from issue');
await API.post('/transactions/issue',{ serial_no: serial, membership_no: member, issue_date: issueDate, return_date: returnDate });
alert('Issued'); window.location='/reports';
};
return (
<div>
<h3>Issue Book</h3>
<form onSubmit={submit}>
<div><input placeholder="Book Serial" value={serial} onChange={e=>setSerial(e.target.value)} /></div>
<div><input placeholder="Membership No" value={member} onChange={e=>setMember(e.target.value)} /></div>
<div>Issue Date: <input type="date" value={issueDate} onChange={e=>setIssueDate(e.target.value)} /></div>
<div>Return Date: <input type="date" value={returnDate} onChange={e=>setReturnDate(e.target.value)} /></div>
<div><button>Issue</button></div>
</form>
</div>
);
}