import React, { useState, useContext } from 'react';
import { DataContext } from '../context/DataContext';
import ActionForm from './ActionForm';
import ActionCard from './ActionCard';
import { 
  Typography, 
  Box, 
  Button, 
  Grid,
  Tabs,
  Tab,
  Snackbar,
  Alert
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { ACTION_CATEGORIES } from '../utils/constants';

const Actionsbar = () => {
  const { actions, setActions, logs, setLogs } = useContext(DataContext);
  const [editAction, setEditAction] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', action: null });

  const categories = Object.keys(ACTION_CATEGORIES);
  const filteredActions = activeTab === 0 ? actions : actions.filter(action => action.category === categories[activeTab - 1]);

  const handleSave = (action) => {
    if (editAction) {
      setActions(actions.map((a) => (a.id === action.id ? action : a)));
      setEditAction(null);
    } else {
      setActions([...actions, action]);
    }
    setFormOpen(false);
  };

  const handleEdit = (action) => {
    setEditAction(action);
    setFormOpen(true);
  };

  const handleDelete = (id) => {
    setActions(actions.filter((a) => a.id !== id));
    if (editAction && editAction.id === id) {
      setEditAction(null);
      setFormOpen(false);
    }
  };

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

  const handleAddNew = () => {
    setEditAction(null);
    setFormOpen(true);
  };

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={600}>
          Manage Actions
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddNew}
          sx={{ borderRadius: 2 }}
        >
          Add Action
        </Button>
      </Box>

      {/* Category Tabs */}
      <Box sx={{ mb: 3 }}>
        <Tabs 
          value={activeTab} 
          onChange={(e, newValue) => setActiveTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="All Actions" />
          {categories.map((category, index) => {
            const categoryData = ACTION_CATEGORIES[category];
            return (
              <Tab 
                key={category}
                label={`${categoryData.icon} ${category}`}
                sx={{ color: categoryData.color }}
              />
            );
          })}
        </Tabs>
      </Box>

      {/* Actions Grid */}
      <Grid container spacing={3}>
        {filteredActions.length === 0 ? (
          <Grid item xs={12}>
            <Box textAlign="center" py={4}>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {activeTab === 0 ? 'No actions yet' : `No ${categories[activeTab - 1]} actions`}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                {activeTab === 0 
                  ? 'Start by adding your first action to track'
                  : `Add some ${categories[activeTab - 1]} actions to get started`
                }
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleAddNew}
              >
                Add Your First Action
              </Button>
            </Box>
          </Grid>
        ) : (
          filteredActions.map((action) => (
            <Grid item xs={12} sm={6} md={4} key={action.id}>
              <ActionCard
                action={action}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onLog={handleLog}
              />
            </Grid>
          ))
        )}
      </Grid>

      {/* Action Form Dialog */}
      <ActionForm
        onSave={handleSave}
        editAction={editAction}
        onCancel={() => {
          setEditAction(null);
          setFormOpen(false);
        }}
        open={formOpen}
        onClose={() => setFormOpen(false)}
      />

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

export default Actionsbar;
