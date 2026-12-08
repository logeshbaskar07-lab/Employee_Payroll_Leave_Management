
import {
  departments,
  employees,
  payrollData,
} from "../data/dummyData";
import PageHeader from "../components/PageHeader";

function Reports() {
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const totalPayroll = payrollData.reduce(
    (total, employee) => total + Number(employee.netSalary || 0),
    0
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="View employee, department and payroll reports."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl border p-5">
          <p className="text-gray-500 text-sm">Total Employees</p>
          <h2 className="text-2xl font-bold mt-2">{totalEmployees}</h2>
        </div>

        <div className="bg-white rounded-xl border p-5">
          <p className="text-gray-500 text-sm">Active Employees</p>
          <h2 className="text-2xl font-bold mt-2">{activeEmployees}</h2>
        </div>

        <div className="bg-white rounded-xl border p-5">
          <p className="text-gray-500 text-sm">Total Net Payroll</p>
          <h2 className="text-2xl font-bold mt-2">
            ₹{totalPayroll.toLocaleString("en-IN")}
          </h2>
        </div>
      </div>

      <div className="bg-white rounded-xl border p-5">
        <h2 className="text-lg font-semibold mb-5">
          Department Distribution
        </h2>

        <div className="space-y-5">
          {departments.map((department) => (
            <div key={department.id}>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-700">
                  {department.name}
                </span>
                <span className="text-gray-500">
                  {department.employeeCount} employees
                </span>
              </div>

              <div className="w-full bg-gray-100 rounded-full h-3">
                <div
                  className="bg-teal-600 h-3 rounded-full"
                  style={{
                    width: `${
                      totalEmployees
                        ? (department.employeeCount / totalEmployees) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Reports;
