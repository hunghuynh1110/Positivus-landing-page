import amazon from './assets/logotypes/amazon.svg';
import dribbble from './assets/logotypes/dribbble.svg';
import hubspot from './assets/logotypes/hubspot.svg';
import netflix from './assets/logotypes/netflix.svg';
import notion from './assets/logotypes/notion.svg';
import zoom from './assets/logotypes/zoom.svg';

function Navbar() {
    return (<></>);
}

function Header() {
    return (<></>);
}

function Logotypes() {
    return (<>
        <div className="logotypes">
            <img src={amazon} alt="Amazon" />
            <img src={dribbble} alt="Dribbble" />
            <img src={hubspot} alt="Hubspot" />
            <img src={netflix} alt="Netflix" />
            <img src={notion} alt="Notion" />
            <img src={zoom} alt="Zoom" />
        </div>
        
    </>);
}


function LandingPage() {
    return (<>
        <div className="landingPage">
            <Navbar />
            <Header />
            <Logotypes />
        </div>
    </>)
}

export default LandingPage