import React, {useState} from 'react';
import API from '../api/api';
export default function PayFine({issue_id, fine}){
const [paid, setPaid] = useState('');
const pay = async ()=>{
if (fine>0 && (!paid || parseFloat(paid) < fine)) return alert('Paid amount insufficient');
await API.post('/transactions/pay',{ issue_id, paid_amount: paid || 0 });
alert('Return completed'); window.location='/reports';
};
return (
<div>
<h3>Pay Fine</h3>
<div>Fine calculated: {fine}</div>
<div><input placeholder="Paid amount" value={paid} onChange={e=>setPaid(e.target.value)} /></div>
<div><button onClick={pay}>Confirm</button></div>
</div>
);
}