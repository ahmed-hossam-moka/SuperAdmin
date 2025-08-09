import React from 'react';

const Button = ({hasErrors,children,type,onClick,className}) => {
    return (
           <>
           {type === 'Add' ?  <button className={`p-1 rounded-md text-white bg-[#03045E] cursor-pointer w-full  hover:bg-[#7475b5] disabled:cursor-not-allowed disabled:bg-[#7475b5] ${className}`} disabled={hasErrors}>{children}</button>
           : <button className='p-1 rounded-md text-white bg-gray-600 cursor-pointer w-full hover:bg-gray-400' type='button' onClick={onClick}>{children}</button>}
           </>
    );
};

export default Button;