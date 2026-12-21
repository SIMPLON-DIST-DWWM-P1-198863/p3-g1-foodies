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
        toast.error("Failed to modify the article.");
        return;
      }

      toast.success("Article successfully modified!");
      navigate("/blog");
    } catch {
      toast.error("Unable to connect to the server.");
    }
  };

  return (
    <section>
      <h3>Edit your article</h3>

      <form onSubmit={hSubmit}>
        <label>Author:</label>
        <input
          id="author"
          type="text"
          name="author"
          defaultValue={article.author}
          maxLength={39}
          required
        />

        <label>Content:</label>
        <textarea
          id="content"
          name="content"
          defaultValue={article.content}
          required
        />

        <button type="submit">Save changes</button>
      </form>
    </section>
  );
}

export default EditArticle;
