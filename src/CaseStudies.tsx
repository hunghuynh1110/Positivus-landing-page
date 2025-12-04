import { Box, Typography, Divider } from "@mui/material";
import OpeningQuote from "./OpeningQuote";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import React from "react";
const casesContent = [
  {
    content:
      "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
    link: "test",
  },
  {
    content:
      "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
    link: "test",
  },
  {
    content:
      "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
    link: "test",
  },
];
function CaseStudies() {
  return (
    <>
      <OpeningQuote
        mainContent="Case Studies"
        secondaryContent="Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies"
      />
      <Box
        sx={{
          justifyContent: "center",
          padding: " 70px 70px 60px 60px",
          borderRadius: 10,
          backgroundColor: "black",
          color: "white",
          display: "flex",
          flexDirection: "row",
        }}
      >
        {casesContent.map((caseItem, index) => (
          <React.Fragment key={index}>
            <Box
              sx={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                fontSize: 18,
              }}
            >
              {caseItem.content}

              <Typography
                variant="inherit"
                component="a"
                sx={{
                  fontSize: 20,
                  color: "#B9FF66",
                  cursor: "pointer",
                  textDecoration: "none",
                }}
                href="link"
              >
                Learn more
                <ArrowOutwardIcon
                  sx={{
                    fontSize: 20,
                    verticalAlign: "middle",
                    ml: 0.5,
                  }}
                />
              </Typography>
            </Box>

            {index < casesContent.length - 1 && (
              <Divider
                orientation="vertical"
                flexItem
                sx={{
                  borderWidth: 0.5,
                  borderColor: "white",
                  mx: 3,
                  marginLeft: "64px",
                  marginRight: "64px",
                }}
              />
            )}
          </React.Fragment>
        ))}
      </Box>
    </>
  );
}

export default CaseStudies;
