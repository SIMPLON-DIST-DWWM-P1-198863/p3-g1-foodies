import type { SubmitEvent } from "react";

export default function CreateArticle() {
  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const data = Object.fromEntries(new FormData(evt.currentTarget));

    try {
      const response = await fetch("http://localhost:3000/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Erreur ${response.status}`);
      }

      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <h2>Ajout d'un ticket:</h2>

      <form onSubmit={hSubmit}>
        <label>
          Auteur :
          <input type="text" name="author" maxLength={39} required />
        </label>

        <label>
          Contenu :
          <textarea name="content" required />
        </label>

        <button type="submit">Enregistrer</button>
      </form>
    </>
  );
}
