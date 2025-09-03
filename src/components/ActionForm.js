import React, { useState, useEffect } from 'react';
import { 
  TextField, 
  Button, 
  RadioGroup, 
  FormControlLabel, 
  Radio, 
  Box,
  FormLabel,
  Typography,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { PhotoCamera } from '@mui/icons-material';
import IconPicker from './IconPicker';
import { ACTION_CATEGORIES } from '../utils/constants';

const ActionForm = ({ onSave, editAction, onCancel, open, onClose }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Good');
  const [description, setDescription] = useState('');
  const [frequency, setFrequency] = useState('');
  const [icon, setIcon] = useState('🎯');
  const [iconPickerOpen, setIconPickerOpen] = useState(false);

  useEffect(() => {
    if (editAction) {
      setName(editAction.name || '');
      setCategory(editAction.category || 'Good');
      setDescription(editAction.description || '');
      setFrequency(editAction.frequency || '');
      setIcon(editAction.icon || '🎯');
    } else {
      // Reset form for new action
      setName('');
      setCategory('Good');
      setDescription('');
      setFrequency('');
      setIcon('🎯');
    }
  }, [editAction, open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ 
      name, 
      category, 
      description,
      frequency,
      icon,
      id: editAction ? editAction.id : Date.now() 
    });
    
    // Reset form
    setName('');
    setCategory('Good');
    setDescription('');
    setFrequency('');
    setIcon('🎯');
    onClose();
  };

  const handleClose = () => {
    onClose();
    if (onCancel) onCancel();
  };

  return (
    <>
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editAction ? 'Edit Action' : 'Add New Action'}
        </DialogTitle>
        
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            {/* Icon Selection */}
            <Box sx={{ mb: 3, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Choose an icon
              </Typography>
              <Button
                variant="outlined"
                onClick={() => setIconPickerOpen(true)}
                sx={{ minWidth: 80, height: 80, fontSize: '2rem' }}
              >
                {icon}
              </Button>
            </Box>

            {/* Action Name */}
            <TextField
              label="Action Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              variant="outlined"
              fullWidth
              required
              sx={{ mb: 3 }}
              placeholder="e.g., Morning Workout"
            />

            {/* Description */}
            <TextField
              label="Description (Optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              variant="outlined"
              fullWidth
              multiline
              rows={2}
              sx={{ mb: 3 }}
              placeholder="Brief description of this action..."
            />

            {/* Frequency Goal */}
            <TextField
              label="Frequency Goal (Optional)"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              variant="outlined"
              fullWidth
              sx={{ mb: 3 }}
              placeholder="e.g., 3 times per week, Daily"
            />

            {/* Category Selection */}
            <Box sx={{ mb: 3 }}>
              <FormLabel component="legend" sx={{ mb: 2 }}>
                Category
              </FormLabel>
              <RadioGroup 
                row 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
              >
                {Object.entries(ACTION_CATEGORIES).map(([key, categoryData]) => (
                  <FormControlLabel
                    key={key}
                    value={key}
                    control={<Radio sx={{ color: categoryData.color }} />}
                    label={
                      <Chip
                        label={`${categoryData.icon} ${categoryData.label}`}
                        variant={category === key ? 'filled' : 'outlined'}
                        sx={{
                          bgcolor: category === key ? categoryData.bgColor : 'transparent',
                          borderColor: categoryData.color,
                          color: categoryData.color
                        }}
                      />
                    }
                  />
                ))}
              </RadioGroup>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                {ACTION_CATEGORIES[category].description}
              </Typography>
            </Box>
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleClose} color="secondary">
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained" 
            color="primary"
            disabled={!name.trim()}
          >
            {editAction ? 'Update Action' : 'Add Action'}
          </Button>
        </DialogActions>
      </Dialog>

      <IconPicker
        open={iconPickerOpen}
        onClose={() => setIconPickerOpen(false)}
        selectedIcon={icon}
        onIconSelect={setIcon}
      />
    </>
  );
};

export default ActionForm;