import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function EditBlog() {
  const navigate = useNavigate();
  const { blogId } = useParams();

  // Load the existing blogs
  const [blogs] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("blogs") || "[]"
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  // Find the selected blog
  const blog = blogs.find(
    (item) => String(item.id) === String(blogId)
  );

  // Load existing blog information
  const [form, setForm] = useState(() => ({
    title: blog?.title || "",
    category: blog?.category || "",
    tags: Array.isArray(blog?.tags)
      ? blog.tags.join(", ")
      : blog?.tags || "",
    content: blog?.content || "",
    imageUrl: blog?.imageUrl || null
  }));

  const [saving, setSaving] = useState(false);

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  // Handle cover image changes
  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Please select an image smaller than 1 MB.");
      e.target.value = "";
      return;
    }

    try {
      const imageUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () =>
          reject(new Error("Failed to read image"));

        reader.readAsDataURL(file);
      });

      updateField("imageUrl", imageUrl);
    } catch (error) {
      console.error(error);
      alert("Could not load the selected image.");
    }
  };

  // Save all edited blog details
  const handleUpdate = (e) => {
    e.preventDefault();

    if (!blog || saving) return;

    try {
      setSaving(true);

      const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
      );

      const currentUserId =
        currentUser?._id || currentUser?.id;

      const blogAuthorId =
        blog.authorId || blog.userId;

      // Use a stored user ID when available.
      // Older blogs may only have an author name.
      const isOwner =
        currentUserId && blogAuthorId
          ? String(currentUserId) === String(blogAuthorId)
          : currentUser?.name &&
            currentUser.name === blog.author;

      if (!isOwner) {
        alert("You can only edit your own blogs.");
        return;
      }

      const updatedBlogs = blogs.map((item) => {
        if (String(item.id) !== String(blogId)) {
          return item;
        }

        return {
          ...item,

          title: form.title.trim(),
          category: form.category,
          tags: form.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),

          content: form.content,
          imageUrl: form.imageUrl,

          updatedAt: new Date().toISOString()
        };
      });

      localStorage.setItem(
        "blogs",
        JSON.stringify(updatedBlogs)
      );

      alert("Blog updated successfully!");

      navigate("/");
    } catch (error) {
      console.error("Error updating blog:", error);
      alert("Failed to update blog.");
    } finally {
      setSaving(false);
    }
  };

  if (!blog) {
    return (
      <div className="max-w-3xl mx-auto mt-28 p-8">
        <h2 className="text-2xl font-bold">
          Blog not found
        </h2>

        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-gray-200 px-4 py-2 rounded-lg"
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto mt-12 p-6">

      <h2 className="text-4xl font-bold text-center mb-10">
        Edit Blog
      </h2>

      <div className="flex flex-col lg:flex-row gap-10">

        {/* Edit Form */}
        <form
          onSubmit={handleUpdate}
          className="flex-1 bg-white p-8 rounded-2xl shadow-lg"
        >

          {/* Title */}
          <label className="block mb-2 font-medium">
            Blog Title
          </label>

          <input
            type="text"
            value={form.title}
            onChange={(e) =>
              updateField("title", e.target.value)
            }
            className="w-full mb-6 px-4 py-3 border rounded-lg"
            required
          />

          {/* Category */}
          <label className="block mb-2 font-medium">
            Category
          </label>

          <select
            value={form.category}
            onChange={(e) =>
              updateField("category", e.target.value)
            }
            className="w-full mb-6 px-4 py-3 border rounded-lg"
            required
          >
            <option value="">Select category</option>
            <option value="Technology">Technology</option>
            <option value="Health">Health</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Travel">Travel</option>
            <option value="Education">Education</option>
          </select>

          {/* Tags */}
          <label className="block mb-2 font-medium">
            Tags (comma-separated)
          </label>

          <input
            type="text"
            value={form.tags}
            onChange={(e) =>
              updateField("tags", e.target.value)
            }
            placeholder="AI, Technology, Innovation"
            className="w-full mb-6 px-4 py-3 border rounded-lg"
          />

          {/* Cover Image */}
          <label className="block mb-2 font-medium">
            Cover Image
          </label>

          {form.imageUrl && (
            <div className="mb-4">

              <img
                src={form.imageUrl}
                alt="Blog cover preview"
                className="w-full max-h-60 object-cover rounded-lg"
              />

              <button
                type="button"
                 onClick={() =>
                  updateField("imageUrl", null)
                }
                className="mt-3 bg-red-500 text-white px-4 py-2 rounded-lg"
              >
                Remove Image
              </button>

            </div>
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full mb-6"
          />

          {/* Blog Content */}
          <label className="block mb-2 font-medium">
            Blog Content
          </label>

          <textarea
            rows="10"
            value={form.content}
            onChange={(e) =>
              updateField("content", e.target.value)
            }
            placeholder="Write your blog..."
            className="w-full mb-6 px-4 py-3 border rounded-lg resize-y"
            required
          />

          {/* Buttons */}
          <div className="flex gap-4">

            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Update Blog"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="bg-gray-200 px-6 py-3 rounded-lg"
            >
              Cancel
            </button>

          </div>

        </form>

        {/* Live Preview */}
        <div className="flex-1 bg-gray-50 p-8 rounded-2xl shadow-inner">

          <h3 className="text-2xl font-bold mb-4 border-b pb-2">
            Live Preview
          </h3>

          {form.imageUrl && (
            <img
              src={form.imageUrl}
              alt="Preview"
              className="w-full max-h-60 object-cover rounded-lg mb-4"
            />
          )}

          <p className="text-indigo-600 font-semibold mb-2">
            {form.category}
          </p>

          <h2 className="text-3xl font-bold mb-4">
            {form.title || "Blog Title"}
          </h2>

          <div className="flex flex-wrap gap-2 mb-4">
            {form.tags
              .split(",")
              .filter((tag) => tag.trim())
              .map((tag, index) => (
                <span
                  key={index}
                  className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm"
                >
                  {tag.trim()}
                </span>
              ))}
          </div>

          <div className="prose max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {form.content || "Blog content will appear here..."}
            </ReactMarkdown>
          </div>

        </div>
      </div>
    </div>
  );
}

export default EditBlog;