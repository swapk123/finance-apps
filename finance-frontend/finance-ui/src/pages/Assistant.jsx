import React, { useState } from 'react'
import { Paper, Typography, Box, TextField, Button, List, ListItem, ListItemText } from '@mui/material'
import api from '../services/api'

export default function Assistant() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I can help you with budgeting, forecasts, or expense advice. Ask me anything.' }
  ])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)

  const send = async () => {
    if (!text.trim()) return
    const userMsg = { from: 'user', text: text.trim() }
    setMessages((m) => [...m, userMsg])
    setText('')
    setLoading(true)
    try {
      const res = await api.sendMessage({ message: userMsg.text })
      // expect res.reply or res.message
      const reply = res.reply || res.message || JSON.stringify(res)
      setMessages((m) => [...m, { from: 'bot', text: reply }])
    } catch (err) {
      setMessages((m) => [...m, { from: 'bot', text: 'Assistant unavailable — check backend. ' + err.message }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Assistant</Typography>
      <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 500 }}>
        <List sx={{ overflow: 'auto', flex: 1 }}>
          {messages.map((m, i) => (
            <ListItem key={i} sx={{ justifyContent: m.from === 'user' ? 'flex-end' : 'flex-start' }}>
              <ListItemText
                primary={m.text}
                sx={{
                  textAlign: m.from === 'user' ? 'right' : 'left',
                  bgcolor: m.from === 'user' ? 'primary.main' : 'grey.100',
                  color: m.from === 'user' ? 'white' : 'text.primary',
                  p: 1,
                  borderRadius: 1,
                  maxWidth: '70%'
                }}
              />
            </ListItem>
          ))}
        </List>

        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
          <TextField fullWidth value={text} onChange={(e)=>setText(e.target.value)} placeholder="Ask the assistant..." />
          <Button variant="contained" onClick={send} disabled={loading}>Send</Button>
        </Box>
      </Paper>
    </Box>
  )
}
