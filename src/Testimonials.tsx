import OpeningQuote from "./OpeningQuote";
import MobileStepper from "@mui/material/MobileStepper";

import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { Button, Box } from "@mui/material";
import { Typography } from "@mui/material";
import * as React from "react";
import { useTheme } from "@mui/material/styles";

import StarInactive from "./assets/star.svg";
import StarActive from "./assets/starActive.svg";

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

const CustomDot = ({
  ownerState,
  ...other
}: {
  ownerState: { dotActive?: boolean };
}) => {
  const isActive = Boolean(ownerState.dotActive);
  return (
    <img
      src={isActive ? StarActive : StarInactive} // your images here
      alt="step"
      style={{
        width: 16,
        height: 16,
        objectFit: "contain",
        margin: "0 4px",
      }}
      {...other}
    />
  );
};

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

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
          alignItems: "center",
          paddingTop: 4,
          width: "50%",
          margin: "0 auto",
        }}
      >
        <Button onClick={handleBack} disabled={activeStep === 0}>
          <KeyboardArrowLeft sx={{ fontSize: 32, color: "white" }} />
        </Button>
        <Box sx={{ gap: 2, display: "flex" }}>
          {testimonials.map((_, idx) => (
            <img
              key={idx}
              src={idx === activeStep ? StarActive : StarInactive}
              alt={`step ${idx + 1}`}
              style={{
                width: 16,
                height: 16,
              }}
            />
          ))}
        </Box>

        <Button onClick={handleNext} disabled={activeStep === maxSteps - 1}>
          <KeyboardArrowRight sx={{ fontSize: 32, color: "white" }} />
        </Button>
      </Box>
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
