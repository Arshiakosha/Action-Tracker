import React, { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Typography,
  IconButton
} from '@mui/material';
import { ACTION_ICONS } from '../utils/constants';

const IconPicker = ({ selectedIcon, onIconSelect, open, onClose }) => {
  const [tempSelected, setTempSelected] = useState(selectedIcon || '🎯');

  const handleSave = () => {
    onIconSelect(tempSelected);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Choose an Icon</DialogTitle>
      <DialogContent>
        <Grid container spacing={1}>
          {ACTION_ICONS.map((icon, index) => (
            <Grid item key={index}>
              <IconButton
                onClick={() => setTempSelected(icon)}
                sx={{
                  width: 50,
                  height: 50,
                  border: tempSelected === icon ? '2px solid primary.main' : '1px solid #ddd',
                  borderRadius: 1,
                  '&:hover': {
                    bgcolor: 'primary.light',
                    color: 'white'
                  }
                }}
              >
                <Typography variant="h5">{icon}</Typography>
              </IconButton>
            </Grid>
          ))}
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">
          Select
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default IconPicker;