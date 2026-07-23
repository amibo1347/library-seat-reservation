import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./NavBar";
import Home from "./Home";
import SeatReservation from "./SeatReservation";
import Error from "./Error";
export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/seat" element={<SeatReservation />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
}
