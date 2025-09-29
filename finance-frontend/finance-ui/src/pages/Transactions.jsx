import React, { useEffect, useState } from 'react'
import { Paper, Typography, Table, TableHead, TableRow, TableCell, TableBody, Box, Button, Modal, TextField, MenuItem } from '@mui/material'
import api from '../services/api'
import { asCurrency } from '../utils/format'

const categories = ['Food', 'Transport', 'Bills', 'Entertainment', 'Salary', 'Other']

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ amount: '', category: 'Food', description: '' })

  useEffect(() => {
    api.getTransactions()
      .then((data) => setTransactions(data))
      .catch(() => {
        // fallback sample
        setTransactions([
          { id: 1, date: '2025-09-10', amount: -1200, category: 'Food', desc: 'Dinner' },
          { id: 2, date: '2025-09-09', amount: 50000, category: 'Salary', desc: 'Sep salary' },
        ])
      })
  }, [])

  const add = async () => {
    try {
      const payload = { amount: Number(form.amount), category: form.category, description: form.description, date: new Date().toISOString() }
      const newTx = await api.addTransaction(payload)
      setTransactions((s) => [newTx, ...s])
      setOpen(false)
      setForm({ amount: '', category: 'Food', description: '' })
    } catch (err) {
      // if backend not reachable push sample
      setTransactions((s) => [{ id: Date.now(), date: new Date().toISOString().slice(0,10), amount: Number(form.amount), category: form.category, desc: form.description }, ...s])
      setOpen(false)
    }
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Transactions</Typography>

      <Paper sx={{ p: 2, mb: 2 }}>
        <Button variant="contained" onClick={()=>setOpen(true)}>Add Transaction</Button>
      </Paper>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="right">Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map(tx => (
              <TableRow key={tx.id || tx._id}>
                <TableCell>{tx.date?.slice(0,10)}</TableCell>
                <TableCell>{tx.category}</TableCell>
                <TableCell>{tx.description || tx.desc}</TableCell>
                <TableCell align="right" sx={{ color: tx.amount < 0 ? 'error.main' : 'success.main' }}>
                  {asCurrency(tx.amount)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Modal open={open} onClose={()=>setOpen(false)}>
        <Paper sx={{ width: 400, p: 3, m: '100px auto' }}>
          <Typography variant="h6" gutterBottom>Add Transaction</Typography>
          <TextField label="Amount (negative for expense)" fullWidth value={form.amount} onChange={(e)=>setForm({...form, amount: e.target.value})} sx={{ mb: 1 }}/>
          <TextField select label="Category" fullWidth value={form.category} onChange={(e)=>setForm({...form, category: e.target.value})} sx={{ mb: 1 }}>
            {categories.map(c => <MenuItem value={c} key={c}>{c}</MenuItem>)}
          </TextField>
          <TextField label="Description" fullWidth value={form.description} onChange={(e)=>setForm({...form, description: e.target.value})} sx={{ mb: 2 }}/>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
            <Button onClick={()=>setOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={add}>Save</Button>
          </Box>
        </Paper>
      </Modal>
    </Box>
  )
}
