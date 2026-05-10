import { PieChart, Pie, Cell } from "recharts";
import { getSubjectStats } from "../utils/AttendanceLogic.js";

const StudentSubjectPie = ({ subject, records }) => {
  const { total, percentage, needMore } =
    getSubjectStats(records);

  const getColor = () => {
    if (percentage >= 75) return "#22c55e"; // green
    if (percentage >= 40) return "#f97316"; // orange
    return "#ef4444"; // red
  };

  const ringColor = getColor();

  const data =
    total === 0
      ? [{ name: "No Data", value: 1 }]
      : [
          { name: "Present", value: percentage },
          { name: "Remaining", value: 100 - percentage },
        ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      {/* FLEX CONTAINER */}
      <div className="flex items-center justify-between">

        {/* LEFT SIDE CONTENT */}
        <div>
          <h3 className="font-bold text-lg">{subject}</h3>

          <p className="text-sm text-gray-500 mt-1">
            {percentage}% Attendance
          </p>

          {percentage < 75 && total > 0 && (
            <p className="text-sm text-orange-600 mt-2">
              Attend {needMore} more classes to reach 75%
            </p>
          )}

          {percentage >= 75 && (
            <p className="text-sm text-green-600 mt-2 font-semibold">
              ✅ Safe Attendance
            </p>
          )}

          {total === 0 && (
            <p className="text-sm text-gray-400 mt-2">
              No classes yet
            </p>
          )}
        </div>

        {/* RIGHT SIDE PIE CHART */}
        <PieChart width={150} height={150}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={65}
            dataKey="value"
          >
            <Cell fill={ringColor} />
            <Cell fill="#e5e7eb" />
          </Pie>

          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-lg font-bold fill-gray-700"
          >
            {percentage}%
          </text>
        </PieChart>

      </div>
    </div>
  );
};

export default StudentSubjectPie;