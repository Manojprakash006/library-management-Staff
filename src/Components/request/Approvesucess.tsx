import React from "react";
import accept from "../../assets/accept.png";

type Props = {
  onClose: () => void;
};

const SuccessModal: React.FC<Props> = ({ onClose }) => {
    
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-xl rounded-xl shadow-lg overflow-hidden">
        <div className="bg-green-100 px-5 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-green-500 rounded-full p-2">
              <img src={accept} className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-semibold">Success!</h2>
          </div>
          <button onClick={onClose} className="text-xl">×</button>
        </div>
        <div className="p-6">
          <div className="border border-green-300 bg-green-50 rounded-lg p-4 flex items-center gap-2 text-green-700">
<div className="bg-green-400 rounded-full p-2">
              <img src={accept} className="w-5 h-5" />
            </div>           
             <p>The Mail sent Successfully!</p>
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;