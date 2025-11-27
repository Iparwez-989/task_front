import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { updateUser } from '../features/auth/authSlice';
import { Container, Box, Typography, TextField, Button, Grid, Paper, CircularProgress, Avatar, IconButton, Stack, Divider } from '@mui/material';
import { toast } from 'react-toastify';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import EditIcon from '@mui/icons-material/Edit';

function Profile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoading } = useSelector(
    (state) => state.auth
  );

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    phoneNumber: '',
    address: '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        bio: user.bio || '',
        phoneNumber: user.phoneNumber || '',
        address: user.address || '',
      });
    }
  }, [user, navigate]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!user) return;

    const { email, ...updateData } = formData; 
    
    dispatch(updateUser(updateData))
      .unwrap()
      .then(() => {
        toast.success('Profile updated successfully');
        setIsEditing(false);
      })
      .catch((err) => {
        toast.error(err || 'Failed to update profile');
      });
  };

  if (isLoading) {
    return <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh'}}><CircularProgress color="inherit" /></Box>;
  }

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Paper elevation={0} sx={{ p: 5, borderRadius: 4, border: '1px solid #eee', position: 'relative' }}>
        
        {!isEditing && (
            <Box sx={{ position: 'absolute', top: 20, right: 20 }}>
                <IconButton onClick={() => setIsEditing(true)} color="primary">
                    <EditIcon />
                </IconButton>
            </Box>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
            <Avatar sx={{ width: 100, height: 100, bgcolor: 'primary.main', mb: 2, fontSize: 40 }}>
                <PersonOutlineIcon sx={{ fontSize: 50 }} />
            </Avatar>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
                {user?.name}
            </Typography>
            <Typography variant="body1" color="text.secondary">
                {user?.email}
            </Typography>
        </Box>

        {isEditing ? (
            <Box component="form" onSubmit={onSubmit} noValidate>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>Edit Profile</Typography>
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                    name="name"
                    required
                    fullWidth
                    id="name"
                    label="Full Name"
                    value={formData.name}
                    onChange={onChange}
                    variant="outlined"
                />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                    required
                    fullWidth
                    id="email"
                    label="Email Address"
                    name="email"
                    value={formData.email}
                    disabled
                    variant="outlined"
                />
                </Grid>
                <Grid size={{ xs: 12 }}>
                <TextField
                    fullWidth
                    id="bio"
                    label="Bio"
                    name="bio"
                    multiline
                    rows={4}
                    value={formData.bio}
                    onChange={onChange}
                    variant="outlined"
                    placeholder="Tell us a little about yourself..."
                />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                    fullWidth
                    id="phoneNumber"
                    label="Phone Number"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={onChange}
                    variant="outlined"
                />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                    fullWidth
                    id="address"
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={onChange}
                    variant="outlined"
                />
                </Grid>
            </Grid>
            
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                <Button 
                    variant="outlined" 
                    onClick={() => setIsEditing(false)}
                    sx={{ borderRadius: 20, px: 4 }}
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    sx={{ px: 5, borderRadius: 20 }}
                >
                    Save Changes
                </Button>
            </Box>
            </Box>
        ) : (
            <Box sx={{ mt: 4 }}>
                <Divider sx={{ mb: 4 }} />
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12 }}>
                        <Typography variant="subtitle2" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1, mb: 1 }}>
                            Bio
                        </Typography>
                        <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
                            {user?.bio || 'No bio added yet.'}
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="subtitle2" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1, mb: 1 }}>
                            Phone Number
                        </Typography>
                        <Typography variant="body1">
                            {user?.phoneNumber || 'Not provided'}
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="subtitle2" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1, mb: 1 }}>
                            Address
                        </Typography>
                        <Typography variant="body1">
                            {user?.address || 'Not provided'}
                        </Typography>
                    </Grid>
                </Grid>
            </Box>
        )}
      </Paper>
    </Container>
  );
}

export default Profile;
