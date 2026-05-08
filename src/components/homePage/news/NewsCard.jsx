import Image from "next/image";
import ImgAvater from "@/assets/demo-user.png"
import NewsImage from "@/assets/Rectangle 3979.png"
import { CiShare2,CiStar,CiBookmark    } from "react-icons/ci";
import { RiUserSharedFill } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
import { format } from "date-fns";
import Link from "next/link";

const NewsCard = ({news,index}) => {
    return (
        <div className={`${index!=0 && "mt-10"}`}>
            <div className="card-head flex justify-between bg-[#F3F3F3]  items-center px-5 ">
                <div className="card-head-left flex items-center gap-2 p-3 rounded-md">
                    <Image className="flex-shrink-0 rounded-full" src={news.author.img} width={40} height={40} alt="user avataer" />
                    <div className="avater_info">
                         <h2 className="font-semibold text-[#403F3F] text-[16px]">{news.author.name}</h2>
                         <p className="text-[#706F6F]">{format(new Date(news.author.published_date), "yyyy-MM-dd")}</p>
                    </div>
                </div>
                <div className="card-head-right flex">
                     <CiShare2 size={24} />
                     <CiBookmark size={24} />
                </div>
            </div>

             <div className="new-title mt-3">
                <h2 className="text-[20px] font-bold text-[#403F3F]">
                    {news.title}</h2>
             </div>

             <div className="news_image mt-4">
                <Image className="w-full" src={news.image_url} width={520} height={265} alt="news image"/>
             </div>

             <div className="news_description mt-5">
                <p className="text-[#706F6F] line-clamp-3">{news.details}</p>

                      <Link href={`/news/${news._id}`} className="font-semibold bg-gradient-to-r from-[#FF8C47] to-[#F75B5F] bg-clip-text text-transparent">Read More</Link>
             </div>

             <div className="devider">
                <div className="divider"></div>
             </div>

             <div className="card-footer flex justify-between items-center">
                <div className="footer_left flex items-center gap-1">
                   <CiStar size={24} color="#FF8C47" /> 
                   <CiStar size={24} color="#FF8C47" />
                    <CiStar size={24} color="#FF8C47" /> 
                    <CiStar size={24} color="#FF8C47" />
                     <CiStar size={24} color="#FF8C47" />
                     <p className="text-[#706F6F] font-medium">{news.rating.number}</p>
                </div>
                <div className="footer_right flex gap-1 items-center">
                 <FaEye size={24} />
                 <p className="text-[#706F6F] font-medium">{news.total_view}</p>
                </div>
             </div>

        </div>
    );
};

export default NewsCard;