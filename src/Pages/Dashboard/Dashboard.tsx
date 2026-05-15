import React, { useState, useEffect, useRef, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { COLORS, FONT } from "../../constant/Constant";
import BookDetails from "../../Components/dashbord/Bookdetail";
import Rackbook from "../../Components/dashbord/Rackbook";
import { fetchStatCards, fetchRecentActivities, fetchBooksAddedTodayList } from "../../store/features/dashboard/dashboardThunks";
import { fetchRackDistribution } from "../../store/features/rackDistribution/rackDistributionThunks";
import { fetchRackByNumber } from "../../store/features/racks/racksThunks";
import { fetchMyActivityLogs } from "../../store/features/activityLogs/activityLogsThunks";
import { store } from "../../store/store";

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;
import rackIcon from "../../assets/dashbordicon/RackIcon.png";
import { fetchMyProfile } from "../../store/features/myProfile/myProfileThunks";
import httpClient from "../../api/httpClient";
import toast from "react-hot-toast";
import { CheckCircle, Clock, Coffee, Utensils } from "lucide-react";

const Dashboard: React.FC = () => {
  const [openBookDetails, setOpenBookDetails] = useState(false);
  const [showRack, setShowRack] = useState(false);
  const [selectedRackNumber, setSelectedRackNumber] = useState<string>("");
  const [selectedBook, setSelectedBook] = useState<any>(null);

  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { profile } = useSelector((state: RootState) => state.myProfile);
  const {
    totalBooks,
    availableBooks,
    issuedBooks,
    damagedBooks,
    lostBooks,
    todayBookAdded,
    booksAddedToday,
    isLoading
  } = useSelector((state: RootState) => state.dashboard);

  const {
    rackDistribution,
    isLoading: isRackDistributionLoading
  } = useSelector((state: RootState) => state.rackDistribution);

  const {
    recentActivities: myRecentActivities,
    isLoading: isActivityLogsLoading
  } = useSelector((state: RootState) => state.activityLogs);

  const hasFetchedRef = useRef(false);
  const [attendanceStatus, setAttendanceStatus] = useState<'checked-in' | 'checked-out' | 'on-break' | 'none'>('none');
  const [attendanceLoading, setAttendanceLoading] = useState(false);
  const [todayRecord, setTodayRecord] = useState<any>(null);

  const fetchMyAttendance = async () => {
    const staffId = profile?._id || user?.id || user?._id;
    if (!staffId) return;
    try {
      const response = await httpClient.get(`/library/members/attendance/staff/${staffId}`);
      const data = response.data;
      const today = new Date().toISOString().split('T')[0];
      const record = Array.isArray(data) ? data.find((r: any) => r.date === today) : null;
      
      setTodayRecord(record);
      if (record) {
        if (record.checkOutTime) {
          setAttendanceStatus('checked-out');
        } else {
          const activeBreak = record.breaks?.find((b: any) => !b.endTime);
          if (activeBreak) {
            setAttendanceStatus('on-break');
          } else {
            setAttendanceStatus('checked-in');
          }
        }
      } else {
        setAttendanceStatus('none');
      }
    } catch (error) {
      console.error("Failed to fetch attendance:", error);
    }
  };

  useEffect(() => {
    if (user || profile) {
      fetchMyAttendance();
    }
  }, [user, profile]);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      dispatch(fetchStatCards());
      dispatch(fetchBooksAddedTodayList());
      dispatch(fetchRecentActivities());
      dispatch(fetchRackDistribution());
      dispatch(fetchMyActivityLogs());
      dispatch(fetchMyProfile());
      hasFetchedRef.current = true;
    }
  }, [dispatch]);

  useEffect(() => {
    if (showRack || openBookDetails) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showRack, openBookDetails]);


  const memoizedActivities = useMemo(() =>
    myRecentActivities.slice(0, 4),
    [myRecentActivities]);

  const handleAttendanceAction = async (action: 'check-in' | 'check-out' | 'break-start' | 'break-end', type?: string) => {
    const staffId = profile?._id || user?.id || user?._id;
    if (!staffId) {
      toast.error("User information missing");
      return;
    }
    setAttendanceLoading(true);
    try {
      const payload = type ? { type } : {};
      const response = await httpClient.post(`/library/members/attendance/${action}/${staffId}`, payload);
      
      if (response.status === 200 || response.status === 201) {
        const actionLabels: any = {
          'check-in': 'checked in',
          'check-out': 'checked out',
          'break-start': `started ${type || 'break'}`,
          'break-end': 'returned from break'
        };
        toast.success(`Successfully ${actionLabels[action]}`);
        fetchMyAttendance();
      } else {
        toast.error(`Failed to ${action}`);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Network error");
    } finally {
      setAttendanceLoading(false);
    }
  };

  const formatDuration = (minutes: number) => {
    if (!minutes) return '0m';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen" style={{ fontFamily: FONT.f1 }}>
      
      {/* Attendance Control Card */}
      <div className="mb-6 bg-white p-6 rounded-2xl border border-purple-100 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-purple-50 flex items-center justify-center border border-purple-100">
              <img src="src/assets/activity/Container (1).png" className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Good Day, {profile?.fullName || user?.fullName || 'Staff'}!</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className={`h-2 w-2 rounded-full ${attendanceStatus === 'checked-in' ? 'bg-green-500 animate-pulse' : attendanceStatus === 'on-break' ? 'bg-orange-500' : 'bg-gray-300'}`}></span>
                <p className="text-sm font-medium text-gray-500">
                  {attendanceStatus === 'checked-in' ? 'Currently Working' : 
                   attendanceStatus === 'on-break' ? (todayRecord?.breaks?.find((b: any) => !b.endTime)?.breakType === 'Tea' ? 'Currently on Break' : 'Currently on Lunch') :
                   attendanceStatus === 'checked-out' ? 'Shift Completed' : 
                   'Not Clocked In'}
                </p>
                {todayRecord && (
                   <span className="text-xs text-gray-400 font-normal">
                     • {todayRecord.status === 'Late' ? 'Late Arrival' : 'On Time'}
                   </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {attendanceStatus === 'none' && (
              <button
                onClick={() => handleAttendanceAction('check-in')}
                disabled={attendanceLoading}
                className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-purple-100 transition-all active:scale-95 disabled:opacity-50"
              >
                {attendanceLoading ? '...' : 'Clock In Now'}
              </button>
            )}

            {attendanceStatus === 'checked-in' && (
              <>
                {!todayRecord?.breaks?.some((b: any) => b.breakType === 'Tea') && (
                  <button
                    onClick={() => handleAttendanceAction('break-start', 'Tea')}
                    disabled={attendanceLoading}
                    className="px-5 py-3 bg-orange-50 text-orange-700 hover:bg-orange-100 rounded-xl text-xs font-bold border border-orange-200 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
                  >
                    <Coffee className="w-4 h-4" />
                    Break In
                  </button>
                )}
                {!todayRecord?.breaks?.some((b: any) => b.breakType === 'Lunch') && (
                  <button
                    onClick={() => handleAttendanceAction('break-start', 'Lunch')}
                    disabled={attendanceLoading}
                    className="px-5 py-3 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl text-xs font-bold border border-blue-200 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
                  >
                    <Utensils className="w-4 h-4" />
                    Lunch In
                  </button>
                )}
                <button
                  onClick={() => handleAttendanceAction('check-out')}
                  disabled={attendanceLoading}
                  className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-red-100 transition-all active:scale-95 disabled:opacity-50"
                >
                  Clock Out
                </button>
              </>
            )}

            {attendanceStatus === 'on-break' && (
              <button
                onClick={() => handleAttendanceAction('break-end')}
                disabled={attendanceLoading}
                className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-green-100 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
              >
                {todayRecord?.breaks?.find((b: any) => !b.endTime)?.breakType === 'Lunch' ? (
                  <>
                    <Utensils className="w-4 h-4" />
                    Lunch Out
                  </>
                ) : (
                  <>
                    <Coffee className="w-4 h-4" />
                    Break Out
                  </>
                )}
              </button>
            )}

            {attendanceStatus === 'checked-out' && (
              <div className="bg-green-50 text-green-700 px-6 py-3 rounded-xl text-sm font-bold border border-green-100 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Shift Completed
              </div>
            )}
          </div>
        </div>

        {todayRecord && (
          <div className="mt-6 pt-6 border-t border-gray-50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Check In Time</span>
              <span className="text-sm font-bold text-gray-700">{todayRecord.checkInTime ? new Date(todayRecord.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Break Duration</span>
              <span className="text-sm font-bold text-orange-600">{formatDuration(todayRecord.breakDuration)}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Work Duration</span>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-purple-700">{formatDuration(todayRecord.workDuration)}</span>
                <div className="flex-1 max-w-[100px] h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 transition-all duration-1000" 
                    style={{ width: `${Math.min(100, (todayRecord.workDuration / 480) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Shift Hours</span>
              <span className="text-sm font-bold text-gray-500">
                {(profile?.shift as any)?.startTime || '09:00 AM'} - {(profile?.shift as any)?.endTime || '06:00 PM'}
              </span>
            </div>
          </div>
        )}
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div className="text-white p-5 rounded-xl shadow flex justify-between items-center"
          style={{ background: `linear-gradient(90deg, ${COLORS.Dashboard.primary} 0%, ${COLORS.Dashboard.secondry} 100%)` }}>
          <div>
            <h3 className="text-sm">Total Books</h3>
            <h1 className="text-3xl font-bold mt-2">{totalBooks}</h1>
            <p className="text-xs mt-2">In Library Collection</p>
          </div>
          <div>
            <img src="src/assets/dashbordicon/Container (1).png" className="w-12 h-12" />
          </div>
        </div>

        <div className="text-white p-5 rounded-xl shadow flex justify-between items-center"
          style={{ background: `linear-gradient(90deg, ${COLORS.Dcard2.primary} 0%, ${COLORS.Dcard2.secondry} 100%)` }}>
          <div>
            <h3 className="text-sm">Available Books</h3>
            <h1 className="text-3xl font-bold mt-2">{isLoading ? "..." : availableBooks}</h1>
            <p className="text-xs mt-2">Ready for Circulation</p>
          </div>
          <div>
            <img src="src/assets/dashbordicon/Container (2).png" className="w-12 h-12" />
          </div>
        </div>

        <div className="text-white p-5 rounded-xl shadow flex justify-between items-center"
          style={{ background: `linear-gradient(90deg, ${COLORS.Dcard3.primary} 0%, ${COLORS.Dcard3.secondry} 100%)` }}>
          <div>
            <h3 className="text-sm">Issued Books</h3>
            <h1 className="text-3xl font-bold mt-2">{isLoading ? "..." : issuedBooks}</h1>
            <p className="text-xs mt-2">Currently Borrowed</p>
          </div>
          <div>
            <img src="src/assets/dashbordicon/Container (3).png" className="w-12 h-12" />
          </div>
        </div>

      
        <div className="text-white p-5 rounded-xl shadow flex justify-between items-center"
          style={{ background: `linear-gradient(90deg, ${COLORS.Dashboard.primary} 0%, ${COLORS.Dashboard.secondry} 100%)` }}>
          <div>
            <h3 className="text-sm">Damaged Books</h3>
            <h1 className="text-3xl font-bold mt-2">{isLoading ? "..." : damagedBooks}</h1>
            <p className="text-xs mt-2">Copies Needing Repair</p>
          </div>
          <div>
            <img src="src/assets/dashbordicon/Container (1).png" className="w-12 h-12" style={{ filter: 'hue-rotate(180deg)' }} />
          </div>
        </div>

        <div className="text-white p-5 rounded-xl shadow flex justify-between items-center"
          style={{ background: `linear-gradient(90deg, ${COLORS.Dcard3.primary} 0%, ${COLORS.Dcard3.secondry} 100%)` }}>
          <div>
            <h3 className="text-sm">Lost Books</h3>
            <h1 className="text-3xl font-bold mt-2">{isLoading ? "..." : lostBooks}</h1>
            <p className="text-xs mt-2">Missing Copies</p>
          </div>
          <div>
            <img src="src/assets/dashbordicon/Container (3).png" className="w-12 h-12" style={{ filter: 'hue-rotate(280deg)' }} />
          </div>
        </div>

        <div className="text-white p-5 rounded-xl shadow flex justify-between items-center"
          style={{ background: `linear-gradient(90deg, ${COLORS.cDcard4.primary} 0%, ${COLORS.cDcard4.secondry} 100%)` }}>
          <div>
            <h3 className="text-sm">Books Added Today</h3>
            <h1 className="text-3xl font-bold mt-2">{isLoading ? "..." : todayBookAdded}</h1>
            <p className="text-xs mt-2">New Arrivals</p>
          </div>
          <div>
            <img src="src/assets/dashbordicon/Container (4).png" className="w-12 h-12" />
          </div>
        </div>

      </div>
      <div
        className="mt-6"
        style={{ background: COLORS.books.b1 }}
      >
      
        <div
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center rounded-t-2xl p-3 sm:p-4 border border-gray-300 gap-3"
          style={{
            background: `linear-gradient(90deg, ${COLORS.books.b1} 0%, ${COLORS.books.b2} 100%)`,
          }}
        >
          <div className="flex items-center gap-3">
            <img src="src/assets/book/Container (1).png" className="w-10 h-10 sm:w-12 sm:h-12" />
            <div>
              <h2 className="font-semibold text-base sm:text-lg">Books Added Today</h2>
              <p className="text-xs sm:text-sm text-gray-500">{isLoading ? "..." : `${booksAddedToday.length} book(s) added today`}</p>
            </div>
          </div>
          <button
            className="text-white px-3 py-1 rounded text-xs sm:text-sm"
            style={{
              background: `linear-gradient(90deg, ${COLORS.Dashboard.primary} 0%, ${COLORS.Dashboard.secondry} 100%)`,
            }}
          >
            New Arrivals
          </button>
        </div>

        {/* List */}
        <div
          className="space-y-4 max-h-65 custom-scrollbar overflow-y-auto p-4 rounded-b-2xl bg-[#FFFFFF]"
        >
          {isLoading ? (
            <div className="text-center py-4">Loading...</div>
          ) : booksAddedToday.length === 0 ? (
            <div className="text-center py-4 text-gray-500">No books added today</div>
          ) : (
            booksAddedToday.map((book: any, index: number) => (
              <div
                key={book._id || index}
                className="border bg-[linear-gradient(90deg,#EEF2FF_0%,#FAF5FF_50%,#FDF2F8_100%)] border-gray-300 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white"
              >
                <div className="flex gap-3">
                  <img
                    src="src/assets/book/Container (2).png"
                    className="w-8 h-8 sm:w-9 sm:h-9"
                  />
                  <div>
                    <h3 className="font-semibold text-sm sm:text-base">
                      {book.title || "Unknown Title"}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500">
                      by {book.author || "Unknown Author"}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2 text-[10px] sm:text-xs">
                      <span className="border px-2 py-1 border-gray-300 text-gray-500 flex gap-1 rounded-2xl">
                        <img src={rackIcon} className="w-4 h-4" alt="Rack Loaction Icon" />
                        Rack {book.rackNumber || "N/A"} / Shelf{" "}
                        {book.shelfNumber || "N/A"}
                      </span>
                      <span className="px-2 py-1 border border-gray-300 rounded-lg">
                        {book.category || "Uncategorized"}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedBook(book);
                    setOpenBookDetails(true);
                  }}
                  className="border border-gray-300 px-3 py-1 rounded"
                >
                  <img
                    src="src/assets/book/Icon (1).png"
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">

        <div className="border border-gray-200 rounded-xl bg-white h-105 flex flex-col">

          <div
            className="rounded-xl flex border border-gray-200 p-4 shadow gap-2 mb-2"
            style={{ background: `linear-gradient(90deg, ${COLORS.books.b3} 100%, ${COLORS.books.b1} 80%)` }}
          >
            <img src="src/assets/activity/Container (1).png" className="w-10 h-10" />
            <div>
              <h2 className="font-bold">My Recent Activities</h2>
              <p className="text-sm text-gray-500">Your last {myRecentActivities.length} actions</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar px-4 py-3 space-y-4 mb-4 min-h-0">
            {isActivityLogsLoading ? (
              <div className="text-center py-4">Loading...</div>
            ) : memoizedActivities.length === 0 ? (
              <div className="text-center py-4 text-gray-500">No recent activities</div>
            ) : (
              memoizedActivities.map((activity: any, index: number) => (
                <div
                  key={activity._id || index}
                  className="border border-gray-300 rounded-xl p-5 flex gap-3"
                  style={{ background: `linear-gradient(90deg, ${COLORS.books.b3} 100%, ${COLORS.books.b1} 80%)` }}
                >
                  <img src="src/assets/activity/Container (2).png" className="w-8 h-8" />
                  <div>
                    <h3 className="font-semibold text-sm">
                      {activity.description || activity.action || "Activity"}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {activity.date ? new Date(activity.date).toLocaleString() : "Unknown date"}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-xl bg-white shadow h-105 flex flex-col">

          <div className="flex p-4 gap-2" style={{ background: COLORS.books.b1 }}>
            <img src="src/assets/racks/Container (1).png" className="w-10 h-10" />
            <div>
              <h2 className="font-semibold">Rack Distribution</h2>
              <p className="text-sm text-gray-500">
                {isRackDistributionLoading ? "Loading..." : `${rackDistribution.length} rack(s) available`}
              </p>
            </div>
          </div>

          <div className="flex-1 mb-4 overflow-y-auto custom-scrollbar p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 min-h-0">
            {isRackDistributionLoading ? (
              <div className="col-span-2 text-center py-4">Loading racks...</div>
            ) : rackDistribution.length === 0 ? (
              <div className="col-span-2 text-center py-4 text-gray-500">No racks available</div>
            ) : (
              rackDistribution.map((rack) => {
                const capacityPercent = rack.capacity > 0
                  ? Math.round((rack.totalBooks / rack.capacity) * 100)
                  : 0;

                return (
                  <div
                    key={rack.rackNumber}
                    onClick={() => {
                      setSelectedRackNumber(rack.rackNumber);
                      dispatch(fetchRackByNumber(rack.rackNumber));
                      setShowRack(true);
                    }}
                    className="relative border border-gray-300 rounded-xl p-4 cursor-pointer hover:shadow-lg transition-shadow"
                    style={{ background: `linear-gradient(90deg, ${COLORS.books.b1} 0%, ${COLORS.books.b2} 100%)` }}
                  >
                    <div className="absolute top-3 right-3">
                      <img src="src/assets/racks/Container (2).png" className="w-10 h-10" />
                    </div>

                    <h3 className="font-semibold text-lg">Rack {rack.rackNumber}</h3>
                    <h1 className="text-4xl font-bold text-indigo-600 mt-2">{rack.totalBooks}</h1>
                    <p className="text-sm text-gray-500">/ {rack.capacity} capacity</p>

                    <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                      <div
                        className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${capacityPercent}%` }}
                      />
                    </div>

                    <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
                      <img src="src/assets/profile/Icon (3).png" className="w-4 h-4" />
                      <span>{rack.location || 'Unknown Location'}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>

      {openBookDetails && selectedBook && (
        <BookDetails onClose={() => setOpenBookDetails(false)} book={selectedBook} />)}
      {showRack && <Rackbook onClose={() => setShowRack(false)} rackNumber={selectedRackNumber} />}


    </div>
  );
};

export default Dashboard;
