import OpeningQuote from "./OpeningQuote";
import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Divider } from "@mui/material";
import React, { useState } from "react";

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
        expanded={expanded}
        onChange={() => setExpanded((prev) => !prev)}
        sx={{
          border: "0.5px black solid",
          borderRadius: "30px",
          boxShadow: "0px 3px 0px rgba(0,0,0,0.8)",
          backgroundColor: expanded ? "#B9FF66" : "white",
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography variant="h4" component="span">
            {formatNumber(index + 1)}
          </Typography>
          <Typography variant="h6" alignContent="center">
            {step}
          </Typography>
        </AccordionSummary>
        <Divider variant="middle" sx={{ border: "0.5px black solid" }} />{" "}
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
        <ProcessCard
          step={process.Step}
          description={process.Description}
          index={index}
        />
      ))}
    </>
  );
}

export default WorkingProcess;
