import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  IconButton, 
  Chip, 
  Box,
  CardActions,
  Button
} from '@mui/material';
import { Edit, Delete, PlayArrow } from '@mui/icons-material';
import { ACTION_CATEGORIES } from '../utils/constants';

const ActionCard = ({ action, onEdit, onDelete, onLog }) => {
  const categoryData = ACTION_CATEGORIES[action.category];
  
  return (
    <Card 
      sx={{ 
        height: '100%',
        border: `2px solid ${categoryData.color}22`,
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 3,
          transition: 'all 0.2s ease-in-out'
        }
      }}
    >
      <CardContent sx={{ pb: 1 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Typography variant="h4">
            {action.icon || categoryData.icon}
          </Typography>
          <Chip
            label={action.category}
            size="small"
            sx={{
              bgcolor: categoryData.bgColor,
              color: categoryData.color,
              fontWeight: 500
            }}
          />
        </Box>
        
        <Typography variant="h6" gutterBottom>
          {action.name}
        </Typography>
        
        {action.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {action.description}
          </Typography>
        )}
        
        {action.frequency && (
          <Typography variant="caption" color="text.secondary">
            Goal: {action.frequency}
          </Typography>
        )}
      </CardContent>
      
      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
        <Box>
          <IconButton size="small" onClick={() => onEdit(action)}>
            <Edit fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => onDelete(action.id)}>
            <Delete fontSize="small" />
          </IconButton>
        </Box>
        <Button
          variant="contained"
          size="small"
          startIcon={<PlayArrow />}
          onClick={() => onLog(action)}
          sx={{
            bgcolor: categoryData.color,
            '&:hover': {
              bgcolor: categoryData.color,
              opacity: 0.8
            }
          }}
        >
          Log
        </Button>
      </CardActions>
    </Card>
  );
};

export default ActionCard;