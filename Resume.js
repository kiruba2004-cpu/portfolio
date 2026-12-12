import ResumeImg from '../images/resume_1-removebg-preview.png';

export default function Resume() {
  const config = {
    resume: '/KIRUBANANTHAN.pdf' // PDF placed in public folder
  };

  return (
    <section className='flex flex-col md:flex-row bg-secondary px-5' id='resume'>
      <div className='md:w-1/2 py-5 flex justify-center'>
        <img className='w-[500px]' src={ResumeImg} alt='Resume Preview' />
      </div>
      <div className='md:w-1/2 flex justify-center'>
        <div className='flex flex-col justify-center text-white'>
          <h1 className='text-4xl text-white border-[#8e60c6] border-b-2 mb-5 w-[140px] font-bold'>Resume</h1>
          <p className='pb-5'>
            You can view my Resume{' '}
            <a
              className='but text-[#f0eef1] hover:underline'
              href={config.resume}
              target='_blank'
              rel='noopener noreferrer'
              download
            >
              Download
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
