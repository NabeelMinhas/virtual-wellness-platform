import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Avatar,
  Chip,
  TextField,
  InputAdornment,
  Button,
} from '@mui/material';
import { Search, Event, Person, Add } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';
import config from '../config';

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchAppointments();
  }, []);

  useEffect(() => {
    filterAppointments();
  }, [searchTerm, appointments]);

  const fetchAppointments = async () => {
    try {
      const response = await axios.get(`${config.API_BASE_URL}/api/appointments`);
      setAppointments(response.data.appointments);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAppointments = () => {
    if (!searchTerm.trim()) {
      setFilteredAppointments(appointments);
      return;
    }

    const filtered = appointments.filter(appointment =>
      appointment.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.formatted_time.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredAppointments(filtered);
  };

  const getStatusColor = (appointmentTime) => {
    const now = new Date();
    const appointmentDate = new Date(appointmentTime);
    
    if (appointmentDate < now) {
      return 'error';
    } else if (appointmentDate - now < 24 * 60 * 60 * 1000) { // Within 24 hours
      return 'warning';
    } else {
      return 'success';
    }
  };

  const getStatusText = (appointmentTime) => {
    const now = new Date();
    const appointmentDate = new Date(appointmentTime);
    
    if (appointmentDate < now) {
      return 'Past';
    } else if (appointmentDate - now < 24 * 60 * 60 * 1000) {
      return 'Today/Tomorrow';
    } else {
      return 'Upcoming';
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <Typography>Loading appointments...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Appointments
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/appointments/new')}
        >
          New Appointment
        </Button>
      </Box>

      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search appointments by client name, email, or time..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Grid container spacing={3}>
        {filteredAppointments.map((appointment) => (
          <Grid item xs={12} md={6} lg={4} key={appointment.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ mr: 2, bgcolor: 'secondary.main' }}>
                    <Event />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" component="h2">
                      {appointment.client.name}
                    </Typography>
                    <Chip
                      label={getStatusText(appointment.time)}
                      size="small"
                      color={getStatusColor(appointment.time)}
                      variant="outlined"
                    />
                  </Box>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" color="primary">
                    {format(new Date(appointment.time), 'MMM dd, yyyy')}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {format(new Date(appointment.time), 'h:mm a')}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Person sx={{ mr: 1, fontSize: 'small', color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {appointment.client.email}
                  </Typography>
                </Box>

                <Box sx={{ mt: 2 }}>
                  <Typography variant="caption" color="text.secondary">
                    ID: {appointment.external_id}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredAppointments.length === 0 && !loading && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            {searchTerm ? 'No appointments found matching your search.' : 'No appointments found.'}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default AppointmentList;
