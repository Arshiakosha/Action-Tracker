import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  ListSubheader,
  Chip,
  Typography
} from '@mui/material';
import { ACTION_CATEGORIES } from '../utils/constants';

const Filter = ({ actionFilters, setActionFilters }) => {
  const { actions } = useContext(DataContext);
  const categories = Object.keys(ACTION_CATEGORIES);

  const groupedActions = categories.map((category) => ({
    category,
    actions: actions.filter((a) => a.category === category)
  }));

  const handleChange = (event) => {
    const value = event.target.value;
    setActionFilters(Array.isArray(value) ? value : []);
  };

  const renderValue = (selected) => {
    if (selected.length === 0) return 'All actions';
    
    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
        {selected.slice(0, 2).map((id) => {
          const action = actions.find((a) => a.id === id);
          if (!action) return null;
          
          const categoryData = ACTION_CATEGORIES[action.category];
          return (
            <Chip
              key={id}
              label={action.name}
              size="small"
              sx={{
                bgcolor: categoryData.bgColor,
                color: categoryData.color,
                maxWidth: 100
              }}
            />
          );
        })}
        {selected.length > 2 && (
          <Chip
            label={`+${selected.length - 2} more`}
            size="small"
            variant="outlined"
          />
        )}
      </Box>
    );
  };

  const menuItems = [];
  groupedActions.forEach(({ category, actions: catActions }) => {
    const categoryData = ACTION_CATEGORIES[category];
    
    if (catActions.length > 0) {
      menuItems.push(
        <ListSubheader 
          key={`header-${category}`} 
          sx={{ 
            pointerEvents: 'none',
            color: categoryData.color,
            fontWeight: 600
          }}
        >
          {categoryData.icon} {category}
        </ListSubheader>
      );
      
      catActions.forEach((action) => {
        menuItems.push(
          <MenuItem key={action.id} value={action.id}>
            <Checkbox checked={actionFilters.includes(action.id)} />
            <ListItemText 
              primary={
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="body2">
                    {action.icon || categoryData.icon}
                  </Typography>
                  <Typography variant="body2">
                    {action.name}
                  </Typography>
                </Box>
              }
            />
          </MenuItem>
        );
      });
    }
  });

  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
      <FormControl sx={{ minWidth: 250 }}>
        <InputLabel id="combined-filter-label">Filter Actions</InputLabel>
        <Select
          labelId="combined-filter-label"
          multiple
          value={actionFilters}
          onChange={handleChange}
          renderValue={renderValue}
          label="Filter Actions"
        >
          {menuItems}
        </Select>
      </FormControl>
    </Box>
  );
};

export default Filter;