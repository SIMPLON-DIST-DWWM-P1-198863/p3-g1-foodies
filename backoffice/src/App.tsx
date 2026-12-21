import { Link, Route, Routes } from "react-router";
import Blog from "./pages/Blog";
import CreateArticle from "./components/CreateArticle";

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
