import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Button, Typography, Paper } from '@mui/material';
import TaskList from '../components/TaskList';
import { Link } from 'react-router-dom';

function TaskListPage() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: '', priority: '' });

  useEffect(() => {
    async function fetchTasks() {
      try {
        const res = await axios.get('/api/tasks', { params: filters });
        setTasks(res.data.data);
      } catch (err) {
        console.error('Failed to fetch tasks:', err);
      }
    }
    fetchTasks();
  }, [filters]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/tasks/${id}`);
      // Re-fetch after deletion
      const res = await axios.get('/api/tasks', { params: filters });
      setTasks(res.data.data);
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  return (
    <Box
      p={4}
      sx={{
        backgroundColor: '#e6f0ff', // light pastel blue background
        minHeight: '100vh',
      }}
    >
      <Paper
        elevation={6}
        sx={{
          maxWidth: 1200,
          margin: '0 auto',
          p: 4,
          borderRadius: 3,
          backgroundColor: '#fafafa', // light gray-white card background
          boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
        }}
      >
        {/* Header row with centered title and right aligned button */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={4}
          flexWrap="wrap"
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: '700',
              flexGrow: 1,
              textAlign: 'center',
              color: '#3366cc', // softer blue color
              userSelect: 'none',
              textShadow: '0 1px 1px rgba(0,0,0,0.1)',
            }}
          >
            Taskify App
          </Typography>

          <Box sx={{ flexBasis: 'auto' }}>
            <Button
              variant="contained"
              component={Link}
              to="/tasks/new"
              sx={{
                backgroundColor: '#80b3ff', // pastel blue button
                color: '#003366',
                fontWeight: 600,
                minWidth: 130,
                mt: { xs: 2, sm: 0 },
                '&:hover': {
                  backgroundColor: '#4d94ff',
                  color: '#fff',
                },
                boxShadow: '0 2px 6px rgba(0, 102, 204, 0.3)',
                borderRadius: 2,
                textTransform: 'none',
              }}
            >
              Add Task
            </Button>
          </Box>
        </Box>

        {/* Task table */}
        <TaskList tasks={tasks} onDelete={handleDelete} />
      </Paper>
    </Box>
  );
}

export default TaskListPage;





