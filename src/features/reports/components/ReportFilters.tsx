
import { Box, TextField, Button } from "@mui/material";
import type { ReportFilters } from "../types/reportTypes";
import ReportTypeSelector from "./ReportTypeSelector";

interface Props {
  filters: ReportFilters;
  onChange: (filters: ReportFilters) => void;
  onReset: () => void;
}

const ReportFiltersComponent = ({
  filters,
  onChange,
  onReset,
}: Props) => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(5, 1fr)",
        },
        gap: 2,
        alignItems: "center",
      }}
    >
      <ReportTypeSelector
        value={filters.reportType}
        onChange={(value) =>
          onChange({ ...filters, reportType: value })
        }
      />

      <TextField
        fullWidth
        size="small"
        type="date"
        label="From Date"
        value={filters.fromDate}
        onChange={(event) =>
          onChange({ ...filters, fromDate: event.target.value })
        }
        slotProps={{
          inputLabel: { shrink: true },
        }}
      />

      <TextField
        fullWidth
        size="small"
        type="date"
        label="To Date"
        value={filters.toDate}
        onChange={(event) =>
          onChange({ ...filters, toDate: event.target.value })
        }
        slotProps={{
          inputLabel: { shrink: true },
        }}
      />

      <TextField
        fullWidth
        size="small"
        label="Search"
        placeholder="Search report..."
        value={filters.search}
        onChange={(event) =>
          onChange({ ...filters, search: event.target.value })
        }
      />

      <Button
        fullWidth
        variant="outlined"
        onClick={onReset}
      >
        Reset
      </Button>
    </Box>
  );
};

export default ReportFiltersComponent;
