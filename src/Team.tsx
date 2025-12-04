import OpeningQuote from "./OpeningQuote";
import Card from "@mui/material/Card";
import React from "react";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

import human1 from "./assets/teamPortraits/humanblob1.svg";
import human2 from "./assets/teamPortraits/humanblob2.svg";
import human3 from "./assets/teamPortraits/humanblob3.svg";
import human4 from "./assets/teamPortraits/humanblob4.svg";
import human5 from "./assets/teamPortraits/humanblob5.svg";
import human6 from "./assets/teamPortraits/humanblob6.svg";

import { CardContent, CardHeader } from "@mui/material";
import IconButton from "@mui/material/IconButton";

const teamMembers = [
  {
    name: "John Smith",
    position: "CEO and Founder",
    bio: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
    linkedInLink: "test",
    imgSrc: human1,
  },
  {
    name: "Jane Doe",
    position: "Director of Operations",
    bio: "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
    linkedInLink: "test",
    imgSrc: human2,
  },
  {
    name: "Michael Brown",
    position: "Senior SEO Specialist",
    bio: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
    linkedInLink: "test",
    imgSrc: human3,
  },
  {
    name: "Emily Johnson",
    position: "PPC Manager",
    bio: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
    linkedInLink: "test",
    imgSrc: human4,
  },
  {
    name: "Brian Williams",
    position: "Social Media Specialist",
    bio: "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
    linkedInLink: "test",
    imgSrc: human5,
  },
  {
    name: "Sarah Kim",
    position: "Content Creator",
    bio: "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries",
    linkedInLink: "test",
    imgSrc: human6,
  },
];

function TeamCard({
  name,
  position,
  bio,
  linkedInLink,
  imgSrc,
}: {
  name?: string;
  position?: string;
  bio?: string;
  linkedInLink?: string;
  imgSrc?: string;
}) {
  return (
    <Card
      elevation={4}
      variant="outlined"
      sx={{
        borderRadius: "30px",
        borderColor: "black",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0px 3px 0px rgba(0,0,0,0.8)",
      }}
    >
      <CardHeader
        sx={{ height: "25%" }}
        avatar={<img src={imgSrc} style={{ width: "70px", height: "70px" }} />}
        action={
          <IconButton component="a" href={linkedInLink}>
            <Avatar
              sx={{
                width: 25,
                height: 25,
                bgcolor: "black",
                color: "#B9FF66",
                fontSize: 12,
                fontWeight: "bold",
              }}
            >
              in
            </Avatar>
          </IconButton>
        }
        title={<Typography fontWeight="bold">{name}</Typography>}
        subheader={position}
      />

      <Divider
        variant="middle"
        sx={{ border: "0.5px black solid", marginTop: "5px" }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="body2">{bio}</Typography>
      </CardContent>
    </Card>
  );
}

function Team() {
  return (
    <>
      <OpeningQuote
        mainContent="Team"
        secondaryContent="Meet the skilled and experienced team behind our successful digital marketing strategies"
      />

      <Grid
        container
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 4, sm: 8, md: 12 }}
        sx={{ marginBottom: "20px" }}
      >
        {teamMembers.map((member, index) => (
          <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
            <TeamCard
              name={member.name}
              position={member.position}
              bio={member.bio}
              linkedInLink={member.linkedInLink}
              imgSrc={member.imgSrc}
            />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          href="test"
          sx={{
            color: "white",
            backgroundColor: "black",
            textTransform: "none",
            width: "200px",
          }}
        >
          See all team
        </Button>
      </Box>
    </>
  );
}

export default Team;
