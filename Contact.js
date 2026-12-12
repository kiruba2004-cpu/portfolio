import ResumeImg from'../images/resume_1-removebg-preview.png';
export default function Contact()
{

      const config = {
        email:'kk2373307@gmail.com',
        phone:'8124486759'
    }
    return <section className='flex flex-col md:flex-col bg-secondary px-5 py-38  text-white'id='contact'>
       
        <div className='flex flex-col items-center'>
       
               <h1 className='text-4xl border-[#8e60c6] border-b-2 mb-5  w-[140px] font-bold'>Contact</h1>
            <p className='pb-5'>If you want to discuss more in detail,Please contact me</p>
            <p><span className='font-bold py-2'>Email :</span>{config.email}</p>
            <p><span className='font-bold py-2'>Phone no :</span>{config.phone}</p>
           </div>
        
    </section>
}