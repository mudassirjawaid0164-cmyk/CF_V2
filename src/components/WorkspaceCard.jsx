import { Card, CardActionArea, Typography } from "@mui/material";

function WorkspaceCard({
  title,
  color,
  selected,
  onClick,
  recommended,
}) {
  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: 3,
        background: "#1C1C1C",
        border: selected
          ? `2px solid ${color}`
          : "1px solid #333",
      }}
    >
      <CardActionArea
        onClick={onClick}
        sx={{ p: 3 }}
      >
        <Typography
          variant="h6"
          sx={{
            color,
            fontWeight: 700,
          }}
        >
          {title}
        </Typography>

        {recommended && (
          <Typography
            sx={{
              color: "#FFD700",
              mt: 1,
            }}
          >
            (RECOMMENDED)
          </Typography>
        )}
      </CardActionArea>
    </Card>
  );
}

export default WorkspaceCard;