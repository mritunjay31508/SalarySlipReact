import React, { useState } from "react";
import jsPDF from "jspdf";

function SalarySlip() {
  const [name, setName] = useState("");
  const [basic, setBasic] = useState("");
  const [hra, setHra] = useState("");
  const [allowance, setAllowance] = useState("");
  const [deduction, setDeduction] = useState("");
  const [netSalary, setNetSalary] = useState("");
  const [showSlip, setShowSlip] = useState(false);

  // 🧮 Slip calculate
  function generateSlip() {
    const total =
      parseFloat(basic || 0) +
      parseFloat(hra || 0) +
      parseFloat(allowance || 0);
    const net = total - parseFloat(deduction || 0);
    setNetSalary(net);
    setShowSlip(true);
  }

  // 📄 PDF download
  function downloadPDF() {
    const doc = new jsPDF();
    doc.text("------ SALARY SLIP ------", 20, 20);
    doc.text(`Employee Name: ${name}`, 20, 40);
    doc.text(`Basic Salary: ₹${basic}`, 20, 50);
    doc.text(`HRA: ₹${hra}`, 20, 60);
    doc.text(`Allowance: ₹${allowance}`, 20, 70);
    doc.text(`Deduction: ₹${deduction}`, 20, 80);
    doc.text("--------------------------", 20, 90);
    doc.text(`Net Salary: ₹${netSalary}`, 20, 100);
    doc.save("SalarySlip.pdf");
  }

  return (
    <div>
      <h2>Salary Slip Generator</h2>

      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /><br />

      <input
        type="number"
        placeholder="Basic Salary"
        value={basic}
        onChange={(e) => setBasic(e.target.value)}
      /><br />

      <input
        type="number"
        placeholder="HRA"
        value={hra}
        onChange={(e) => setHra(e.target.value)}
      /><br />

      <input
        type="number"
        placeholder="Allowance"
        value={allowance}
        onChange={(e) => setAllowance(e.target.value)}
      /><br />

      <input
        type="number"
        placeholder="Deduction"
        value={deduction}
        onChange={(e) => setDeduction(e.target.value)}
      /><br />

      <button onClick={generateSlip}>Generate Slip</button>

      {showSlip && (
        <div>
          <h3>Salary Slip</h3>
          <p>Employee Name: {name}</p>
          <p>Basic Salary: ₹{basic}</p>
          <p>HRA: ₹{hra}</p>
          <p>Allowance: ₹{allowance}</p>
          <p>Deduction: ₹{deduction}</p>
          <p>Net Salary: ₹{netSalary}</p>
          <button onClick={downloadPDF}>Download PDF</button>
        </div>
      )}
    </div>
  );
}

export default SalarySlip;
