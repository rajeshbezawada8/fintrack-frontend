import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle: string;
  color?: string;
}

function SummaryCard({
  title,
  value,
  subtitle,
  color = "#173B67",
}: SummaryCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #E5E7EB",
        borderRadius: 3,
        height: "100%",
      }}
    >
      <CardContent
        sx={{
          p: 3,
        }}
      >
        <Typography
          variant="body2"
          color="text.secondary"
        >
          {title}
        </Typography>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            mt: 2,
            color,
          }}
        >
          {value}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            mt: 1,
            display: "block",
          }}
        >
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default SummaryCard;