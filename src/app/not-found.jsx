import Link from "next/link";

const notFoundPage = () => {
    return (
        <div className="text-center px-6">
    

    <h1 className="text-7xl md:text-9xl font-extrabold text-indigo-500">
      404
    </h1>

    <p className="mt-4 text-xl md:text-2xl text-gray-300">
      Oops! Page not found
    </p>

    <p className="mt-2 text-gray-500">
      The page you're looking for doesn't exist or has been moved.
    </p>

  
    <Link href={"/"}
       className="inline-block mt-6 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium transition duration-300">
      Go Back Home
    </Link>

  </div>
    );
};

export default notFoundPage;