import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { TextField, MenuItem, Button, Typography, Paper, Box } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';

function TaskForm() {
  const [task, setTask] = useState({ title: '', description: '', dueDate: '', priority: 'Low', status: 'Pending' });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) axios.get(`/api/tasks/${id}`).then((res) => setTask(res.data.data));
  }, [id]);

  const handleChange = (e) => setTask({ ...task, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    (id ? axios.put(`/api/tasks/${id}`, task) : axios.post('/api/tasks', task))
      .then(() => navigate('/'))
      .catch(console.error);
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" mb={2}>{id ? 'Edit Task' : 'New Task'}</Typography>
      <Box component="form" display="flex" flexDirection="column" gap={2} onSubmit={handleSubmit}>
        <TextField label="Title" name="title" value={task.title} onChange={handleChange} required />
        <TextField label="Description" name="description" multiline rows={4} value={task.description} onChange={handleChange} />
        <TextField type="date" label="Due Date" name="dueDate" InputLabelProps={{ shrink: true }} value={task.dueDate ? task.dueDate.split('T')[0] : ''} onChange={handleChange} />
        <TextField select label="Priority" name="priority" value={task.priority} onChange={handleChange}>
          {['Low', 'Medium', 'High'].map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
        </TextField>
        <TextField select label="Status" name="status" value={task.status} onChange={handleChange}>
          {['Pending', 'Completed'].map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
        <Button variant="contained" type="submit">{id ? 'Update' : 'Create'} Task</Button>
      </Box>
    </Paper>
  );
}

export default TaskForm;
