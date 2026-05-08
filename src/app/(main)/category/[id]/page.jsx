import LeftSidebar from "@/components/homePage/news/LeftSidebar";
import RightSidebar from "@/components/homePage/news/RightSidebar";
import { getCategory, getNews } from "@/lib/data";
import NewsCard from "@/components/homePage/news/NewsCard";




const CategoryNewsPage = async({params}) => {
      const categories = await getCategory();

      const {id} =await params;
      
      

  const news = await getNews(id);


  return (
    <div>
      <div className="container mx-auto grid grid-cols-12 gap-4 my-[60px]">
        <div className=" col-span-3">
          <LeftSidebar categories={categories} activeId={id} />
        </div>
        <div className=" col-span-6">
          <h2 className="text-lg  font-bold mb-6"> News By Category</h2>
          <div className="space-y-4">
            {news.length>0? news.map((news, index) => (
              <NewsCard key={index} news={news} index={index}>
                
              </NewsCard>
            )):<h2 className="font-bold text-4xl text-center my-5">Not Found</h2>}
          </div>
        </div>
        <div className="col-span-3">
          <RightSidebar />
        </div>
      </div>
    </div>
  );
};

export default CategoryNewsPage;
