import websiteImg1 from '../images/hotel.png'
import websiteImg2 from '../images/perfume.png'
import websiteImg3 from '../images/watch.png'
export default function Projects(){

     const config = {
        projects:[
        {
            images:websiteImg1,
            description:'Restaurant Website: Created a responsive restaurant website using HTML, CSS, and JavaScript with smooth navigation and attractive menu layouts.',
            link:'https://www.linkedin.com/feed/update/urn:li:activity:7290036002553823232/?originTrackingId=4Y3JHBy0Sx2zh6dOx4%2BrNA%3D%3D'
        },
         {
            images:websiteImg2,
            description:'Perfume Website: Designed a stylish perfume website using HTML, CSS, and JavaScript featuring product showcases and elegant visuals.',
            link:'https://www.linkedin.com/feed/update/urn:li:activity:7291876356819210241/?originTrackingId=v5%2FpGZ3xS4WwtVPdc2BNmA%3D%3D'
        },
         {
            images:websiteImg3,
            description:'Watch Shop Website: Developed a responsive website using HTML, CSS, and JavaScript to showcase watch collections with interactive products.',
            link:'https://www.linkedin.com/feed/update/urn:li:activity:7296377358196920321/?originTrackingId=gunSs4pQR6Su6rJ17YoHng%3D%3D'
        }
        ]
     }
    return<section className="flex flex-col py-20 px-5 justify-center bg-secondary text-white" id='projects'>
        <div className="w-full">
        <div className="flex flex-col px-10 py-5">

       
            <h1 className='text-4xl text-white border-[#8e60c6] border-b-2 mb-5  w-[150px] font-bold'>Projects</h1>
            <p>These are some of my best projects. I have build these with HTML , CSS ,Java Script and React check them out .</p>       
        </div>
         </div>
        <div className=" w-full"> 
          <div className='flex flex-col md:flex-row px-10 gap-5'>
            {config.projects.map((projects)=>(
                <a href={projects.link}>
                <div className='relative '>
                
                  <img className='h-[200px] w-[500px] ' src={projects.images}/>
                  <div className='absolute left-0 right-0 bottom-0 top-[0px] bg-primary opacity-0 duration-500 hover:opacity-100'>
                       <p className='text-center px-5 py-5'>{projects.description}</p>
                  
                  </div>
                       <div className='flex justify-center'>
                          <a className='button' target='blank' href={Projects.link}>View Project

                          </a>
                       </div>
                
                </div>
                </a>
        ))}
           
            
           
            
              
               
                
              </div>
            
        </div>
    </section>
}