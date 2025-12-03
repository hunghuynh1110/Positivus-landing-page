import cardSearch from "./assets/servicesCards/cardSearch.svg";
import cardContent from "./assets/servicesCards/cardContent.svg";
import cardEmail from "./assets/servicesCards/cardEmail.svg";
import cardPayClick from "./assets/servicesCards/cardPayClick.svg";
import cardSocial from "./assets/servicesCards/cardSocial.svg";
import cardTracking from "./assets/servicesCards/cardTracking.svg";
import cardFinal from "./assets/servicesCards/cardFinal.svg";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

import { HeaderBlock } from "./IntroPage.tsx";

const cardList = [
  { content: "Search engine optimization", link: "Amazon", imgsrc: cardSearch },
  {
    content: "Pay-per-click advertising",
    link: "Amazon",
    imgsrc: cardPayClick,
  },
  { content: "Social Media Marketing", link: "Amazon", imgsrc: cardSocial },
  { content: "Email Marketing", link: "Amazon", imgsrc: cardEmail },
  { content: "Content Creation", link: "Amazon", imgsrc: cardContent },
  { content: "Analytics and Tracking", link: "Amazon", imgsrc: cardTracking },
];

const cardStyle = [
  {
    wordColor: "black",
    wordBackground: "#B9FF66",
    cardBackground: "#F3F3F3",
    arrowBackground: "black",
    arrowColor: "#B9FF66",
  },
  {
    wordColor: "black",
    wordBackground: "white",
    cardBackground: "#B9FF66",
    arrowBackground: "black",
    arrowColor: "#B9FF66",
  },
  {
    wordColor: "white",
    wordBackground: "white",
    cardBackground: "black",
    arrowBackground: "white",
    arrowColor: "black",
  },
];

function IlluCard({
  style,
  content,
  link,
  imgsrc,
}: {
  style?: number;
  content?: string;
  link?: string;
  imgsrc?: string;
}) {
  return (
    <Card
      sx={{
        display: "flex",
        justifyContent: "space-between",
        height: 150,
        backgroundColor: cardStyle[style!].cardBackground,
        borderRadius: 5,
        boxShadow: 20,
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <CardContent
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            flexGrow: 1,
          }}
        >
          <Typography
            component="div"
            variant="h6"
            sx={{
              fontSize: 15,
              backgroundColor: cardStyle[style!].wordBackground,
              width: "fit-content",
              padding: "2px 8px",
              borderRadius: "4px",
              marginBottom: 1,
            }}
          >
            {content}
          </Typography>

          <Typography
            variant="subtitle2"
            component="a"
            sx={{
              fontSize: 13,
              color: cardStyle[style!].wordColor,
              cursor: "pointer",
              textDecoration: "none",
            }}
            href={link}
          >
            <ArrowOutwardIcon
              sx={{
                fontSize: 16,
                verticalAlign: "middle",
                mr: 0.5,
                border: 2,
                borderRadius: "50%",
                backgroundColor: cardStyle[style!].arrowBackground,
                color: cardStyle[style!].arrowColor,
                padding: "2px",
              }}
            />
            Learn more
          </Typography>
        </CardContent>
      </Box>
      <Box
        component="img"
        src={imgsrc}
        sx={{
          width: "40%",
          height: "auto",
          objectFit: "contain",
          padding: 2,
        }}
      />
    </Card>
  );
}

function Services() {
  return (
    <>
      <Grid container spacing={2}>
        <Grid
          size="auto"
          sx={{ backgroundColor: "#B9FF66", padding: 0.5, borderRadius: 1 }}
        >
          <Typography variant="h5">Services</Typography>
        </Grid>

        <Grid size={6}>
          <Typography variant="h6" sx={{ fontSize: 10 }}>
            At our digital marketing agency, we offer a range of services to
            help businesses grow and succeed online. These services include:
          </Typography>
        </Grid>
        <Grid size="auto"></Grid>
      </Grid>

      <br />

      <Grid
        container
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 4, sm: 8, md: 12 }}
      >
        {cardList.map((item, index) => (
          <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
            <IlluCard
              style={index % 3}
              content={item.content}
              link={item.link}
              imgsrc={item.imgsrc}
            />
          </Grid>
        ))}
      </Grid>

      <br />
      <br />
      <div style={{ borderRadius: 30, backgroundColor: "#F3F3F3" }}>
        <HeaderBlock
          mainContent="Lets make things happen"
          secondaryContent="Contact us today to learn more about how our digital marketing services can help your business grow and succeed online."
          buttonContent="Get your free proposal"
          imageSrc={cardFinal}
        />
      </div>
    </>
  );
}

export default Services;
