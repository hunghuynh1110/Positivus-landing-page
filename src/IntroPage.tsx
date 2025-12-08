import amazon from "./assets/logotypes/amazon.svg";
import dribbble from "./assets/logotypes/dribbble.svg";
import hubspot from "./assets/logotypes/hubspot.svg";
import netflix from "./assets/logotypes/netflix.svg";
import notion from "./assets/logotypes/notion.svg";
import zoom from "./assets/logotypes/zoom.svg";
import speaker from "./assets/speakerIntro.svg";
import logo from "./assets/positivusLogo.svg";
import { Grid, AppBar, Toolbar, Box, Button, Typography } from "@mui/material";

const logos = [
  { src: amazon, alt: "Amazon" },
  { src: dribbble, alt: "Dribbble" },
  { src: hubspot, alt: "Hubspot" },
  { src: netflix, alt: "Netflix" },
  { src: notion, alt: "Notion" },
  { src: zoom, alt: "Zoom" },
];

export function Logopart() {
  return (
    <>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <img src={logo} alt="Logo" width={28} height={28} />
        <Typography variant="h5" fontWeight="bold">
          Positivus
        </Typography>
      </Box>
    </>
  );
}

type PagesSelectorProps = {
  format?: React.CSSProperties;
};

export function PagesSelector({ format }: PagesSelectorProps) {
  return (
    <>
      <Button color="inherit" sx={format} href="test">
        About us
      </Button>
      <Button color="inherit" sx={format} href="test">
        Services
      </Button>
      <Button color="inherit" sx={format} href="test">
        Use Cases
      </Button>
      <Button color="inherit" sx={format} href="test">
        Pricing
      </Button>
      <Button color="inherit" sx={format} href="test">
        Blog
      </Button>
    </>
  );
}

function Navbar() {
  const footerLinksFormat = {
    textTransform: "none",
    fontweight: "normal",
  };
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ background: "#fff", color: "#000" }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }} disableGutters>
        <Logopart />

        <Box sx={{ display: "flex", gap: 2 }}>
          <PagesSelector format={footerLinksFormat} />
          <Button
            variant="outlined"
            sx={{ color: "black", borderColor: "black", textTransform: "none" }}
          >
            Request a quote
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export function HeaderBlock({
  mainContent,
  secondaryContent,
  buttonContent,
  imageSrc,
  width,
}: {
  mainContent?: string;
  secondaryContent?: string;
  buttonContent?: string;
  imageSrc?: string;
  width?: string;
}) {
  return (
    <Grid container alignItems="center" spacing={4}>
      <Grid size={6} display="flex" flexDirection="column" gap={3}>
        <Typography variant="h4">{mainContent}</Typography>

        <Typography variant="body1" sx={{ mb: 3 }}>
          {secondaryContent}
        </Typography>

        <Button
          variant="contained"
          size="medium"
          sx={{
            color: "white",
            backgroundColor: "black",
            wordfont: "normal",
            textTransform: "none",
            width: "fit-content",
            fontWeight: "normal",
            borderRadius: "11px",
            padding: "15px 30px",
          }}
        >
          {buttonContent}
        </Button>
      </Grid>

      <Grid size={6} display="flex" justifyContent="center">
        <Box
          src={imageSrc}
          component="img"
          alt="Speaker Icon"
          sx={{ width: "100%", maxWidth: { width } }}
        />
      </Grid>
    </Grid>
  );
}

function Logotypes() {
  return (
    <div className="logotypes">
      {logos.map((logo, index) => (
        <img key={index} src={logo.src} alt={logo.alt} />
      ))}
    </div>
  );
}

function IntroPage() {
  return (
    <>
      <div className="introPage">
        <Navbar />
        <HeaderBlock
          mainContent="Navigating the digital landscape for success"
          secondaryContent="Our digital marketing agency helps businesses grow and succeed online
          through a range of services including SEO, PPC, social media
          marketing, and content creation."
          buttonContent="Book a consultation"
          imageSrc={speaker}
          width="500px"
        />
        <Logotypes />
      </div>
    </>
  );
}

export default IntroPage;
