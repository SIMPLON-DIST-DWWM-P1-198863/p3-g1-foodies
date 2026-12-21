import { useState, useEffect } from "react";
import type { Article } from "../types/Article";
import EditArticle from "../components/EditArticle";
import CreateArticle from "../components/CreateArticle";

function Blog() {
  // Fetch articles from the backend
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch("http://localhost:3000/blog");
      const cleanData = (await rawData.json()) as Article[];
      setArticles(cleanData);
    }

    fetchData();
  }, []);

  return (
    <section>
      <h1>Blog</h1>

      <CreateArticle
        onCreated={(article) => setArticles((current) => [article, ...current])}
      />

      <ul>
        {articles.map((article) => {
          return (
            <li key={article.id_news}>
              <p>#{article.id_news}</p>
              <p>{article.created_at}</p>
              <p>{article.author}</p>
              <p>{article.content}</p>

              <EditArticle article={article} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Blog;
