import online from "../assets/Online test-bro 1.png"
import lesson from "../assets/Lesson-bro 1.png"
import webiner from "../assets/Webinar-bro 2.png"

export default function Pricing(){
    return (
        <div id="pricing" className="w-full max-w-[1200px] mx-auto px-4 mt-16 md:mt-20">
            <center className="mb-10 md:mb-14 font-semibold text-[36px] md:text-[48px] leading-[120%] md:leading-[80px] tracking-[0%] text-[#000000]">Pricing</center>
            <div className="w-full flex flex-col md:flex-row justify-between gap-8">
                <div className="w-full md:w-[32%]">
                    <img className="mx-auto md:mx-0" src={online} alt="" />
                    <h3 className="w-full mt-8 md:mt-10 font-semibold text-[26px] md:text-[30px] leading-[130%] md:leading-[48px] tracking-[0%] text-[#263238]">Self-study online course</h3>
                    <p className="w-[105%]  mt-4 md:mt-5 font-normal text-[18px] md:text-[20px] leading-[140%] md:leading-[100%] tracking-[0%] text-[#8F95A5]">Start learning English online in live classes with qualified EC teachers and students from all over the world.</p>
                    <div className="w-[220px] md:w-[240px] h-[35px] mt-6 rounded-[5px] bg-[#EEEEEE] flex justify-between items-center">
                        <p className="mx-auto font-normal text-[26px] md:text-[30px] leading-[100%] tracking-[0%] text-[#263238]"> £5.99</p>
                        <p className="mx-auto font-normal text-[16px] md:text-[18px] leading-[100%] tracking-[0%] text-[#546269]"> per month</p>
                    </div>
                </div>
                <div className="w-full md:w-[32%]">
                    <img className="mx-auto md:mx-0 md:mb-[74px]" src={lesson} alt="" />
                    <h3 className="w-full pt-[10px] mt-8 md:mt-10 font-semibold text-[26px] md:text-[30px] leading-[130%] md:leading-[48px] tracking-[0%] text-[#263238]">Live online classes</h3>
                    <p className="w-full mt-4 md:mt-5 font-normal text-[18px] md:text-[20px] leading-[140%] md:leading-[100%] tracking-[0%] text-[#8F95A5]">Interactive group classes with expert teachers. Free 7-day trial</p>
                    <div className="w-[220px] mt-[43px] md:w-[240px] h-[35px] mt-6 rounded-[5px] bg-[#EEEEEE] flex justify-between items-center">
                        <p className="mx-auto font-normal text-[26px] md:text-[30px] leading-[100%] tracking-[0%] text-[#263238]"> £12.99</p>
                        <p className="mx-auto font-normal text-[16px] md:text-[18px] leading-[100%] tracking-[0%] text-[#546269]"> per month</p>
                    </div>
                </div>
                <div className="w-full md:w-[32%]">
                    <img className="mx-auto md:mx-0" src={webiner} alt="" />
                    <h3 className="w-full mt-4 md:mt-2 font-semibold text-[26px] md:text-[30px] leading-[130%] md:leading-[48px] tracking-[0%] text-[#263238]">Personal Tuition</h3>
                    <p className="w-[110%] mt-4 md:mt-5 font-normal text-[18px] md:text-[20px] leading-[140%] md:leading-[100%] tracking-[0%] text-[#8F95A5]">Online one-to-one English tutoring – enjoy our first session for only $1</p>
                    <div className="w-[220px] mt-[43px] md:w-[240px] h-[35px] mt-6 rounded-[5px] bg-[#EEEEEE] flex justify-between items-center">
                        <p className="mx-auto font-normal text-[26px] md:text-[30px] leading-[100%] tracking-[0%] text-[#263238]"> £20.99</p>
                        <p className="mx-auto font-normal text-[16px] md:text-[18px] leading-[100%] tracking-[0%] text-[#546269]"> per month</p>
                    </div>
                </div>
                
                
            </div>

        </div>
    )
}