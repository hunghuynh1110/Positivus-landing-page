import amazon from './assets/logotypes/amazon.svg';
import dribbble from './assets/logotypes/dribbble.svg';
import hubspot from './assets/logotypes/hubspot.svg';
import netflix from './assets/logotypes/netflix.svg';
import notion from './assets/logotypes/notion.svg';
import zoom from './assets/logotypes/zoom.svg';

const logos = [
    {src: amazon, alt: "Amazon"},
    {src: dribbble, alt: "Dribbble"},
    {src: hubspot, alt: "Hubspot"},
    {src: netflix, alt: "Netflix"},
    {src: notion, alt: "Notion"},
    {src: zoom, alt: "Zoom"},
]

function Navbar() {
    return (<></>);
}

function Header() {
    return (<></>);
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

import { Stack, Button } from '@mui/material';

function IntroPage() {
    return (<>
        <Stack direction="row" spacing={2}>
            <Button variant="contained">Get Started</Button>
            <Button variant="outlined">Learn More</Button>
            <Button variant="text">Contact Us</Button>
        </Stack>
        
        <div className="landingPage">
            <Navbar />
            <Header />
            <Logotypes />
        </div>
    </>)
}

export default IntroPage