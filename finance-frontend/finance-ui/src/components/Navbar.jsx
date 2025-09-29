import React from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import { useAuth } from '../context/AuthContext'
import NotificationsIcon from '@mui/icons-material/Notifications'

export default function Navbar() {
  const { user } = useAuth()
  return (
    <AppBar position="fixed" color="inherit" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          AI Financial Assistant
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton size="large">
            <NotificationsIcon />
          </IconButton>
          <Avatar alt={user?.name || 'U'} src={user?.avatar || ''} />
        </Box>
      </Toolbar>
    </AppBar>
  )
}
