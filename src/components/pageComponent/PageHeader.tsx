import { UsersRound ,Briefcase} from 'lucide-react';
import { Link} from "@tanstack/react-router";
export function PageHeader() {


  return (
    <header>
        <div className="page-heading flex flex-row gap-8 items-center px-7">
            <div className="breadcum-custome flex flex-row gap-2 items-center">
                <div className="flex flex-row gap-2 items-center">
                    <span className='w-5.5 h-5.5 p-0.5  bg-[#007be0] rounded-sm flex flex-col item-center justify-center '>< Briefcase size={12} strokeWidth={1.2} className='relative -right-0.75 text-white'/></span>
                    <h6 className='text-xs font-normal tracking-wider'>Project Name</h6>
                    <span>/</span>
                </div>
                <div className="flex flex-row gap-2 items-center">
                    <h6 className='text-xs font-normal tracking-wider'>Added Task</h6>
                    <small className='bg-gray-300 w-6 h-4 flex flex-col items-center text-xs rounded-sm'>2</small>
                </div>
            </div>
            <Link to="/" className="share flex flex-row gap-0.5 cursor-pointer">
                {/* <span className='w-5.5 h-5.5 p-0.5  bg-gray-300 rounded-sm flex flex-col item-center justify-center '>
                    <UsersRound  size={3} className='relative -right-px'/>
                </span> */}
                <UsersRound  size={13} className='relative  text-gray-600'/>
                <span className='text-xs font-medium text-gray-600'>Share</span>
            </Link>
        </div>
    </header>
  );
}