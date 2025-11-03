
import { Box, Typography, Card, CardContent, Avatar, Grid, Chip, Stack, CardMedia } from "@mui/material";
import Navbar from "./Home";

function Projects() {
    const projects = [
        {
          title: "Fetal Health Management (Research Publication)",
          image:
            "https://cdn-icons-png.flaticon.com/512/4069/4069722.png", // replace with your actual image
          description:
            "A machine learning-driven system to classify fetal health conditions from cardiotocographic signals, helping doctors in early detection and intervention.",
          tech: ["Python", "Pandas", "Machine Learning", "Flask"],
        },
        {
          title: "LinkedIn Clone",
          image:
            "https://cdn-icons-png.flaticon.com/512/174/174857.png", // LinkedIn logo
          description:
            "A full-stack social media app replicating LinkedIn features like posts, likes, and authentication, with a modern and responsive UI.",
          tech: ["MERN", "Material UI"],
        },
        {
          title: "Amazon Clone",
          image:
            "data:image/png;base64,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", // Amazon icon
          description:
            "An e-commerce web app with product listings, cart, and checkout system, integrated with real-time payment using Razorpay.",
          tech: ["React", "Redux", "Node.js", "Express", "MongoDB"],
        },
        {
          title: "Pothole Detection & Dashboard",
          image:
            "https://cdn-icons-png.flaticon.com/512/1067/1067357.png", // camera icon
          description:
            "A system leveraging image and video analysis to detect potholes, visualize reports, and manage data via a custom admin dashboard.",
          tech: ["Python", "OpenCV", "Flask", "React", "Dashboard UI"],
        },
        {
          title: "Banking System (Spring Boot)",
          image:
            "https://cdn-icons-png.flaticon.com/512/190/190411.png", // bank icon
          description:
            "A secure backend-driven banking management system supporting account management, transactions, and authentication.",
          tech: ["Java", "Spring Boot", "MySQL", "Thymeleaf"],
        },
      ];
  return (
    <>
      <Navbar />
      <Box
        sx={{
          marginTop:'16px',
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
       
          textAlign: "center",
       
        }}
      >
        {/* Heading */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 2,
            background: "linear-gradient(90deg, #2563eb, #7c3aed)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Hi, I’m Jayanth 👋
        </Typography>

        {/* Subtext */}
        <Typography
          variant="body1"
          sx={{
            color: "#555",
            maxWidth: "600px",
            mb: 4,
          }}
        >
          A passionate Full-Stack Developer and Product Engineer who loves building products that
          combine creativity, performance, and user-centric design.
        </Typography>

        {/* Card */}
        <Card
          sx={{
            width: { xs: "90%", sm: "70%", md: "500px" },
            borderRadius: "16px",
            boxShadow: "0 6px 20px rgba(124,58,237,0.2)",
            overflow: "hidden",
            transition: "all 0.3s ease",
            "&:hover": {
              transform: "translateY(-6px)",
              boxShadow: "0 12px 24px rgba(37,99,235,0.25)",
            },
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              p: 4,
            }}
          >
            <Avatar
              alt="Jayanth"
              src="data:image/jpeg;base64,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"
              sx={{
                width: 120,
                height: 120,
                mb: 2,
                border: "3px solid #7c3aed",
              }}
            />
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Full Stack Developer || Product 
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#666", mb: 2, maxWidth: "90%" }}
            >
              Experienced in frontend and backend development. Love crafting
              smooth user experiences with React, Node.js, and modern UI design.
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#4f46e5",
                fontWeight: 600,
              }}
            >
              #Creativity #ProductThinking #UserCentric
            </Typography>
          </CardContent>
        </Card>
        <Box sx={{height:'24px'}}></Box>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 2,
            background: "linear-gradient(90deg, #2563eb, #7c3aed)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
        Personal Projects
        </Typography>
        <Box sx={{height:'8px'}}/>
        <Box
        sx={{
          marginTop: "16px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          px: { xs: 2, md: 8 },
        }}
      >
  

        <Typography
          variant="body1"
          sx={{ color: "#555", maxWidth: "700px", mb: 4 }}
        >
          A collection of my favorite projects showcasing technical expertise,
          creativity, and focus on user-centered design.
        </Typography>

        {/* Project Grid */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: "16px",
            flexWrap: "nowrap",
          }}
        >
          {projects.map((project, index) => (
         
              <Card
                sx={{
                
                  borderRadius: "16px",
                  boxShadow: "0 6px 20px rgba(124,58,237,0.1)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 10px 24px rgba(37,99,235,0.25)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="180"
                  image={project.image}
                  alt={project.title}
                  sx={{
                    objectFit: "contain",
                    backgroundColor: "#f9fafb",
                    p: 2,
                  }}
                />
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, mb: 1, color: "#1e1e1e" }}
                  >
                    {project.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#555", mb: 2, minHeight: "60px" }}
                  >
                    {project.description}
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ flexWrap: "wrap", justifyContent: "center" }}
                  >
                    {project.tech.map((t, i) => (
                      <Chip
                        key={i}
                        label={t}
                        size="small"
                        sx={{
                          background: "#ede9fe",
                          color: "#5b21b6",
                          fontWeight: 500,
                        }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
         
          ))}
          </Box>
  
        <Box sx={{ height: "40px" }} />
      </Box>


      </Box>
    </>
  );
}

export default Projects;
