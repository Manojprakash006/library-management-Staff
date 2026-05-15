import React, { useState, useEffect, useMemo } from 'react';
import { Search, ChevronDown, User, Receipt, Plus, X, Printer, CreditCard, AlertCircle, Book as BookIcon, Sparkles, CheckCircle2, Mail, Phone, MapPin, Download } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store/store';
import { fetchAllSystemFines, createManualFine, payMemberFine, clearPaymentsError, clearSuccessMessage } from '../../store/slices/paymentsSlice';
import { fetchBooks } from '../../store/features/books/booksThunks';
import { fetchMembers } from '../../store/features/members/membersThunks';
import { fetchLibraryInfo } from '../../store/slices/libraryInfoSlice';
import toast from 'react-hot-toast';
import { usePermissions } from '../../hooks/usePermissions';

const Payment = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { checkPermission, designation } = usePermissions();
  const hasAccess = checkPermission('CAN_MANAGE_PAYMENTS');

  const { fines, isLoading, error, successMessage } = useSelector((state: RootState) => state.payments);
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);
  const { info: libraryInfo } = useSelector((state: RootState) => state.libraryInfo);
  
  // Library Fallback Details
  const libDetails = {
    name: libraryInfo?.libraryName || 'City Central ',
    address: libraryInfo?.address || '123 Library Street, City Center, State - 600001, India',
    phone: libraryInfo?.phone || '+91-44-1234-5678',
    email: libraryInfo?.email || 'info@citycentrallibrary.org'
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'pending' | 'paid'>('pending');

  // Modals & Forms
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  
  // Payment Desk State
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'UPI' | 'CARD'>('CASH');
  const [referenceId, setReferenceId] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  
  // Quick Create State
  const [isQuickCreate, setIsQuickCreate] = useState(false);
  const [quickAmount, setQuickAmount] = useState('');
  const [quickReason, setQuickReason] = useState('');
  const [quickBookId, setQuickBookId] = useState('');

  // Preview Data
  const [previewFineData, setPreviewFineData] = useState<any>(null);

  useEffect(() => {
    if (hasAccess) {
      dispatch(fetchAllSystemFines({ page: 1, limit: 1000 }));
      dispatch(fetchBooks({ page: 1, limit: 1000 }));
      dispatch(fetchMembers({ page: 1, limit: 1000 }));
      dispatch(fetchLibraryInfo());
    }
  }, [dispatch, hasAccess]);

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage);
      dispatch(clearSuccessMessage());
      dispatch(fetchAllSystemFines({ page: 1, limit: 1000 }));
    }
    if (error) {
      toast.error(error);
      dispatch(clearPaymentsError());
    }
  }, [successMessage, error, dispatch]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      dispatch(fetchAllSystemFines({ page: 1, limit: 1000, search: searchQuery }));
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    dispatch(fetchAllSystemFines({ page: 1, limit: 1000 }));
  };

  const getMemberDetails = (memberId: any) => {
    const id = typeof memberId === 'object' ? memberId?._id : memberId;
    const member = members.find((m: any) => m._id === id || m.memberId === id);
    return member || { name: 'Unknown Member', memberId: id || 'N/A', email: 'N/A' };
  };

  const getBookDetails = (bookId: any) => {
    const id = typeof bookId === 'object' ? bookId?._id : bookId;
    const book = books.find((b: any) => b._id === id || b.bookId === id);
    return book || { title: 'N/A', bookId: id || '' };
  };

  const pendingFines = useMemo(() => fines.filter((f: any) => f.status === 'pending' || f.status === 'UNPAID'), [fines]);
  const paidFines = useMemo(() => fines.filter((f: any) => f.status === 'paid' || f.status === 'PAID'), [fines]);

  const handleRowClick = (memberId: string) => {
    setSelectedMemberId(memberId);
    setIsQuickCreate(false);
  };

  // 1. Trigger Preview
  const handleOpenPreview = () => {
    if (!selectedMemberId) return;

    let dataToPreview: any = {};
    const member = getMemberDetails(selectedMemberId);

    if (isQuickCreate) {
      if (!quickAmount || !quickReason) {
        toast.error('Please enter amount and reason');
        return;
      }
      const book = getBookDetails(quickBookId);
      dataToPreview = {
        member,
        book,
        amount: parseFloat(quickAmount),
        reason: quickReason,
        status: 'UNPAID (Pending Process)',
        fineId: 'PENDING',
        date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
        paymentMethod
      };
    } else {
      const currentMemberFines = fines.filter((f: any) => f.memberId === selectedMemberId && (f.status === 'pending' || f.status === 'UNPAID'));
      if (currentMemberFines.length === 0) return;
      
      const totalAmount = currentMemberFines.reduce((sum: number, f: any) => sum + f.amount, 0);
      const combinedReason = currentMemberFines.map((f: any) => f.reason).join(', ');
      const firstBook = getBookDetails(currentMemberFines[0].bookId);

      dataToPreview = {
        member,
        book: firstBook,
        amount: totalAmount,
        reason: combinedReason,
        status: 'UNPAID',
        fineId: currentMemberFines.map((f: any) => (f.fineId || f._id).slice(-6).toUpperCase()).join(', '),
        date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
        paymentMethod
      };
    }

    setPreviewFineData(dataToPreview);
    setShowPreviewModal(true);
  };

  // 2. Confirm & Process from Preview
  const handleFinalProcess = async () => {
    if (!selectedMemberId) return;

    if (isQuickCreate) {
      try {
        const action = await dispatch(
          createManualFine({
            memberId: selectedMemberId,
            amount: parseFloat(quickAmount),
            reason: quickReason,
            bookId: quickBookId || undefined,
          })
        );
        
        if (createManualFine.fulfilled.match(action)) {
          const newFine = action.payload;
          await dispatch(
            payMemberFine({
              fineId: newFine._id || newFine.id || '',
              data: { paymentMethod, referenceId },
            })
          );
          
          setQuickAmount('');
          setQuickReason('');
          setQuickBookId('');
          setIsQuickCreate(false);
          setReferenceId('');
          setShowPreviewModal(false);
          handlePrintInvoice(newFine._id || newFine.id || '');
        }
      } catch (err) {
        toast.error('Process failed');
      }
    } else {
      const currentMemberFines = fines.filter((f: any) => f.memberId === selectedMemberId && (f.status === 'pending' || f.status === 'UNPAID'));
      
      currentMemberFines.forEach((fine: any) => {
        dispatch(
          payMemberFine({
            fineId: fine._id || fine.id,
            data: { paymentMethod, referenceId },
          })
        ).then(() => {
          handlePrintInvoice(fine._id || fine.id);
        });
      });
      setReferenceId('');
      setShowPreviewModal(false);
    }
  };

  const handlePrintInvoice = (id: string) => {
    const backendUrl = 'http://localhost:3005';
    window.open(`${backendUrl}/fines/${id}/invoice`, '_blank');
  };

  const displayMember = selectedMemberId ? getMemberDetails(selectedMemberId) : null;
  const currentMemberFines = selectedMemberId ? fines.filter((f: any) => f.memberId === selectedMemberId && (f.status === 'pending' || f.status === 'UNPAID')) : [];
  const totalPendingAmount = currentMemberFines.reduce((sum: number, f: any) => sum + f.amount, 0);

  if (!hasAccess) {
    return (
      <div className="p-8 min-h-[80vh] flex items-center justify-center">
        <div className="bg-white border border-gray-100 rounded-[32px] p-12 flex flex-col items-center text-center shadow-xl max-w-lg">
          <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center mb-6">
            <AlertCircle size={40} className="text-orange-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Access Restricted</h2>
          <p className="text-gray-500 leading-relaxed">Accountant access only.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-[1600px] mx-auto animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Payments & Invoices</h1>
          <p className="text-gray-500 mt-1">Manage library fines and professional billing</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             <span className="text-sm font-semibold text-gray-600">Accountant Mode Active</span>
          </div>
          <button
            onClick={() => setShowBulkModal(true)}
            className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-indigo-700 transition-all hover:scale-[1.02] flex items-center gap-2 shadow-xl shadow-indigo-100"
          >
            <Plus size={20} />
            Bulk Create
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Table Section */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-2 rounded-[28px] border border-gray-100 shadow-sm flex flex-col md:flex-row gap-2 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search Member..."
                className="w-full pl-14 pr-4 py-4 bg-gray-50/50 border-none rounded-3xl focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value === '') handleClearSearch();
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <div className="flex bg-gray-100/50 p-1.5 rounded-[22px] w-full md:w-auto">
              {['pending', 'paid'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-8 py-2.5 rounded-[18px] text-sm font-bold transition-all uppercase tracking-tight ${activeTab === tab ? 'bg-white text-indigo-600 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {tab} ({tab === 'pending' ? pendingFines.length : paidFines.length})
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-5 text-left text-[11px] font-bold text-gray-400 uppercase tracking-widest">Fine ID</th>
                    <th className="px-6 py-5 text-left text-[11px] font-bold text-gray-400 uppercase tracking-widest">Member</th>
                    <th className="px-6 py-5 text-left text-[11px] font-bold text-gray-400 uppercase tracking-widest">Book</th>
                    <th className="px-6 py-5 text-left text-[11px] font-bold text-gray-400 uppercase tracking-widest">Reason</th>
                    <th className="px-6 py-5 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                    <th className="px-6 py-5 text-center text-[11px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-5 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {(activeTab === 'pending' ? pendingFines : paidFines).map((fine: any) => {
                    const member = getMemberDetails(fine.memberId);
                    const book = getBookDetails(fine.bookId);
                    return (
                      <tr 
                        key={fine._id} 
                        onClick={() => handleRowClick(fine.memberId)}
                        className={`hover:bg-indigo-50/30 transition-all cursor-pointer group ${selectedMemberId === fine.memberId ? 'bg-indigo-50/50' : ''}`}
                      >
                        <td className="px-6 py-5 font-mono text-[10px] text-gray-400">#{(fine.fineId || fine._id).slice(-6).toUpperCase()}</td>
                        <td className="px-6 py-5">
                          <p className="font-bold text-gray-900 text-sm">{member.name}</p>
                          <p className="text-[10px] text-gray-400 uppercase">{member.memberId}</p>
                        </td>
                        <td className="px-6 py-5 text-xs text-gray-600 font-medium truncate max-w-[150px]">{book.title}</td>
                        <td className="px-6 py-5">
                          <span className="text-[11px] font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-lg">{fine.reason}</span>
                        </td>
                        <td className="px-6 py-5 text-right font-extrabold text-gray-900 text-sm">₹{fine.amount.toFixed(2)}</td>
                        <td className="px-6 py-5 text-center">
                          <span className={`px-3 py-1 rounded-lg text-[9px] font-black tracking-widest uppercase ${fine.status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                            {fine.status}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button
                            onClick={(e) => { e.stopPropagation(); handlePrintInvoice(fine._id); }}
                            className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-indigo-600 hover:shadow-lg transition-all"
                          >
                            <Printer size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Payment Desk Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-[40px] border border-gray-100 shadow-2xl shadow-gray-100/50 p-6 sticky top-8 flex flex-col min-h-[600px]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                  <CreditCard size={18} />
                </div>
                Payment Desk
              </h2>
              {displayMember && (
                <button 
                  onClick={() => setIsQuickCreate(!isQuickCreate)}
                  className={`p-2 rounded-xl transition-all ${isQuickCreate ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                >
                  <Plus size={18} />
                </button>
              )}
            </div>
            
            {!displayMember ? (
              <div className="text-center py-24 px-4 bg-gray-50/50 rounded-[32px] border-2 border-dashed border-gray-100 flex-1 flex flex-col justify-center">
                <Receipt size={56} className="mx-auto text-gray-200 mb-4" />
                <h3 className="text-gray-900 font-bold mb-1 text-sm">Select Member</h3>
                <p className="text-gray-400 text-[11px] leading-relaxed">Select a member from the list to process billing.</p>
              </div>
            ) : (
              <div className="space-y-6 flex-1 flex flex-col animate-in slide-in-from-right duration-300">
                <div className="p-6 bg-indigo-600 rounded-[32px] text-white shadow-xl shadow-indigo-100 relative overflow-hidden shrink-0">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
                  <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-[0.2em] mb-2">Payer Profile</p>
                  <h3 className="text-xl font-bold mb-1 truncate">{displayMember.name}</h3>
                  <p className="text-xs text-indigo-100/80 mb-4 truncate">{displayMember.email}</p>
                  <div className="flex items-center gap-2 bg-black/20 w-fit px-3 py-1 rounded-full text-[10px] font-bold">
                     <span className="opacity-60">ID:</span> {displayMember.memberId}
                  </div>
                </div>

                {isQuickCreate ? (
                  <div className="space-y-4 p-4 bg-indigo-50/50 rounded-[28px] animate-in zoom-in-95 duration-200">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Invoice Details</p>
                    <input type="number" placeholder="Amount (₹)" className="w-full px-4 py-3 bg-white border-none rounded-xl text-sm font-bold shadow-sm" value={quickAmount} onChange={(e) => setQuickAmount(e.target.value)} />
                    <input type="text" placeholder="Reason" className="w-full px-4 py-3 bg-white border-none rounded-xl text-sm font-medium shadow-sm" value={quickReason} onChange={(e) => setQuickReason(e.target.value)} />
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto max-h-[200px] space-y-3">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pending Dues</p>
                     {currentMemberFines.map((f: any) => (
                       <div key={f._id} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                          <span className="text-[11px] font-bold text-gray-800 truncate pr-2">{f.reason}</span>
                          <span className="text-xs font-black text-gray-900 shrink-0">₹{f.amount.toFixed(2)}</span>
                       </div>
                     ))}
                  </div>
                )}

                <div className="mt-auto pt-6 border-t border-gray-100 space-y-6">
                  <div className="grid grid-cols-3 gap-2">
                    {['CASH', 'UPI', 'CARD'].map((m) => (
                      <button key={m} onClick={() => setPaymentMethod(m as any)} className={`py-3 rounded-xl text-[10px] font-black border-2 transition-all ${paymentMethod === m ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-gray-50 text-gray-400'}`}>{m}</button>
                    ))}
                  </div>
                  {paymentMethod !== 'CASH' && <input type="text" placeholder="Reference ID" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-xs font-bold" value={referenceId} onChange={(e) => setReferenceId(e.target.value)} />}
                  
                  <div className="flex justify-between items-end">
                    <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Payable</span>
                    <span className="text-3xl font-black text-gray-900">₹{(isQuickCreate ? parseFloat(quickAmount || '0') : totalPendingAmount).toFixed(2)}</span>
                  </div>

                  <button
                    onClick={handleOpenPreview}
                    disabled={isLoading || (!isQuickCreate && totalPendingAmount === 0)}
                    className="w-full py-5 bg-green-600 text-white rounded-[24px] font-black text-[11px] uppercase tracking-widest hover:bg-green-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-green-100"
                  >
                    <Receipt size={18} />
                    Process & Generate Invoice
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Invoice Preview Modal - FULL DESIGN */}
      {showPreviewModal && previewFineData && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[40px] w-full max-w-2xl shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-10 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
               <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                 <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600"><Printer size={18} /></div>
                 Invoice Preview
               </h3>
               <button onClick={() => setShowPreviewModal(false)} className="p-2.5 hover:bg-white rounded-xl text-gray-400 transition-all shadow-sm"><X size={24} /></button>
            </div>

            {/* Invoice Content Area */}
            <div className="p-10 overflow-y-auto flex-1">
              <div className="border border-gray-100 rounded-[32px] p-10 bg-white shadow-sm relative overflow-hidden">
                {/* Branding & Status */}
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <h2 className="text-2xl font-black text-indigo-600 mb-1">{libDetails.name}</h2>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Professional Billing Services</p>
                  </div>
                  <div className="text-right">
                    <span className="px-4 py-1.5 bg-orange-100 text-orange-700 rounded-xl text-[10px] font-black tracking-widest uppercase mb-3 block">UNPAID</span>
                    <p className="text-xs text-gray-400">Invoice #: <span className="text-gray-900 font-bold">#{previewFineData.fineId}</span></p>
                    <p className="text-xs text-gray-400 mt-1">Date: <span className="text-gray-900 font-bold">{previewFineData.date}</span></p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-12 mb-12">
                  {/* Billed From */}
                  <div>
                    <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-4">Billed From</h4>
                    <div className="space-y-2">
                       <p className="text-sm font-black text-gray-900">{libDetails.name}</p>
                       <p className="text-xs text-gray-500 leading-relaxed max-w-[200px]">{libDetails.address}</p>
                       <div className="pt-2 space-y-1">
                         <p className="text-[11px] text-gray-400 flex items-center gap-2"><Mail size={12} className="text-indigo-300" /> {libDetails.email}</p>
                         <p className="text-[11px] text-gray-400 flex items-center gap-2"><Phone size={12} className="text-indigo-300" /> {libDetails.phone}</p>
                       </div>
                    </div>
                  </div>

                  {/* Billed To */}
                  <div>
                    <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-4">Billed To</h4>
                    <div className="space-y-2">
                       <p className="text-sm font-black text-gray-900">{previewFineData.member.name}</p>
                       <p className="text-[11px] font-bold text-gray-500">ID: <span className="text-indigo-600 font-black">{previewFineData.member.memberId}</span></p>
                       <p className="text-xs text-gray-500 pt-1">{previewFineData.member.email}</p>
                    </div>
                  </div>
                </div>

                {/* Items Table */}
                <div className="border-t border-b border-gray-100 py-6 mb-12">
                   <table className="w-full">
                     <thead>
                       <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-left">
                         <th className="pb-4">Description</th>
                         <th className="pb-4 text-right">Amount</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-50">
                       <tr>
                         <td className="py-4">
                            <p className="text-sm font-bold text-gray-900">Fine for: {previewFineData.reason}</p>
                            <p className="text-[11px] text-gray-400 mt-1">Related Book: {previewFineData.book.title}</p>
                            {referenceId && <p className="text-[11px] text-gray-400">Ref ID: {referenceId}</p>}
                         </td>
                         <td className="py-4 text-right align-top">
                            <span className="text-base font-black text-gray-900">₹{previewFineData.amount.toFixed(2)}</span>
                         </td>
                       </tr>
                     </tbody>
                   </table>
                </div>

                {/* Footer Notes */}
                <div className="flex justify-between items-start gap-12">
                   <div className="max-w-[280px]">
                      <p className="text-[10px] font-bold text-gray-900 mb-2">Important Note</p>
                      <p className="text-[10px] text-gray-400 leading-relaxed italic">This invoice is automatically generated based on library records. For any discrepancies, please contact the library administration within 48 hours.</p>
                      
                      <div className="mt-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                         <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">Transaction Details</p>
                         <p className="text-xs font-black text-indigo-600 uppercase flex items-center gap-2">
                           <CreditCard size={12} />
                           Method: {paymentMethod}
                         </p>
                         {(paymentMethod !== 'CASH' && referenceId) && (
                           <p className="text-[10px] text-gray-600 font-bold mt-1">Ref ID: {referenceId}</p>
                         )}
                      </div>
                   </div>
                   <div className="text-right">
                      <div className="bg-indigo-600 text-white px-8 py-4 rounded-[20px] shadow-lg shadow-indigo-100">
                         <p className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-80">Total Amount</p>
                         <p className="text-2xl font-black">₹{previewFineData.amount.toFixed(2)}</p>
                      </div>
                   </div>
                </div>

                <div className="mt-12 text-center pt-8 border-t border-dashed border-gray-100">
                   <p className="text-xs text-gray-400 font-medium">Thank you for your continued support of our library services.</p>
                   <p className="text-[9px] text-gray-300 mt-2 italic font-mono uppercase tracking-tighter">Computer generated invoice. No physical signature required. © 2026 {libDetails.name}</p>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="px-10 py-8 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-6">
               <div className="flex items-center gap-3 text-orange-600">
                  <AlertCircle size={18} />
                  <span className="text-xs font-bold">Review all details before finalizing payment.</span>
               </div>
               <div className="flex gap-4">
                 <button onClick={() => setShowPreviewModal(false)} className="px-8 py-4 rounded-2xl font-black text-sm text-gray-400 hover:text-gray-900 transition-all uppercase tracking-widest">Cancel</button>
                 <button onClick={handleFinalProcess} className="px-10 py-4 bg-green-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-green-100 hover:bg-green-700 transition-all flex items-center gap-3">
                   <Download size={20} />
                   Confirm & Download Invoice
                 </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;
