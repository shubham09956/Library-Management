import React, {useState} from 'react';
import API from '../api/api';
export default function AddMembership(){
const [name,setName]=useState('');
const [duration,setDuration]=useState('6');
const submit = async e=>{
e.preventDefault(); if(!name) return alert('Name mandatory');
await API.post('/memberships',{ name, duration: parseInt(duration) });
alert('Membership added'); window.location='/reports';
};
return (
<div>
<h3>Add Membership</h3>
<form onSubmit={submit}>
<div><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} /></div>
<div>Duration: <select value={duration} onChange={e=>setDuration(e.target.value)}><option value="6">6 months</option><option value="12">1 year</option><option value="24">2 years</option></select></div>
<div><button>Add</button></div>
</form>
</div>
);
}