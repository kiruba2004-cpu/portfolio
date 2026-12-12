import AboutImg from'../images/About.png';
export default function About()
{
    const config = {
        aboutline1:'I’m Kirubananthan, an aspiring Full Stack Developer who loves building web applications and learning new technologies. I enjoy turning ideas into real, functional websites.',
        aboutline2:'I’ve created a few small projects using HTML, CSS, JavaScript, and React, which helped me understand both front-end and back-end concepts.',
        aboutline3:'My goal is to become a skilled full stack developer, continuously improving my coding skills and contributing to meaningful projects that solve real-world problems.'
    }
    return <section className='flex flex-col md:flex-row bg-secondary px-5' id='about'>
        <div className='md:w-1/2 py-5'>
            <img src={AboutImg}/>
        </div>
        <div className='md:w-1/2 flex  justify-center'>
        <div className='flex flex-col justify-center text-white'>
               <h1 className='text-4xl text-white border-[#8e60c6] border-b-2 mb-5  w-[170px] font-bold'>About Me</h1>
            <p className='pb-5'>{config.aboutline1}</p>
            <p className='pb-5'>{config.aboutline2}</p>
            <p className='pb-5'>{config.aboutline3}</p>
        </div>
           
        </div>
    </section>
}