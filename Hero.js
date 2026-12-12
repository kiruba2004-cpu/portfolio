import HeroImg from '../images/Hero.png'
import { AiOutlineLinkedin ,AiOutlineGithub,AiOutlineInstagram } from "react-icons/ai";
export default function Hero(){

    const config = {
        subtitle:'Im a Full-Stack Developer',
        linkdin:'https://www.linkedin.com/in/kirubananthan-s-1779582bb/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        github:'https://github.com/kiruba2004-cpu',
        insta:'https://www.instagram.com/im_nanthan_s.k_?igsh=MTJqaXp6YnNqcHpqOQ=='
    }
    return<section className='flex  flex-col md:flex-row px-5 py-32 bg-secondary justify-center'>
        <div className='md:w-1/2 flex flex-col'>
              <h1 className='w-1/2 text-white text-6xl font-hero-font'  >Hi,<br/> Im KIRUBANANTHAN
    <p className='text-3xl'>{config.subtitle}</p>
    </h1>
     <div className='flex py-10 '>
            <a href={config.linkdin}className='pr-5 hover:text-white'><AiOutlineLinkedin size={40}/></a>
            <a href={config.github}className='pr-5 hover:text-white'><AiOutlineGithub size={40}/></a>
            <a href={config.insta}className='hover:text-white'><AiOutlineInstagram size={40}/></a>
        </div>
        </div>
       
       
    <img  className='md:w-1/3' src={HeroImg}/>
    </section>
}