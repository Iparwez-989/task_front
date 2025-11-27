import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTask } from '../features/tasks/taskSlice';
import { Box, TextField, Button, Select, MenuItem, InputLabel, FormControl, Paper, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

function TaskForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');

  const dispatch = useDispatch();

  const onSubmit = (e) => {
    e.preventDefault();

    dispatch(createTask({ title, description, status }));
    setTitle('');
    setDescription('');
    setStatus('pending');
  };

  return (
    <Paper elevation={0} sx={{ p: 3, mb: 4, border: '1px solid #eee', borderRadius: 3 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Create New Task</Typography>
      <Box component="form" onSubmit={onSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="What needs to be done?"
          variant="outlined"
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          size="small"
          sx={{ backgroundColor: '#fff' }}
        />
        <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
                label="Description (optional)"
                variant="outlined"
                fullWidth
                multiline
                rows={1}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                size="small"
                sx={{ backgroundColor: '#fff' }}
            />
            <FormControl sx={{ minWidth: 120 }} size="small">
                <InputLabel id="status-select-label">Status</InputLabel>
                <Select
                labelId="status-select-label"
                id="status-select"
                value={status}
                label="Status"
                onChange={(e) => setStatus(e.target.value)}
                sx={{ backgroundColor: '#fff' }}
                >
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="in-progress">In Progress</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                </Select>
            </FormControl>
        </Box>
        <Button 
            type="submit" 
            variant="contained" 
            color="primary" 
            startIcon={<AddIcon />}
            sx={{ alignSelf: 'flex-start', borderRadius: 20, px: 3 }}
        >
          Add Task
        </Button>
      </Box>
    </Paper>
  );
}

export default TaskForm;
