
import React from 'react';
import KPI from '../shared/KPI';
import Chart from '../shared/Chart';

export default function Dashboard(){
  return (
    // @ts-ignore
    <div className="container-fluid">
      {/* KPI Row */}
      {/* @ts-ignore */}
      <div className="row g-3">
        <div className="col-12 col-md-6 col-lg-3"><KPI title="Active Users" value="12,487" delta="+4.7%" /></div>
        <div className="col-12 col-md-6 col-lg-3"><KPI title="Revenue" value="$84,230" delta="+12.1%" /></div>
        <div className="col-12 col-md-6 col-lg-3"><KPI title="Churn" value="2.3%" delta="-0.2%" /></div>
        <div className="col-12 col-md-6 col-lg-3"><KPI title="Tickets" value="134" delta="+9" /></div>
      </div>

      {/* Charts Row */}
      {/* @ts-ignore */}
      <div className="row g-3 mt-1">
        <div className="col-12 col-lg-8">
          {/* @ts-ignore */}
          <div className="card shadow-sm">
            {/* @ts-ignore */}<div className="card-header"><h6 className="m-0">Traffic (Last 12 months)</h6></div>
            {/* @ts-ignore */}<div className="card-body">
              <Chart />
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-4">
          {/* @ts-ignore */}
          <div className="card shadow-sm">
            {/* @ts-ignore */}<div className="card-header"><h6 className="m-0">Breakdown</h6></div>
            {/* @ts-ignore */}<div className="card-body">
              <div>• Direct: 42%</div>
              <div>• Organic: 33%</div>
              <div>• Referral: 15%</div>
              <div>• Other: 10%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
