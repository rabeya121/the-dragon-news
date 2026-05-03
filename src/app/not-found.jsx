import Link from "next/link";

const NotFoundPage = () => {
  return (
    <div className="h-[80vh] flex justify-center items-center flex-col gap-4">
      <h2 className="font-bold text-5xl text-purple-500 ">Page Not Found</h2>

      <Link href="/" >
      <button className="btn bg-purple-600 text-white">
        Go Home
      </button>
     </Link>
    </div>

    
  );
};

export default NotFoundPage;
