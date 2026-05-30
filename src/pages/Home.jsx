import { Button, Grid, Typography } from "@mui/material";
import "../Styles/Home.css";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Home = () => {
  useEffect(() => {
    Aos.init();
  }, []);
  return (
    <Grid container className="hero-wrap">
      <Grid size={12}>
        <Grid container sx={{ padding: "9rem", marginLeft: "5rem" }}>
          <Grid size={6}>
            <Typography variant="h1" data-aos="fade-up" data-aos-duration="800"
              data-aos-delay="200" className="animate">Hello I'm</Typography>
          </Grid>
          <Grid size={12}>
            <Typography variant="h1" data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="300" className="f-animate">Ankur</Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="h1" data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="300" className="f-animate">Sharma</Typography>
          </Grid>
          <Grid size={12}>
            <Typography variant="h2" data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="400" className="designation">Web Application Developer</Typography>
          </Grid>
          <Grid size={6} data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="500">
            <Button variant="contained" className="btn">Hire Me</Button>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  )
}
export default Home;