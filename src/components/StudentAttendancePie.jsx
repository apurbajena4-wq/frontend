import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { getAttendanceStatus } from "../utils/AttendanceLogic.js";

const COLORS = ["#4caf50", "#f44336"];

const StudentAttendancePie = ({ present, total }) => {
  const absent = total - present;
  const { percentage, needMore, isLow } =
    getAttendanceStatus(present, total);

  const data = [
    { name: "Present", value: present },
    { name: "Absent", value: absent },
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <PieChart width={220} height={200}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={70}
          dataKey="value"
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>

      <h4>{percentage}% Attendance</h4>

      {isLow && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          ⚠ Attendance below 75% <br />
          Attend next <b>{needMore}</b> classes to reach 75%
        </p>
      )}
    </div>
  );
};

export default StudentAttendancePie;