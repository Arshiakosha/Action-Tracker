import React, { useContext, useState, useMemo } from 'react';
import { Grid, Paper, Typography, Box, Card, CardContent, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { DataContext } from '../context/DataContext';
import Filters from '../components/Filter';
import SummaryCard from '../components/SummaryCard';
import BarGraph from '../components/BarGraph';
import { format, parseISO, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';
import { ACTION_CATEGORIES } from '../utils/constants';

const VisualizationPage = () => {
  const { actions, logs } = useContext(DataContext);
  const [actionFilters, setActionFilters] = useState([]);
  const [timeRange, setTimeRange] = useState('week'); // week, month, all
  const [viewType, setViewType] = useState('total'); // total, category

  // Filter logs based on time range
  const timeFilteredLogs = useMemo(() => {
    const now = new Date();
    let startDate;

    switch (timeRange) {
      case 'week':
        startDate = startOfWeek(now);
        break;
      case 'month':
        startDate = startOfMonth(now);
        break;
      case 'all':
      default:
        return logs;
    }

    return logs.filter(log => new Date(log.timestamp) >= startDate);
  }, [logs, timeRange]);

  // Filter by selected actions
  const filteredLogs = useMemo(() => {
    if (actionFilters.length === 0) return timeFilteredLogs;
    return timeFilteredLogs.filter(log => actionFilters.includes(log.actionId));
  }, [timeFilteredLogs, actionFilters]);

  // Prepare graph data
  const graphData = useMemo(() => {
    if (viewType === 'category') {
      const dateMap = {};
      
      filteredLogs.forEach(log => {
        const date = format(parseISO(log.timestamp), 'yyyy-MM-dd');
        const action = actions.find(a => a.id === log.actionId);
        
        if (action) {
          if (!dateMap[date]) {
            dateMap[date] = { date, Good: 0, Neutral: 0, Bad: 0 };
          }
          dateMap[date][action.category]++;
        }
      });
      
      return Object.values(dateMap).sort((a, b) => a.date.localeCompare(b.date));
    } else {
      const dateMap = {};
      
      filteredLogs.forEach(log => {
        const date = format(parseISO(log.timestamp), 'yyyy-MM-dd');
        dateMap[date] = (dateMap[date] || 0) + 1;
      });
      
      return Object.entries(dateMap)
        .map(([date, count]) => ({ date, count }))
        .sort((a, b) => a.date.localeCompare(b.date));
    }
  }, [filteredLogs, actions, viewType]);

  // Calculate statistics
  const stats = useMemo(() => {
    const categoryStats = { Good: 0, Neutral: 0, Bad: 0 };
    
    filteredLogs.forEach(log => {
      const action = actions.find(a => a.id === log.actionId);
      if (action) {
        categoryStats[action.category]++;
      }
    });

    const total = Object.values(categoryStats).reduce((sum, count) => sum + count, 0);
    const avgPerDay = timeRange === 'week' ? total / 7 : timeRange === 'month' ? total / 30 : total / Math.max(1, logs.length ? Math.ceil((new Date() - new Date(logs[0].timestamp)) / (1000 * 60 * 60 * 24)) : 1);

    return { categoryStats, total, avgPerDay };
  }, [filteredLogs, actions, timeRange, logs]);

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight={600}>
        Analytics & Insights
      </Typography>

      <Grid container spacing={3}>
        {/* Filters */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={3} alignItems="flex-start">
                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    Time Range
                  </Typography>
                  <ToggleButtonGroup
                    value={timeRange}
                    exclusive
                    onChange={(e, value) => value && setTimeRange(value)}
                    size="small"
                  >
                    <ToggleButton value="week">This Week</ToggleButton>
                    <ToggleButton value="month">This Month</ToggleButton>
                    <ToggleButton value="all">All Time</ToggleButton>
                  </ToggleButtonGroup>
                </Box>

                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    View Type
                  </Typography>
                  <ToggleButtonGroup
                    value={viewType}
                    exclusive
                    onChange={(e, value) => value && setViewType(value)}
                    size="small"
                  >
                    <ToggleButton value="total">Total</ToggleButton>
                    <ToggleButton value="category">By Category</ToggleButton>
                  </ToggleButtonGroup>
                </Box>

                <Box flexGrow={1}>
                  <Typography variant="subtitle2" gutterBottom>
                    Filter Actions
                  </Typography>
                  <Filters
                    actionFilters={actionFilters}
                    setActionFilters={setActionFilters}
                  />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Statistics Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h4" color="primary.main" fontWeight={700}>
                {stats.total}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Actions
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h4" color="success.main" fontWeight={700}>
                {stats.avgPerDay.toFixed(1)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Avg Per Day
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Category Breakdown */}
        {Object.entries(stats.categoryStats).map(([category, count]) => {
          const categoryData = ACTION_CATEGORIES[category];
          const percentage = stats.total > 0 ? ((count / stats.total) * 100).toFixed(0) : 0;
          
          return (
            <Grid item xs={6} md={3} key={category}>
              <Card sx={{ border: `2px solid ${categoryData.color}22` }}>
                <CardContent>
                  <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                    <Typography variant="h4" sx={{ color: categoryData.color }}>
                      {categoryData.icon}
                    </Typography>
                    <Typography variant="h5" fontWeight={700} sx={{ color: categoryData.color }}>
                      {count}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {category} ({percentage}%)
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}

        {/* Summary Card */}
        <Grid item xs={12} md={4}>
          <SummaryCard filteredLogs={filteredLogs} />
        </Grid>

        {/* Main Chart */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              {viewType === 'category' ? 'Actions by Category' : 'Actions per Day'}
            </Typography>
            {graphData.length > 0 ? (
              <BarGraph data={graphData} showCategories={viewType === 'category'} />
            ) : (
              <Box textAlign="center" py={4}>
                <Typography variant="body1" color="text.secondary">
                  No data to display for the selected filters
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default VisualizationPage;
