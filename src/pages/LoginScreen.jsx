import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

function LoginScreen({ onLogin }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={12}
        sx={{
          width: 450,
          p: 5,
          borderRadius: 5,
          background: "#FFFFFF",
          border: "1px solid #CBD5E1",
          boxShadow:
            "0px 10px 40px rgba(0,0,0,0.5)",
        }}
      >
        {/* Logo Area */}

        <Typography
          variant="h3"
          align="center"
          sx={{
            color: "#0F172A",
            fontWeight: 700,
            mb: 1,
          }}
        >
          Cogniflow
        </Typography>

        <Typography
          align="center"
          sx={{
            color: "#14B8A6",
            fontWeight: 600,
            mb: 4,
            letterSpacing: 1,
          }}
        >
          INTELLIGENT CLINICAL WORKSPACE
        </Typography>

        <Typography
          align="center"
          sx={{
            color: "#475569",
            mb: 4,
            fontSize: 15,
          }}
        >
          Welcome Back
        </Typography>

        <TextField
          fullWidth
          label="Username"
          margin="normal"
          variant="outlined"
          InputLabelProps={{
            style: { color: "#94A3B8" },
          }}
          sx={{
            mb: 2,
            "& .MuiOutlinedInput-root": {
              color: "#0F172A",
              "& fieldset": {
                borderColor: "#475569",
              },
              "&:hover fieldset": {
                borderColor: "#14B8A6",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#14B8A6",
              },
            },
          }}
        />

        <TextField
          fullWidth
          type="password"
          label="Password"
          margin="normal"
          variant="outlined"
          InputLabelProps={{
            style: { color: "#94A3B8" },
          }}
          sx={{
            mb: 1,
            "& .MuiOutlinedInput-root": {
              color: "#0F172A",
              "& fieldset": {
                borderColor: "#475569",
              },
              "&:hover fieldset": {
                borderColor: "#14B8A6",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#14B8A6",
              },
            },
          }}
        />

        <FormControlLabel
          sx={{
            color: "#CBD5E1",
            mt: 1,
          }}
          control={
            <Checkbox
              sx={{
                color: "#14B8A6",
                "&.Mui-checked": {
                  color: "#14B8A6",
                },
              }}
            />
          }
          label="Remember Me"
        />

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 3,
            height: 55,
            borderRadius: 3,
            fontSize: 16,
            fontWeight: 700,
            textTransform: "none",
            background:
              "linear-gradient(90deg,#0D9488,#14B8A6)",
            "&:hover": {
              background:
                "linear-gradient(90deg,#0F766E,#0D9488)",
            },
          }}
          onClick={onLogin}
        >
          Sign In
        </Button>
      </Paper>
    </Box>
  );
}

export default LoginScreen;