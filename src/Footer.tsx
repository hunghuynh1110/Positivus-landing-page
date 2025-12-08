import Box from "@mui/material/Box";
import { Avatar, TextField } from "@mui/material";
import logo from "./assets/positivusLogoWhite.svg";
import { Typography } from "@mui/material";
import { AppBar, Toolbar, Button } from "@mui/material";
import OpeningQuote from "./OpeningQuote";
import TwitterIcon from "./assets/logotypes/TwitterIcon.png";
import LinkedInIcon from "./assets/logotypes/LinkedInIcon.svg";
import FacebookIcon from "./assets/logotypes/FacebookIcon.svg";
import { IconButton } from "@mui/material";
import Divider2 from "./Divider2";
import Link from "@mui/material/Link";

const inputProperties = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    "& fieldset": {
      borderColor: "white",
      borderWidth: "1px",
      backgroundColor: "#292A32",
      color: "white",
    },
    "&:hover fieldset": {
      borderColor: "black",
    },
    "&.Mui-focused fieldset": {
      borderColor: "black",
    },
    "& .MuiInputBase-input::placeholder": {
      color: "white",
    },
  },

  // 🔥 Add this part to make the label white
  "& .MuiInputLabel-root": {
    color: "white",
    paddingLeft: "10px",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "white",
  },
};

const footerLinksFormat = {
  textTransform: "none",
  textDecoration: "underline",
  fontweight: "normal",
};
function FooterTop() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ background: "inherit", color: "white" }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }} disableGutters>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <img src={logo} alt="Logo" width={28} height={28} />
          <Typography variant="h6" fontWeight="bold">
            Positivus
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button color="inherit" sx={footerLinksFormat}>
            About us
          </Button>
          <Button color="inherit" sx={footerLinksFormat}>
            Services
          </Button>
          <Button color="inherit" sx={footerLinksFormat}>
            Use Cases
          </Button>
          <Button color="inherit" sx={footerLinksFormat}>
            Pricing
          </Button>
          <Button color="inherit" sx={footerLinksFormat}>
            Blog
          </Button>
        </Box>

        <Box>
          <IconButton color="inherit" href="https://linkedin.com">
            <Avatar
              src={LinkedInIcon}
              alt="LinkedIn"
              sx={{ width: 24, height: 24 }}
            />
          </IconButton>

          <IconButton color="inherit" href="https://facebook.com">
            <Avatar
              src={FacebookIcon}
              alt="Facebook"
              sx={{ width: 24, height: 24 }}
            />
          </IconButton>

          <IconButton color="inherit" href="https://twitter.com">
            <Avatar
              src={TwitterIcon}
              alt="Twitter"
              sx={{ width: 24, height: 24 }}
            />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
function ContactFooter() {
  return (
    <Box
      sx={{
        display: "flex",
        my: "20px",
        gap: 3,
        justifyContent: "space-between",
      }}
    >
      <Box className="Contact info" sx={{ color: "white", flexGrow: 1 }}>
        <Typography
          sx={{
            backgroundColor: "#B9FF66",
            display: "inline-block",
            borderRadius: "6px",
            padding: "2px 8px",
            marginBottom: 1,
            color: "black",
          }}
        >
          Contact us:
        </Typography>

        <Box
          display="flex"
          flexDirection="column"
          justifyContent="center"
          gap={1}
          sx={{ marginTop: "10px", gap: 2 }}
        >
          <Typography>Email: info@positivus.com</Typography>
          <Typography>Phone: 555-567-8901</Typography>
          <Box>
            <Typography>Address: 1234 Main St</Typography>
            <Typography>Moonstone City, Stardust State 12345</Typography>
          </Box>
        </Box>
      </Box>
      <Box
        className="Subscribe"
        sx={{
          display: "flex",
          flexDirection: "horizontal",
          alignItems: "center",
          backgroundColor: "#292A32",
          px: "30px",
          borderRadius: "12px",
          gap: 2,
          flexGrow: 1,
        }}
      >
        <TextField
          label="Email"
          variant="outlined"
          size="medium"
          sx={{
            ...inputProperties,
          }}
        />
        <Button
          variant="contained"
          sx={{
            textTransform: "none",
            borderRadius: "10px",
            backgroundColor: "#B9FF66",
            color: "black",
            fontWeight: "normal",
            width: "40%",
            height: "35%",
          }}
        >
          Subscribe to news
        </Button>
      </Box>
    </Box>
  );
}

function FooterBottom() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        color: "white",
        gap: 4,
      }}
    >
      <Typography>© 2023 Positivus. All Rights Reserved.</Typography>
      <Link href="#" color="inherit">
        Privacy Policy
      </Link>
    </Box>
  );
}

function Footer() {
  return (
    <Box
      sx={{
        marginTop: 8,
        backgroundColor: "black",
        paddingTop: "30px",
        paddingBottom: "30px",
        paddingLeft: "40px",
        paddingRight: "40px",
        borderTopLeftRadius: "20px",
        borderTopRightRadius: "20px",
      }}
    >
      <Box>
        <FooterTop />
        <ContactFooter />
      </Box>
      <Divider2 orientation="horizontal" color="white" spacing="35px" />
      <FooterBottom />
    </Box>
  );
}

export default Footer;
