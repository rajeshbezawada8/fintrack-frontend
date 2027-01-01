import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import type { ReportType } from "../types/reportTypes";

interface Props {
  value: ReportType;
  onChange: (value: ReportType) => void;
}

const ReportTypeSelector = ({ value, onChange }: Props) => {
  return (
    <FormControl fullWidth size="small">
      <InputLabel>Report Type</InputLabel>

      <Select
        value={value}
        label="Report Type"
        onChange={(event) => onChange(event.target.value as ReportType)}
      >
        <MenuItem value="PORTFOLIO">Portfolio Report</MenuItem>
        <MenuItem value="TRANSACTION">Transaction Report</MenuItem>
        <MenuItem value="PROFIT_LOSS">Profit & Loss Report</MenuItem>
      </Select>
    </FormControl>
  );
};

export default ReportTypeSelector;