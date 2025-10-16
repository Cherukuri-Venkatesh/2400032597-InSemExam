import React, { useState } from "react";

function App() {
  const employees = [
    { name: "Gopi", department: "CSE", salary: 60000 },
    { name: "Venki", department: "ECE", salary: 50000 },
    { name: "Siddu", department: "CSIT", salary: 55000 },
    { name: "Rohith", department: "CSE", salary: 62000 },
    { name: "Raju", department: "IT", salary: 48000 },
  ];

  const [data, setData] = useState(employees);
  const [sort, setSort] = useState({ key: "", dir: "asc" });

  function sortData(key) {
    let dir = "asc";
    if (sort.key === key && sort.dir === "asc") dir = "desc";

    const sorted = [...data].sort((a, b) => {
      if (a[key] < b[key]) return dir === "asc" ? -1 : 1;
      if (a[key] > b[key]) return dir === "asc" ? 1 : -1;
      return 0;
    });

    setData(sorted);
    setSort({ key, dir });
  }

  function arrow(key) {
    if (sort.key !== key) return "↕";
    return sort.dir === "asc" ? "↑" : "↓";
  }

  return (
    <div style={{ margin: "20px" }}>
      <h3>Employee Details</h3>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead style={{ background: "#007bff", color: "white" }}>
          <tr>
            <th onClick={() => sortData("name")}>Name {arrow("name")}</th>
            <th onClick={() => sortData("department")}>Dept {arrow("department")}</th>
            <th onClick={() => sortData("salary")}>Salary {arrow("salary")}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((e, i) => (
            <tr
              key={i}
              style={{
                background: i % 2 === 0 ? "#f2f2f2" : "white",
              }}
            >
              <td>{e.name}</td>
              <td>{e.department}</td>
              <td>₹{e.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
