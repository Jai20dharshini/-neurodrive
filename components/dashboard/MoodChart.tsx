"use client";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { MOCK_ANALYTICS } from '@/lib/mockData';

export const MoodChart = () => {
  return (
    <div className="h-[300px] w-full mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={MOCK_ANALYTICS}>
          <defs>
            <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00F2FF" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00F2FF" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}}
            dy={10}
          />
          <YAxis hide />
          <Tooltip 
            contentStyle={{backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px'}}
            itemStyle={{color: '#00F2FF'}}
          />
          <Area 
            type="monotone" 
            dataKey="stress" 
            stroke="#00F2FF" 
            fillOpacity={1} 
            fill="url(#colorStress)" 
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};