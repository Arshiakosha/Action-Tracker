import React, { useState, useEffect, useContext } from 'react';
import { Card, CardContent, Typography, Box, LinearProgress } from '@mui/material';
import { DataContext } from '../context/DataContext';
import { ACTION_CATEGORIES } from '../utils/constants';
import { format } from 'date-fns';

const SummaryCard = ({ filteredLogs }) => {
  const { actions } = useContext(DataContext);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeElapsedText, setTimeElapsedText] = useState('No logs available');

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (filteredLogs.length > 0) {
      const mostRecent = filteredLogs.reduce(
        (latest, log) => (log.timestamp > latest.timestamp ? log : latest),
        filteredLogs[0]
      );
      const last = new Date(mostRecent.timestamp);
      const diff = currentTime - last;
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      setTimeElapsedText(`Last logged action was ${hours}h ${minutes}m ago`);
    } else {
      setTimeElapsedText('No logs available');
    }
  }, [filteredLogs, currentTime]);

  // Calculate today's progress
  const today = format(new Date(), 'yyyy-MM-dd');
  const todayLogs = filteredLogs.filter(log => 
    format(new Date(log.timestamp), 'yyyy-MM-dd') === today
  );

  const categoryStats = { Good: 0, Neutral: 0, Bad: 0 };
  todayLogs.forEach(log => {
    const action = actions.find(a => a.id === log.actionId);
    if (action) {
      categoryStats[action.category]++;
    }
  });

  const totalToday = Object.values(categoryStats).reduce((sum, count) => sum + count, 0);
  const goodPercentage = totalToday > 0 ? (categoryStats.Good / totalToday) * 100 : 0;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Activity Summary
        </Typography>
        
        <Box sx={{ mb: 3 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {timeElapsedText}
          </Typography>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Today's Balance
          </Typography>
          <LinearProgress
            variant="determinate"
            value={goodPercentage}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: '#ffebee',
              '& .MuiLinearProgress-bar': {
                bgcolor: ACTION_CATEGORIES.Good.color,
                borderRadius: 4,
              },
            }}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            {goodPercentage.toFixed(0)}% positive actions today
          </Typography>
        </Box>

        <Box display="flex" justifyContent="space-between" alignItems="center">
          {Object.entries(categoryStats).map(([category, count]) => {
            const categoryData = ACTION_CATEGORIES[category];
            return (
              <Box key={category} textAlign="center">
                <Typography 
                  variant="h6" 
                  sx={{ color: categoryData.color, fontWeight: 700 }}
                >
                  {count}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {category}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
};

export default SummaryCard;