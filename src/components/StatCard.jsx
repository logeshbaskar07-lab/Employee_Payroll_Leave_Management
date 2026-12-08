
function StatCard({ title, value, change, icon: Icon }) {
  return (
    <div className="bg-white p-5 rounded-xl border shadow-sm">
      <div className="flex justify-between items-center">
        <p className="text-gray-500 text-sm">{title}</p>

        {Icon && <Icon className="text-emerald-700" />}
      </div>

      <h2 className="text-2xl font-bold mt-4">
        {value}
      </h2>

      <p className="text-emerald-600 text-sm mt-2">
        {change}
      </p>
    </div>
  );
}

export default StatCard;
