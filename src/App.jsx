// import Navbar from './pages/Navbar'

// function App() {

//   return (
//     <>
//       <Navbar />
//     </>
//   )
// }

// export default App



import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import Navbar from "./pages/Navbar";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <>
      <Navbar />
    </>
  );
}

export default App;


const PageLoader = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "90vh",
        backgroundColor: "#0a101e",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden"
      }}
    >
      <Box className="loader">
        <Box className="loader-dot" />
      </Box>
    </Box>
  );
};