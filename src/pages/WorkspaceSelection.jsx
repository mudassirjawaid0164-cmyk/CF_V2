import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Radio,
  FormControlLabel,
} from "@mui/material";

function WorkspaceSelection({
  onContinue,
}) {
  const [workspace, setWorkspace] =
    useState("hybrid");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#F8FAFC",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
      }}
    >
      <Paper
        elevation={2}
        sx={{
          width: 850,
          p: 5,
          borderRadius: 4,
          background: "#FFFFFF",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#0F172A",
            mb: 1,
          }}
        >
          Select Clinical Workspace
        </Typography>

        <Typography
          sx={{
            color: "#64748B",
            mb: 4,
          }}
        >
          Choose how you would like to document patient encounters.
        </Typography>

        {/* Voice Workspace */}

        <Paper
          onClick={() =>
            setWorkspace("voice")
          }
          sx={{
            p: 3,
            mb: 2,
            cursor: "pointer",
            border:
              workspace === "voice"
                ? "2px solid #14B8A6"
                : "1px solid #CBD5E1",
            borderRadius: 3,
          }}
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography
                fontWeight={700}
                color="#0F172A"
              >
                🎤 Voice Workspace
              </Typography>

              <Typography
                color="#64748B"
              >
                Dictation-first clinical workflow
              </Typography>
            </Box>

            <Radio
              checked={
                workspace === "voice"
              }
            />
          </Box>
        </Paper>

        {/* Hybrid Workspace */}

        <Paper
          onClick={() =>
            setWorkspace("hybrid")
          }
          sx={{
            p: 3,
            mb: 2,
            cursor: "pointer",
            border:
              workspace === "hybrid"
                ? "2px solid #2563EB"
                : "1px solid #CBD5E1",
            borderRadius: 3,
          }}
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography
                fontWeight={700}
                color="#0F172A"
              >
                ⚡ Hybrid Workspace
              </Typography>

              <Typography
                color="#64748B"
              >
                Voice + Manual documentation
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  color: "#2563EB",
                  fontWeight: 600,
                }}
              >
                Recommended
              </Typography>
            </Box>

            <Radio
              checked={
                workspace === "hybrid"
              }
            />
          </Box>
        </Paper>

        {/* Traditional Workspace */}

        <Paper
          onClick={() =>
            setWorkspace(
              "traditional"
            )
          }
          sx={{
            p: 3,
            mb: 3,
            cursor: "pointer",
            border:
              workspace ===
              "traditional"
                ? "2px solid #64748B"
                : "1px solid #CBD5E1",
            borderRadius: 3,
          }}
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography
                fontWeight={700}
                color="#0F172A"
              >
                📝 Traditional Workspace
              </Typography>

              <Typography
                color="#64748B"
              >
                Keyboard-driven documentation
              </Typography>
            </Box>

            <Radio
              checked={
                workspace ===
                "traditional"
              }
            />
          </Box>
        </Paper>

        <FormControlLabel
          control={<Radio />}
          label="Remember my workspace choice"
        />

        <Button
          fullWidth
          variant="contained"
          onClick={onContinue}
          sx={{
            mt: 3,
            height: 55,
            borderRadius: 3,
            background: "#0D9488",
            textTransform: "none",
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          Continue
        </Button>
      </Paper>
    </Box>
  );
}

export default WorkspaceSelection;