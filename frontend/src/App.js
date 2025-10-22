import React, {useEffect, useState} from 'react';

export default function App(){
  const [msg, setMsg] = useState('Loading...');
  useEffect(()=>{
    fetch('/api/hello').then(r=>r.json()).then(d=>setMsg(d.message)).catch(()=>setMsg('Backend unreachable'));
  },[]);
  return <div style={{fontFamily:'sans-serif', padding:'2rem'}}>
    <h1>Frontend</h1>
    <p>{msg}</p>
  </div>;
}
