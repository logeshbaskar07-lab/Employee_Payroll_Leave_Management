
import { payrollData } from "../data/dummyData";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";

function Payroll() {
  const totalPayroll = payrollData.reduce(
    (total, employee) => total + Number(employee.netSalary || 0),
    0
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payroll Management"
        description="View and manage employee salary details."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border p-5">
          <p className="text-gray-500 text-sm">Total Net Payroll</p>
          <h2 className="text-2xl font-bold mt-2">
            ₹{totalPayroll.toLocaleString("en-IN")}
          </h2>
        </div>

        <div className="bg-white rounded-xl border p-5">
          <p className="text-gray-500 text-sm">Employees Processed</p>
          <h2 className="text-2xl font-bold mt-2">
            {payrollData.length}
          </h2>
        </div>
      </div>

      <div className="bg-white rounded-xl border p-5">
        <h2 className="text-lg font-semibold mb-4">Payroll Details</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm">
                <th className="p-3">Employee</th>
                <th className="p-3">Department</th>
                <th className="p-3">Basic Salary</th>
                <th className="p-3">Allowances</th>
                <th className="p-3">Deductions</th>
                <th className="p-3">Net Salary</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {payrollData.map((employee) => (
                <tr key={employee.id} className="border-b text-sm">
                  <td className="p-3 font-medium">{employee.name}</td>
                  <td className="p-3">{employee.department}</td>
                  <td className="p-3">
                    ₹{Number(employee.basicSalary).toLocaleString("en-IN")}
                  </td>
                  <td className="p-3">
                    ₹{Number(employee.allowances).toLocaleString("en-IN")}
                  </td>
                  <td className="p-3">
                    ₹{Number(employee.deductions).toLocaleString("en-IN")}
                  </td>
                  <td className="p-3 font-semibold">
                    ₹{Number(employee.netSalary).toLocaleString("en-IN")}
                  </td>
                  <td className="p-3">
                    <StatusBadge status={employee.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Payroll;
