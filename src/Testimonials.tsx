import OpeningQuote from "./OpeningQuote";
import MobileStepper from "@mui/material/MobileStepper";

import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { Button, Box } from "@mui/material";
import { Typography } from "@mui/material";
import * as React from "react";
import { useTheme } from "@mui/material/styles";
const bubbleBgColor = "#191A23";

const testimonials = [
  {
    author: "John Smith 1",
    position: "1 Marketing Director at XYZ Corp",
    statement:
      '1 "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
  },
  {
    author: "John Smith 2",
    position: "2 Marketing Director at XYZ Corp",
    statement:
      '2 "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
  },
  {
    author: "John Smith 3",
    position: "3 Marketing Director at XYZ Corp",
    statement:
      '3 "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
  },
  {
    author: "John Smith 4",
    position: "4 Marketing Director at XYZ Corp",
    statement:
      '4 "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
  },
];

function TextMobileStepper() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const maxSteps = testimonials.length;

  const handleNext = () => {
    setActiveStep((preActiveStep) => preActiveStep + 1);
  };
  const handleBack = () => {
    setActiveStep((preActiveStep) => preActiveStep - 1);
  };

  return (
    <Box sx={{ flexGrow: 1, overflow: "hidden" }}>
      <Box
        className="testimonial-bubbles-container"
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 4,
        }}
      >
        {activeStep == 0 ? (
          <Box sx={{ width: "50%", flexShrink: 0 }} />
        ) : (
          <Box sx={{ width: "50%", flexShrink: 0 }}>
            <ContentBox content={testimonials[activeStep - 1].statement} />
          </Box>
        )}
        <Box sx={{ width: "50%", flexShrink: 0 }}>
          <ContentBox
            content={testimonials[activeStep].statement}
            author={testimonials[activeStep].author}
            position={testimonials[activeStep].position}
          />
        </Box>
        {activeStep == maxSteps - 1 ? (
          <Box sx={{ width: "50%", flexShrink: 0 }} />
        ) : (
          <Box sx={{ width: "50%", flexShrink: 0 }}>
            <ContentBox content={testimonials[activeStep + 1].statement} />
          </Box>
        )}
      </Box>

      <MobileStepper
        variant="dots"
        steps={maxSteps}
        position="static"
        activeStep={activeStep}
        nextButton={
          <Button
            sx={{ color: "white" }}
            size="large"
            onClick={handleNext}
            disabled={activeStep == maxSteps - 1}
          >
            {theme.direction === "rtl" ? (
              <KeyboardArrowLeft sx={{ fontSize: 40 }} />
            ) : (
              <KeyboardArrowRight sx={{ fontSize: 40 }} />
            )}
          </Button>
        }
        backButton={
          <Button
            sx={{ color: "white" }}
            size="large"
            onClick={handleBack}
            disabled={activeStep === 0}
          >
            {theme.direction === "rtl" ? (
              <KeyboardArrowRight sx={{ fontSize: 40 }} />
            ) : (
              <KeyboardArrowLeft sx={{ fontSize: 40 }} />
            )}
          </Button>
        }
        sx={{
          backgroundColor: bubbleBgColor,
          height: 60,
          "& .MuiMobileStepper-dot": {
            width: 10,
            height: 10,
            backgroundColor: "white",
          },
          "& .MuiMobileStepper-dotActive": { backgroundColor: "#B9FF66" },

          width: "90%",
          maxWidth: "450px",

          margin: "auto",
          paddingTop: "75px",
        }}
      />
    </Box>
  );
}

function ContentBox({
  content,
  author,
  position,
}: {
  content?: string;
  author?: string;
  position?: string;
}) {
  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <Box
        sx={{
          position: "relative",
          padding: "40px",
          backgroundColor: bubbleBgColor, // bubble bg
          border: "1px solid #B9FF66",
          borderRadius: "40px",
          color: "white",
          maxWidth: "500px",
          mb: "60px",

          "&::after": {
            content: '""',
            position: "absolute",
            left: "14%", // move tail horizontally
            bottom: "-21px", // push tail below bubble
            width: "40px",
            height: "40px",
            backgroundColor: bubbleBgColor, // same as parent
            borderRight: "1px solid #B9FF66",
            borderBottom: "1px solid #B9FF66",
            transform: "rotate(45deg)",
          },
        }}
      >
        <Typography variant="body1">{content}</Typography>
      </Box>
      <Box sx={{ position: "relative", left: "-8%" }}>
        <Typography variant="h6" fontWeight="bold" sx={{ color: "#B9FF66" }}>
          {author}
        </Typography>
        <Typography variant="body2" sx={{ color: "white" }}>
          {position}
        </Typography>
      </Box>
    </Box>
  );
}

function Testimonials() {
  return (
    <>
      <OpeningQuote
        mainContent="Testimonials"
        secondaryContent="Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services"
      />
      <Box
        sx={{
          backgroundColor: bubbleBgColor,
          display: "flex",
          justifyContent: "center", // center bubbles horizontally
          overflow: "hidden",
          py: "50px",
          borderRadius: "30px",
        }}
      >
        <TextMobileStepper />
      </Box>
    </>
  );
}

export default Testimonials;
