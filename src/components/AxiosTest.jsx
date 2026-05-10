import { useEffect } from "react";
import axios from "../api"; // adjust path if needed

function AxiosTest() {
  useEffect(() => {
    axios
      .get("/test")
      .then(() => console.log("Axios connected to backend"))
      .catch(() => console.log(" Backend not reachable"));
  }, []);

  return null; // nothing to render
}

export default AxiosTest;
