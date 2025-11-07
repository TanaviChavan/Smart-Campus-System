import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export default function Setting() {
  const [form, setForm] = useState({ name: "", email: "", avatar: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosClient.get("/profile");
        setForm({
          name: res.data?.name || "",
          email: res.data?.email || "",
          avatar: res.data?.avatar || "",
        });
      } catch (e) {
        console.error(e);
        alert("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.put("/profile", form);
      alert("Profile updated");
    } catch (e) {
      console.error(e);
      alert("Update failed");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-xl">
      <h1 className="text-xl font-semibold mb-4">Profile Settings</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        {["name", "email", "avatar"].map((k) => (
          <div key={k} className="space-y-1">
            <label className="text-sm capitalize">{k}</label>
            <input
              className="w-full border rounded-lg p-2"
              value={form[k]}
              onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              placeholder={k}
              type={k === "email" ? "email" : "text"}
            />
          </div>
        ))}
        <button className="px-4 py-2 rounded-lg bg-black text-white">Save</button>
      </form>
    </div>
  );
}
