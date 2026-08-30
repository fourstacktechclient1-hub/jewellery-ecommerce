import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (item: any) => {
    addToCart({
      productId: item.id,
      name: item.name,
      price: item.discountPrice || item.price,
      image: item.image,
      quantity: 1,
    });
    removeFromWishlist(item.id);
  };

  return (
    <div className="bg-cream-100 min-h-screen py-10 md:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex p-3 bg-red-50 text-red-500 rounded-full mb-3">
            <Heart className="w-6 h-6 fill-current" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif text-maroon-800 mb-2">My Wishlist</h1>
          <p className="text-gray-500 font-light text-sm">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved for later
          </p>
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((item) => {
              const price = item.discountPrice || item.price;
              return (
                <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group flex flex-col justify-between">
                  <div className="relative aspect-square overflow-hidden bg-cream-50">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-red-50 hover:text-red-500 text-gray-400 rounded-full shadow-sm transition-colors cursor-pointer"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
                    <div>
                      <Link to={`/product/${item.id}`} className="hover:text-gold-600 transition-colors">
                        <h3 className="font-serif font-medium text-gray-800 text-base line-clamp-1">{item.name}</h3>
                      </Link>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-maroon-800 font-bold text-lg">${price.toFixed(2)}</span>
                        {item.discountPrice && (
                          <span className="text-xs text-gray-400 line-through">${item.price.toFixed(2)}</span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => handleMoveToCart(item)}
                      className="w-full py-2.5 bg-maroon-800 hover:bg-maroon-900 text-white rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" /> Move to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center max-w-md mx-auto shadow-sm border border-gray-100">
            <div className="w-16 h-16 rounded-full bg-cream-200 flex items-center justify-center mx-auto mb-4 text-maroon-800">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-serif text-maroon-800 font-semibold mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 text-sm mb-6 font-light">
              Explore our luxury collections and click the heart icon to save your favorite diamond, gold, and gemstone creations.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-maroon-800 hover:bg-maroon-900 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors shadow-md"
            >
              Explore Jewellery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default Wishlist;
