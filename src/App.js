import React, { useState, useMemo, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import { Dashboard, Analytics, Settings } from '@mui/icons-material';

// Import pages
import DashboardPage from './pages/DashboardPage';
import ActionPage from './pages/ActionPage';
import VisualizationPage from './pages/VisualizationPage';

// Import context and utils
import { DataContext } from './context/DataContext';
import { getLocalData, setLocalData } from './utils/indexedDBUtil';
import { theme } from './styles/theme';

function App() {
  const [actions, setActions] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const storedActions = await getLocalData('actions');
      const storedLogs = await getLocalData('logs');
      setActions(storedActions || []);
      setLogs(storedLogs || []);
      setIsDataLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (isDataLoaded) setLocalData('actions', actions);
  }, [actions, isDataLoaded]);

  useEffect(() => {
    if (isDataLoaded) setLocalData('logs', logs);
  }, [logs, isDataLoaded]);

  const value = useMemo(() => ({ actions, setActions, logs, setLogs }), [actions, logs]);

  return (
    <ThemeProvider theme={theme}>
      <Router basename={process.env.NODE_ENV === 'production' ? '/Action-Tracker' : ''}>
        <AppBar position="static" elevation={0} sx={{ bgcolor: 'primary.main' }}>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
              Action Tracker
            </Typography>
            <Button 
              color="inherit" 
              component={Link} 
              to="/"
              startIcon={<Dashboard />}
              sx={{ mr: 1 }}
            >
              Dashboard
            </Button>
            <Button 
              color="inherit" 
              component={Link} 
              to="/actions"
              startIcon={<Settings />}
              sx={{ mr: 1 }}
            >
              Actions
            </Button>
            <Button 
              color="inherit" 
              component={Link} 
              to="/analytics"
              startIcon={<Analytics />}
            >
              Analytics
            </Button>
          </Toolbar>
        </AppBar>
        
        <Container maxWidth="lg" sx={{ mt: 3, mb: 3 }}>
          <DataContext.Provider value={value}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/actions" element={<ActionPage />} />
              <Route path="/analytics" element={<VisualizationPage />} />
            </Routes>
          </DataContext.Provider>
        </Container>
      </Router>
    </ThemeProvider>
  );
}

export default App;