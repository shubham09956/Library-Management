import React from 'react';
import { Link, Outlet } from 'react-router-dom';
export default function Layout({user, role}){
return (
<div style={{padding:20,fontFamily:'Arial'}}>
<header style={{display:'flex',justifyContent:'space-between'}}>
<h2>Library Management</h2>
<nav>
<Link to="/">Dashboard</Link> | <Link to="/reports">Reports</Link> | <Link to="/transactions">Transactions</Link> | <Link to="/chart">Chart</Link>
</nav>
</header>
<main style={{marginTop:20}}>
<Outlet />
</main>
</div>
);
}