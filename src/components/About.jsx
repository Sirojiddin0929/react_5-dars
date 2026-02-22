import junior from "../assets/Business competition-bro 1.png"
export default function About(){
    return(
        <div id="about" className="w-full max-w-[1200px] mx-auto px-4 mt-16 md:mt-20 flex flex-col-reverse md:flex-row justify-between items-center gap-10">
            <div className="w-full md:w-[600px]">
                <h1 className="font-semibold text-[36px] md:text-[48px] leading-[120%] md:leading-[80px] tracking-[0%] text-[#000000]">About Us</h1>
                <p className="w-[95%]  mt-5 md:mt-6 font-normal text-[17px] md:text-[20px] leading-[150%] md:leading-[100%] tracking-[0%] text-[#8F95A5]">The model offers a framework for discussing problems related to the user's experience, as well as possible ways and means of solving them. Application development begins at the top level (strategy), where the future software product is described quite abstractly from the point of view of the expectations of both users and the customer.</p>
                <div className="w-[78%] mt-[40px] flex justify-between items-center gap-4">
                    <h3 className="font-semibold text-[36px] md:text-[48px] leading-[100%] md:leading-[80px] tracking-[0%] text-[#2A3246]">800</h3>
                    <h3 className="font-semibold text-[36px] md:text-[48px] leading-[100%] md:leading-[80px] tracking-[0%] text-[#2A3246]">18</h3>
                    <h3 className="font-semibold text-[36px] md:text-[48px] leading-[100%] md:leading-[80px] tracking-[0%] text-[#2A3246]">6</h3>

                </div>
                <div className="w-[89%] mt-2 flex justify-between items-center gap-4">
                    <p className="font-normal text-[16px] md:text-[20px] leading-[120%] md:leading-[100%] tracking-[0%] text-[#8F95A5] pl-[14px]">Pupils</p>
                    <p className="font-normal text-[16px] md:text-[20px] leading-[120%] md:leading-[100%] tracking-[0%] text-[#8F95A5] pl-[70px]">Teachers</p>
                    <p className="font-normal text-[16px] md:text-[20px] leading-[120%] md:leading-[100%] tracking-[0%] text-[#8F95A5] text-right">Foreign languages</p>
                </div>

            </div>
            <img className=" max-w-[450px] md:max-w-none" src={junior} alt="" />

        </div>
    )
}