import { Route, Routes } from "react-router";
import Blog from "./pages/Blog";

function App() {
  return (
    <>
      <Routes>
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </>
  );
}

export default App;
