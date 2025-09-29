import React, { useEffect, useState } from "react";
import { Grid, Paper, Typography, Box, LinearProgress } from "@mui/material";
import SummaryCard from "../components/SummaryCard";
import api from "../services/api";
import { asCurrency } from "../utils/format";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    api
      .getSummary()
      .then((data) => {
        if (mounted) setSummary(data);
      })
      .catch(() => {
        // fallback sample
        if (mounted)
          setSummary({
            balance: 45000,
            monthlyExpenses: 12000,
            monthlySavings: 8000,
            forecast: [
              { month: "Jan", value: 30000 },
              { month: "Feb", value: 32000 },
              { month: "Mar", value: 34500 },
              { month: "Apr", value: 36000 },
              { month: "May", value: 39000 },
            ],
          });
      })
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} md={3}>
          <SummaryCard
            title="Balance"
            value={asCurrency(summary?.balance || 0)}
            subtitle="Total available balance"
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <SummaryCard
            title="Monthly Expense"
            value={asCurrency(summary?.monthlyExpenses || 0)}
            subtitle="Last 30 days"
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <SummaryCard
            title="Monthly Savings"
            value={asCurrency(summary?.monthlySavings || 0)}
            subtitle="Planned savings"
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <SummaryCard
            title="Goals Progress"
            value={`${Math.round(summary?.progress || 45)}%`}
            subtitle="Goal achievement"
          />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              Balance Forecast
            </Typography>
            <Box sx={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={summary?.forecast || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#0B74FF"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              Savings Goal
            </Typography>
            <Typography variant="h6">{asCurrency(150000)}</Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2">Target for holiday trip</Typography>
              <LinearProgress
                variant="determinate"
                value={summary?.progress || 45}
                sx={{ height: 10, borderRadius: 5, mt: 1 }}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
