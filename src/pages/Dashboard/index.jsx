import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import DashboardStats from './DashboardStats';
import DashboardCharts from './DashboardCharts';
import DashboardLoading from './DashboardLoading';
import DashboardError from './DashboardError';
import useDashboardData from './useDashboardData';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

// Dummy Data for Charts
const DUMMY_USER_GROWTH = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  return {
    date: date.toISOString().split('T')[0],
    newUsers: Math.floor(Math.random() * 50) + 10,
    cumulativeTotal: 1000 + (i * 30) + Math.floor(Math.random() * 20)
  };
});

const DUMMY_REVENUE = [
  { planName: 'Free', revenue: 0 },
  { planName: 'Orbit', revenue: 1250 },
  { planName: 'Starlight', revenue: 3400 },
  { planName: 'Nova', revenue: 5600 },
  { planName: 'Equinox', revenue: 2800 },
  { planName: 'Polaris', revenue: 4100 },
  { planName: 'Orion', revenue: 1900 },
  { planName: 'Cosmic', revenue: 6200 }
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const {
    summary,
    summaryLoading,
    summaryError,
    userGrowthApiData,
    subscriptionRevenueApiData,
    loading
  } = useDashboardData();

  // Use dummy data if API data is empty
  const chartUserGrowth = userGrowthApiData && userGrowthApiData.length > 0 ? userGrowthApiData : DUMMY_USER_GROWTH;
  const chartRevenue = subscriptionRevenueApiData && subscriptionRevenueApiData.length > 0 ? subscriptionRevenueApiData : DUMMY_REVENUE;

  if (summaryLoading && loading) {
    return <DashboardLoading />;
  }

  if (summaryError) {
    return <DashboardError summaryError={summaryError} />;
  }

  return (
    <div className="p-4 md:p-6 bg-gradient-to-br from-gray-800 to-purple-300 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">Dating App Analytics</h2>
          <p className="text-white-400 mt-1">
            Comprehensive metrics for user growth, matching, engagement, and revenue
          </p>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <>
            <DashboardStats summary={summary} summaryLoading={summaryLoading} />
            <DashboardCharts
              userGrowthApiData={chartUserGrowth}
              subscriptionRevenueApiData={chartRevenue}
            />
          </>
        )}

        {/* 
           Note: The following tabs reference components and data variables that were undefined in the original file.
           I have commented them out to prevent runtime errors, or they can be uncommented if the variables are defined.
        */}

        {activeTab === 'users' && (
          <div className="text-white p-4">Users Metrics (Placeholder)</div>
          // <UserMetrics data={userMetrics} loading={metricsLoading || summaryLoading} />
        )}

        {activeTab === 'matching' && (
          <div className="text-white p-4">Matching Metrics (Placeholder)</div>
          // <MatchingMetrics data={matchingMetrics} loading={metricsLoading || summaryLoading} />
        )}

        {activeTab === 'engagement' && (
          <div className="text-white p-4">Engagement Metrics (Placeholder)</div>
          // <EngagementMetrics data={engagementMetrics} loading={metricsLoading || summaryLoading} />
        )}

        {activeTab === 'revenue' && (
          <div className="text-white p-4">Revenue Metrics (Placeholder)</div>
          // <RevenueMetrics data={revenueMetrics} loading={metricsLoading || summaryLoading} />
        )}

        {activeTab === 'safety' && (
          <div className="text-white p-4">Safety Metrics (Placeholder)</div>
          // <SafetyMetrics data={safetyMetrics} loading={metricsLoading || summaryLoading} />
        )}

        {activeTab === 'behavior' && (
          <div className="text-white p-4">Behavior Insights (Placeholder)</div>
          // <BehaviorInsights data={behaviorMetrics} loading={metricsLoading || summaryLoading} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
