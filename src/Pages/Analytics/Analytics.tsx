import React, { useEffect, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { COLORS, FONT } from "../../constant/Constant";
import { fetchBooksByCategory } from "../../store/features/booksByCategory/booksByCategoryThunks";
import { fetchRackUtilization } from "../../store/features/rackUtilization/rackUtilizationThunks";
import { fetchBooksStatusDistribution } from "../../store/features/booksStatusDistribution/booksStatusDistributionThunks";
import { fetchMyContribution } from "../../store/features/myContribution/myContributionThunks";
import { type RootState, type AppDispatch } from "../../store/store";

const Analytics: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { categories, isLoading: categoriesLoading, error: categoriesError } = useSelector(
    (state: RootState) => state.booksByCategory
  );
  const { racks, isLoading: racksLoading, error: racksError } = useSelector(
    (state: RootState) => state.rackUtilization
  );
  const { distribution, isLoading: distributionLoading, error: distributionError } = useSelector(
    (state: RootState) => state.booksStatusDistribution
  );
  const { contribution, isLoading: contributionLoading, error: contributionError } = useSelector(
    (state: RootState) => state.myContribution
  );

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      dispatch(fetchBooksByCategory());
      dispatch(fetchRackUtilization());
      dispatch(fetchBooksStatusDistribution());
      dispatch(fetchMyContribution());
      hasFetchedRef.current = true;
    }
  }, [dispatch]);

  const maxCount = useMemo(() => 
    categories.length > 0 ? Math.max(...categories.map(c => c.count)) : 1,
  [categories]);
  return (
    <div className="p-6 min-h-screen grid grid-cols-1 md:grid-cols-2 gap-6" style={{ fontFamily: FONT.f1 }}>
      <div  className=" rounded-xl shadow p-4">
        <div className="flex items-center rounded-xl gap-2 mb-4"style={{ background: COLORS.analytic.a1 }} >
          <div className=" text-white p-2 " >
            <img src="src\assets\analyticicon\Container (1).png" alt="" />
          </div>
          <h2 className="font-semibold">Books by Category</h2>
        </div>

        <div className="space-y-3 max-h-75 overflow-y-auto pr-1 custom-scrollbar">
          {categoriesLoading ? (
            <div className="text-center py-4">Loading...</div>
          ) : categoriesError ? (
            <div className="text-center py-4 text-red-500">Error: {categoriesError}</div>
          ) : categories.length === 0 ? (
            <div className="text-center py-4 text-gray-500">No categories found</div>
          ) : (
            categories.map((cat) => (
              <div key={cat.category}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{cat.category}</span>
                  <span className="text-gray-500">{cat.count} books</span>
                </div>
                <div className="w-full h-2 rounded-full" style={{ background: COLORS.analytic.a2 }}>
                  <div
                    className="h-2 rounded-full"
                    style={{ width: `${(cat.count / maxCount) * 100}%`,
                  background: COLORS.analytic.a3 }}
                  ></div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <div className=" rounded-xl shadow p-4">
        <div className="flex items-center rounded-xl gap-2 mb-4" style={{ background: COLORS.analytic.a1 }} >
          <div className="text-white p-2 " >
            <img src="src\assets\analyticicon\Container (2).png" alt="" />
          </div>
          <h2 className="font-semibold">Rack Utilization</h2>
        </div>

        <div className="space-y-3 max-h-75 overflow-y-auto pr-1 custom-scrollbar">
          {racksLoading ? (
            <div className="text-center py-4">Loading...</div>
          ) : racksError ? (
            <div className="text-center py-4 text-red-500">Error: {racksError}</div>
          ) : racks.length === 0 ? (
            <div className="text-center py-4 text-gray-500">No racks found</div>
          ) : (
            racks.map((rack) => {
              const percent = (rack.usedCount / rack.capacity) * 100;

              return (
                <div key={rack.rackNumber}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{rack.rackNumber}</span>
                    <span className="text-gray-500">
                      {rack.usedCount} / {rack.capacity}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 h-2 rounded-full">
                    <div
                      className="h-2 rounded-full"
                      style={{ width: `${percent}%`, background: COLORS.analytic.a4 }}
                    ></div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      <div  >
        <div className="flex rounded-xl items-center  mb-4" style={{ background: COLORS.analytic.a5 }}>
          <div className=" text-white p-2 ">
            <img src="src\assets\analyticicon\Container (3).png" alt="" />
          </div>
          <h2 className="font-semibold py-5">Books Status Distribution</h2>
        </div>

        <div className="space-y-4">
          {distributionLoading ? (
            <div className="text-center py-4">Loading...</div>
          ) : distributionError ? (
            <div className="text-center py-4 text-red-500">Error: {distributionError}</div>
          ) : (
            <>
              <div className="flex justify-between items-center bg-green-50 p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <img src="src\assets\analyticicon\Icon (1).png" alt="" />
                  <div>
                    <p className="font-medium">Available</p>
                    <p className="text-sm text-gray-600">Ready to issue</p>
                  </div>
                </div>
                <span className="text-green-600 font-bold text-xl">{distribution.available}</span>
              </div>

              <div className="flex justify-between items-center bg-orange-50 p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <img src="src\assets\analyticicon\Icon (2).png" alt="" />
                  <div>
                    <p className="font-medium">Issued</p>
                    <p className="text-sm text-gray-600">Currently borrowed</p>
                  </div>
                </div>
                <span className="text-orange-600 font-bold text-xl">{distribution.issued}</span>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="rounded-lg border border-gray-100">
        <div className="flex  rounded-xl justify-items-center   mb-4 bg-gray-100  ">
          <div className=" text-white p-2 ">
            <img src="src\assets\analyticicon\Container (5).png" alt="" />
          </div>
          <h2 className="font-semibold py-5 ">My Contribution</h2>
        </div>

        <div className="space-y-4 p-3">
          {contributionLoading ? (
            <div className="text-center py-4">Loading...</div>
          ) : contributionError ? (
            <div className="text-center py-4 text-red-500">Error: {contributionError}</div>
          ) : (
            <>
              <div className="flex justify-between items-center bg-blue-50 p-3 rounded-lg">
                <div className="flex items-center gap-2" >
                  <img src="src\assets\analyticicon\Icon (3).png" alt="" />
                  <div>
                    <p className="font-medium">todaysActivities</p>
                  </div>
                </div>
                <span className="text-blue-600 font-bold text-xl">{contribution.todaysActivities}</span>
              </div>

              <div className="flex justify-between items-center bg-purple-50 p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <img src="src\assets\analyticicon\Icon (4).png" alt="" />
                  <div>
                    <p className="font-medium">Total Activities</p>
                    <p className="text-sm text-gray-600">All time</p>
                  </div>
                </div>
                <span className="text-purple-600 font-bold text-xl">{contribution.totalActivities}</span>
              </div>
            </>
          )}
        </div>
      </div>

    </div>
  );
};

export default Analytics;
