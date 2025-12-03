import cardSearch from "./assets/servicesCards/cardSearch.svg";
import cardContent from "./assets/servicesCards/cardContent.svg";
import cardEmail from "./assets/servicesCards/cardEmail.svg";
import cardPayClick from "./assets/servicesCards/cardPayClick.svg";
import cardSocial from "./assets/servicesCards/cardSocial.svg";
import cardTracking from "./assets/servicesCards/cardTracking.svg";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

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

function IlluCard({
  content,
  link,
  imgsrc,
}: {
  content?: string;
  link?: string;
  imgsrc?: string;
}) {
  return (
    <Card sx={{ display: "flex" }}>
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <CardContent sx={{ flex: "1 0 auto" }}>
          <Typography component="div" variant="h5">
            {content}
          </Typography>
          <Typography
            variant="subtitle1"
            component="div"
            sx={{ color: "text.secondary" }}
          >
            Mac Miller
          </Typography>
        </CardContent>
      </Box>
      <Box
        component="img"
        src={imgsrc}
        sx={{
          width: "100%",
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
      <Box sx={{ flexGrow: 1 }} className="cardSection">
        <Grid
          container
          spacing={{ xs: 2, md: 3 }}
          columns={{ xs: 4, sm: 8, md: 12 }}
        >
          {cardList.map((item, index) => (
            <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
              <IlluCard
                content={item.content}
                link={item.link}
                imgsrc={item.imgsrc}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}

export default Services;
