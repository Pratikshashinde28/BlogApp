import { useNavigate } from "react-router-dom";
import { useState } from "react";
import BlogCard from "../components/BlogCard";
import AddComment from "../components/AddComment";

function AllBlogs() {
  const navigate = useNavigate();

  // ✅ Get current user from localStorage
  const user = JSON.parse(localStorage.getItem("currentUser"));

  // Sample blogs for now
  const [blogs, setBlogs] = useState(() => {
  try {
    const savedBlogs = JSON.parse(
      localStorage.getItem("blogs") || "[]"
    );

    if (!Array.isArray(savedBlogs)) {
      return [];
    }

    return savedBlogs.map((blog) => ({
      ...blog,
      author:
          blog.author ||
          user?.name ||
          user?.fullName ||
          user?.username ||
          "User",
      likes: blog.likes || 0,
      dislikes: blog.dislikes || 0,
      comments: blog.comments || [],
      createdAt: blog.createdAt || new Date().toISOString()
    }));
  } catch (error) {
    console.error("Error loading blogs:", error);
    return [];
  }
});

  const [selectedBlog, setSelectedBlog] = useState(null);

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  // 📖 Open blog detail
  const openBlog = (blog) => {
    setSelectedBlog(blog);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ✏️ Edit blog
  const handleEdit = (blogId) => {
    navigate(`/edit-blog/${blogId}`); // You can create an EditBlog page later
  };

  // 👍 Dislike buttons update function
  const handleLikeDislike = (blogId, type) => {

  const userId = user?._id || user?.id || user?.email;

  if (!userId) {
    alert("Please log in to react to this blog.");
    return;
  }

  const currentBlog = blogs.find(
    (blog) => blog.id === blogId
  );

  if (!currentBlog) return;

  const previousVote = currentBlog.votes?.[userId] || null;

  // Clicking the same reaction removes it.
  const newVote = previousVote === type ? null : type;

  const updatedBlogs = blogs.map((blog) => {

    if (blog.id !== blogId) return blog;

    const votes = { ...(blog.votes || {}) };

    if (newVote === null) {
      delete votes[userId];
    } else {
      votes[userId] = newVote;
    }

    let likes = blog.likes || 0;
    let dislikes = blog.dislikes || 0;

    // Remove previous reaction
    if (previousVote === "like") {
      likes = Math.max(0, likes - 1);
    }

    if (previousVote === "dislike") {
      dislikes = Math.max(0, dislikes - 1);
    }

    // Add new reaction
    if (newVote === "like") likes++;

    if (newVote === "dislike") dislikes++;

    return {
      ...blog,
      likes,
      dislikes,
      votes
    };
  });

  try {
    localStorage.setItem(
      "blogs",
      JSON.stringify(updatedBlogs)
    );

    setBlogs(updatedBlogs);

    setSelectedBlog(
      updatedBlogs.find((blog) => blog.id === blogId)
    );

  } catch (error) {
    console.error("Failed to save reaction:", error);
    alert("Could not update reaction.");
  }
};

  return (
    <div className="max-w-6xl mx-auto mt-20 px-6">
      {/* 🔝 Top Bar */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">
          Welcome, {user?.name || "User"} 👋
        </h2>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* 📰 Blog Detail */}
      {selectedBlog ? (
        <div className="bg-white shadow-lg rounded-xl p-8 mb-10">
          {/* Blog Header */}
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-3xl font-bold">{selectedBlog.title}</h2>
            {user?.name === selectedBlog.author && (
              <button
                onClick={() => handleEdit(selectedBlog.id)}
                className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition"
              >
                Edit
              </button>
            )}
          </div>

          <p className="text-gray-600 mb-6">
            By <strong>{selectedBlog.author}</strong> • {selectedBlog.createdAt}
          </p>
          
           {/* Blog Image */}
           {selectedBlog.imageUrl && (
           <img
              src={selectedBlog.imageUrl}
              alt={selectedBlog.title}
              className="w-full h-80 object-cover rounded-xl mb-6"
          />
       )}

          {/* Blog Content */}
          <p className="text-gray-800 mb-6">{selectedBlog.content}</p>

          {/* Like & Dislike */}
          <div className="flex gap-4 items-center mb-6">

            <button
              className="flex items-center gap-1 px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
              onClick={() => handleLikeDislike(selectedBlog.id, "like")}
            >
              👍 {selectedBlog.likes}
            </button>

            <button
              className="flex items-center gap-1 px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
              onClick={() => handleLikeDislike(selectedBlog.id, "dislike")}
            >
              👎 {selectedBlog.dislikes}
            </button>
          </div>

          {/* Comments Section */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4">Comments</h3>

            <div className="mb-4">
              {selectedBlog.comments && selectedBlog.comments.length > 0 ? (
                selectedBlog.comments.map((comment, index) => (
                  <div key={index} className="mb-2 p-2 bg-gray-100 rounded-lg">
                    <p className="text-gray-700">{comment.user}</p>
                    <p className="text-gray-600 text-sm">{comment.text}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No comments yet.</p>
              )}
            </div>

            {/* Add Comment */}
            <AddComment blog={selectedBlog} setBlogs={setBlogs} user={user} />
          </div>

          <button
            onClick={() => setSelectedBlog(null)}
            className="mt-6 bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            Back to all blogs
          </button>
        </div>
      ) : (
        // 🗂 All Blogs Grid
        <div className="grid gap-6 md:grid-cols-2">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="cursor-pointer hover:scale-105 transform transition duration-300"
              onClick={() => openBlog(blog)}
            >
              <BlogCard blog={blog} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AllBlogs;
