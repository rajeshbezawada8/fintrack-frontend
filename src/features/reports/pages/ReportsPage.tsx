import { useMemo, useState } from "react";
import { Box, Typography, Card, CardContent } from "@mui/material";
import ReportSummary from "../components/ReportSummary";
import ReportFiltersComponent from "../components/ReportFilters";
import ReportTable from "../components/ReportTable";
import { reportData } from "../data/reportData";
import type { ReportFilters } from "../types/reportTypes";

const initialFilters: ReportFilters = {
  reportType: "TRANSACTION",
  fromDate: "",
  toDate: "",
  search: "",
};

const ReportsPage = () => {
  const [filters, setFilters] = useState<ReportFilters>(initialFilters);

  const filteredRecords = useMemo(() => {
    return reportData.filter((record) => {
      const matchesSearch =
        record.description
          .toLowerCase()
          .includes(filters.search.toLowerCase()) ||
        record.category
          .toLowerCase()
          .includes(filters.search.toLowerCase());

      const matchesFromDate =
        !filters.fromDate || record.date >= filters.fromDate;

      const matchesToDate =
        !filters.toDate || record.date <= filters.toDate;

      return matchesSearch && matchesFromDate && matchesToDate;
    });
  }, [filters]);

  const handleReset = () => {
    setFilters(initialFilters);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Reports
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Generate and review your investment reports.
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Report Filters
          </Typography>

          <ReportFiltersComponent
            filters={filters}
            onChange={setFilters}
            onReset={handleReset}
          />
        </CardContent>
      </Card>

      <Box sx={{ mb: 3 }}>
        <ReportSummary records={filteredRecords} />
      </Box>

      <ReportTable records={filteredRecords} />
    </Box>
  );
};

export default ReportsPage;