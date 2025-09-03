import React, { useContext, useState, useMemo } from 'react';
import { DataContext } from '../context/DataContext';
import { 
  Box, 
  TextField,
  Grid,
  Button,
  Typography,
  Card,
  CardContent,
  Chip,
  InputAdornment,
  Snackbar,
  Alert
} from '@mui/material';
import { Search, PlayArrow } from '@mui/icons-material';
import { ACTION_CATEGORIES } from '../utils/constants';

const LogAction = () => {
  const { actions, logs, setLogs } = useContext(DataContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', action: null });

  // Filter actions based on search term
  const filteredActions = useMemo(() => {
    if (!searchTerm.trim()) return actions;
    
    return actions.filter(action =>
      action.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (action.description && action.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [actions, searchTerm]);

  // Group actions by category
  const groupedActions = useMemo(() => {
    const groups = {};
    Object.keys(ACTION_CATEGORIES).forEach(category => {
      groups[category] = filteredActions.filter(action => action.category === category);
    });
    return groups;
  }, [filteredActions]);

  const handleLog = (action) => {
    const newLog = {
      actionId: action.id,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };
    
    setLogs(prevLogs => [...prevLogs, newLog]);
    
    const categoryData = ACTION_CATEGORIES[action.category];
    setSnackbar({
      open: true,
      message: `${action.name} logged! ${categoryData.icon}`,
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

  if (actions.length === 0) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" gutterBottom>
            No Actions to Log
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Go to the Actions tab to add some actions first!
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Box>
      {/* Search Bar */}
      <TextField
        fullWidth
        placeholder="Search actions..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 3 }}
      />

      {/* Actions by Category */}
      {Object.entries(groupedActions).map(([category, categoryActions]) => {
        if (categoryActions.length === 0) return null;
        
        const categoryData = ACTION_CATEGORIES[category];
        
        return (
          <Box key={category} sx={{ mb: 4 }}>
            <Typography 
              variant="h6" 
              gutterBottom 
              sx={{ 
                color: categoryData.color,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mb: 2
              }}
            >
              {categoryData.icon} {category} Actions
            </Typography>
            
            <Grid container spacing={2}>
              {categoryActions.map((action) => (
                <Grid item xs={12} sm={6} md={4} key={action.id}>
                  <Card 
                    sx={{ 
                      border: `2px solid ${categoryData.color}22`,
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: 2,
                        transition: 'all 0.2s ease-in-out'
                      }
                    }}
                  >
                    <CardContent>
                      <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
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
                        <Typography 
                          variant="body2" 
                          color="text.secondary" 
                          sx={{ mb: 2 }}
                        >
                          {action.description}
                        </Typography>
                      )}
                      
                      <Button
                        fullWidth
                        variant="contained"
                        startIcon={<PlayArrow />}
                        onClick={() => handleLog(action)}
                        sx={{
                          bgcolor: categoryData.color,
                          '&:hover': {
                            bgcolor: categoryData.color,
                            opacity: 0.8
                          }
                        }}
                      >
                        Log Action
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        );
      })}

      {filteredActions.length === 0 && searchTerm && (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" gutterBottom>
              No actions found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try adjusting your search term
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* Success Snackbar */}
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
    </Box>
  );
};

export default LogAction;