import React, { useContext, useState } from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Grid, 
  Button, 
  Chip,
  Box,
  Snackbar,
  Alert
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { DataContext } from '../context/DataContext';
import { ACTION_CATEGORIES } from '../utils/constants';

const QuickLog = () => {
  const { actions, logs, setLogs } = useContext(DataContext);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', action: null });

  // Get recent or favorite actions (last 6 unique actions logged)
  const getQuickActions = () => {
    const recentActionIds = [...new Set(
      logs
        .slice(-10)
        .map(log => log.actionId)
        .reverse()
    )].slice(0, 6);
    
    return recentActionIds
      .map(id => actions.find(action => action.id === id))
      .filter(Boolean);
  };

  const handleQuickLog = (action) => {
    const newLog = {
      actionId: action.id,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };
    
    setLogs(prevLogs => [...prevLogs, newLog]);
    
    setSnackbar({
      open: true,
      message: `${action.name} logged! ${ACTION_CATEGORIES[action.category].icon}`,
      action: action
    });
  };

  const handleUndo = () => {
    if (snackbar.action) {
      setLogs(prevLogs => 
        prevLogs.filter((_, index) => index !== prevLogs.length - 1)
      );
      setSnackbar({ open: false, message: '', action: null });
    }
  };

  const quickActions = getQuickActions();

  if (quickActions.length === 0) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 4 }}>
          <Add sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            No Recent Actions
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Start logging actions to see quick log buttons here
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
            Quick Log
          </Typography>
          <Grid container spacing={2}>
            {quickActions.map((action) => {
              const categoryData = ACTION_CATEGORIES[action.category];
              return (
                <Grid item xs={6} sm={4} key={action.id}>
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => handleQuickLog(action)}
                    sx={{
                      p: 2,
                      flexDirection: 'column',
                      borderColor: categoryData.color,
                      '&:hover': {
                        borderColor: categoryData.color,
                        bgcolor: categoryData.bgColor
                      }
                    }}
                  >
                    <Typography variant="h4" sx={{ mb: 1 }}>
                      {action.icon || categoryData.icon}
                    </Typography>
                    <Typography variant="body2" textAlign="center">
                      {action.name}
                    </Typography>
                    <Chip
                      label={action.category}
                      size="small"
                      sx={{
                        mt: 1,
                        bgcolor: categoryData.bgColor,
                        color: categoryData.color,
                        fontSize: '0.7rem'
                      }}
                    />
                  </Button>
                </Grid>
              );
            })}
          </Grid>
        </CardContent>
      </Card>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ open: false, message: '', action: null })}
      >
        <Alert
          severity="success"
          action={
            <Button color="inherit" size="small" onClick={handleUndo}>
              Undo
            </Button>
          }
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default QuickLog;