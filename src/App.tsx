import { BrowserRouter } from "react-router-dom";
import AppContent from "./components/InitialLoading";
import CursorOne from "./utils/CursorOne";

const App = () => {
  return (
    <div className="relative selection:bg-[#00F6FF] text-white">

      <div className="grain" />
      <div className="grid-overlay" />
      <div className="vignette" />

      <CursorOne />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </div >
  )
};

export default App