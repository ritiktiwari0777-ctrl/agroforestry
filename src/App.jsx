import React, { useState } from "react";
import treeData from "./data";
import DataTable from "./components/DataTable";
import TreeChart from "./components/TreeChart";
import AddRecordForm from "./components/AddRecordForm";

function App() {
  const [data, setData] = useState(treeData);
  const [filter, setFilter] = useState("");
  const [sortKey, setSortKey] = useState("district");

  const filteredData = data
    .filter(
      (item) =>
        item.district.toLowerCase().includes(filter.toLowerCase()) ||
        item.species.toLowerCase().includes(filter.toLowerCase())
    )
    .sort((a, b) =>
      String(a[sortKey]).localeCompare(String(b[sortKey]))
    );

  const addRecord = (record) => {
    setData([...data, record]);
  };

  return (
    <div>
      <h1>Agroforestry Monitoring Dashboard</h1>

      <DataTable
        data={filteredData}
        setSortKey={setSortKey}
        setFilter={setFilter}
      />

      <TreeChart data={data} />

      <AddRecordForm addRecord={addRecord} />
    </div>
  );
}

export default App;