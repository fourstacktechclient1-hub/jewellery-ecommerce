import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);
        if (response.data?.images?.length > 0) {
          setSelectedImage(response.data.images[0]);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  if (!product) return <div className="min-h-screen flex items-center justify-center font-serif text-maroon-800 text-lg">Loading Product...</div>;

  const price = product.discountPrice || product.price;

  const { toggleWishlist, isInWishlist } = useWishlist();
  const inWishlist = product ? isInWishlist(product.id) : false;

  return (
    <div className="bg-cream-100 min-h-screen py-8 md:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 bg-white p-6 md:p-12 shadow-sm border border-gray-100">
          {/* Product Image */}
          <div className="md:w-1/2">
            <div className="aspect-w-1 aspect-h-1 bg-cream-100 border border-gray-100">
              <img src={selectedImage || product.images[0]} alt={product.name} className="w-full h-[400px] object-cover" />
            </div>
            {product.images && product.images.length > 0 && (
              <div className="grid grid-cols-4 gap-4 mt-4">
                {product.images.map((img: string, idx: number) => (
                  <div 
                    key={idx} 
                    onClick={() => setSelectedImage(img)}
                    className={`aspect-w-1 aspect-h-1 bg-cream-100 border ${selectedImage === img ? 'border-gold-500' : 'border-gray-200'} cursor-pointer`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-20 object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Product Info */}
          <div className="md:w-1/2 flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-serif text-maroon-800 mb-2">{product.name}</h1>
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-6">SKU: AJ-{product.id}982</p>
            
            <div className="flex items-center space-x-4 mb-6">
              {product.discountPrice ? (
                <>
                  <span className="text-3xl font-medium text-maroon-800">${product.discountPrice}</span>
                  <span className="text-xl text-gray-400 line-through">${product.price}</span>
                </>
              ) : (
                <span className="text-3xl font-medium text-charcoal">${product.price}</span>
              )}
            </div>
            
            <p className="text-gray-600 mb-8 leading-relaxed font-light">
              {product.description}
            </p>

            <div className="mb-8 border-y border-gray-100 py-6">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center border border-gray-300 h-12">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 h-full text-gray-600 hover:bg-cream-100 transition-colors"
                  >-</button>
                  <span className="px-6 font-medium text-charcoal">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 h-full text-gray-600 hover:bg-cream-100 transition-colors"
                  >+</button>
                </div>
                <button 
                  onClick={() => addToCart({
                    productId: product.id,
                    name: product.name,
                    price,
                    quantity,
                    image: product.images[0]
                  })}
                  className="w-full sm:flex-grow bg-maroon-800 text-white h-12 font-medium uppercase tracking-widest hover:bg-maroon-900 transition-colors cursor-pointer"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    discountPrice: product.discountPrice,
                    image: product.images[0]
                  })}
                  className={`h-12 w-12 flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                    inWishlist ? 'border-red-500 bg-red-50 text-red-500' : 'border-gray-300 text-gray-400 hover:text-red-500 hover:border-red-300'
                  }`}
                  title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                </button>
              </div>
              <p className="text-xs text-green-700 mt-4 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                {product.stock > 0 ? 'In Stock - Ready to Ship' : 'Out of stock'}
              </p>
            </div>
            
            <div className="text-sm text-gray-500 space-y-2">
              <p>✓ Hallmarked for Purity</p>
              <p>✓ 15-Day Easy Returns</p>
              <p>✓ Insured Free Shipping</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
