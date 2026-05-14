
import React from 'react';
import { usePermissions } from '../../hooks/usePermissions';
import { CreditCard, AlertCircle } from 'lucide-react';
import { COLORS } from '../../constant/Constant';

const Payment = () => {
  const { checkPermission, designation } = usePermissions();
  const hasAccess = checkPermission('CAN_MANAGE_PAYMENTS');

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-green-100 rounded-xl">
          <CreditCard className="text-green-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Payments & Fines</h1>
          <p className="text-gray-500">Manage member fines and payment records</p>
        </div>
      </div>

      {!hasAccess ? (
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-12 flex flex-col items-center text-center">
          <AlertCircle size={48} className="text-orange-500 mb-4" />
          <h2 className="text-xl font-bold text-orange-900 mb-2">Access Restricted</h2>
          <p className="text-orange-700 max-w-md">
            Only staff members with the <strong>Accountant</strong> designation have access to process payments. 
            Your current designation is: <strong>{designation}</strong>.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Payment Module Active</h2>
          <p className="text-gray-600 mb-6">
            Fine management and payment processing interface will be displayed here. 
            (Backend integration in progress for Staff App)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Total Collections</p>
                <p className="text-2xl font-bold">₹0.00</p>
             </div>
             <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Pending Fines</p>
                <p className="text-2xl font-bold text-red-500">₹0.00</p>
             </div>
             <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-500 mb-1">Members with Fines</p>
                <p className="text-2xl font-bold">0</p>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;
