import OpeningQuote from "./OpeningQuote";
import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Divider } from "@mui/material";

const processes = [
  {
    Step: "Consultation",
    Description: "Understanding your business needs and goals.",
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
  return (
    <div>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography variant="h4" component="span">
            {formatNumber(index + 1)}
          </Typography>
          <Typography variant="h5" alignContent="center">
            {step}
          </Typography>
        </AccordionSummary>

        <Divider />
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
