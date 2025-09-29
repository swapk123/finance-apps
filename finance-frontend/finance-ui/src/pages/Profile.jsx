import React, { useEffect, useState } from 'react'
import { Paper, Typography, TextField, Button } from '@mui/material'
import api from '../services/api'

export default function Profile() {
  const [profile, setProfile] = useState({ name: '', email: '' })
  useEffect(()=>{
    api.getProfile()
      .then(data => setProfile(data.user || data))
      .catch(()=>{})
  }, [])

  const save = async () => {
    // implement update endpoint if available, else just show success
    alert('Profile saved (implement /auth/update in backend).')
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>Profile</Typography>
      <TextField label="Name" value={profile.name || ''} onChange={(e)=>setProfile({...profile, name: e.target.value})} fullWidth sx={{mb:2}} />
      <TextField label="Email" value={profile.email || ''} disabled fullWidth sx={{mb:2}} />
      <Button variant="contained" onClick={save}>Save</Button>
    </Paper>
  )
}
