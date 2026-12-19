import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [image, setImage] = useState(null);

 const handlePublish = async (e) => {
  e.preventDefault();

  try {
    let imageUrl = null;

    if (image) {
      if (!image.type.startsWith("image/")) {
        alert("Please select an image.");
        return;
      }

      if (image.size > 1024 * 1024) {
        alert("Please select an image smaller than 1 MB.");
        return;
      }

      imageUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;

        reader.readAsDataURL(image);
      });
    }

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );
    const authorName =
      currentUser?.name ||
      currentUser?.fullName ||
      currentUser?.username ||
      "User";

    const newBlog = {
      id: Date.now(),
      title,
      content,
      category,
      tags: tags.split(",").map(tag => tag.trim()),
      imageUrl,
      author: authorName,
      likes: 0,
      dislikes: 0,
      votes: {},
      comments: [],
      createdAt: new Date().toISOString()
    };

    const existingBlogs = JSON.parse(
      localStorage.getItem("blogs") || "[]"
    );

    localStorage.setItem(
      "blogs",
      JSON.stringify([...existingBlogs, newBlog])
    );

    alert("Blog published successfully!");

    setTitle("");
    setContent("");
    setCategory("");
    setTags("");
    setImage(null);

  } catch (error) {
    console.error(error);
    alert("Failed to save blog.");
  }
};

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  // Toolbar for inserting Markdown syntax
  const insertMarkdown = (mdSyntax, cursorOffset = 0) => {
    const textarea = document.getElementById("contentTextarea");
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const before = content.substring(0, start);
    const selected = content.substring(start, end);
    const after = content.substring(end);
    const newText = before + mdSyntax.replace("$$", selected) + after;
    setContent(newText);
    setTimeout(() => {
      textarea.focus();
      textarea.selectionStart = textarea.selectionEnd =
        start + mdSyntax.indexOf("$$") + cursorOffset;
    }, 0);
  };

  // Tailwind classes for Markdown elements
  const markdownComponents = {
    h1: ({ node, children }) => <h1 className="text-3xl font-bold my-2">{children}</h1>,
    h2: ({ node, children }) => <h2 className="text-2xl font-bold my-2">{children}</h2>,
    h3: ({ node, children }) => <h3 className="text-xl font-semibold my-2">{children}</h3>,
    p: ({ node, children }) => <p className="my-2 text-gray-700">{children}</p>,
    li: ({ node, children }) => <li className="ml-5 list-disc">{children}</li>,
    a: ({ node, children, ...props }) => (
      <a {...props} className="text-indigo-600 underline">
        {children}
      </a>
    ),
    strong: ({ node, children }) => <strong className="font-bold">{children}</strong>,
    em: ({ node, children }) => <em className="italic">{children}</em>,
  };

  return (
    <div className="max-w-7xl mx-auto mt-12 p-6">
      <h2 className="text-4xl font-bold text-gray-800 mb-10 text-center">
        Create a New Blog
      </h2>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left: Form */}
        <form
          onSubmit={handlePublish}
          className="flex-1 bg-white p-8 rounded-2xl shadow-lg"
        >
          {/* Title */}
          <label className="block mb-2 text-gray-700 font-medium">Blog Title</label>
          <input
            type="text"
            placeholder="Enter blog title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            required
          />

          {/* Category */}
          <label className="block mb-2 text-gray-700 font-medium">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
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
          <label className="block mb-2 text-gray-700 font-medium">Tags (comma-separated)</label>
          <input
            type="text"
            placeholder="E.g., AI, Web Development"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />

          {/* Image */}
          <label className="block mb-2 text-gray-700 font-medium">Cover Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full mb-4"
          />
          {image && <p className="mb-6 text-gray-600">Selected image: {image.name}</p>}

          {/* Markdown Toolbar */}
          <div className="flex gap-2 mb-2">
            <button type="button" className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
              onClick={() => insertMarkdown("**$$**", 2)}>Bold</button>
            <button type="button" className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
              onClick={() => insertMarkdown("*$$*", 1)}>Italic</button>
            <button type="button" className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
              onClick={() => insertMarkdown("### $$", 4)}>Heading</button>
            <button type="button" className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
              onClick={() => insertMarkdown("- $$", 2)}>List</button>
            <button type="button" className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
              onClick={() => insertMarkdown("[Text](url)", 1)}>Link</button>
          </div>

          {/* Content */}
          <textarea
            id="contentTextarea"
            rows="8"
            placeholder="Write your blog here using Markdown..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition resize-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Publish Blog
          </button>
        </form>

        {/* Right: Live Preview */}
        <div className="flex-1 bg-gray-50 p-8 rounded-2xl shadow-inner overflow-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
            Live Preview
          </h3>
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              className="w-full mb-4 rounded-lg object-cover max-h-60"
            />
          )}
          {category && (
            <p className="text-sm text-indigo-600 font-semibold mb-2">{category}</p>
          )}
          {title ? (
            <h2 className="text-3xl font-bold mb-4 text-gray-900">{title}</h2>
          ) : (
            <h2 className="text-3xl font-bold mb-4 text-gray-400">Blog Title</h2>
          )}
          {tags && (
            <div className="mb-4">
              {tags.split(",").map((tag, index) => (
                <span
                  key={index}
                  className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 mr-2 rounded-full text-sm mb-2"
                >
                  {tag.trim()}
                </span>
              ))}
            </div>
          )}
          {content ? (
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {content}
            </ReactMarkdown>
          ) : (
            <p className="text-gray-400">Blog content will appear here...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CreateBlog;
