import { toast } from "react-toastify";
import { useNavigate } from "react-router";

interface DeleteButtonProps {
  id: number;
}

function DeleteButton({ id }: DeleteButtonProps) {
  const navigate = useNavigate();

  // Delete a specific article
  const hDeleteArticle = async () => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet article ?")) {
      try {
        const response = await fetch(`http://localhost:3000/blog/${id}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          toast.error("L'article n'a pas été supprimé.");
          return;
        }

        toast.success("L'article a été supprimé avec succès !");
        navigate("/blog");
      } catch {
        toast.error("Error 500: Unable to connect to the server.");
      }
    }
  };

  return (
    <button type="button" onClick={hDeleteArticle} className="delete-btn">
      x
    </button>
  );
}

export default DeleteButton;
