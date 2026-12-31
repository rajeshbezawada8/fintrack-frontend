import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { allocationData } from "../data/dashboardData";

const COLORS = [
  "#173B67",
  "#14B8A6",
  "#F59E0B",
  "#8B5CF6",
];

function AssetAllocation() {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #E5E7EB",
        borderRadius: 3,
        height: "100%",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
          }}
        >
          Asset Allocation
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
          }}
        >
          Distribution of investments
        </Typography>

        <Box
          sx={{
            width: "100%",
            height: 250,
          }}
        >
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>
              <Pie
                data={allocationData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={3}
              >
                {allocationData.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value) =>
                  `₹${Number(value).toLocaleString("en-IN")}`
                }
              />
            </PieChart>
          </ResponsiveContainer>
        </Box>

        {allocationData.map((item, index) => (
          <Box
            key={item.name}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mt: 1,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: COLORS[index],
                }}
              />

              <Typography variant="body2">
                {item.name}
              </Typography>
            </Box>

            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
              }}
            >
              ₹{item.value.toLocaleString("en-IN")}
            </Typography>
          </Box>
        ))}
      </CardContent>
    </Card>
  );
}

export default AssetAllocation;