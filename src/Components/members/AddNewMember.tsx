import React, { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { addMember, fetchMembers } from "../../store/features/members/membersThunks";
import { X, UserPlus } from "lucide-react";
import toast from "react-hot-toast";

interface AddNewMemberModalProps {
  onClose: () => void;
}

const AddNewMemberModal: React.FC<AddNewMemberModalProps> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
    password: "member123",
  });
  const [errors, setErrors] = useState<any>({});

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev: any) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSubmit = async () => {
    const newErrors: any = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be exactly 10 digits";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fill in all required fields");
      if (newErrors.fullName) fullNameRef.current?.focus();
      else if (newErrors.email) emailRef.current?.focus();
      else if (newErrors.phoneNumber) phoneRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      await dispatch(addMember(formData)).unwrap();
      await dispatch(fetchMembers({ page: 1, limit: 10 }));
      toast.success("Member added successfully!");
      onClose();
    } catch (error: any) {
      toast.error(error || "Failed to add member");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div className="flex gap-4">
              <div className="bg-[#4F39F6] w-10 h-10 rounded-xl flex items-center justify-center text-white">
                <UserPlus className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Add New Member</h2>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-tight">Create a library membership</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="h-5 w-5 text-gray-400" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Full Name <span className="text-red-500">*</span></label>
              <input
                ref={fullNameRef}
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                placeholder="Enter full name"
                className={`mt-1.5 w-full rounded-xl px-4 py-3 text-sm transition-all outline-none border focus:ring-2 focus:ring-purple-500/10 ${errors.fullName ? 'bg-red-50 border-red-500' : 'bg-gray-50 border-gray-100 focus:border-purple-400'}`}
              />
              {errors.fullName && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.fullName}</p>}
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email <span className="text-red-500">*</span></label>
              <input
                ref={emailRef}
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="member@example.com"
                className={`mt-1.5 w-full rounded-xl px-4 py-3 text-sm transition-all outline-none border focus:ring-2 focus:ring-purple-500/10 ${errors.email ? 'bg-red-50 border-red-500' : 'bg-gray-50 border-gray-100 focus:border-purple-400'}`}
              />
              {errors.email && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.email}</p>}
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone <span className="text-red-500">*</span></label>
              <input
                ref={phoneRef}
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => handleChange('phoneNumber', e.target.value)}
                placeholder="10-digit number"
                className={`mt-1.5 w-full rounded-xl px-4 py-3 text-sm transition-all outline-none border focus:ring-2 focus:ring-purple-500/10 ${errors.phoneNumber ? 'bg-red-50 border-red-500' : 'bg-gray-50 border-gray-100 focus:border-purple-400'}`}
              />
              {errors.phoneNumber && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.phoneNumber}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Address</label>
              <input
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="Enter full address"
                className="mt-1.5 w-full rounded-xl bg-gray-50 border border-gray-100 px-4 py-3 text-sm focus:border-purple-400 outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Initial Password</label>
              <input
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className="mt-1.5 w-full rounded-xl bg-gray-100 border border-transparent px-4 py-3 text-sm font-mono"
              />
              <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-tight">Member can change this after login</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-end gap-3">
            <button
              onClick={onClose}
              className="rounded-xl border border-gray-200 px-6 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all"
            >
              Cancel
            </button>
            <button 
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="rounded-xl bg-[#4F39F6] px-8 py-2.5 text-sm font-bold text-white shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Adding...' : 'Create Member'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewMemberModal;
