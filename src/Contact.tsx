import OpeningQuote from "./OpeningQuote";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Button } from "@mui/material";
import React, { useState } from "react";

function CustomRing({ selected }: { selected: boolean }) {
  return (
    <Box
      sx={{
        backgroundColor: "white",
        borderRadius: "50%",
        border: "2px solid black",
        width: "20px",
        height: "20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: 14,
          height: 14,
          borderRadius: "50%",
          backgroundColor: selected ? "#B9FF66" : "white",
          transition: "0.2s ease",
        }}
      />
    </Box>
  );
}

function ContactOption({ content }: { content?: string }) {
  const [option, setOption] = useState(false);
  function handleOptionChange(value: boolean) {
    setOption(!value);
  }

  return (
    <Box>
      <Button
        onClick={() => handleOptionChange(option)}
        sx={{ display: "flex", alignItems: "center", gap: "10px" }}
      >
        <CustomRing selected={option} />
        <Typography textTransform="none" color="black">
          {content}
        </Typography>
      </Button>
    </Box>
  );
}

function ContactForm() {
  return (
    <Box display="flex" flexDirection="column" border="1px solid black">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias ab officia
      iusto at amet aspernatur! Nobis inventore ex velit architecto doloribus
      ullam est, aliquam, saepe enim rerum, quasi quibusdam culpa.
      <Box sx={{ display: "flex", justifyContent: "left", gap: "10px" }}>
        <ContactOption content="Say Hi" />
        <ContactOption content="Get a Quote" />
      </Box>
    </Box>
  );
}

function Contact() {
  return (
    <Box>
      <OpeningQuote
        mainContent="Contact Us"
        secondaryContent="Connect with Us: Let's Discuss Your Digital Marketing Needs"
      />

      <Box
        sx={{
          paddingLeft: "75px",
          paddingBottom: "60px",
          backgroundColor: "#898989",
          borderRadius: "30px",
        }}
      >
        <ContactForm />
      </Box>
    </Box>
  );
}

export default Contact;
