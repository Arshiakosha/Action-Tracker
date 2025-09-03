import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { ACTION_CATEGORIES } from '../utils/constants';

const StatsCard = ({ category, count, isToday = false }) => {
  const categoryData = ACTION_CATEGORIES[category];
  
  return (
    <Card 
      sx={{ 
        height: '100%',
        background: `linear-gradient(135deg, ${categoryData.bgColor} 0%, ${categoryData.bgColor}CC 100%)`,
        border: `2px solid ${categoryData.color}22`
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography 
              variant="h4" 
              sx={{ color: categoryData.color, fontWeight: 700, mb: 0.5 }}
            >
              {count}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {categoryData.label} Actions {isToday ? 'Today' : ''}
            </Typography>
          </Box>
          <Typography variant="h2" sx={{ opacity: 0.7 }}>
            {categoryData.icon}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatsCard;