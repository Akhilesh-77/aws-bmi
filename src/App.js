import { useState } from "react";

export default function App() {
  const [w,setW]=useState(""); const [h,setH]=useState(""); const [b,setB]=useState("");

  return (
    <div style={{textAlign:"center",marginTop:"60px"}}>
      <h2>BMI Calculator 💛</h2>

      <div style={{display:"flex",gap:"10px",justifyContent:"center"}}>
        <p> Enter: </p> <br/>
        <input placeholder="kg" value={w} onChange={e=>setW(e.target.value)}/> <br/>
        <br/><p> Enter: </p> <br/>
        <input placeholder="cm" value={h} onChange={e=>setH(e.target.value)}/> <br/>
        <button onClick={()=>setB((Number(w)/((Number(h)/100)**2)).toFixed(2))}>Calc</button>
      </div>

      {b && <h3 style={{marginTop:"15px"}}>Your BMI: {b}</h3>}
    </div>
  );
}
