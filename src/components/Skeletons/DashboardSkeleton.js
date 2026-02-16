import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
// './Skeleton.css' - Remove this line as we'll use the built-in skeleton styles

const DashboardSkeleton = () => {
  return (
    <div className="dashboard-skeleton">
      <div className="skeleton-header">
        <Skeleton height={40} width={300} />
        <Skeleton height={35} width={150} />
      </div>
      
      <div className="skeleton-health-score">
        <Skeleton circle height={120} width={120} />
        <Skeleton height={20} width={200} style={{ marginTop: '1rem' }} />
      </div>
      
      <div className="skeleton-stats">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton-stat">
            <Skeleton height={15} width={100} />
            <Skeleton height={30} width={80} />
            <Skeleton height={15} width={70} />
          </div>
        ))}
      </div>
      
      <div className="skeleton-charts">
        <Skeleton height={300} />
        <Skeleton height={300} />
      </div>
    </div>
  );
};

export default DashboardSkeleton;