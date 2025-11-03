import React, { useState } from "react";
import { Box, Typography, IconButton, Drawer, Divider, Button } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const navLinkStyle = {
    textDecoration: "none",
    color: "#1e293b", // slate-800
    fontWeight: "600",
    fontSize: "17px",
    position: "relative as relative",
    transition: "color 0.3s ease",
  };

  const links = [
    { name: "Projects", path: "/" },
    { name: "About Me", path: "/about" },
    { name: "Experience", path: "/experience" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        padding:'0',
        alignItems: "center",
        justifyContent: "space-between",
        px: { xs: 2, sm: 6, md: 2 },
        py: { xs: 2, sm: 2.5 },
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        bgcolor: "#ffffffcc",
        backdropFilter: "blur(10px)",
        position: "sticky",
        top: 0,
        zIndex: 999,
      }}
    >
    <div style={{display:'flex',flexDirection:'row',gap:'15px',alignItems:'center'}}>  
    <img src="data:image/jpeg;base64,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"
    height={44} width={44} style={{borderRadius:'20px'}}/>
     
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
          background: "linear-gradient(90deg, #2563eb, #7c3aed)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          cursor: "pointer",
        }}
      >
        Jayanth KL
      </Typography>
      </div>

     <div>
      <Box
        sx={{
          display: { xs: "none", sm: "flex" },
          gap: { sm: 4, md: 6 },
        }}
      >
        {links.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            style={{ ...navLinkStyle, position: undefined }}
            className="nav-link"
          >
            {item.name}
          </Link>
        ))}
      </Box>
      </div>
      <Button
  variant="contained"
  href="https://drive.google.com/file/d/1DLfhwMdZlbSlTzZ06tAqR5zdvy-_QxlG/view?usp=drivesdk"
  sx={{
    background: "linear-gradient(90deg, #2563eb, #7c3aed)",
    color: "white",
    fontWeight: 600,
    borderRadius: "8px",
    textTransform: "none",
    px: { xs: 2, sm: 3 }, // smaller padding on mobile
    py: { xs: 0.8, sm: 1.2 },
    fontSize: { xs: "13px", sm: "15px" }, // smaller text on mobile
    boxShadow: "0 4px 10px rgba(124,58,237,0.3)",
    transition: "all 0.3s ease",
    "&:hover": {
      background: "linear-gradient(90deg, #1d4ed8, #6d28d9)",
      transform: "translateY(-2px)",
      boxShadow: "0 6px 14px rgba(37,99,235,0.4)",
    },
  }}
>
  Download CV
</Button>
      {/* Mobile Menu Icon */}
      <IconButton
        onClick={handleDrawerToggle}
        sx={{ display: { xs: "block", sm: "none" }, color: "#1e293b" }}
      >
        <MenuIcon />
      </IconButton>

  
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          "& .MuiDrawer-paper": {
            width: 220,
            p: 2,
            bgcolor: "#f8fafc",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Menu
          </Typography>
          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {links.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={handleDrawerToggle}
              style={{
                ...navLinkStyle,position:undefined,
                color: "#1e293b",
              }}
            >
              {item.name}
            </Link>
          ))}
        </Box>
      </Drawer>
    </Box>
  );
}
