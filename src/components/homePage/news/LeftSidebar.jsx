
import Link from "next/link";

const LeftSidebar = ({categories,activeId}) => {
    return (
        <div>
            <h2 className="text-lg  font-bold "> All Categories</h2>

        <ul className="flex flex-col gap-3 mt-5">
          {categories.news_category.map((category, index) => (
            <li
              key={index}
              className={`${activeId==category.category_id && "bg-slate-200"}  rounded-md font-bold text-center text-md`}
            >
              <Link href={`/category/${category.category_id}`} className="block p-2">{category.category_name}</Link>
            </li>
          ))}
        </ul>
        </div>
    );
};

export default LeftSidebar;