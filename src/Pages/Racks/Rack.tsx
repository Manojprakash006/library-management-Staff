import { useState, useEffect, useRef} from "react";
import { useDispatch, useSelector } from "react-redux";
import { COLORS, FONT } from "../../constant/Constant";
import Rackbook from "../../Components/dashbord/Rackbook";
import {
  fetchRacks,
  fetchRackByNumber,
} from "../../store/features/racks/racksThunks";
import type { RootState, AppDispatch } from "../../store/store";
import type { Rack as RackType } from "../../store/features/racks/racksService";

const Rack: React.FC = () => {
  const [searchRack, setSearchRack] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const { racks, isLoading } = useSelector((state: RootState) => state.racks);
  const [showRack, setShowRack] = useState(false);
  const [selectedRackNumber, setSelectedRackNumber] = useState<string | null>(
    null,
  );

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      dispatch(fetchRacks());
      hasFetchedRef.current = true;
    }
  }, [dispatch]);

  const filteredRacks = racks.filter((rack) => {
    if (!searchRack.trim()) return true;

    return String(rack.rackNumber)
      .toLowerCase()
      .includes(searchRack.toLowerCase());
  });

  const handleRackClick = (rackNumber: string) => {
    setSelectedRackNumber(rackNumber);
    dispatch(fetchRackByNumber(rackNumber));
    setShowRack(true);
  };

  return (
    <div
      className="p-4 shadow"
      style={{ fontFamily: FONT.f1, background: COLORS.books.b4 }}
    >
      <div
        className="py-4 border border-purple-200 rounded"
        style={{ background: COLORS.books.b2 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <img src="src/assets/racks/Container (1).png" className="w-12 h-12" />
          <div>
            <h2 className="font-semibold">Rack & Shelf Management</h2>
            <p className="text-sm text-gray-500">
              View and manage book placement in racks
            </p>
          </div>
        </div>

        <div className="mt-4 px-2 w-full">
          <input
            type="text"
            placeholder="Search Rack Number..."
            value={searchRack}
            onChange={(e) => setSearchRack(e.target.value)}
            className="w-full max-w-md box-border p-3 border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        {isLoading && (
          <p className="col-span-4 text-center py-4">Loading racks...</p>
        )}

        {!isLoading && filteredRacks.length === 0 && (
          <p className="col-span-4 text-center py-4 text-gray-500">
            No racks found
          </p>
        )}

        {!isLoading &&
          filteredRacks.map((rack: RackType) => {
            const percentage =
              rack.capacity > 0 ? (rack.totalBooks / rack.capacity) * 100 : 0;

            return (
              <div
                key={rack.rackNumber}
                onClick={() => handleRackClick(rack.rackNumber)}
                className="relative border border-gray-300 rounded-xl p-4 cursor-pointer"
                style={{
                  background: `linear-gradient(90deg, ${COLORS.books.b1} 0%, ${COLORS.books.b2} 100%)`,
                }}
              >
                <div className="absolute top-3 right-3">
                  <img
                    src="src/assets/racks/Container (2).png"
                    className="w-10 h-10"
                  />
                </div>

                <h3 className="font-semibold text-lg">
                  Rack {rack.rackNumber}
                </h3>

                <h1 className="text-4xl font-bold text-indigo-600 mt-2">
                  {rack.totalBooks}
                </h1>

                <p className="text-sm text-gray-500">
                  / {rack.capacity} capacity
                </p>

                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div
                    className="bg-purple-500 h-2 rounded-full"
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>

                <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
                  <img
                    src="src/assets/profile/Icon (3).png"
                    className="w-4 h-4"
                  />
                  <span>{rack.location}</span>
                </div>
              </div>
            );
          })}
      </div>

      {showRack && selectedRackNumber && (
        <Rackbook
          rackNumber={selectedRackNumber}
          onClose={() => {
            setShowRack(false);
            setSelectedRackNumber(null);
          }}
        />
      )}
    </div>
  );
};

export default Rack;
