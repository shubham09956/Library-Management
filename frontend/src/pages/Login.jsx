import React, {useState} from 'react';
import API from '../api/api';
export default function Login(){
const [username,setUsername]=useState('');
const [password,setPassword]=useState('');
const [msg,setMsg]=useState('');
const submit = async (e) => {
e.preventDefault();
if (!username || !password) { setMsg('Enter username & password'); return; }
try{
const r = await API.post('/auth/login',{ username, password });
localStorage.setItem('token', r.data.token);
localStorage.setItem('role', r.data.role);
window.location = '/';
}catch(err){ setMsg(err.response?.data?.error || 'Login failed'); }
};
return (
<div style={{maxWidth:400, margin:'40px auto'}}>
<h3>Login</h3>
<form onSubmit={submit}>
<div><input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} /></div>
<div><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
<div><button type="submit">Login</button></div>
{msg && <div style={{color:'red'}}>{msg}</div>}
</form>
</div>
);
}