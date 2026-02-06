export default function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-xs text-gray-400 mt-1">Just updated</p>
      </div>
      <div className="w-12 h-12 bg-blue-500 rounded-lg"></div>
    </div>
  );
}
