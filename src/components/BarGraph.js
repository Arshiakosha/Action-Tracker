import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { ACTION_CATEGORIES } from '../utils/constants';

const BarGraph = ({ data, showCategories = false }) => {
  const formatTooltip = (value, name, props) => {
    if (showCategories) {
      const categoryData = ACTION_CATEGORIES[name];
      return [`${value} actions`, `${categoryData.icon} ${name}`];
    }
    return [`${value} actions`, 'Total'];
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (showCategories) {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate}
            fontSize={12}
          />
          <YAxis allowDecimals={false} fontSize={12} />
          <Tooltip formatter={formatTooltip} />
          <Legend />
          <Bar 
            dataKey="Good" 
            fill={ACTION_CATEGORIES.Good.color} 
            name="Good"
            radius={[2, 2, 0, 0]}
          />
          <Bar 
            dataKey="Neutral" 
            fill={ACTION_CATEGORIES.Neutral.color} 
            name="Neutral"
            radius={[2, 2, 0, 0]}
          />
          <Bar 
            dataKey="Bad" 
            fill={ACTION_CATEGORIES.Bad.color} 
            name="Bad"
            radius={[2, 2, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis 
          dataKey="date" 
          tickFormatter={formatDate}
          fontSize={12}
        />
        <YAxis allowDecimals={false} fontSize={12} />
        <Tooltip formatter={formatTooltip} />
        <Bar 
          dataKey="count" 
          fill="#4CAF50"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarGraph;
