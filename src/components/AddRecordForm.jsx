import React, { useState } from "react";

function AddRecordForm({ addRecord }) {
  const [form, setForm] = useState({
    district: "",
    species: "",
    trees: "",
    date: "",
    health: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Object.values(form).some((value) => value === "")) {
      alert("All fields are required");
      return;
    }

    addRecord({ ...form, trees: Number(form.trees) });
    alert("Record added successfully");

    setForm({
      district: "",
      species: "",
      trees: "",
      date: "",
      health: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {Object.keys(form).map((field) => (
        <input
          key={field}
          placeholder={field}
          value={form[field]}
          onChange={(e) =>
            setForm({ ...form, [field]: e.target.value })
          }
        />
      ))}
      <button type="submit">Add Record</button>
    </form>
  );
}

export default AddRecordForm;