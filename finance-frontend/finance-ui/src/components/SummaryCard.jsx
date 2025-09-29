import React from 'react'
import { Card, CardContent, Typography, Box } from '@mui/material'

export default function SummaryCard({ title, value, subtitle }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="subtitle2" gutterBottom>{title}</Typography>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>{value}</Typography>
        {subtitle && <Typography variant="caption" color="text.secondary">{subtitle}</Typography>}
      </CardContent>
    </Card>
  )
}
