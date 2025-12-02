import testpic from './assets/testpic.jpg';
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
        <div className = "cardsSection">
            <Cards content="test" link ="link" imgsrc={testpic} />
            <Cards content="test" link ="link" imgsrc={testpic} />
        </div>
        
        <div className = "cardsSection">
            <Cards content="test" link ="link" imgsrc={testpic} />
            <Cards content="test" link ="link" imgsrc={testpic} />
        </div>

        <div className = "cardsSection">
            <Cards content="test" link ="link" imgsrc={testpic} />
            <Cards content="test" link ="link" imgsrc={testpic} />
        </div>

    </>);

}

export default Services