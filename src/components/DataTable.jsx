import React from "react";

function DataTable({ data, setSortKey, setFilter }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Filter by district/species"
        onChange={(e) => setFilter(e.target.value)}
      />

      <table border="1" width="100%">
        <thead>
          <tr>
            {["district", "species", "trees", "date", "health"].map((col) => (
              <th key={col} onClick={() => setSortKey(col)}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td>{row.district}</td>
              <td>{row.species}</td>
              <td>{row.trees}</td>
              <td>{row.date}</td>
              <td>{row.health}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;