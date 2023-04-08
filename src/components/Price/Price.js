import React from 'react';
import Feature from '../Feature/Feature';

const Price = ({product}) => {
    const { name, price, features} = product;
    return (
        <div className='bg-blue-500 mt-4 p-5 rounded'>
            <h1 className='flex items-center justify-center'>
                <span className='text-5xl text-white font-bold'>{price}</span>
                <span className='text-2xl ml-2'>months</span>
            </h1>
            <h1 className='text-4xl text-white font-bold text-center'>{name}</h1>
            {
                features.map((feature, idx) => <Feature
                key={idx}
                    feature={feature}
                />)
            }
            <button className='bg-green-500 w-full rounded-md p-2 mt-5 text-white font-bold'>Buy Now</button>
        </div>
    );
};

export default Price;