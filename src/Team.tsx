import OpeningQuote from "./OpeningQuote";
import Card from "@mui/material/Card";
import React from "react";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";

import human1 from "./assets/teamPortraits/human1.svg";
import human2 from "./assets/teamPortraits/human2.svg";
import human3 from "./assets/teamPortraits/human3.svg";
import human4 from "./assets/teamPortraits/human4.svg";
import human5 from "./assets/teamPortraits/human5.svg";
import human6 from "./assets/teamPortraits/human6.svg";
import { CardContent } from "@mui/material";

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
    bio: "2+ years of experience in writing and editing. <br> Skilled in creating compelling, SEO-optimized content for various industries",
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
    <Card variant="outlined" sx={{ padding: "30px" }}>
      <CardContent>
        <Box sx={{ display: "flex", gap: "4px" }}>
          <Avatar src={imgSrc} alt={name} />
          <div>
            <Typography variant="h5" fontWeight="bold">
              {name}
            </Typography>
            <Typography>{position}</Typography>
          </div>
        </Box>

        <Divider
          orientation="horizontal"
          flexItem
          sx={{ border: "0.8px solid black" }}
        />
        <Typography>{bio}</Typography>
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
      >
        {teamMembers.map((member, index) => (
          <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
            <TeamCard
              key={index}
              name={member.name}
              position={member.position}
              bio={member.bio}
              linkedInLink={member.linkedInLink}
              imgSrc={member.imgSrc}
            />
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default Team;
