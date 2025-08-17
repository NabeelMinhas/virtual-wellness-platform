import React, { useState, useEffect } from 'react';
import { Grid, Card, CardContent, Typography, Box, Button } from '@mui/material';
import { People, Event, Add } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import config from '../config';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalClients: 0,
    totalAppointments: 0,
    upcomingAppointments: 0,
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [clientsRes, appointmentsRes] = await Promise.all([
        axios.get(`${config.API_BASE_URL}/api/clients`),
        axios.get(`${config.API_BASE_URL}/api/appointments`),
      ]);

      setStats({
        totalClients: clientsRes.data.clients.length,
        totalAppointments: appointmentsRes.data.appointments.length,
        upcomingAppointments: appointmentsRes.data.appointments.length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSync = async () => {
    try {
      await axios.post(`${config.API_BASE_URL}/api/sync`);
      fetchStats();
    } catch (error) {
      console.error('Error syncing data:', error);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <People color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Total Clients</Typography>
              </Box>
              <Typography variant="h3" color="primary">
                {stats.totalClients}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Event color="secondary" sx={{ mr: 1 }} />
                <Typography variant="h6">Total Appointments</Typography>
              </Box>
              <Typography variant="h3" color="secondary">
                {stats.totalAppointments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Event color="success" sx={{ mr: 1 }} />
                <Typography variant="h6">Upcoming</Typography>
              </Box>
              <Typography variant="h3" color="success.main">
                {stats.upcomingAppointments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => navigate('/appointments/new')}
                  fullWidth
                >
                  Schedule New Appointment
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/clients')}
                  fullWidth
                >
                  View All Clients
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/appointments')}
                  fullWidth
                >
                  View All Appointments
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Data Management
              </Typography>
              <Button
                variant="contained"
                color="secondary"
                onClick={handleSync}
                fullWidth
              >
                Sync with External API
              </Button>
              <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
                This will fetch the latest data from the external wellness platform API.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
