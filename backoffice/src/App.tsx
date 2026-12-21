import { Link, Route, Routes } from "react-router";
import Blog from "./pages/Blog";
import CreateArticle from "./components/CreateArticle";

function App() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li>
              <Link to="/blog">Nouvel article</Link>
            </li>
          </ul>
        </nav>
      </header>
      <Routes>
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog" element={<CreateArticle />} />
      </Routes>
    </>
  );
}

export default App;
