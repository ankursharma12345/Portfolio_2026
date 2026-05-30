import { Box, Button, Grid, Typography, IconButton } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import LocalPhoneSharpIcon from '@mui/icons-material/LocalPhoneSharp';
import Home from "./Home";
import "../Styles/Navbar.css";

export const Navbar = () => {
  const navHeader = ["HOME", "ABOUT", "RESUME", "PORTFOLIO", "BLOG", "CONTACT"];

  return (
    <>
      <Box
        sx={{
          width: "100%",
          height: "70px",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <Grid
          container
          sx={{
            width: "100%",
            maxWidth: "1200px",
            height: "100%",
            mx: "auto",
            px: { xs: 2, sm: 3, md: 5 },
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          {/* Logo */}
          <Grid size={{ xs: 8, md: 3 }}>
            <Typography
              variant="h4"
              sx={{
                color: "#fff",
                fontWeight: 700,
              }}
            >
              <Box component="span" sx={{ color: "#fec544" }}>
                A
              </Box>
              nkur
            </Typography>
          </Grid>

          {/* Desktop Menu */}
          <Grid
            size={{ md: 9 }}
            sx={{
              display: { xs: "none", md: "flex" },
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { md: "25px", lg: "43px" },
              }}
            >
              {navHeader.map((ele, index) => (
                <Button
                  key={index}
                  sx={{
                    color: "#fff",
                    minWidth: "auto",
                    p: 0,
                    "&:hover": {
                      color: "#fec544",
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  {ele}
                </Button>
              ))}

              <Box
                component="span"
                sx={{
                  color: "#fff",
                  opacity: 0.6,
                  // mx: 1,
                }}
              >
                <span className="nav-divider"></span>
              </Box>

              <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem" }}>
                <LocalPhoneSharpIcon fontSize="small" />
                <Typography
                  sx={{
                    color: "#fec544",
                    fontSize: { md: "13px", lg: "15px" },
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                  }}
                >
                  +91 8795988520
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Mobile Hamburger */}
          <Grid
            size={{ xs: 4 }}
            sx={{
              display: { xs: "flex", md: "none" },
              justifyContent: "flex-end",
              px: { xs: 2, sm: 3 },
            }}
          >
            <IconButton sx={{ color: "#fff", fontSize: "30px" }}>
              <MenuIcon />
            </IconButton>
          </Grid>
        </Grid>
      </Box>
      <Home />
    </>
  );
};

export default Navbar;