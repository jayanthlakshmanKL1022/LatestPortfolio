import { useRef } from "react";
import Navbar from "./Home";
import emailjs from "emailjs-com";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import {
  Box,
  Card,
  Typography,
  TextField,
  Button,
} from "@mui/material";

function Contacts() {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.current) {
      emailjs
        .sendForm(
          "service_t9uamcx", 
          "template_gsdcswl",
          form.current,
          "tofN7vrziAyhBVfAr" 
        )
        .then(
          () => {
            alert("✅ Message sent successfully!");
            form.current?.reset();
          },
          (error) => {
            alert("❌ Failed to send message. " + error.text);
          }
        );
    }
  };

  return (
    <>
      <Navbar />
      <Box
        sx={{
          height: { xs: "15px", sm: "15px", md: "50px" },
          bgcolor: "transparent",
        }}
      />

      <center>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              background: "linear-gradient(90deg, #2563eb, #7c3aed)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "1px",
              mb: 1,
              fontSize: {
                xs: "15px",
                sm: "13px",
                md: "25px",
              },
            }}
          >
            Get In Touch
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "#64748b",
              fontSize: {
                xs: "10px",
                sm: "11px",
                md: "16px",
              },
              fontWeight: 300,
              maxWidth: "600px",
            }}
          >
            Love to hear from you! Whether it’s a project idea or just a question.
          </Typography>
        </div>
      </center>

      <Box sx={{ height: "20px" }} />

      {/* Contact Section */}
      <center>
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              md: "row",
              sm: "column",
              xs: "column",
            },
            justifyContent: "center",
            alignItems: "center",
            gap: "12px",
            flexWrap: "nowrap",
          }}
        >
        
          <Card
            sx={{
              width: { xs: "80%", sm: "400px", md: "440px" },
              p: 3,
              borderRadius: 3,
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                mb: 2,
                textAlign: "left",
                color: "#2563eb",
              }}
            >
              Contact Form
            </Typography>

            <form ref={form} onSubmit={sendEmail}>
              <TextField
                fullWidth
                label="Name"
                name="name"
                variant="outlined"
                size="small"
                sx={{ mb: 2 }}
                required
              />
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                variant="outlined"
                size="small"
                sx={{ mb: 2 }}
                required
              />
              <TextField
                fullWidth
                label="Subject"
                name="subject"
                variant="outlined"
                size="small"
                sx={{ mb: 2 }}
                required
              />
              <TextField
                fullWidth
                label="Message"
                name="message"
                multiline
                rows={4}
                variant="outlined"
                sx={{ mb: 3 }}
                required
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  background: "linear-gradient(90deg, #2563eb, #7c3aed)",
                  color: "white",
                  fontWeight: "bold",
                  borderRadius: "8px",
                  textTransform: "none",
                  "&:hover": {
                    background: "linear-gradient(90deg, #1e40af, #6d28d9)",
                  },
                }}
              >
                Send Message
              </Button>
            </form>
          </Card>

      
          <Card
            sx={{
              height: { xs: "220px", md: "400px" },
              width: { xs: "80%", sm: "400px", md: "440px" },
              borderRadius: "16px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              p: 3,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              bgcolor: "#ffffff",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  textAlign: "left",
                  color: "#2563eb",
                }}
              >
                Contact Details
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <EmailIcon sx={{ color: "#2563eb" }} />
                <Typography variant="body1" sx={{ color: "#334155" }}>
                  jayanthlakshman168@gmail.com
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <PhoneIcon sx={{ color: "#2563eb" }} />
                <Typography variant="body1" sx={{ color: "#334155" }}>
                  +91 6369104227
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <LocationOnIcon sx={{ color: "#2563eb" }} />
                <Typography variant="body1" sx={{ color: "#334155" }}>
                  Chennai, India
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <LinkedInIcon sx={{ color: "#2563eb" }} />
                <Typography
                  variant="body1"
                  component="a"
                  href="https://in.linkedin.com/in/jayanth-k-l-98645326a"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    textDecoration: "none",
                    color: "#334155",
                    "&:hover": { color: "#2563eb" },
                  }}
                >
                  linkedin.com/in/jayanth
                </Typography>
              </Box>
            </Box>
          </Card>
        </Box>
      </center>
    </>
  );
}

export default Contacts;
