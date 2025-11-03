import { Box, Card, CardContent, Typography, Grid } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import BrushIcon from "@mui/icons-material/Brush";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import GroupsIcon from "@mui/icons-material/Groups";
import Navbar from "./Home";

function About() {
  const skills = [
    {
      title: "Development",
      desc: "Building fast, scalable web applications using modern frameworks.",
      icon: <CodeIcon sx={{ fontSize: 40, color: "#2563eb" }} />,
    },
    {
      title: "Design",
      desc: "Crafting clean, intuitive, and beautiful user interfaces.",
      icon: <BrushIcon sx={{ fontSize: 40, color: "#7c3aed" }} />,
    },
    {
      title: "Product",
      desc: "Turning ideas into impactful digital products with purpose.",
      icon: <RocketLaunchIcon sx={{ fontSize: 40, color: "#f59e0b" }} />,
    },
    {
      title: "Collaboration",
      desc: "Working seamlessly with teams to bring ideas to life.",
      icon: <GroupsIcon sx={{ fontSize: 40, color: "#10b981" }} />,
    },
  ];

  return (
    <>
      <Navbar />
      <Box sx={{ height: "40px" }} />

      <Typography
        variant="h5"
        align="center"
        sx={{
          fontWeight: 800,
          background: "linear-gradient(90deg, #2563eb, #7c3aed)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "1px",
          mb: 4,
          fontSize: {
            xs: "20px",
            md: "28px",
          },
        }}
      >
        What I do best?
      </Typography>

    <Box sx={{display:'flex',flexDirection:{
        md:'row',
        xs:'column',
        sm:'column'

      }
        ,gap:'8px',padding:'3px'}}>
        {skills.map((skill, index) => (
          
            <Card
              sx={{
                p: 3,
                height: "100%",
                textAlign: "center",
                
                borderRadius: "20px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
                },
              }}
            >
              <CardContent>
                {skill.icon}
                <Typography
                  variant="h6"
                  sx={{ mt: 2, fontWeight: 700, color: "#1e293b" }}
                >
                  {skill.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mt: 1, color: "text.secondary", fontSize: "14px" }}
                >
                  {skill.desc}
                </Typography>
              </CardContent>
            </Card>
       
        ))}
     
       </Box>
      <Box sx={{ height: "60px" }} />
      <Typography
        variant="h5"
        align="center"
        sx={{
          fontWeight: 800,
          background: "linear-gradient(90deg, #2563eb, #7c3aed)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "1px",
          mb: 4,
          fontSize: {
            xs: "20px",
            md: "28px",
          },
        }}
      >
       About Me!
      </Typography>
      <Box sx={{height:'10px'}}/>
      <Card
          sx={{
            width: "100%",
            alignItems:'center',
            borderRadius: "20px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
            marginBottom:'10px'
          }}
        >
          <CardContent>
            <Box
            padding={3}
              display="flex"
              flexDirection="column"
              alignItems="center"
       
           
            >
          
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: "#1e293b",
                  textAlign: "center",
                }}
              >
                Jayanth — Full Stack & Product Enthusiast
              </Typography>
            </Box>

            <Typography
              variant="body1"
              sx={{
                color: "#475569",
                textAlign: "justify",
                lineHeight: 1.7,
                fontSize: "15px",
              }}
            >
              I’m a Computer Science student from{" "}
              <strong>SVCE (Sri Venkateswara College of Engineering)</strong>,
              passionate about <strong>Full Stack Development</strong> and{" "}
              <strong>Product Thinking</strong>. I thrive on building scalable,
              user-centric applications that blend great design with functionality.
              <br />
              <br />
              I’ve worked at <strong>AssetPlus</strong> as a Software Engineer
              Intern, where I honed my skills in creating efficient frontend
              experiences, collaborating across teams, and managing product
              delivery timelines effectively.
              <br />
              <br />
              My strength lies in <strong>user-centric thinking</strong> and
              <strong> effective team management</strong> — ensuring that every
              product I contribute to not only meets business goals but also
              delights its users.
            </Typography>
          </CardContent>
        </Card>
    </>
  );
}

export default About;
