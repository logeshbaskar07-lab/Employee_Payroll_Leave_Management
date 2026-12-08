
import { useState } from "react";
import { employees as initialEmployees } from "../data/dummyData";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { Search, Plus } from "lucide-react";

function Employees() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.employeeId} ${employee.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function addEmployee() {
    const name = prompt("Enter employee name:");

    if (!name || !name.trim()) return;

    const newEmployee = {
      id: Date.now(),
      employeeId: `EMP${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      department: "General",
      designation: "New Employee",
      email: "newemployee@example.com",
      status: "Active",
      joinDate: new Date().toISOString().split("T")[0],
    };

    setEmployees((previous) => [...previous, newEmployee]);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employee Management"
        description="Manage your organization's employees."
      />

      <div className="bg-white rounded-xl border p-5">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-5">
          <div className="relative">
            <Search
              className="absolute left-3 top-3 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search employees..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg pl-10 pr-4 py-2 w-full sm:w-72 outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <button
            onClick={addEmployee}
            className="flex items-center justify-center gap-2 bg-teal-700 text-white px-4 py-2 rounded-lg hover:bg-teal-800"
          >
            <Plus size={18} />
            Add Employee
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm">
                <th className="p-3">Employee ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Department</th>
                <th className="p-3">Designation</th>
                <th className="p-3">Email</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="border-b text-sm">
                  <td className="p-3">{employee.employeeId}</td>
                  <td className="p-3 font-medium">{employee.name}</td>
                  <td className="p-3">{employee.department}</td>
                  <td className="p-3">{employee.designation}</td>
                  <td className="p-3">{employee.email}</td>
                  <td className="p-3">
                    <StatusBadge status={employee.status} />
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-gray-500">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Employees;
