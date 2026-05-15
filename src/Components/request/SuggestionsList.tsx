import React, { useState, useEffect } from 'react';
import httpClient from '../../api/httpClient';
import { User, Book as BookIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { usePermissions } from '../../hooks/usePermissions';

const SuggestionsList = ({ members = [] }: { members?: any[] }) => {
  const { checkPermission } = usePermissions();
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSuggestions = async () => {
    setIsLoading(true);
    try {
      const response = await httpClient.get('/library/requests/suggestions');
      const allData = response.data || response;
      // Filter: Only show suggestions logged by staff (where loggedBy exists)
      const staffLoggedOnly = allData.filter((item: any) => item.loggedBy);
      setSuggestions(staffLoggedOnly);
    } catch (error) {
      console.error("Failed to fetch suggestions:", error);
      toast.error("Failed to load suggestions");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const getMemberInfo = (memberId: string) => {
    const member = members.find(m => m._id === memberId);
    if (member) {
      return {
        name: member.fullName || member.name || 'N/A',
        id: member.memberId || 'N/A'
      };
    }
    return { name: 'Loading...', id: memberId.slice(-6) };
  };

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm bg-white">
      <div className="grid grid-cols-1 md:grid-cols-6 bg-gray-50 border-b border-gray-200 px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider items-center">
        <p className="md:col-span-2">Book Info</p>
        <p>Suggested By</p>
        <p>Date</p>
        <p>Status</p>
        <p className="text-center">Admin Status</p>
      </div>
      
      <div className="divide-y divide-gray-100">
        {isLoading ? (
          <div className="p-10 text-center text-gray-400">Loading suggestions...</div>
        ) : suggestions.length === 0 ? (
          <div className="p-10 text-center text-gray-400">No book suggestions logged by you</div>
        ) : (
          suggestions.map((item) => {
            const memberInfo = getMemberInfo(item.memberId);
            return (
              <div key={item._id} className="grid grid-cols-1 md:grid-cols-6 items-center px-4 py-4 hover:bg-gray-50 transition-colors">
                <div className="md:col-span-2 flex items-start gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <BookIcon className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{item.title}</p>
                    <p className="text-xs text-gray-500 italic">by {item.author}</p>
                    <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded mt-1 inline-block">
                      {item.category || 'No Category'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-purple-50 rounded-full">
                    <User className="w-3 h-3 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">{memberInfo.name}</p>
                    <p className="text-[10px] text-gray-400">ID: {memberInfo.id}</p>
                    <div className="mt-1.5">
                      <span className="px-2 py-0.5 bg-orange-500 text-white text-[9px] font-black uppercase rounded-md shadow-sm">
                        Staff Request
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-500">
                  {new Date(item.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                </p>

                <div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                    item.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                    item.status === 'Approved' ? 'bg-green-100 text-green-700' :
                    item.status === 'Procured' ? 'bg-blue-100 text-blue-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <div className="text-center">
                  <span className="text-[10px] font-bold text-gray-400 uppercase italic">
                    {item.status === 'Pending' ? 'Awaiting Admin' : `Processed: ${item.status}`}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default SuggestionsList;
