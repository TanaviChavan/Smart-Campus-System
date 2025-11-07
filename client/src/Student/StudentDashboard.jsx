import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import {
  FaUserGraduate,
  FaChartLine,
  FaCalendarAlt,
  FaClock,
  FaChalkboardTeacher,
  FaTrophy,
  FaSchool,
  FaUsers,
  FaArrowUp,
  FaArrowDown
} from "react-icons/fa";

export default function StudentDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await axiosClient.get("/student/dashboard");
        setData(res.data);
      } catch (e) {
        console.error("Dashboard error", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!data) return <ErrorState />;

  const { attendanceSummary, nextClass, upcomingClasses, topAttendance } = data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <FaUserGraduate className="text-blue-600" />
          Student Dashboard
        </h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's your academic overview.</p>
      </div>

      {/* Attendance Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          icon={<FaChartLine className="text-green-500" />}
          title="Attendance Percentage"
          value={`${attendanceSummary.percentage}%`}
          trend="up"
          trendValue="+2.5%"
          color="green"
        />
        <StatCard
          icon={<FaSchool className="text-blue-500" />}
          title="Classes Attended"
          value={attendanceSummary.classesAttended}
          subtitle="This month"
          color="blue"
        />
        <StatCard
          icon={<FaClock className="text-orange-500" />}
          title="Leaves Taken"
          value={attendanceSummary.leavesTaken}
          trend="down"
          trendValue="-1"
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Next Class Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FaCalendarAlt className="text-blue-600 text-xl" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Next Class</h2>
            </div>
            
            {nextClass ? (
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-800">{nextClass.subject}</h3>
                    <p className="text-gray-600 flex items-center gap-2 mt-1">
                      <FaChalkboardTeacher className="text-gray-400" />
                      {nextClass.name}
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-sm">
                      <span className="flex items-center gap-1 text-gray-500">
                        <FaSchool className="text-gray-400" />
                        Room: {nextClass.room || "TBA"}
                      </span>
                      <span className="flex items-center gap-1 text-gray-500">
                        <FaClock className="text-gray-400" />
                        {nextClass.time}
                      </span>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-blue-500 text-white rounded-full text-sm font-medium">
                    Upcoming
                  </div>
                </div>
                <button className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition-colors duration-200 flex items-center justify-center gap-2">
                  <FaClock />
                  Set Reminder
                </button>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FaCalendarAlt className="text-4xl mx-auto mb-3 text-gray-300" />
                <p>No upcoming classes</p>
                <p className="text-sm">Enjoy your free time!</p>
              </div>
            )}
          </div>

          {/* Upcoming Classes */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <FaClock className="text-purple-600 text-xl" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Upcoming Classes</h2>
            </div>
            
            <div className="space-y-3">
              {upcomingClasses?.length ? upcomingClasses.map((c) => (
                <div key={c._id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors duration-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold">
                    {c.subject.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{c.subject}</h4>
                    <p className="text-sm text-gray-600">{c.name}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                      <span>Room {c.room || "TBA"}</span>
                      <span>•</span>
                      <span>{c.time}</span>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-6 text-gray-500">
                  <FaClock className="text-3xl mx-auto mb-2 text-gray-300" />
                  <p>No classes scheduled</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Top Attendance Leaderboard */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <FaTrophy className="text-yellow-600 text-xl" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Attendance Leaders</h2>
            </div>
            
            <div className="space-y-3">
              {topAttendance?.map((student, index) => (
                <div key={index} className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200 ${
                  index === 0 ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200' : 'hover:bg-gray-50'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    index === 0 ? 'bg-yellow-500' : 
                    index === 1 ? 'bg-gray-400' : 
                    index === 2 ? 'bg-orange-500' : 'bg-blue-500'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">{student.name}</h4>
                    <p className="text-sm text-gray-600">{student.percent || 0}% attendance</p>
                  </div>
                  {index === 0 && (
                    <FaTrophy className="text-yellow-500 text-xl" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
            <h3 className="text-xl font-semibold mb-4">Performance Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{attendanceSummary.percentage}%</div>
                <div className="text-blue-100 text-sm">Current Attendance</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {attendanceSummary.classesAttended}
                </div>
                <div className="text-blue-100 text-sm">Present Days</div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-blue-400">
              <div className="flex justify-between text-sm">
                <span>Target: 75%</span>
                <span className={`font-semibold ${
                  attendanceSummary.percentage >= 75 ? 'text-green-300' : 'text-yellow-300'
                }`}>
                  {attendanceSummary.percentage >= 75 ? 'Goal Achieved! 🎉' : 'Keep Going!'}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-200 flex flex-col items-center justify-center gap-2 hover:bg-gray-50">
              <FaUsers className="text-green-500 text-xl" />
              <span className="font-medium text-gray-700">View Classes</span>
            </button>
            <button className="p-4 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-200 flex flex-col items-center justify-center gap-2 hover:bg-gray-50">
              <FaChartLine className="text-blue-500 text-xl" />
              <span className="font-medium text-gray-700">Reports</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Stat Card Component
function StatCard({ icon, title, value, subtitle, trend, trendValue, color }) {
  const colorClasses = {
    green: 'from-green-500 to-emerald-500',
    blue: 'from-blue-500 to-cyan-500',
    orange: 'from-orange-500 to-red-500',
    purple: 'from-purple-500 to-pink-500'
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl bg-gradient-to-r ${colorClasses[color] || colorClasses.blue}`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-sm font-medium ${
            trend === 'up' ? 'text-green-600' : 'text-red-600'
          }`}>
            {trend === 'up' ? <FaArrowUp /> : <FaArrowDown />}
            {trendValue}
          </div>
        )}
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-1">{value}</h3>
      <p className="text-gray-600 font-medium">{title}</p>
      {subtitle && (
        <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
      )}
    </div>
  );
}

// Loading Spinner Component
function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600 text-lg">Loading your dashboard...</p>
      </div>
    </div>
  );
}

// Error State Component
function ErrorState() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto p-6">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FaChartLine className="text-red-500 text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Failed to Load Dashboard</h2>
        <p className="text-gray-600 mb-6">
          We couldn't load your dashboard data. Please check your connection and try again.
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}