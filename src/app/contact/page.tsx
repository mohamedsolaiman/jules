const ContactPage = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-center text-teal-400 mb-8">
        Contact Me
      </h1>
      <div className="max-w-md mx-auto">
        <form className="bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-300 font-bold mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full bg-gray-700 text-white rounded-md py-2 px-3"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-300 font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full bg-gray-700 text-white rounded-md py-2 px-3"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="message" className="block text-gray-300 font-bold mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              className="w-full bg-gray-700 text-white rounded-md py-2 px-3"
            ></textarea>
          </div>
          <div className="text-center">
            <button
              type="submit"
              className="bg-teal-400 hover:bg-teal-300 text-black font-bold py-2 px-4 rounded-md"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
