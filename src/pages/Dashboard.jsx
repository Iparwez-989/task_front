import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { getTasks, reset } from '../features/tasks/taskSlice';
import { Container, Typography, Box, CircularProgress, TextField, Grid, MenuItem, Select, FormControl, InputLabel, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { tasks, isLoading, isError, message } = useSelector(
    (state) => state.tasks
  );

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    if (isError) {
      console.log(message);
    }

    if (!user) {
      navigate('/login');
    } else {
      dispatch(getTasks());
    }

    return () => {
      dispatch(reset());
    };
  }, [user, navigate, isError, message, dispatch]);

  const filteredTasks = tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesFilter = filterStatus === 'all' || task.status === filterStatus;
      return matchesSearch && matchesFilter;
  });

  if (isLoading) {
    return <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh'}}><CircularProgress color="inherit" /></Box>;
  }

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Box sx={{ mb: 5, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          Welcome back, {user && user.name.split(' ')[0]}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          You have {tasks.filter(t => t.status === 'pending').length} pending tasks
        </Typography>
      </Box>

      <TaskForm />

      <Box sx={{ mb: 4 }}>
          <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 8 }}>
                  <TextField 
                    fullWidth 
                    placeholder="Search tasks..." 
                    variant="outlined" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    size="small"
                    InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon color="action" />
                          </InputAdornment>
                        ),
                        sx: { backgroundColor: '#fff', borderRadius: 2 }
                      }}
                  />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Filter Status</InputLabel>
                    <Select
                        value={filterStatus}
                        label="Filter Status"
                        onChange={(e) => setFilterStatus(e.target.value)}
                        sx={{ backgroundColor: '#fff', borderRadius: 2 }}
                    >
                        <MenuItem value="all">All Tasks</MenuItem>
                        <MenuItem value="pending">Pending</MenuItem>
                        <MenuItem value="in-progress">In Progress</MenuItem>
                        <MenuItem value="completed">Completed</MenuItem>
                    </Select>
                  </FormControl>
              </Grid>
          </Grid>
      </Box>

      <Box>
        {filteredTasks.length > 0 ? (
          <Grid container spacing={2}>
             {filteredTasks.map((task) => (
                <Grid size={{ xs: 12 }} key={task._id}>
                    <TaskItem task={task} />
                </Grid>
             ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', py: 8, opacity: 0.6 }}>
              <Typography variant="h6">No tasks found</Typography>
              <Typography variant="body2">Create a new task to get started</Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
}

export default Dashboard;
