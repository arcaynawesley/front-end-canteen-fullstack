import React from 'react';

const FOOD_IMAGES = {
    'Chicken Adobo': '/images/chicken-adobo.jpg',
    'Pork Sinigang': '/images/pork-sinigang.jpg',
    'Beef Caldereta': '/images/beef-caldereta.jpg',
    'Fried Chicken': '/images/fried-chicken.jpg',
    'Pork Chop': '/images/pork-chop.jpg',
    'Fish Fillet': '/images/fish-fillet.jpg',
    'Chicken Curry': '/images/chicken-curry.jpg',
    'Fries': '/images/fries.jpg',
    'Hotdog on Stick': '/images/hotdog-stick.jpg',
    'Cheese Bread': '/images/cheese-bread.jpg',
    'Lumpia': '/images/lumpia.jpg',
    'Banana Cue': '/images/banana-cue.jpg',
    'Squid Balls': '/images/squid-balls.jpg',
    'Bottled Water': '/images/bottled-water.jpg',
    'Coke 250ml': '/images/coke.jpg',
    'Pineapple Juice': '/images/pineapple-juice.jpg',
    'Iced Tea': '/images/iced-tea.jpg',
    'Coffee': '/images/coffee.jpg',
    'Chocolate Milk': '/images/chocolate-milk.jpg',
    'Halo-Halo': '/images/halo-halo.jpg',
    'Leche Flan': '/images/leche-flan.jpg',
    'Buko Pandan': '/images/buko-pandan.jpg',
    'Mais Con Yelo': '/images/mais-con-yelo.jpg',
    'Ice Cream': '/images/ice-cream.jpg',
    'Brownies': '/images/brownies.jpg',
    'Meal + Drink Combo': '/images/meal-drink.jpg',
    'Snack + Drink Combo': '/images/snack-drink.jpg',
    'Rice + Viand + Drink': '/images/rice-viand.jpg',
    'Student Budget Meal': '/images/budget-meal.jpg',
    'Dessert + Drink Combo': '/images/dessert-drink.jpg',
};

const DEFAULT_IMAGE = '/images/default-food.jpg';

function MenuItemCard({ item, userRole, onDelete, onToggle, onEdit, onAddToCart }) {
    const imageUrl = FOOD_IMAGES[item.name] || DEFAULT_IMAGE;
    const [imgError, setImgError] = React.useState(false);

    return (
        <div className="bg-white rounded-2xl shadow overflow-hidden flex flex-col">

            {/* Food Image */}
            <div className="h-36 overflow-hidden relative">
                <img
                    src={imgError ? DEFAULT_IMAGE : imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={() => setImgError(true)}
                />
                {/* Unavailable Overlay */}
                {!item.is_available && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <span className="text-white text-xs font-bold bg-red-500 px-2 py-1 rounded-full">
                            Out of Stock
                        </span>
                    </div>
                )}
            </div>

            <div className="p-4 flex flex-col flex-1">
                <h3 className="font-semibold text-gray-800">{item.name}</h3>
                <p className="text-xs text-gray-400 mb-1">{item.category?.name}</p>
                <p className="text-orange-500 font-bold text-lg">₱{item.price}</p>
                <p className="text-xs text-gray-500 mb-2">Stock: {item.stock}</p>

                <span className={`text-xs px-2 py-1 rounded-full w-fit mb-3 ${item.is_available
                    ? 'bg-green-100 text-green-600'
                    : 'bg-red-100 text-red-500'}`}>
                    {item.is_available ? 'Available' : 'Unavailable'}
                </span>

                {/* Admin Buttons */}
                {userRole === 'admin' && (
                    <div className="flex gap-2 mt-auto">
                        <button
                            onClick={onEdit}
                            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-xs py-1.5 rounded-lg"
                        >
                            Edit
                        </button>
                        <button
                            onClick={() => onToggle(item.id)}
                            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white text-xs py-1.5 rounded-lg"
                        >
                            Toggle
                        </button>
                        <button
                            onClick={() => onDelete(item.id)}
                            className="flex-1 bg-red-500 hover:bg-red-600 text-white text-xs py-1.5 rounded-lg"
                        >
                            Delete
                        </button>
                    </div>
                )}

                {/* Cashier - view only */}
                {userRole === 'cashier' && (
                    <div className="mt-auto">
                        <span className="text-xs text-gray-400 italic">View only</span>
                    </div>
                )}

                {/* Customer - Add to Cart */}
                {userRole === 'customer' && (
                    <button
                        onClick={onAddToCart}
                        disabled={!item.is_available}
                        className="w-full mt-auto bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm py-2 rounded-lg font-medium transition"
                    >
                        {item.is_available ? '+ Add to Cart' : 'Out of Stock'}
                    </button>
                )}
            </div>
        </div>
    );
}

export default MenuItemCard;