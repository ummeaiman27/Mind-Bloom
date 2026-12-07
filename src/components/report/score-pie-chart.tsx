'use client';

import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { ScoringEngineOutput } from '@/ai/schemas';

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  'hsl(var(--primary))',
  'hsl(var(--secondary))',
];

interface ScorePieChartProps {
  scores: ScoringEngineOutput;
}

export function ScorePieChart({ scores }: ScorePieChartProps) {
  const chartData = useMemo(() => {
    return Object.entries(scores)
      .filter(
        ([key, value]) =>
          key.endsWith('Score') &&
          key !== 'positiveStatesScore' &&
          typeof value === 'number' &&
          value > 0
      )
      .map(([key, value]) => ({
        name: key.replace('Score', '').replace(/([A-Z])/g, ' $1').trim(),
        value: value as number,
      }));
  }, [scores]);

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-center text-muted-foreground">
        No significant scores to display in the chart.
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: 'hsl(var(--background))',
              borderColor: 'hsl(var(--border))',
              borderRadius: 'var(--radius)',
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
