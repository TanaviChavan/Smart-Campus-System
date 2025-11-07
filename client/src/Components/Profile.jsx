import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", avatar: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axiosClient.get("/profile").then((res) => {
      const data = res.data || {};
      setUser(data);
      setForm({
        name: data.name || "",
        email: data.email || "",
        avatar: data.avatar || ""
      });
    });
  }, []);

  const save = async () => {
    setMsg("");
    try {
      const res = await axiosClient.put("/profile", form);
      setUser(res.data);
      setEdit(false);
      setMsg("Profile updated");
      const stored = localStorage.getItem("user");
      if (stored) {
        const u = JSON.parse(stored);
        u.name = res.data.name;
        u.email = res.data.email;
        u.avatar = res.data.avatar || "";
        localStorage.setItem("user", JSON.stringify(u));
      } else {
        localStorage.setItem("user", JSON.stringify(res.data));
      }
    } catch (e) {
      setMsg(e?.response?.data?.message || "Update failed");
    }
  };

  if (!user) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      {msg && <div className="mb-3 text-sm text-green-700">{msg}</div>}
      {!edit ? (
        <>
          <div className="space-y-2">
            <div><b>Name:</b> {user.name}</div>
            <div><b>Email:</b> {user.email}</div>
            <div><b>Role:</b> {user.role}</div>
          </div>
          <button onClick={() => setEdit(true)} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
            Edit Profile
          </button>
        </>
      ) : (
        <>
          <div className="mb-3">
            <label className="block text-sm mb-1">Name</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="mb-3">
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              className="w-full border rounded px-3 py-2"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm mb-1">Avatar URL (optional)</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={form.avatar}
              onChange={(e) => setForm({ ...form, avatar: e.target.value })}
            />
          </div>
          <button onClick={save} className="px-4 py-2 bg-green-600 text-white rounded">Save</button>
          <button onClick={() => setEdit(false)} className="ml-2 px-4 py-2 bg-gray-300 rounded">Cancel</button>
        </>
      )}
    </div>
  );
}
