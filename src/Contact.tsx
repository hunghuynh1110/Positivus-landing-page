import OpeningQuote from "./OpeningQuote";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Button } from "@mui/material";
import { useState } from "react";
import TextField from "@mui/material/TextField";
import ContactIllu from "./assets/contactIllu.svg";

const inputProperties = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",

    // Remove ghost shadow by resetting root border
    "& fieldset": {
      borderColor: "black",
      borderWidth: "1px",
      backgroundColor: "white",
    },
    "&:hover fieldset": {
      borderColor: "black",
    },
    "&.Mui-focused fieldset": {
      borderColor: "black",
    },
  },
};

function CustomRing({ selected }: { selected?: boolean }) {
  return (
    <Box
      sx={{
        backgroundColor: "white",
        borderRadius: "50%",
        border: "1px solid black",
        width: "23px",
        height: "23px",
        minW: "23px",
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
        }}
      />
    </Box>
  );
}

function ContactOption({
  content,
  selected,
  onClick,
}: {
  content?: string;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <Box>
      <Button
        onClick={onClick}
        sx={{ display: "flex", alignItems: "center", gap: "10px" }}
      >
        <CustomRing selected={selected} />
        <Typography textTransform="none" color="black">
          {content}
        </Typography>
      </Button>
    </Box>
  );
}

function InputForm() {
  return (
    <Box>
      <Box
        component="form"
        noValidate
        autoComplete="off"
        sx={{ display: "flex", flexDirection: "column", gap: "20px" }}
      >
        <Box>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>
            Name
          </Typography>
          <TextField label="Name" fullWidth size="small" sx={inputProperties} />
        </Box>

        <Box>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>
            Email*
          </Typography>
          <TextField
            required
            label="Email"
            fullWidth
            size="small"
            sx={inputProperties}
          />
        </Box>

        <Box>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>
            Message*
          </Typography>
          <TextField
            required
            label="Message"
            fullWidth
            size="medium"
            sx={{
              ...inputProperties,
              "& .MuiInputBase-root": {
                height: "150px",
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

function ContactForm() {
  const [option, setOption] = useState<"sayHi" | "getQuote">("sayHi");
  function handleOptionChange(selectedOption: "sayHi" | "getQuote") {
    setOption(selectedOption);
  }

  return (
    <Box display="flex" flexDirection="column" gap="20px" width="60%">
      <Box sx={{ display: "flex", justifyContent: "left", gap: "10px" }}>
        <ContactOption
          content="Say Hi"
          selected={option === "sayHi"}
          onClick={() => handleOptionChange("sayHi")}
        />
        <ContactOption
          content="Get a quote"
          selected={option === "getQuote"}
          onClick={() => handleOptionChange("getQuote")}
        />
      </Box>
      <InputForm />
      <Button
        variant="contained"
        sx={{
          textTransform: "none",
          borderRadius: "10px",
          backgroundColor: "black",
          color: "white",
          fontWeight: "normal",
        }}
      >
        Send message
      </Button>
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
          paddingTop: "40px",
          backgroundColor: "#F3F3F3",
          borderRadius: "30px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src={ContactIllu}
          alt="Contact Illustration"
          sx={{
            position: "absolute",
            left: "100%",
            top: "50%",
            transform: "translate(-50%, -50%)",

            width: "600px",
            height: "auto",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
          }}
        >
          <ContactForm />
        </Box>
      </Box>
    </Box>
  );
}

export default Contact;
