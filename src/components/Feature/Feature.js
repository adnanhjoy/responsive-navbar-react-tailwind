import React from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

const Feature = ({feature}) => {
    return (
        <div>
            <div className='flex items-center'>
                <CheckCircleIcon className="h-5 w-5 text-green-400" />
                <h1 className='ml-2'>{feature}</h1>
        </div>
        </div>
    );
};

export default Feature;