npx create-react-app program9
cd program9
npm install axios

program9/
├─ db.json
├─ node_modules/
├─ public/
│  └─ index.html
└─ src/
   ├─ App.js
   └─ index.js

db.json

{
  "employees": [
    { "id": 1, "firstName": "John", "lastName": "Doe", "email": "john@example.com" },
    { "id": 2, "firstName": "Jane", "lastName": "Smith", "email": "jane@example.com" }
  ]
}


src/App.js
import React, { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000/employees";

export default function App() {
  const [emps, setEmps] = useState([]);
  const [cur, setCur] = useState(null);

  useEffect(() => { load(); }, []);
  const load = async () => setEmps((await axios.get(API)).data);

  const save = async e => {
    e.id ? await axios.put(`${API}/${e.id}`, e) : await axios.post(API, e);
    setCur(null); load();
  };

  const del = async id => { await axios.delete(`${API}/${id}`); load(); };

  if (cur)
    return <Form emp={cur} onSave={save} onCancel={() => setCur(null)} />;

  return (
    <>
      <button onClick={() => setCur({ firstName: "", lastName: "", email: "" })}>
        Add
      </button>
      <table border="1">
        <tr><th>First</th><th>Last</th><th>Email</th><th>Action</th></tr>
        {emps.map(e => (
          <tr key={e.id}>
            <td>{e.firstName}</td>
            <td>{e.lastName}</td>
            <td>{e.email}</td>
            <td>
              <button onClick={() => setCur(e)}>Edit</button>
              <button onClick={() => del(e.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </table>
    </>
  );
}

const Form = ({ emp, onSave, onCancel }) => {
  const [f, setF] = useState(emp);
  return (
    <form onSubmit={e => { e.preventDefault(); onSave(f); }}>
      <input value={f.firstName}
        onChange={e => setF({ ...f, firstName: e.target.value })} />
      <input value={f.lastName}
        onChange={e => setF({ ...f, lastName: e.target.value })} />
      <input value={f.email}
        onChange={e => setF({ ...f, email: e.target.value })} />
      <button>Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
};


src/index.js

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

                                                            
                                                            
Open a NEW terminal in VS Code:
cd program9

npx json-server --watch db.json --port 5000


Open another terminal:
cd program 9 

npm start
