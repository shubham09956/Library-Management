import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import Transactions from './pages/Transactions';
import SearchBooks from './pages/SearchBooks';
import AddBook from './pages/AddBook';
import IssueBook from './pages/IssueBook';
import ReturnBook from './pages/ReturnBook';


function RequireAuth({ children }){
const token = localStorage.getItem('token');
if (!token) return <Navigate to="/login" />;
return children;
}


export default function App(){
return (
<Routes>
<Route path="/login" element={<Login/>} />
<Route path="/" element={<RequireAuth><Layout /></RequireAuth>}>
<Route index element={<Dashboard/>} />
<Route path="reports" element={<Reports/>} />
<Route path="transactions" element={<Transactions/>} />
<Route path="search" element={<SearchBooks/>} />
<Route path="add-book" element={<AddBook/>} />
<Route path="issue" element={<IssueBook/>} />
<Route path="return" element={<ReturnBook/>} />
</Route>
</Routes>
);
}