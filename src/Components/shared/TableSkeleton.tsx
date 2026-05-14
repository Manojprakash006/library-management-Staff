import React from 'react';

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

const TableSkeleton: React.FC<TableSkeletonProps> = ({ rows = 5, columns = 6 }) => {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={`skeleton-row-${rowIndex}`} className="animate-pulse">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <td key={`skeleton-col-${colIndex}`} className="px-6 py-4">
              <div className={`h-4 bg-gray-200 rounded ${
                colIndex === 0 ? 'w-16' : 
                colIndex === 1 ? 'w-32' : 
                colIndex === 2 ? 'w-24' : 'w-20'
              }`}></div>
            </td>
          ))}
        </tr>
      ))}
    </>
  );
};

export default TableSkeleton;
