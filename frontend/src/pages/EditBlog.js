function EditBlog() {
  return (
    <div className="max-w-3xl mx-auto mt-28 bg-white p-8 shadow-md rounded-xl">
      <h2 className="text-2xl font-bold mb-6">Edit Blog</h2>

      <input
        type="text"
        defaultValue="Existing Blog Title"
        className="w-full mb-4 px-4 py-2 border rounded-lg"
      />

      <textarea
        rows="6"
        defaultValue="Existing blog content..."
        className="w-full mb-6 px-4 py-2 border rounded-lg"
      />

      <button className="bg-green-600 text-white px-6 py-2 rounded-lg">
        Update
      </button>
    </div>
  );
}

export default EditBlog;
