import { Box, Typography, Grid } from "@mui/material";
import AnalyticsSummary from "../components/AnalyticsSummary";
import PerformanceChart from "../components/PerformanceChart";
import AllocationChart from "../components/AllocationChart";
import MonthlyReturnsChart from "../components/MonthlyReturnsChart";
import TopPerformers from "../components/TopPerformers";

const AnalyticsPage = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Investment Analytics
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Understand your portfolio performance and investment growth.
      </Typography>

      <AnalyticsSummary />

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <PerformanceChart />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <AllocationChart />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <MonthlyReturnsChart />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TopPerformers />
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsPage;