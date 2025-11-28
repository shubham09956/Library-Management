import React, {useState} from 'react';
import API from '../api/api';
export default function ReturnBook(){
const [serial,setSerial]=useState('');
const [returnDate,setReturnDate]=useState(new Date().toISOString().slice(0,10));
const [fineInfo,setFineInfo]=useState(null);
const submit = async e=>{
e.preventDefault();
if (!serial) return alert('Enter serial');
const r = await API.post('/transactions/return',{ serial_no: serial, actual_return_date: returnDate });
setFineInfo(r.data);
// redirect to pay if needed
if (r.data.fine === 0) {
// complete return by calling pay with issue_id and paid_amount=0
await API.post('/transactions/pay',{ issue_id: r.data.issue_id, paid_amount: 0 });
alert('Return completed'); window.location='/reports';
}
};
return (
<div>
<h3>Return Book</h3>
<form onSubmit={submit}>
<div><input placeholder="Serial No" value={serial} onChange={e=>setSerial(e.target.value)} /></div>
<div>Return Date: <input type="date" value={returnDate} onChange={e=>setReturnDate(e.target.value)} /></div>
<div><button>Submit Return</button></div>
</form>
{fineInfo && <div>Fine: {fineInfo.fine}. If pending, go to Pay Fine page.</div>}
</div>
);
}