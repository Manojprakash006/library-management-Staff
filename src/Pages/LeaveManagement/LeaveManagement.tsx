import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Send, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useSelector, useDispatch } from 'react-redux';
import { store } from '../../store/store';
import { fetchMyProfile } from '../../store/features/myProfile/myProfileThunks';
import httpClient from '../../api/httpClient';

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

const LeaveManagement = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { profile } = useSelector((state: RootState) => state.myProfile);
  const [leaves, setLeaves] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showApplyModal, setShowApplyModal] = useState(false);
  
  const [formData, setFormData] = useState({
    leaveType: 'Casual Leave',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    reason: '',
    permissionHours: 2,
    permissionTime: '10:00 AM',
    fromTime: '10:00',
    toTime: '12:00'
  });
  
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDayOfMonth = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  
  const calendarDays = Array.from({ length: 42 }, (_, i) => {
    const day = i - firstDayOfMonth + 1;
    if (day > 0 && day <= daysInMonth) {
      const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayLeaves = leaves.filter(l => l.startDate.startsWith(dateStr));
      const dayAttendance = attendance.find(a => a.date === dateStr);
      return { day, dateStr, leaves: dayLeaves, attendance: dayAttendance };
    }
    return null;
  });

  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));

  const fetchMyLeaves = async () => {
    const staffId = profile?._id || user?.id || user?._id;
    if (!staffId) return;
    setIsLoading(true);
    try {
      const response = await httpClient.get(`/library/members/leave-management/staff/${staffId}`);
      const data = response.data;
      setLeaves(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch leaves:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMyAttendance = async () => {
    const staffId = profile?._id || user?.id || user?._id;
    if (!staffId) return;
    try {
      const response = await httpClient.get(`/library/members/attendance/staff/${staffId}`);
      setAttendance(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Failed to fetch attendance:", error);
    }
  };

  useEffect(() => {
    dispatch(fetchMyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (user || profile) {
      fetchMyLeaves();
      fetchMyAttendance();
    }
  }, [user, profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const staffId = profile?._id || user?.id || user?._id;
    if (!staffId) {
      toast.error("User session expired");
      return;
    }
    try {
      const payload: any = { ...formData, staffId: staffId };
      if (formData.leaveType !== 'Personal Permission') {
        delete payload.permissionHours;
        delete payload.permissionTime;
        delete payload.fromTime;
        delete payload.toTime;
      }
      const response = await httpClient.post(`/library/members/leave-management/apply`, payload);

      if (response.status === 200 || response.status === 201) {
        toast.success("Leave application submitted!");
        setShowApplyModal(false);
        fetchMyLeaves();
      } else {
        toast.error("Failed to apply");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Network error");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Leave & Permission</h1>
          <p className="text-gray-500">Manage your time off and work permissions</p>
        </div>
        <button 
          onClick={() => setShowApplyModal(true)}
          className="bg-purple-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-purple-700 transition-all shadow-lg shadow-purple-100"
        >
          <Send className="w-4 h-4" />
          Apply New
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-gray-700 flex items-center gap-2">
            <Clock className="w-5 h-5 text-purple-600" />
            Application History
          </h3>

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="px-6 py-4 text-left">Type</th>
                  <th className="px-6 py-4 text-left">Duration</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-left">Admin Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {isLoading ? (
                  <tr><td colSpan={4} className="py-10 text-center text-gray-400">Loading history...</td></tr>
                ) : leaves.length === 0 ? (
                  <tr><td colSpan={4} className="py-10 text-center text-gray-400">No applications yet</td></tr>
                ) : (
                  leaves.map((leave) => (
                    <tr key={leave._id} className="hover:bg-gray-50/50">
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-800">{leave.leaveType}</p>
                        <p className="text-[10px] text-gray-400 italic">Applied on {new Date(leave.createdAt).toLocaleDateString()}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {leave.leaveType === 'Personal Permission' ? (
                          <div className="flex flex-col">
                            <span>{new Date(leave.startDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</span>
                            <span className="text-[10px] text-purple-600 font-medium">{leave.fromTime} - {leave.toTime}</span>
                          </div>
                        ) : (
                          <>
                            {new Date(leave.startDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                            {leave.startDate !== leave.endDate && ` - ${new Date(leave.endDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}`}
                          </>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          leave.status === 'Approved' ? 'bg-green-100 text-green-700' :
                          leave.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {leave.status === 'Pending' ? <Clock className="w-3 h-3" /> :
                           leave.status === 'Approved' ? <CheckCircle className="w-3 h-3" /> :
                           <XCircle className="w-3 h-3" />}
                          {leave.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-400 italic text-xs">
                        {leave.adminRemarks || 'Waiting for review...'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-700 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-600" />
                Attendance Calendar
              </h3>
              <div className="flex gap-2">
                <button onClick={prevMonth} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-400">&lt;</button>
                <span className="text-sm font-bold text-gray-600 min-w-[100px] text-center">
                  {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </span>
                <button onClick={nextMonth} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-400">&gt;</button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-[10px] font-bold text-gray-400 uppercase text-center mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((dayObj, i) => (
                <div 
                  key={i} 
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center relative transition-all cursor-default
                    ${!dayObj ? 'bg-transparent' : 'bg-gray-50/50 hover:bg-gray-100'}
                    ${dayObj?.leaves.length || dayObj?.attendance ? 'ring-1 ring-purple-100' : ''}
                  `}
                >
                  {dayObj && (
                    <>
                      <span className={`text-[10px] ${dayObj.leaves.length || dayObj.attendance ? 'font-bold text-purple-600' : 'text-gray-500'}`}>
                        {dayObj.day}
                      </span>
                      <div className="flex gap-0.5 mt-0.5">
                        {dayObj.leaves.length > 0 && (
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            dayObj.leaves[0].status === 'Approved' ? 'bg-purple-500' :
                            dayObj.leaves[0].status === 'Rejected' ? 'bg-red-400' :
                            'bg-orange-400 animate-pulse'
                          }`} title={dayObj.leaves[0].leaveType} />
                        )}
                        {dayObj.attendance && (
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            dayObj.attendance.status === 'Present' ? 'bg-green-500' :
                            dayObj.attendance.status === 'Absent' ? 'bg-red-500' :
                            dayObj.attendance.status === 'Half-day' ? 'bg-yellow-500' :
                            'bg-blue-500'
                          }`} title={dayObj.attendance.status} />
                        )}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
            
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 pt-4 border-t border-gray-50">
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400">
                <div className="w-2 h-2 rounded-full bg-green-500" /> Present
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400">
                <div className="w-2 h-2 rounded-full bg-red-500" /> Absent
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400">
                <div className="w-2 h-2 rounded-full bg-purple-500" /> Permission
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400">
                <div className="w-2 h-2 rounded-full bg-orange-400" /> Pending
              </div>
            </div>
          </div>

          <h3 className="font-bold text-gray-700 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-500" />
            Quick Guidelines
          </h3>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 text-sm text-gray-600">
            <p>• Apply for sick leave at least 2 hours before your shift.</p>
            <p>• Personal permissions should be requested 24 hours in advance.</p>
            <p>• Casual leaves require 3 days prior notice.</p>
            <div className="p-4 bg-purple-50 rounded-xl border border-purple-100 text-purple-700 text-xs leading-relaxed">
              <strong>Note:</strong> Emergency leaves can be applied directly, but please contact the head librarian immediately.
            </div>
          </div>
        </div>
      </div>

      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 bg-purple-600 text-white">
              <h2 className="text-xl font-bold">Apply for Leave</h2>
              <p className="text-purple-100 text-xs">Fill in your request details</p>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Leave Type</label>
                <select 
                  className="w-full mt-1 border border-gray-200 rounded-xl p-3 text-sm focus:border-purple-500 outline-none"
                  value={formData.leaveType}
                  onChange={e => setFormData({...formData, leaveType: e.target.value})}
                >
                  <option>Sick Leave</option>
                  <option>Casual Leave</option>
                  <option>Personal Permission</option>
                  <option>Emergency</option>
                </select>
              </div>

              {formData.leaveType === 'Personal Permission' && (
                <div className="grid grid-cols-2 gap-4 bg-purple-50 p-4 rounded-2xl border border-purple-100">
                  <div>
                    <label className="text-[10px] font-bold text-purple-600 uppercase">From Time</label>
                    <input 
                      type="time"
                      className="w-full mt-1 border border-purple-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 ring-purple-200"
                      value={formData.fromTime}
                      onChange={e => setFormData({...formData, fromTime: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-purple-600 uppercase">To Time</label>
                    <input 
                      type="time"
                      className="w-full mt-1 border border-purple-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 ring-purple-200"
                      value={formData.toTime}
                      onChange={e => setFormData({...formData, toTime: e.target.value})}
                    />
                  </div>
                  <div className="col-span-2">
                    <p className="text-[10px] text-purple-500 italic mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Select the duration for your personal permission
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">{formData.leaveType === 'Personal Permission' ? 'Date' : 'Start Date'}</label>
                  <input 
                    type="date"
                    className="w-full mt-1 border border-gray-200 rounded-xl p-3 text-sm outline-none"
                    value={formData.startDate}
                    onChange={e => setFormData({...formData, startDate: e.target.value, endDate: formData.leaveType === 'Personal Permission' ? e.target.value : formData.endDate})}
                  />
                </div>
                {formData.leaveType !== 'Personal Permission' && (
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">End Date</label>
                    <input 
                      type="date"
                      className="w-full mt-1 border border-gray-200 rounded-xl p-3 text-sm outline-none"
                      value={formData.endDate}
                      onChange={e => setFormData({...formData, endDate: e.target.value})}
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Reason</label>
                <textarea 
                  className="w-full mt-1 border border-gray-200 rounded-xl p-3 text-sm outline-none h-24 resize-none"
                  placeholder="Explain your reason..."
                  value={formData.reason}
                  onChange={e => setFormData({...formData, reason: e.target.value})}
                  required
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-xl text-sm font-bold hover:bg-purple-700 shadow-lg shadow-purple-100"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveManagement;
