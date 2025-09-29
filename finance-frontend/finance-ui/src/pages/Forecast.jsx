import React, { useEffect, useState } from 'react'
import { Paper, Typography } from '@mui/material'
import api from '../services/api'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export default function Forecast() {
  const [data, setData] = useState([])

  useEffect(()=>{
    api.getForecast()
      .then((d) => setData(d))
      .catch(()=> {
        // fallback sample
        setData([
          { month: 'Jun', value: 30000 },
          { month: 'Jul', value: 32000 },
          { month: 'Aug', value: 35000 },
          { month: 'Sep', value: 38000 },
          { month: 'Oct', value: 41000 },
        ])
      })
  }, [])

  return (
    <div>
      <Typography variant="h4" gutterBottom>Forecast</Typography>
      <Paper sx={{ p: 2 }}>
        <Typography variant="subtitle1">Projected balance trend</Typography>
        <div style={{ height: 350 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#FF8C42" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Paper>
    </div>
  )
}
