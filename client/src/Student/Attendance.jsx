import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export default function StudentAttendance() {
  const [months, setMonths] = useState([]);
  const [selected, setSelected] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  // load months
  useEffect(() => {
    (async () => {
      try {
        const res = await axiosClient.get("/student/attendance/months");
        setMonths(res.data.availableMonths || []);
      } catch (e) {
        console.error("months error", e);
      }
    })();
  }, []);

  // load records on month change
  useEffect(() => {
    if (!selected) return;
    (async () => {
      setLoading(true);
      try {
        const res = await axiosClient.get(`/student/attendance?month=${encodeURIComponent(selected)}`);
        setRecords(res.data || []);
      } catch (e) {
        console.error("attendance error", e);
      } finally {
        setLoading(false);
      }
    })();
  }, [selected]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-semibold mb-4">Attendance</h1>

      <div className="mb-4">
        <label className="text-sm mr-2">Select Month:</label>
        <select
          className="border rounded px-3 py-2"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          <option value="">-- Choose --</option>
          {months.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : records.length ? (
        <div className="overflow-auto border rounded">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-2">Date</th>
                <th className="p-2">Subject</th>
                <th className="p-2">Total</th>
                <th className="p-2">Attended</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r._id} className="border-t">
                  <td className="p-2">{new Date(r.date).toLocaleDateString()}</td>
                  <td className="p-2">{r.subject}</td>
                  <td className="p-2">{r.totalLectures}</td>
                  <td className="p-2">{r.attendedLectures}</td>
                  <td className="p-2">
                    <span className={`px-2 py-1 rounded text-white text-xs ${
                      r.status === 'Present' ? 'bg-green-500' : 'bg-red-500'
                    }`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : selected ? (
        <div className="text-gray-600">No records for {selected}.</div>
      ) : null}
    </div>
  );
}
