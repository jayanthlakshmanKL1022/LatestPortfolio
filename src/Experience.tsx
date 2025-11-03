import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Stack,
  Avatar,
  Divider,
} from "@mui/material";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Navbar from "./Home";

const experiences = [
  {
    role: "Software Developer-AssetPlus",
    period: "Jan 2025-sept 2025",
    location: "Chennai, India",
    description:
      "Developed and implemented the frontend for Client Web modules, including Cart, Family Overview, Consult, Chat, and My SIPs pages, while building and enhancing features for creating and modifying SIPs to improve user experience and functionality. Contributed to UI/UX enhancements on the Partner Web platform to optimize navigation and usability, collaborated with product and analytics teams to boost Q2 metrics by increasing the visibility of Switch/COB features, and integrated third-party services such as CleverTap to enhance analytics and user engagement tracking.",
    tech: ["MERN","Flutter"],
  },
  {
    role: "Product Engineer-Effitrac",
  
    period: "Jun 2023 – Aug 2023",
    location: "Coimbatore, India",
    description:
      "Built responsive UI components using React and Material UI. Collaborated with backend teams to integrate APIs and optimize website performance.",
    tech: ["React", "Material UI", "JavaScript", "CSS"],
  },
  {
    role: "Python Developer-MarcelloTech",
    period: "Jun 2022 – Aug 2022",
    location: "Remote",
    description:
      "Developed internal tools required by the organisation and wrote scripts,and wrote some backend logics",
    tech: ["Python"],
  },
  {
    role: "Cyber Intern-Technook",
    period: "jan 2022 – feb 20202",
    location: "remote",
    description:
     "Learnt about how encryption and decryption works and some basics concepts assosciated with cybersecurity.",
    tech: ["CyberSecurity"],
  },

];

export default function ExperienceTimeline() {
  return (
    <>
      <Navbar />
      <Box
        sx={{
          minHeight: "100vh",
      
          py: 5,
          display: "flex",
          paddingLeft:1,
          
          
        }}
      >
        <Box sx={{ position: "relative", width:
            {md: 2080,
             sm:340,
             xs:340,

            } }}>
          {/* Vertical line */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "20px",
              width: "4px",
              bgcolor: "#2563eb",
              borderRadius: 2,
              zIndex: -1,
            }}
          />

          {/* Experience cards */}
          {experiences.map((exp, index) => (
            <Box key={index} sx={{ position: "relative", mb: 6, pl: 6 ,width:'90%'}}>
              {/* Circle icon */}
              <Avatar
                sx={{
                  bgcolor: "#2563eb",
                  width: 32,
                  height: 32,
                  position: "absolute",
                  left: 0,
                  top: 8,
                }}
              >
                <WorkOutlineIcon sx={{ fontSize: 18 }} />
              </Avatar>

              {/* Card */}
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                  width:'100%',
                  background: "linear-gradient(135deg, #ffffff 0%, #f9fbff 100%)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 10px 35px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <CardContent>
                  {/* Top */}
                  <Stack direction="row" alignItems="center" spacing={2} mb={1}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: "bold", color: "#2563eb" }}
                    >
                      {exp.role}
                    </Typography>
                   
                  </Stack>

                  {/* Meta */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    sx={{ color: "text.secondary", mb: 1 }}
                  >
                    <CalendarMonthIcon fontSize="small" />
                    <Typography variant="body2">{exp.period}</Typography>
                  </Stack>
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    sx={{ color: "text.secondary", mb: 1 }}
                  >
                    <LocationOnIcon fontSize="small" />
                    <Typography variant="body2">{exp.location}</Typography>
                  </Stack>

                  <Divider sx={{ mb: 2 }} />

                  {/* Description */}
                  <Typography variant="body2" sx={{ color: "#333", mb: 2 }}>
                    {exp.description}
                  </Typography>

                  {/* Tech Stack */}
                  <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                    {exp.tech.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        sx={{
                          bgcolor: "#e8f0ff",
                          color: "#2563eb",
                          fontWeight: 500,
                        }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Box>
    </>
  );
}
