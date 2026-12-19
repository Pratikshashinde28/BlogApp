import { useState } from "react";

function AddComment({ blog, setBlogs, user }) {
  const [commentText, setCommentText] = useState("");

  const handleAddComment = () => {
    if (!commentText.trim()) return;

    const newComment = {
      user: user?.name || "Anonymous",
      text: commentText,
    };

    setBlogs((prev) =>
      prev.map((b) =>
        b.id === blog.id
          ? { ...b, comments: b.comments ? [...b.comments, newComment] : [newComment] }
          : b
      )
    );

    setCommentText("");
  };

  return (
    <div className="flex flex-col gap-2">
      <textarea
        className="border p-2 rounded-lg w-full"
        rows="3"
        placeholder="Add a comment..."
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
      />
      <button
        onClick={handleAddComment}
        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition self-end"
      >
        Post Comment
      </button>
    </div>
  );
}

export default AddComment;
