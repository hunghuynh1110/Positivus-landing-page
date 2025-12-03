import { Grid, Typography } from "@mui/material";

function OpeningQuote({
  mainContent,
  secondaryContent,
}: {
  mainContent?: string;
  secondaryContent?: string;
}) {
  return (
    <Grid container spacing={2} mt={5} mb={5}>
      <Grid
        size="auto"
        sx={{
          backgroundColor: "#B9FF66",
          padding: 0.5,
          borderRadius: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography variant="h5">{mainContent}</Typography>
      </Grid>

      <Grid size={5}>
        <Typography variant="subtitle1" sx={{ fontSize: 14 }}>
          {secondaryContent}
        </Typography>
      </Grid>
      <Grid size="auto"></Grid>
    </Grid>
  );
}

export default OpeningQuote;
