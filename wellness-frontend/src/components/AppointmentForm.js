import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Alert,
  CircularProgress,
} from '@mui/material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import config from '../config';

const AppointmentForm = () => {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState('');
  const [selectedDateTime, setSelectedDateTime] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${config.API_BASE_URL}/api/clients`);
      setClients(response.data.clients);
    } catch (error) {
      console.error('Error fetching clients:', error);
      setError('Failed to load clients. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedClient || !selectedDateTime) {
      setError('Please fill in all required fields.');
      return;
    }

    if (selectedDateTime <= new Date()) {
      setError('Appointment time must be in the future.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      setSuccess('');

      const client = clients.find(c => c.id === selectedClient);
      
      const response = await axios.post(`${config.API_BASE_URL}/api/appointments`, {
        appointment: {
          client_id: client.external_id,
          time: selectedDateTime.toISOString(),
        },
      });

      setSuccess('Appointment scheduled successfully!');
      
      // Redirect to appointments list after a short delay
      setTimeout(() => {
        navigate('/appointments');
      }, 2000);
      
    } catch (error) {
      console.error('Error creating appointment:', error);
      setError(error.response?.data?.error || 'Failed to schedule appointment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelectedClient('');
    setSelectedDateTime(new Date());
    setError('');
    setSuccess('');
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          Schedule New Appointment
        </Typography>

        <Card>
          <CardContent>
            <form onSubmit={handleSubmit}>
              {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
                </Alert>
              )}

              {success && (
                <Alert severity="success" sx={{ mb: 3 }}>
                  {success}
                </Alert>
              )}

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel>Select Client</InputLabel>
                    <Select
                      value={selectedClient}
                      label="Select Client"
                      onChange={(e) => setSelectedClient(e.target.value)}
                    >
                      {clients.map((client) => (
                        <MenuItem key={client.id} value={client.id}>
                          <Box>
                            <Typography variant="body1">{client.name}</Typography>
                            <Typography variant="caption" color="text.secondary">
                              {client.email} • {client.phone}
                            </Typography>
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={6}>
                  <DateTimePicker
                    label="Appointment Date & Time"
                    value={selectedDateTime}
                    onChange={setSelectedDateTime}
                    renderInput={(params) => <TextField {...params} fullWidth required />}
                    minDateTime={new Date()}
                    ampm={true}
                  />
                </Grid>
              </Grid>

              <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={submitting}
                  startIcon={submitting ? <CircularProgress size={20} /> : null}
                >
                  {submitting ? 'Scheduling...' : 'Schedule Appointment'}
                </Button>
                
                <Button
                  type="button"
                  variant="outlined"
                  size="large"
                  onClick={handleReset}
                  disabled={submitting}
                >
                  Reset
                </Button>
                
                <Button
                  type="button"
                  variant="text"
                  size="large"
                  onClick={() => navigate('/appointments')}
                  disabled={submitting}
                >
                  Cancel
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </LocalizationProvider>
  );
};

export default AppointmentForm;
