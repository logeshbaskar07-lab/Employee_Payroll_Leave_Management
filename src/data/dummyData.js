
// EMPLOYEE DATA
export const employees = [
  {
    id: "EMP001",
    name: "Priya Nair",
    email: "priya@company.com",
    phone: "9876543210",
    department: "Engineering",
    designation: "Frontend Developer",
    salary: 65000,
    joiningDate: "2025-01-15",
    status: "Active",
    initials: "PN",
  },
  {
    id: "EMP002",
    name: "Rahul Verma",
    email: "rahul@company.com",
    phone: "9876543211",
    department: "Human Resources",
    designation: "HR Executive",
    salary: 45000,
    joiningDate: "2024-08-10",
    status: "Active",
    initials: "RV",
  },
  {
    id: "EMP003",
    name: "Meera Iyer",
    email: "meera@company.com",
    phone: "9876543212",
    department: "Marketing",
    designation: "Marketing Manager",
    salary: 70000,
    joiningDate: "2023-06-20",
    status: "On Leave",
    initials: "MI",
  },
  {
    id: "EMP004",
    name: "Aarav Sharma",
    email: "aarav@company.com",
    phone: "9876543213",
    department: "Design",
    designation: "UI/UX Designer",
    salary: 55000,
    joiningDate: "2025-03-12",
    status: "Active",
    initials: "AS",
  },
  {
    id: "EMP005",
    name: "Karthik Rao",
    email: "karthik@company.com",
    phone: "9876543214",
    department: "Engineering",
    designation: "Backend Developer",
    salary: 82000,
    joiningDate: "2024-02-05",
    status: "Active",
    initials: "KR",
  },
  {
    id: "EMP006",
    name: "Ananya Das",
    email: "ananya@company.com",
    phone: "9876543215",
    department: "Finance",
    designation: "Accountant",
    salary: 58000,
    joiningDate: "2025-05-18",
    status: "Active",
    initials: "AD",
  },
  {
    id: "EMP007",
    name: "Vikram Singh",
    email: "vikram@company.com",
    phone: "9876543216",
    department: "Engineering",
    designation: "Software Engineer",
    salary: 75000,
    joiningDate: "2023-11-01",
    status: "Active",
    initials: "VS",
  },
  {
    id: "EMP008",
    name: "Sneha Kumar",
    email: "sneha@company.com",
    phone: "9876543217",
    department: "Marketing",
    designation: "Content Strategist",
    salary: 48000,
    joiningDate: "2025-07-22",
    status: "Active",
    initials: "SK",
  },
];

// PAYROLL DATA
export const payrollData = employees.map((employee) => {
  const basicSalary = employee.salary;
  const allowance = Math.round(basicSalary * 0.10);
  const deduction = Math.round(basicSalary * 0.05);

  return {
    id: employee.id,
    employeeName: employee.name,
    department: employee.department,
    basicSalary,
    allowance,
    deduction,
    netSalary: basicSalary + allowance - deduction,
    month: "December 2026",
    paymentDate: "2026-12-05",
    status: "Paid",
  };
});

// LEAVE DATA
export const leaveRequests = [
  {
    id: 1,
    employeeId: "EMP001",
    employeeName: "Priya Nair",
    leaveType: "Casual Leave",
    startDate: "2026-12-10",
    endDate: "2026-12-11",
    days: 2,
    reason: "Family function",
    status: "Pending",
  },
  {
    id: 2,
    employeeId: "EMP002",
    employeeName: "Rahul Verma",
    leaveType: "Sick Leave",
    startDate: "2026-12-09",
    endDate: "2026-12-09",
    days: 1,
    reason: "Not feeling well",
    status: "Pending",
  },
  {
    id: 3,
    employeeId: "EMP003",
    employeeName: "Meera Iyer",
    leaveType: "Annual Leave",
    startDate: "2026-12-05",
    endDate: "2026-12-07",
    days: 3,
    reason: "Personal vacation",
    status: "Approved",
  },
  {
    id: 4,
    employeeId: "EMP004",
    employeeName: "Aarav Sharma",
    leaveType: "Casual Leave",
    startDate: "2026-12-15",
    endDate: "2026-12-15",
    days: 1,
    reason: "Personal work",
    status: "Rejected",
  },
  {
    id: 5,
    employeeId: "EMP005",
    employeeName: "Karthik Rao",
    leaveType: "Sick Leave",
    startDate: "2026-12-18",
    endDate: "2026-12-19",
    days: 2,
    reason: "Medical rest",
    status: "Pending",
  },
];

// LEAVE BALANCE DATA
export const leaveBalances = [
  {
    employeeId: "EMP001",
    employeeName: "Priya Nair",
    casualLeave: 8,
    sickLeave: 6,
    annualLeave: 12,
  },
  {
    employeeId: "EMP002",
    employeeName: "Rahul Verma",
    casualLeave: 5,
    sickLeave: 7,
    annualLeave: 10,
  },
  {
    employeeId: "EMP003",
    employeeName: "Meera Iyer",
    casualLeave: 6,
    sickLeave: 8,
    annualLeave: 9,
  },
  {
    employeeId: "EMP004",
    employeeName: "Aarav Sharma",
    casualLeave: 10,
    sickLeave: 6,
    annualLeave: 15,
  },
];

// DEPARTMENT DATA
export const departments = [
  {
    id: 1,
    name: "Engineering",
    employees: 85,
    color: "#176b56",
  },
  {
    id: 2,
    name: "Marketing",
    employees: 45,
    color: "#c49a45",
  },
  {
    id: 3,
    name: "Finance",
    employees: 30,
    color: "#6689b5",
  },
  {
    id: 4,
    name: "Human Resources",
    employees: 25,
    color: "#b77c72",
  },
  {
    id: 5,
    name: "Design",
    employees: 20,
    color: "#9684b8",
  },
];

// DASHBOARD STATISTICS
export const dashboardStats = [
  {
    title: "Total Employees",
    value: 248,
    change: "+12%",
    icon: "Users",
  },
  {
    title: "Monthly Payroll",
    value: 1850000,
    change: "+5%",
    icon: "Wallet",
  },
  {
    title: "Pending Leaves",
    value: 18,
    change: "Needs attention",
    icon: "CalendarDays",
  },
  {
    title: "Present Today",
    value: 225,
    change: "90.7%",
    icon: "UserCheck",
  },
];

// RECENT ACTIVITIES
export const recentActivities = [
  {
    id: 1,
    message: "Priya Nair applied for casual leave",
    time: "10 minutes ago",
    type: "Leave",
  },
  {
    id: 2,
    message: "Rahul Verma joined Engineering",
    time: "1 hour ago",
    type: "Employee",
  },
  {
    id: 3,
    message: "December payroll was prepared",
    time: "3 hours ago",
    type: "Payroll",
  },
  {
    id: 4,
    message: "Meera Iyer's leave was approved",
    time: "Yesterday",
    type: "Leave",
  },
];
