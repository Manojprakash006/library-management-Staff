import { useState, useEffect, useRef, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { COLORS, FONT } from '../../constant/Constant';
import { fetchTodaysVisitors, fetchVisitsByDate } from '../../store/features/libraryVisits/libraryVisitsThunks'
import type { RootState, AppDispatch } from '../../store/store'
import type { LibraryVisit } from '../../store/features/libraryVisits/libraryVisitsService'
import { Calendar, Search, RefreshCcw } from 'lucide-react';

const Reading = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { visits, isLoading } = useSelector((state: RootState) => state.libraryVisits)

  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      dispatch(fetchTodaysVisitors())
      hasFetchedRef.current = true;
    }
  }, [dispatch])

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    if (date === new Date().toISOString().split('T')[0]) {
      dispatch(fetchTodaysVisitors());
    } else {
      dispatch(fetchVisitsByDate(date));
    }
  };

  const filteredVisits = useMemo(() => {
    if (!search) return visits;
    const lowerSearch = search.toLowerCase();
    return visits.filter(visit => 
      (visit.memberId?.name && visit.memberId.name.toLowerCase().includes(lowerSearch)) || 
      (visit.memberId?.memberId && visit.memberId.memberId.toLowerCase().includes(lowerSearch)) ||
      (visit.bookIds && visit.bookIds.some(id => id.toLowerCase().includes(lowerSearch)))
    );
  }, [visits, search]);

  const formatTime = (dateString: string) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const isToday = selectedDate === new Date().toISOString().split('T')[0];

  return (
    <div className="p-4 sm:p-6 min-h-screen pb-24" style={{ fontFamily: FONT.f1 }}>
      <div className="max-w-5xl mx-auto space-y-6">
       
        {/* Header Section */}
        <div className="border border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between rounded-2xl p-4 sm:p-6 shadow-sm gap-4" style={{background:COLORS.books.b2}}>
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 p-3 rounded-xl shadow-inner">
              <img src="src\assets\book\Readingicon.png" alt="Reading Icon" className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Library Visitors Log</h1>
              <p className="text-sm text-gray-600">Track and manage library attendance</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-white/50 p-2 rounded-xl border border-purple-200">
            <Calendar size={18} className="text-purple-600 ml-2" />
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => handleDateChange(e.target.value)}
              className="bg-transparent border-none outline-none text-sm font-medium text-gray-700 cursor-pointer"
            />
          </div>
        </div>
        
        {/* Main Content Card */}
        <div className="bg-white border border-purple-200 rounded-2xl p-4 sm:p-6 shadow-sm" style={{background:COLORS.books.b2}}>
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="font-bold text-xl text-gray-800 flex items-center gap-2">
                {isToday ? "Today's Visitors" : `Visitors on ${formatDate(selectedDate)}`}
                <span className="bg-purple-600 text-white text-xs px-2.5 py-1 rounded-full">
                  {filteredVisits.length}
                </span>
              </h2>
              <p className="text-xs text-gray-500 mt-1">Showing all check-in records for the selected date</p>
            </div>
            
            <button
              onClick={() => isToday ? dispatch(fetchTodaysVisitors()) : dispatch(fetchVisitsByDate(selectedDate))}
              className="flex items-center justify-center gap-2 text-sm bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700 transition-all shadow-md active:scale-95 disabled:opacity-50"
              disabled={isLoading}
            >
              <RefreshCcw size={16} className={isLoading ? "animate-spin" : ""} />
              {isLoading ? 'Refreshing...' : 'Refresh Logs'}
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400">
              <Search size={20} />
            </div>
            <input
              type="text"
              placeholder="Search by member name, ID, or book title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 border border-purple-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm"
              style={{ background: COLORS.books.b7 }}
            />
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
              <p className="text-gray-500 font-medium animate-pulse">Fetching records...</p>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && filteredVisits.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
              <div className="bg-gray-100 p-4 rounded-full mb-4">
                <Search size={32} className="text-gray-400" />
              </div>
              <p className="text-gray-800 font-semibold text-lg">No records found</p>
              <p className="text-gray-500 text-sm max-w-xs mt-1">
                {search ? `We couldn't find any visitors matching "${search}" for this date.` : 'No library visits were recorded for this specific date.'}
              </p>
              {isToday && !search && (
                <button className="mt-6 text-purple-600 font-bold text-sm hover:underline">
                  Check-in a member to start logging
                </button>
              )}
            </div>
          )}

          {/* Visitors Grid/List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {!isLoading && filteredVisits.map((visit: LibraryVisit) => (
              <div key={visit._id} className="group border border-purple-100 rounded-2xl p-4 transition-all hover:shadow-md hover:border-purple-300" style={{background:COLORS.books.b7}}>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-100 p-2 rounded-lg text-purple-600 font-bold text-sm">
                      {visit.memberId?.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-800">{visit.memberId?.name || 'Unknown Member'}</h3>
                        {visit.memberId?.memberId && (
                          <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                            {visit.memberId.memberId}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 font-medium mt-0.5">
                        {visit.bookIds && visit.bookIds.length > 0 ? `Books: ${visit.bookIds.join(', ')}` : 'General Reference'}
                      </p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${visit.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${visit.isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                    {visit.isActive ? 'In Library' : 'Checked Out'}
                  </div>
                </div>

                <div className="bg-white/40 rounded-xl p-3 space-y-2 border border-purple-50/50">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">Log Date</span>
                    <span className="font-semibold text-gray-700">{formatDate(visit.timeIn)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">Duration</span>
                    <span className="font-semibold text-gray-700">
                      {formatTime(visit.timeIn)} - {visit.timeOut ? formatTime(visit.timeOut) : 'Present'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">Purpose</span>
                    <span className="bg-purple-50 text-purple-600 px-2 py-0.5 rounded font-bold uppercase text-[9px]">
                      {visit.purpose || 'Reading'}
                    </span>
                  </div>
                </div>
                
                {visit.notes && (
                  <div className="mt-3 text-[11px] text-gray-500 italic bg-gray-50/50 p-2 rounded-lg border border-gray-100">
                    " {visit.notes} "
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Reading;

