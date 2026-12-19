function BlogCard({ blog }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition flex flex-col justify-between h-full">
      <h3 className="text-xl font-semibold mb-2 text-gray-800">{blog.title}</h3>
      <p className="text-gray-600 mb-4">
        {blog.content.length > 100
          ? blog.content.substring(0, 100) + "..."
          : blog.content}
      </p>
      <div className="flex justify-between items-center text-gray-500 text-sm mb-4">
        <span>By <strong>{blog.author}</strong></span>
        <span>{blog.createdAt}</span>
      </div>
      <div className="flex gap-4 text-gray-700">
        <span>👍 {blog.likes}</span>
        <span>👎 {blog.dislikes}</span>
      </div>
    </div>
  );
}

export default BlogCard;
