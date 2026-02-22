import lampa from "../assets/light-bulb-svgrepo-com 1.png"
import photo from "../assets/Learning languages-bro 1.png"
export default function Header(){
    return (
        <div id="home" className="w-full">
            
            <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm py-2 md:py-3">
                <div className="w-full max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-4">
                    <p className="font-normal text-[32px] md:text-[36px] leading-[100%] tracking-[0%] text-[#000000] text-center">Brit<span className="font-normal text-[32px] md:text-[36px] leading-[100%] tracking-[0%] text-[#8F95A5]">lex</span></p>
                    <ul className="flex flex-wrap justify-center gap-4 md:gap-8">
                        <li className="hover:text-[blue] font-medium text-[16px] md:text-[20px] leading-[100%] tracking-[0%] text-[#263238]"><a href="#home">Home</a></li>
                        <li className="hover:text-[blue] font-medium text-[16px] md:text-[20px] leading-[100%] tracking-[0%] text-[#263238]"><a href="#skills">Skills</a></li>
                        <li className="hover:text-[blue] font-medium text-[16px] md:text-[20px] leading-[100%] tracking-[0%] text-[#263238]"><a href="#about">About Us</a></li>
                        <li className="hover:text-[blue] font-medium text-[16px] md:text-[20px] leading-[100%] tracking-[0%] text-[#263238]"><a href="#pricing">Pricing</a></li>
                        <li className="hover:text-[blue] font-medium text-[16px] md:text-[20px] leading-[100%] tracking-[0%] text-[#263238]"><a href="#contacts">Contacts</a></li>
                    </ul>
                    <button className="w-[170px] h-[54px] md:w-[220px] md:h-[70px] border-2 border-[#263238] rounded-[5px] text-center font-normal text-[18px] md:text-[24px] leading-[100%] tracking-[0%] text-[#000000]">Let’s Talk</button>
                </div>
            </div>

            {/* Hero Section - Added margin-top to prevent overlap with fixed header */}
            <div className="w-full max-w-[1200px] mx-auto px-4 mt-[200px] md:mt-[150px] flex flex-col-reverse md:flex-row justify-between items-center gap-8 md:gap-10">
                <div className="w-full md:w-[650px] relative text-center md:text-left">
                    <h1 className="font-semibold text-[36px] md:text-[64px] leading-[120%] md:leading-[80px] tracking-[0%] text-[#000000]">Learn <br /> Any Foreign Language</h1>
                    <img className="hidden md:block absolute left-[360px] top-[80px]" src={lampa} alt="" />
                    <p className="w-full max-w-[632px] mt-6 md:mt-16 font-normal text-[18px] md:text-[24px] leading-[140%] md:leading-[100%] tracking-[0%] text-[#8F95A5] mx-auto md:mx-0">With our teachers who write a program for <br className="hidden md:block" /> each student, you will be able to make your <br className="hidden md:block" />first sketch after the first lesson.</p>
                    <button className="w-[220px] h-[70px] md:w-[390px] md:h-[80px] mt-8 md:mt-10 rounded-[15px] bg-[#263238] font-normal text-[24px] md:text-[36px] leading-[100%] tracking-[0%] text-[#ffffff]">Get started</button>
                </div>
                <div className="w-full md:w-auto">
                    <img className="w-full max-w-[500px] md:max-w-none mx-auto" src={photo} alt="" />

                </div>

            </div>

        </div>
        

    )
}