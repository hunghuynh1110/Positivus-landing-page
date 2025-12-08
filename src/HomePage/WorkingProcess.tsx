import OpeningQuote from "../OpeningQuote";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/material";
import { useState } from "react";
import Divider2 from "../Divider2";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

const processes = [
  {
    Step: "Consultation",
    Description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    Step: "Research and Strategy Development",
    Description: "Not yet implemented.",
  },
  { Step: "Implementation", Description: "Not yet implemented." },
  {
    Step: "Monitoring & Optimization",
    Description: "Not yet implemented.",
  },
  { Step: "Reporting and Communication", Description: "Not yet implemented." },
  { Step: "Continual Improvement", Description: "Not yet implemented." },
];

function OwnCircle({ icon }: { icon?: React.ReactNode }) {
  return (
    <Box
      sx={{
        fontSize: 40,
        color: "black",
        border: "1px black solid",
        borderRadius: 45,
        width: "40px",
        height: "40px",
        backgroundColor: "#F3F3F3",
        display: "flex", // ⭐ center horizontally + vertically
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {icon}
    </Box>
  );
}

function ProcessCard({
  step,
  description,
  index,
}: {
  step: string;
  description: string;
  index: number;
}) {
  const formatNumber = (n: number) => String(n).padStart(2, "0");
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ marginBottom: "20px" }}>
      <Accordion
        square={true}
        expanded={expanded}
        onChange={() => setExpanded((prev) => !prev)}
        sx={{
          border: "0.5px black solid",
          borderRadius: "30px",
          boxShadow: "0px 4px 0px rgba(0,0,0,0.8)",
          backgroundColor: expanded ? "#B9FF66" : "#F3F3F3",
          py: "30px",
          px: "20px",
        }}
      >
        <AccordionSummary
          expandIcon={
            expanded ? (
              <OwnCircle icon={<RemoveIcon />} />
            ) : (
              <OwnCircle icon={<AddIcon />} />
            )
          }
        >
          <Box display="flex" gap={2}>
            <Typography variant="h3" component="span">
              {formatNumber(index + 1)}
            </Typography>
            <Typography variant="h5" alignContent="center">
              {step}
            </Typography>
          </Box>
        </AccordionSummary>
        {/* <Divider
          variant="middle"
          sx={{ borderColor: "black", height: "1px", mb: "20px" }}
        /> */}
        <Divider2 orientation="horizontal" color="black" spacing="10px" />
        <AccordionDetails>{description}</AccordionDetails>
      </Accordion>
    </div>
  );
}

function WorkingProcess() {
  return (
    <>
      <OpeningQuote
        mainContent="Our Working Process"
        secondaryContent="Step-by-Step Guide to Achieving Your Business Goals"
      />

      {processes.map((process, index) => (
        <div key={index}>
          <ProcessCard
            step={process.Step}
            description={process.Description}
            index={index}
          />
        </div>
      ))}
    </>
  );
}

export default WorkingProcess;
