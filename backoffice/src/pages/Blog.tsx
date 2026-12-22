import { useState, useEffect } from "react";
import CreateArticle from "../components/CreateArticle";
import type { Article } from "../types/Article";
import EditArticle from "../components/EditArticle";
import DeleteButton from "../components/DeleteButton";
import "./Blog.css";
import "../styles/reset.css";
import "../styles/palette.css";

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
  }, [articles]);

  return (
    <section className="blog">
      <h1>Blog</h1>

      <section>
        <CreateArticle />
      </section>

      <ul>
        {articles.map((article) => {
          return (
            <li key={article.id_news}>
              <p className="ID">#{article.id_news}</p>
              <p className="Horaire_date">
                {/* Fix the date issue: conversion JS date to France timezone*/}
                {new Date(article.created_at).toLocaleString("fr-FR")}
              </p>
              <p className="Author">{article.author}</p>
              <p className="Content">{article.content}</p>

              <div className="actions">
                <EditArticle article={article} />
                <DeleteButton id={article.id_news} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Blog;
