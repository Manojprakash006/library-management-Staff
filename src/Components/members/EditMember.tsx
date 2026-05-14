import React, { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { editMember, fetchMembers } from "../../store/features/members/membersThunks";
import { X, Edit3 } from "lucide-react";
import type { Member } from "../../types/Types";
import toast from "react-hot-toast";

interface EditMemberProps {
  member: Member;
  onClose: () => void;
}

const EditMember: React.FC<EditMemberProps> = ({ member, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: member.name || "",
    email: member.email || "",
    phone: member.phone || member.phoneNumber || "",
    address: member.address || "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error("Name and Email are required");
      return;
    }

    setIsSubmitting(true);
    try {
      await dispatch(editMember({ id: member._id, data: formData })).unwrap();
      await dispatch(fetchMembers({ page: 1, limit: 10 }));
      toast.success("Member updated successfully!");
      onClose();
    } catch (error: any) {
      toast.error(error || "Failed to update member");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden flex flex-col">
        <div className="p-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div className="flex gap-4">
              <div className="bg-orange-500 w-10 h-10 rounded-xl flex items-center justify-center text-white">
                <Edit3 className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Edit Member</h2>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-tight">ID: {member.memberId || member._id}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="h-5 w-5 text-gray-400" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
              <input
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="mt-1.5 w-full rounded-xl bg-gray-50 border border-gray-100 px-4 py-3 text-sm focus:border-orange-400 outline-none transition-all"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="mt-1.5 w-full rounded-xl bg-gray-50 border border-gray-100 px-4 py-3 text-sm focus:border-orange-400 outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="mt-1.5 w-full rounded-xl bg-gray-50 border border-gray-100 px-4 py-3 text-sm focus:border-orange-400 outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Address</label>
              <textarea
                rows={2}
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="mt-1.5 w-full rounded-xl bg-gray-50 border border-gray-100 px-4 py-3 text-sm focus:border-orange-400 outline-none resize-none"
              />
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
              className="rounded-xl bg-orange-500 px-8 py-2.5 text-sm font-bold text-white shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Updating...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditMember;
