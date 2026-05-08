import Marquee from "react-fast-marquee";

const breakingNews = [
  {
    id: 1,
    title: "সরকার নতুন বাজেট ঘোষণা করেছে",
    category: "Politics",
    time: "10 min ago"
  },
  {
    id: 2,
    title: "ঢাকা শহরে বৃষ্টির সম্ভাবনা",
    category: "Weather",
    time: "20 min ago"
  },
  {
    id: 3,
    title: "সড়ক দুর্ঘটনায় ৩ জন আহত",
    category: "Accident",
    time: "30 min ago"
  }
];


const BrakingNews = () => {
  return (
    <div className="flex justify-between gap-4 bg-gray-200 py-4 px-2 container mx-auto">
        <button className="btn bg-pink-500 font-medium text-white">Latest News</button>
      <Marquee pauseOnHover={true}>
         {
            breakingNews.map((item,key)=>{
               return <span className="pl-7" key={key}>{item.title} </span>
            })
         }
      </Marquee>
    </div>
  );
};

export default BrakingNews;
