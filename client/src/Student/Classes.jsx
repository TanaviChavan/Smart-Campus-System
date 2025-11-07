import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export default function StudentClasses() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await axiosClient.get("/student/classes");
        setClasses(res.data.classes || []);
      } catch (e) {
        console.error("Classes error", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-semibold mb-4">My Classes</h1>
      <div className="space-y-3">
        {classes.length ? classes.map((c) => (
          <div key={c._id} className="border rounded p-3">
            <div className="font-medium">{c.name}</div>
            <div>Subject: {c.subject}</div>
            <div>Time: {c.time} • Room: {c.room || "-"}</div>
            <div>Status: {c.status || "-"}</div>
          </div>
        )) : <div className="text-gray-600">No classes assigned.</div>}
      </div>
    </div>
  );
}
