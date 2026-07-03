const Contact = () => {
  return (
    <section className="py-20 bg-blue-50">

      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Contact Us
        </h2>

        <form className="space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-4 rounded-lg"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-4 rounded-lg"
          />

          <textarea
            rows={5}
            placeholder="Message"
            className="w-full border p-4 rounded-lg"
          ></textarea>

          <button className="bg-blue-700 text-white px-8 py-4 rounded-full">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
};

export default Contact;