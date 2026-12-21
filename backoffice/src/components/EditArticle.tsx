import type { SubmitEvent } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import type { Article } from "../types/Article";

interface EditArticleProps {
  article: Article;
}

function EditArticle({ article }: EditArticleProps) {
  const navigate = useNavigate();

  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();

    const formData = new FormData(evt.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch(
        `http://localhost:3000/blog/${article.id_news}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );

      if (!response.ok) {
        toast.error("L'article n'a pas pu être modifié.");
        return;
      }

      toast.success("L'article a bien été modifié !");
      navigate("/blog");
    } catch {
      toast.error("Error 500: Unable to connect to the server.");
    }
  };

  return (
    <section>
      <h3>Modifier l'article </h3>

      <form onSubmit={hSubmit}>
        <label>Auteur :</label>
        <input
          id="author"
          type="text"
          name="author"
          defaultValue={article.author}
          maxLength={39}
          required
        />

        <label>Contenu :</label>
        <textarea
          id="content"
          name="content"
          defaultValue={article.content}
          required
        />

        <button type="submit">Enregistrer</button>
      </form>
    </section>
  );
}

export default EditArticle;
