import React, { useContext, useMemo } from 'react';
import { Grid, Typography, Box, Paper } from '@mui/material';
import { DataContext } from '../context/DataContext';
import StatsCard from '../components/StatsCard';
import QuickLog from '../components/QuickLog';
import SummaryCard from '../components/SummaryCard';
import { ACTION_CATEGORIES } from '../utils/constants';
import { format } from 'date-fns';

const DashboardPage = () => {
  const { actions, logs } = useContext(DataContext);
  
  const todayStats = useMemo(() => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const todayLogs = logs.filter(log => 
      format(new Date(log.timestamp), 'yyyy-MM-dd') === today
    );
    
    const stats = { Good: 0, Neutral: 0, Bad: 0 };
    
    todayLogs.forEach(log => {
      const action = actions.find(a => a.id === log.actionId);
      if (action) {
        stats[action.category] = (stats[action.category] || 0) + 1;
      }
    });
    
    return stats;
  }, [actions, logs]);

  return (
    <Box>
      {/* Welcome Header */}
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          Welcome back, Arshia 👋
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's your day at a glance
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Today's Stats */}
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
            Today's Summary
          </Typography>
        </Grid>
        
        {Object.entries(ACTION_CATEGORIES).map(([category, _]) => (
          <Grid item xs={12} sm={4} key={category}>
            <StatsCard 
              category={category} 
              count={todayStats[category] || 0} 
              isToday={true} 
            />
          </Grid>
        ))}

        {/* Last Action Summary */}
        <Grid item xs={12} md={6}>
          <SummaryCard filteredLogs={logs} />
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={6}>
          <QuickLog />
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            {logs.slice(-5).reverse().map((log, index) => {
              const action = actions.find(a => a.id === log.actionId);
              if (!action) return null;
              
              const categoryData = ACTION_CATEGORIES[action.category];
              const timeAgo = format(new Date(log.timestamp), 'h:mm a');
              
              return (
                <Box 
                  key={index} 
                  display="flex" 
                  alignItems="center" 
                  py={1}
                  borderBottom={index < 4 ? '1px solid #f0f0f0' : 'none'}
                >
                  <Typography variant="h6" sx={{ mr: 2 }}>
                    {action.icon || categoryData.icon}
                  </Typography>
                  <Box flexGrow={1}>
                    <Typography variant="body1">
                      {action.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {timeAgo}
                    </Typography>
                  </Box>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: categoryData.color,
                      bgcolor: categoryData.bgColor,
                      px: 1,
                      py: 0.5,
                      borderRadius: 1
                    }}
                  >
                    {action.category}
                  </Typography>
                </Box>
              );
            })}
            
            {logs.length === 0 && (
              <Typography variant="body2" color="text.secondary" textAlign="center" py={4}>
                No actions logged yet. Start tracking your habits!
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;