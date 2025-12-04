import Divider from "@mui/material/Divider";
export default function Divider2({
  orientation,
  color,
  spacing,
}: {
  orientation?: "horizontal" | "vertical";
  color?: string;
  spacing?: string;
}) {
  return (
    <Divider
      variant="middle"
      orientation={orientation}
      flexItem={orientation === "vertical"}
      sx={{
        ...(orientation === "vertical"
          ? {
              borderRight: "1px solid " + color,
              transform: "scaleX(0.5)",
              transformOrigin: "left",
              mx: spacing,
            }
          : {
              borderBottom: "1px solid " + color,
              transform: "scaleY(0.5)",
              transformOrigin: "top",
              my: spacing,
            }),
      }}
    />
  );
}
