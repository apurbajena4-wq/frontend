import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const StudentPieChart = ({ student, close }) => {
  const data = [
    { name: "Present", value: student.present || 0 },
    { name: "Absent", value: student.absent || 0 },
  ];

  const COLORS = ["#0A1F44", "#E63946"];

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl [400px]">
        <h2 className="text-xl font-bold text-[#0A1F44] mb-4">
          {student.userId?.name}
        </h2>

        <PieChart width={300} height={300}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>

        <button
          onClick={close}
          className="mt-4 w-full bg-[#0A1F44] text-white py-2 rounded-md"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default StudentPieChart;