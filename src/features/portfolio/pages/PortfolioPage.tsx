import { useState } from "react";

import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  Snackbar,
  Alert,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import PortfolioSummary from "../components/PortfolioSummary";
import HoldingsTable from "../components/HoldingsTable";
import InvestmentDialog from "../components/InvestmentDialog";

import { initialHoldings } from "../data/portfolioData";

import type {
  Holding,
  AssetType,
  InvestmentAction,
  InvestmentFormData,
} from "../types/portfolioTypes";

function PortfolioPage() {

  const [holdings, setHoldings] =
    useState<Holding[]>(initialHoldings);

  const [activeTab, setActiveTab] =
    useState<"ALL" | AssetType>("ALL");

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [selectedAction, setSelectedAction] =
    useState<InvestmentAction>("BUY");

  const [selectedHolding, setSelectedHolding] =
    useState<Holding | null>(null);

  const [notification, setNotification] =
    useState("");

  const filteredHoldings = holdings.filter(
    (holding) =>
      activeTab === "ALL" ||
      holding.assetType === activeTab
  );

  const handleOpenDialog = (
    holding: Holding,
    action: InvestmentAction
  ) => {
    setSelectedHolding(holding);
    setSelectedAction(action);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedHolding(null);
  };

  const handleInvestmentSubmit = (
    data: InvestmentFormData
  ) => {

    setHoldings((previousHoldings) =>
      previousHoldings.map((holding) => {

        if (holding.id !== data.holdingId) {
          return holding;
        }

        if (selectedAction === "BUY") {

          const newQuantity =
            holding.quantity + data.quantity;

          const newAverageBuyPrice =
            (
              holding.quantity *
                holding.averageBuyPrice +
              data.quantity * data.price
            ) / newQuantity;

          return {
            ...holding,
            quantity: newQuantity,
            averageBuyPrice: newAverageBuyPrice,
          };
        }

        return {
          ...holding,
          quantity: holding.quantity - data.quantity,
        };

      }).filter((holding) => holding.quantity > 0)
    );

    setNotification(
      `${selectedAction} transaction updated successfully in demo holdings.`
    );
  };

  return (
    <Box>

      {/* Page Header */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: {
            xs: "flex-start",
            sm: "center",
          },
          flexDirection: {
            xs: "column",
            sm: "row",
          },
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700 }}
          >
            My Portfolio
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Track and manage your investments.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            if (holdings.length > 0) {
              handleOpenDialog(
                holdings[0],
                "BUY"
              );
            }
          }}
          disabled={holdings.length === 0}
        >
          Buy Investment
        </Button>

      </Box>

      {/* Portfolio Summary */}

      <Box sx={{ mb: 4 }}>
        <PortfolioSummary holdings={holdings} />
      </Box>

      {/* Investment Holdings */}

      <Box
        sx={{
          mb: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 2,
          }}
        >
          My Investments
        </Typography>

        <Tabs
          value={activeTab}
          onChange={(_, newValue) =>
            setActiveTab(newValue)
          }
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            mb: 3,
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <Tab label="All Assets" value="ALL" />

          <Tab label="Stocks" value="STOCK" />

          <Tab
            label="Mutual Funds"
            value="MUTUAL_FUND"
          />

          <Tab label="Bonds" value="BOND" />
        </Tabs>

      </Box>

      <HoldingsTable
        holdings={filteredHoldings}
        onBuy={(holding) =>
          handleOpenDialog(holding, "BUY")
        }
        onSell={(holding) =>
          handleOpenDialog(holding, "SELL")
        }
      />

      {/* Buy / Sell Dialog */}

      <InvestmentDialog
        open={dialogOpen}
        action={selectedAction}
        holding={selectedHolding}
        onClose={handleCloseDialog}
        onSubmit={handleInvestmentSubmit}
      />

      {/* Transaction Notification */}

      <Snackbar
        open={notification !== ""}
        autoHideDuration={3000}
        onClose={() => setNotification("")}
      >
        <Alert
          severity="success"
          onClose={() => setNotification("")}
        >
          {notification}
        </Alert>
      </Snackbar>

    </Box>
  );
}

export default PortfolioPage;