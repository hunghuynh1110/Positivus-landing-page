import testpic from './assets/testpic.jpg';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

const cardList = [
    {content: "amazon", link: "Amazon", imgsrc: testpic},
    {content: "amazon", link: "Amazon", imgsrc: testpic},
    {content: "amazon", link: "Amazon", imgsrc: testpic},
    {content: "amazon", link: "Amazon", imgsrc: testpic},
    {content: "amazon", link: "Amazon", imgsrc: testpic},
    {content: "amazon", link: "Amazon", imgsrc: testpic},
]
function CardHeadingAndLink({ heading, link }: { heading: string, link: string }) {
    return (<>
        <div>
            <h3>{heading}</h3>
            <a href="#">{link}</a>
    </div>
    </>);
}

function CardIllustration({imgsrc}: {imgsrc: string}) {
    return <img src={imgsrc} alt="Example" />; 
}


function Cards({ content, link, imgsrc }: { content: string, link: string, imgsrc: string }) {
    return (<>
        <div className="cards">
            <CardHeadingAndLink heading={content} link={link} />
            <CardIllustration imgsrc={imgsrc} />
        </div>
    </>);
}

function Services() {
    return (<>

        <Box sx={{ flexGrow: 1 } } className="cardSection">
            <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
                {cardList.map((item, index) => (
                <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
                    <Cards
                        content={item.content}
                        link={item.link}
                        imgsrc={item.imgsrc} />
                </Grid>
                ))}
            </Grid>
        </Box>
        
        

    </>);

}

export default Services