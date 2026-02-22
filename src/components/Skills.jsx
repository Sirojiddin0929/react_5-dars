import messi from "../assets/Shared goals-bro 1.png"
import ronaldo from "../assets/Typewriter-bro 1.png"
import neymar from "../assets/House bookshelves-bro 1.png"
import suarez from "../assets/Podcast audience-bro 1.png"
export default function Skills() {
    return (
        <div id="skills" className="w-full max-w-[1200px] mx-auto px-4 mt-16 md:mt-20">
            <center className="font-semibold text-[36px] md:text-[48px] leading-[120%] md:leading-[80px] tracking-[0%] text-[#000000]">Skills</center>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 md:mt-10 bg-white">
  
  <div className="md:row-span-2 bg-[#F5F5F5] p-6 md:p-8 rounded-[10px] shadow-sm flex flex-col justify-between w-full h-full">
    <div>
      <img className="w-full h-auto mb-6" src={messi} alt="Speaking" />
      <h3 className="font-semibold text-[26px] md:text-[30px] text-[#263238] mb-4">Speaking</h3>
      <p className="text-[16px] leading-relaxed text-[#8F95A5]">
        Improve your English skills and confidence. Live classes and interactive lessons online. 20% extra free for a limited time only.
        <br /><br />
        Learn English online and improve your <br /> skills through our high-quality courses <br /> and resources – all designed for adult <br /> language learners.
      </p>
    </div>
    <button className="w-[180px] md:w-[200px] h-[56px] md:h-[60px] mt-8 rounded-[5px] bg-[#263238] font-medium text-[16px] md:text-[18px] text-white">Learn more</button>
  </div>

  <div className="bg-[#F5F5F5] p-6 md:p-8 rounded-[10px] shadow-sm flex flex-col justify-between w-full h-full">
    <div>
      <img className="w-full h-[180px] object-contain mb-4" src={ronaldo} alt="Writing" />
      <h3 className="font-semibold text-[26px] md:text-[30px] text-[#263238] mb-2">Writing</h3>
      <p className="text-[16px] text-[#8F95A5]">
        One of the most important and extensive areas of natural science, the science that studies substances, also their composition.
      </p>
    </div>
    <button className="w-[180px] md:w-[200px] h-[56px] md:h-[60px] mt-6 rounded-[5px] bg-[#263238] font-medium text-[16px] md:text-[18px] text-white">Learn more</button>
  </div>

  <div className="bg-[#F5F5F5] p-6 md:p-8 rounded-[10px] shadow-sm flex flex-col justify-between w-full h-full">
    <div>
      <img className="w-full h-[180px] object-contain mb-4" src={neymar} alt="Reading" />
      <h3 className="font-semibold text-[26px] md:text-[30px] text-[#263238] mb-2">Reading</h3>
      <p className="text-[16px] h-[72px]  w-[330px] text-[#8F95A5]">
        Perception and response actions of the user resulting from the use and/or upcoming use of the product, system or service.
      </p>
    </div>
    <button className="w-[180px] md:w-[200px] h-[56px] md:h-[60px] mt-6 rounded-[5px] bg-[#263238] font-medium text-[16px] md:text-[18px] text-white">Learn more</button>
  </div>

  <div className="md:col-span-2 bg-[#F5F5F5] p-6 md:p-8 rounded-[10px] shadow-sm flex flex-col md:flex-row items-center justify-between w-full h-full gap-6">
    <div className="w-full md:max-w-[50%]">
      <h3 className="font-semibold text-[26px] md:text-[30px] text-[#263238] mb-4">Listening</h3>
      <p className="text-[16px] text-[#8F95A5] mb-8">
        Here you can find activities to practise your <br /> listening skills. Listening will help you <br /> to improve your understanding.
      </p>
      <button className="w-[180px] md:w-[200px] h-[56px] md:h-[60px] rounded-[5px] bg-[#263238] font-medium text-[16px] md:text-[18px] text-white">Learn more</button>
    </div>
    <img className="w-full md:w-[40%] max-w-[320px] md:max-w-none h-auto" src={suarez} alt="Listening" />
  </div>

</div>

        </div>
    )
}