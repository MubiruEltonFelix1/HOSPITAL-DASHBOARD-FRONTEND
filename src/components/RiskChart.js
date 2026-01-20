import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

function RiskChart({ history }) {
  return (
    <LineChart width={600} height={300} data={history}>
      <XAxis dataKey="time" />
      <YAxis domain={[0, 1]} />
      <Tooltip />
      <Line type="monotone" dataKey="probability" stroke="#FF0000" />
    </LineChart>
  );
}

export default RiskChart;
