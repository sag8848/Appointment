const Blogs = () => {
  const blogs = [
    {
      title: "Healthy Lifestyle Tips",
      date: "10 July 2026",
    },
    {
      title: "Importance of Regular Checkup",
      date: "14 July 2026",
    },
    {
      title: "Heart Care Guide",
      date: "18 July 2026",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Latest Blogs
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {blogs.map((blog, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow p-8"
            >
              <div className="h-48 bg-blue-100 rounded-lg mb-6"></div>

              <h3 className="text-2xl font-semibold">
                {blog.title}
              </h3>

              <p className="text-gray-500 mt-3">
                {blog.date}
              </p>

              <button className="mt-5 text-blue-700 font-semibold">
                Read More →
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Blogs;