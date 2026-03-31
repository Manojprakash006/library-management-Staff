import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { COLORS, FONT } from '../../constant/Constant';
import { fetchTodaysVisitors, checkInMember } from '../../store/features/libraryVisits/libraryVisitsThunks'
import type { RootState, AppDispatch } from '../../store/store'
import type { LibraryVisit } from '../../store/features/libraryVisits/libraryVisitsService'

const Reading = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { visits, isLoading } = useSelector((state: RootState) => state.libraryVisits)

  const [memberId, setMemberId] = useState("");
  const [bookId, setBookId] = useState("");
  const [notes, setNotes] = useState("");
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null)

  useEffect(() => {
    dispatch(fetchTodaysVisitors())
  }, [dispatch])

  const handleCheckIn = async () => {
    if (!memberId) {
      setNotification({ type: 'error', message: 'Please enter Member ID' })
      setTimeout(() => setNotification(null), 3000)
      return
    }

    try {
      await dispatch(checkInMember({
        memberId,
        bookId: bookId || undefined,
        notes: notes || undefined,
        purpose: 'reading'
      })).unwrap()

      setNotification({ type: 'success', message: 'Member checked in successfully!' })
      setTimeout(() => setNotification(null), 3000)

      // Reset form
      setMemberId("")
      setBookId("")
      setNotes("")

      // Refresh visitors list
      dispatch(fetchTodaysVisitors())
    } catch (error: any) {
      setNotification({ type: 'error', message: error || 'Failed to check in member' })
      setTimeout(() => setNotification(null), 5000)
    }
  }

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

  return (
    <div className="p-6 min-h-screen" style={{ fontFamily: FONT.f1 }}>
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg ${
          notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white`}>
          {notification.message}
        </div>
      )}

      <div className=" mx-auto space-y-6">
       
        <div className=" border border-purple-100 flex  rounded-lg p-4" style={{background:COLORS.books.b2}}>
          <div  >
          <img src="src\assets\book\Readingicon.png" alt="" />
          </div>
         <div>
           <h1 className="text-lg font-bold ">
            In-Library Reading Entry
          </h1>
          <p className="text-sm ">
            Record reference book reading inside the library
          </p>
         </div>
        </div>
        <div className="bg-white rounded-lg border border-purple-200 p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Member ID *
            </label>
            <div className="flex gap-2" style={{background:COLORS.books.b4}}>
              <input
                type="text"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                placeholder="Enter Member ID"
                className="w-full  rounded border border-purple-100 px-3 py-2 text-sm" />
              <button className="  px-4 rounded-lg" style={{ background: `linear-gradient(90deg, ${COLORS.search.s1} 0%, ${COLORS.search.s2} 100%)` }}>
                Search
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" >
              Book ID (Optional)
            </label>
            <div className="flex gap-2" style={{background:COLORS.books.b4}}>
              <input type="text"
                value={bookId}
                onChange={(e) => setBookId(e.target.value)}
                placeholder="Enter Book ID"
                className="w-full border border-purple-100 rounded px-3 py-2 text-sm"/>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Enter any notes"
              className="w-full border border-purple-100 rounded px-3 py-2 text-sm"
              rows={3}
            />
          </div>

          <button
            onClick={handleCheckIn}
            disabled={isLoading}
            className="w-full text-white py-2 rounded-lg disabled:opacity-50"
            style={{ background: `linear-gradient(90deg, ${COLORS.search.s1} 0%, ${COLORS.search.s2} 100%)` }}
          >
            {isLoading ? 'Processing...' : 'Check In Member'}
          </button>
        </div>
        <div className="bg-purple-100 border border-purple-300 rounded-lg p-4" style={{background:COLORS.books.b2}}>
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-bold text-xl">
              Today's Library Visitors ({visits.length})
            </h2>
            <button
              onClick={() => dispatch(fetchTodaysVisitors())}
              className="text-sm bg-purple-600 text-white px-3 py-1 rounded"
              disabled={isLoading}
            >
              {isLoading ? 'Loading...' : 'Refresh'}
            </button>
          </div>

          {isLoading && <p className="text-center py-4">Loading visitors...</p>}

          {!isLoading && visits.length === 0 && (
            <p className="text-center py-4 text-gray-500">No visitors today. Check in a member to get started.</p>
          )}

          {!isLoading && visits.map((visit: LibraryVisit) => (
            <div key={visit._id} className=" border border-purple-200 rounded-xl p-3 mb-3 " style={{background:COLORS.books.b7}}>
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold font-lg">{visit.memberId?.name || 'Unknown Member'}</h3>
                    {visit.memberId?.memberId && (
                      <span className="text-xs bg-purple-200 text-purple-800 px-2 py-0.5 rounded">
                        {visit.memberId.memberId}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    {visit.bookId ? `Book: ${visit.bookId}` : 'General Reading'}
                  </p>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${visit.isActive ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}`}>
                  {visit.isActive ? 'Active' : 'Completed'}
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-2 flex flex-wrap gap-4">
                <p>{formatDate(visit.timeIn)}</p>
                <p>{formatTime(visit.timeIn)} - {visit.timeOut ? formatTime(visit.timeOut) : 'Present'}</p>
                <p className=' border border-gray-200 rounded-xl px-2'>{visit.purpose || 'reading'}</p>
              </div>
              {visit.notes && (
                <p className="text-xs text-gray-500 mt-1">
                  {visit.notes}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Reading

