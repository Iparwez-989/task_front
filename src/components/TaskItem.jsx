import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, updateTask } from '../features/tasks/taskSlice';
import { Card, CardContent, Typography, IconButton, Box, Chip, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

function TaskItem({ task }) {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description,
    status: task.status,
  });

  const handleClickOpen = () => {
    setFormData({
      title: task.title,
      description: task.description,
      status: task.status,
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e) => {
      setFormData({
          ...formData,
          [e.target.name]: e.target.value
      })
  }

  const handleUpdate = () => {
      dispatch(updateTask({ id: task._id, taskData: formData }));
      setOpen(false);
  }

  const getStatusColor = (status) => {
      switch(status) {
          case 'completed': return { bg: '#e8f5e9', color: '#2e7d32' };
          case 'in-progress': return { bg: '#fff3e0', color: '#ef6c00' };
          default: return { bg: '#f5f5f5', color: '#757575' };
      }
  };

  const statusStyle = getStatusColor(task.status);

  return (
    <Card elevation={0} sx={{ mb: 2, border: '1px solid #f0f0f0', borderRadius: 3, transition: 'all 0.2s', '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.05)', borderColor: 'transparent' } }}>
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
            <Typography variant="h6" component="div" sx={{ fontWeight: 600, fontSize: '1.1rem' }}>
                {task.title}
            </Typography>
            <Chip 
                label={task.status.replace('-', ' ')} 
                size="small"
                sx={{ 
                    bgcolor: statusStyle.bg, 
                    color: statusStyle.color,
                    fontWeight: 600,
                    textTransform: 'capitalize',
                    borderRadius: '8px'
                }}
            />
        </Box>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: '20px' }}>
          {task.description}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
            <Typography variant="caption" color="text.disabled">
                {new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </Typography>
            <Box>
                <IconButton 
                    aria-label="edit" 
                    onClick={handleClickOpen}
                    size="small"
                    sx={{ mr: 1, color: '#9e9e9e' }}
                >
                <EditOutlinedIcon fontSize="small" />
                </IconButton>
                <IconButton 
                    aria-label="delete" 
                    onClick={() => dispatch(deleteTask(task._id))}
                    size="small"
                    sx={{ color: '#9e9e9e', '&:hover': { color: '#ef5350' } }}
                >
                <DeleteOutlineIcon fontSize="small" />
                </IconButton>
            </Box>
        </Box>
      </CardContent>

      <Dialog open={open} onClose={handleClose} PaperProps={{ sx: { borderRadius: 3, padding: 1 } }}>
        <DialogTitle sx={{ fontWeight: 600 }}>Edit Task</DialogTitle>
        <DialogContent>
            <TextField
                autoFocus
                margin="dense"
                name="title"
                label="Task Title"
                type="text"
                fullWidth
                variant="outlined"
                value={formData.title}
                onChange={handleChange}
                sx={{ mt: 1 }}
            />
            <TextField
                margin="dense"
                name="description"
                label="Description"
                type="text"
                fullWidth
                multiline
                rows={3}
                variant="outlined"
                value={formData.description}
                onChange={handleChange}
            />
            <FormControl fullWidth margin="dense">
                <InputLabel>Status</InputLabel>
                <Select
                    name="status"
                    value={formData.status}
                    label="Status"
                    onChange={handleChange}
                >
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="in-progress">In Progress</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                </Select>
            </FormControl>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={handleClose} color="inherit">Cancel</Button>
          <Button onClick={handleUpdate} variant="contained" disableElevation>Update</Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
}

export default TaskItem;
