import line from "../assets/Rectangle 26.png"
import lion from "../assets/Ресурс 1 1.png"

export default function Footer(){
    return (
        <div id="contacts" className="w-full max-w-[1200px] mx-auto px-4 mt-20 md:mt-32 pb-10">
            <div className="w-full flex flex-col md:flex-row justify-between items-center gap-10">
                <img className="w-full max-w-[420px] md:w-[40%]" src={lion} alt="" />
                <div className="w-full md:w-[57%]">
                    <h1 className="mt-2 md:mt-6 font-semibold text-[36px] md:text-[48px] leading-[120%] md:leading-[80px] tracking-[0%] text-[#000000]">Contact Us</h1>
                    <p className="w-[105%]  mt-6 md:mt-8 font-normal text-[20px] md:text-[20px] leading-[150%] md:leading-[100%] tracking-[0%] text-[#8F95A5]">Discover your current English level by taking our free online English test.Sign up to our newsletter for learning tips and free resources</p>
                    <div className="mt-8 md:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <input className="w-full sm:w-[403px] h-[64px] md:h-[80px] pl-6 rounded-[1px] border border-[#8F95A5]" type="email" placeholder="Enter Your E-mail" />
                        <button className="w-full sm:w-[240px] h-[64px] md:h-[80px] rounded-[10px] bg-[#263238] font-medium text-[18px] md:text-[20px] leading-[100%] tracking-[0%] text-[#FFFFFF]">Subscribe</button>
                    </div>
                </div>
            </div>
            <img className="mt-12 md:mt-20 w-full" src={line} alt="" />
            <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="font-normal text-[32px] md:text-[36px] leading-[100%] tracking-[0%] text-[#000000] text-center">Brit<span className="font-normal text-[32px] md:text-[36px] leading-[100%] tracking-[0%] text-[#8F95A5]">lex</span></p>
                <span className=" mt-[30px] font-normal text-[14px] md:text-[20px] leading-[130%] md:leading-[100%] tracking-[0%] text-[#8F95A5] text-center md:text-right">Terms and Conditions • Privacy Policy • Cookie Policy</span>
            </div>

        </div>
    )
}