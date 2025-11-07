import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export default function StudentNotifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await axiosClient.get("/notifications");
        setItems(res.data.notifications || []);
      } catch (e) {
        console.error("notifications error", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-4 space-y-3">
      <h1 className="text-2xl font-semibold">Notifications</h1>
      {items.length ? items.map((n) => (
        <div key={n._id} className="border rounded p-3">
          <div className="font-medium">{n.title}</div>
          <div className="text-gray-700">{n.message}</div>
          <div className="text-xs text-gray-500 mt-1">{n.time}</div>
        </div>
      )) : <div className="text-gray-600">No notifications.</div>}
    </div>
  );
}
