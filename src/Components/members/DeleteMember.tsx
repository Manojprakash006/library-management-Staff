import React, { useState } from "react";
import { X, AlertTriangle } from "lucide-react";
import type { Member } from "../../types/Types";

interface DeleteMemberModalProps {
  member: Member;
  onClose: () => void;
  onDeleteMember: (member: Member) => Promise<void>;
}

const DeleteMemberModal: React.FC<DeleteMemberModalProps> = ({ member, onClose, onDeleteMember }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDeleteMember(member);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl overflow-hidden">
        <div className="p-6">
          <div className="flex justify-end">
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="h-5 w-5 text-gray-400" />
            </button>
          </div>

          <div className="flex flex-col items-center text-center -mt-2">
            <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Delete Member?</h2>
            <p className="mt-2 text-sm text-gray-500">
              Are you sure you want to delete <span className="font-bold text-gray-900">{member.name}</span>? 
              This action cannot be undone and will remove all associated records.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="w-full rounded-2xl bg-red-500 py-3 text-sm font-bold text-white shadow-xl shadow-red-100 hover:bg-red-600 transition-all disabled:opacity-50"
            >
              {isDeleting ? "Deleting..." : "Delete Permanently"}
            </button>
            <button
              onClick={onClose}
              disabled={isDeleting}
              className="w-full rounded-2xl border border-gray-200 py-3 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteMemberModal;
