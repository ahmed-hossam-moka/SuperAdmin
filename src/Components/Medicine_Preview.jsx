
import React, { useState } from 'react'
import Model from './Model/Model';

function Medicine({isopen,medicine,sendDataToParent}) {
    const [isOpen, setIsOpen] = useState(isopen)
      function formatMedicationData(inputText) {
        return inputText.split(/\n\n/).map((section, index) => {
            const lines = section.split("\n").filter(line => line.trim() !== "");
            let name=''
            if(lines.length === 1) {
                 name= lines.shift();
            }
            const instructions = lines.map(line => line.trim());
    
            return { id: index + 1, name, instructions };
        });
    }
    const formattedData = formatMedicationData(medicine);
      const close=()=>
        {
            setIsOpen(false)
            sendDataToParent(false)
        }
    return (
        <>
        <Model isOpen={isOpen} closeModel={close} className={" rounded-md p-1  w-full text-center mb-5 text-2xl font-bold"} title={"🩺Medical Prescription"}>
        <ol className={`space-y-3`}>
                {formattedData.map((med) => (
                    <li  key={med.id}>
                        <strong className='text-blue-700'>{med.name}</strong>
                        <ul className='list-disc space-y-3'>
                            {med.instructions.map((instruction, i) => (
                                <li key={i}>{instruction}</li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ol>


      <div className='flex justify-center mt-5'>
        <button onClick={close} className='p-2 bg-gray-500 text-white rounded-md w-fit cursor-pointer hover:bg-gray-400'>Close Modal</button>
      </div>
        </Model>
        </>
    )
}

export default Medicine
