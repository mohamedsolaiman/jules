const ProjectsPage = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-center text-teal-400 mb-8">
        My Projects
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Placeholder for project cards */}
        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Project 1</h2>
          <p className="text-gray-300">
            A brief description of the project.
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Project 2</h2>
          <p className="text-gray-300">
            A brief description of the project.
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Project 3</h2>
          <p className="text-gray-300">
            A brief description of the project.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
