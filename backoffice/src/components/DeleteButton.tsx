import { toast } from "react-toastify";
import { useNavigate } from "react-router";

interface DeleteButtonProps {
  id: number;
}

function DeleteButton({ id }: DeleteButtonProps) {
  const navigate = useNavigate();

  // Delete a specific article
  const hDeleteArticle = async () => {
    if (confirm("Are you sure you want to delete this article?")) {
      try {
        const response = await fetch(`http://localhost:3000/blog/${id}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          toast.error("Failed to delete the article.");
          return;
        }

        toast.success("Article successfully deleted!");
        navigate("/blog");
      } catch {
        toast.error("Unable to connect to the server.");
      }
    }
  };

  return (
    <button type="button" onClick={hDeleteArticle}>
      Delete
    </button>
  );
}

export default DeleteButton;
