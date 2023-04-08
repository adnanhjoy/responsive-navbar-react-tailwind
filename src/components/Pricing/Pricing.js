import React from 'react';
import Price from '../Price/Price';

const Pricing = () => {
    const products = [
        { id: '1', name: 'Free', price:'0', features:[
            'nots use',
            'give free use',
            'not support',
            'ssl not',
            'fixed',
        ]},
        { id: '2', name: 'Basic', price:'9.99', features:[
            'nots use',
            'give free use',
            'not support',
            'ssl not',
            'fixed',
        ]},
        { id: '3', name: 'Premium', price:'19.99', features:[
            'nots use',
            'give free use',
            'not support',
            'ssl not',
            'fixed',
        ]},
    ]
    return (
        <div>
            <h1 className='text-6xl font-bold mt-5'>Get Features</h1>
            <div className='grid md:grid-cols-3 gap-6 mx-5'>
                {
                    products.map(product => <Price 
                        key={product.id}
                        product={product}
                    ></Price>)
                }
            </div>
        </div>
    );
};

export default Pricing;