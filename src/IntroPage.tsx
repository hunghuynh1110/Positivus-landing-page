import amazon from './assets/logotypes/amazon.svg';
import dribbble from './assets/logotypes/dribbble.svg';
import hubspot from './assets/logotypes/hubspot.svg';
import netflix from './assets/logotypes/netflix.svg';
import notion from './assets/logotypes/notion.svg';
import zoom from './assets/logotypes/zoom.svg';

import speaker from './assets/speakerIntro.svg';
import logo from './assets/positivusLogo.svg';


import { Grid, AppBar, Toolbar, Box, Button, Typography } from '@mui/material';

const logos = [
    {src: amazon, alt: "Amazon"},
    {src: dribbble, alt: "Dribbble"},
    {src: hubspot, alt: "Hubspot"},
    {src: netflix, alt: "Netflix"},
    {src: notion, alt: "Notion"},
    {src: zoom, alt: "Zoom"},
]

function Navbar() {
    return (
        <AppBar position="static" elevation={0} sx={{ background: "#fff", color: "#000" }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <img src={logo} alt="Logo" width={28} height={28} />
          <Typography variant="h6" fontWeight="bold">
            Positivus
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 4 }}>
            <Button color="inherit">About us</Button>
            <Button color="inherit">Services</Button>
            <Button color="inherit">Use Cases</Button>
            <Button color="inherit">Pricing</Button>
            <Button color="inherit">Blog</Button>
            <Button variant="outlined" sx={{color:'black', borderColor:'black'}}>Request a quote</Button>


        </Box>

      </Toolbar>
    </AppBar>
    );
}

function Header() {
    return (

        
        <Grid
            container
            alignItems="center"
            spacing={4}
            sx={{padding: 6}}
        >
            <Grid size={5} display="flex" flexDirection="column" gap={3}>
                <Typography variant="h3" fontWeight="bold">
                    Navigating the digital landscape for success
                </Typography>

                <Typography variant="body1" sx={{ mb: 3 }}>
                    Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
                </Typography>

                <Button variant="contained" size="medium" sx={{color: 'white', borderColor: 'black', backgroundColor: 'black' }}>
                    Book a consultation
                </Button>
            </Grid>

            <Grid size={5} display="flex" justifyContent="center">
                <Box src={speaker} component="img" alt="Speaker Icon"
                    sx={{ width: "100%", maxWidth: 500 }} />
            </Grid>
        </Grid>
        

    );
}

function Logotypes() {
    return (<>
        <div className="logotypes">
            {logos.map((logo, index) => (
                <img key={index} src={logo.src} alt={logo.alt} />
            ))}
        </div>
        
    </>);
}

function IntroPage() {
    return (<>
        <div className="landingPage">
            <Navbar />
            <Header />
            <Logotypes />
        </div>
    </>)
}

export default IntroPage