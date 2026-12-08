
import { useState } from "react";
import {
  leaveRequests as initialLeaveRequests,
  leaveBalances,
} from "../data/dummyData";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";

function LeaveManagement() {
  const [requests, setRequests] = useState(initialLeaveRequests);

  function updateStatus(id, newStatus) {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id
          ? { ...request, status: newStatus }
          : request
      )
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leave Management"
        description="Manage employee leave requests and balances."
      />

      <div className="bg-white rounded-xl border p-5">
        <h2 className="text-lg font-semibold mb-4">Leave Balances</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm">
                <th className="p-3">Employee</th>
                <th className="p-3">Annual Leave</th>
                <th className="p-3">Sick Leave</th>
                <th className="p-3">Casual Leave</th>
              </tr>
            </thead>

            <tbody>
              {leaveBalances.map((balance) => (
                <tr key={balance.id} className="border-b text-sm">
                  <td className="p-3 font-medium">{balance.employeeName}</td>
                  <td className="p-3">{balance.annual}</td>
                  <td className="p-3">{balance.sick}</td>
                  <td className="p-3">{balance.casual}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl border p-5">
        <h2 className="text-lg font-semibold mb-4">Leave Requests</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm">
                <th className="p-3">Employee</th>
                <th className="p-3">Leave Type</th>
                <th className="p-3">Start Date</th>
                <th className="p-3">End Date</th>
                <th className="p-3">Days</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr key={request.id} className="border-b text-sm">
                  <td className="p-3 font-medium">{request.employeeName}</td>
                  <td className="p-3">{request.leaveType}</td>
                  <td className="p-3">{request.startDate}</td>
                  <td className="p-3">{request.endDate}</td>
                  <td className="p-3">{request.days}</td>
                  <td className="p-3">
                    <StatusBadge status={request.status} />
                  </td>
                  <td className="p-3">
                    {request.status === "Pending" ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateStatus(request.id, "Approved")}
                          className="bg-green-100 text-green-700 px-3 py-1 rounded-md"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => updateStatus(request.id, "Rejected")}
                          className="bg-red-100 text-red-700 px-3 py-1 rounded-md"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-400">No action</span>
                    )}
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

export default LeaveManagement;
