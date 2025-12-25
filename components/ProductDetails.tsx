
import React from 'react';
import { Product } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { 
  ArrowLeft, 
  ShoppingCart, 
  MapPin, 
  Info, 
  AlertTriangle, 
  CheckCircle, 
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Tag
} from 'lucide-react';

interface ProductDetailsProps {
  product: Product;
  onBack: () => void;
  onAddToShoppingList: (product: Product) => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product, onBack, onAddToShoppingList }) => {
  const nutritionData = [
    { name: 'بروتين', value: product.nutrition.protein, color: '#3b82f6' },
    { name: 'دهون', value: product.nutrition.fat, color: '#ef4444' },
    { name: 'كربوهيدرات', value: product.nutrition.carbs, color: '#10b981' },
  ];

  return (
    <div className="pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Image */}
      <div className="relative h-72 w-full bg-white">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-contain p-4"
        />
        <button 
          onClick={onBack}
          className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur shadow-md rounded-full text-gray-700"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="absolute bottom-4 left-4 flex gap-2">
          <span className={`px-3 py-1 rounded-full text-sm font-bold shadow-sm ${
            product.origin.includes('Egyptian') ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-blue-100 text-blue-700 border border-blue-200'
          }`}>
            {product.origin.includes('Egyptian') ? '🇪🇬 منتج مصري' : '🌍 منتج مستورد'}
          </span>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Basic Info */}
        <section>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
              <p className="text-primary-600 font-semibold text-lg">{product.brand}</p>
            </div>
            <p className="text-xl font-bold text-green-600">{product.averagePrice}</p>
          </div>
          <p className="mt-3 text-gray-600 leading-relaxed">{product.description}</p>
        </section>

        {/* Nutritional Chart */}
        <section className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Info className="text-blue-500" size={20} />
            <h2 className="text-lg font-bold text-gray-800">الحقائق الغذائية</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={nutritionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {nutritionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col justify-center space-y-2">
              <div className="text-center p-2 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-500 block">السعرات</span>
                <span className="text-xl font-bold text-gray-800">{product.nutrition.calories}</span>
              </div>
              {nutritionData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-600">{item.name}: {item.value}جم</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ingredients & Allergens */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
              <ShieldCheck className="text-green-500" size={18} /> المكونات
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.ingredients.map((ing, idx) => (
                <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">{ing}</span>
              ))}
            </div>
          </section>

          <section className="bg-white p-4 rounded-2xl shadow-sm border border-red-50">
            <h3 className="font-bold text-red-700 mb-2 flex items-center gap-2">
              <AlertTriangle className="text-red-500" size={18} /> تنبيهات الحساسية
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.allergens.length > 0 ? product.allergens.map((alg, idx) => (
                <span key={idx} className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-md">{alg}</span>
              )) : (
                <span className="text-sm text-green-600">لا يوجد تنبيهات معروفة</span>
              )}
            </div>
          </section>
        </div>

        {/* AI Health Analysis */}
        <section className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
          <h2 className="text-lg font-bold text-blue-900 mb-2 flex items-center gap-2">
            <CheckCircle className="text-blue-600" size={20} /> تحليل المكونات الذكي
          </h2>
          <p className="text-blue-800 text-sm leading-relaxed">{product.healthAnalysis}</p>
        </section>

        {/* Price Comparison */}
        <section className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp className="text-purple-500" size={20} /> مقارنة الأسعار
          </h2>
          <div className="space-y-3">
            {product.comparisons.map((comp, idx) => (
              <a 
                key={idx} 
                href={comp.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-primary-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <ShoppingCart size={18} className="text-gray-400" />
                  </div>
                  <span className="font-medium text-gray-700">{comp.storeName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-primary-600">{comp.price}</span>
                  <ExternalLink size={14} className="text-gray-400" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Healthy Alternatives */}
        <section className="bg-green-50 p-4 rounded-2xl border border-green-100">
          <h2 className="text-lg font-bold text-green-900 mb-4 flex items-center gap-2">
            <Tag className="text-green-600" size={20} /> بدائل صحية مقترحة
          </h2>
          <div className="space-y-3">
            {product.alternatives.map((alt, idx) => (
              <div key={idx} className="bg-white p-3 rounded-xl shadow-sm border border-green-200">
                <p className="font-bold text-green-800">{alt.name}</p>
                <p className="text-xs text-green-600 mt-1">{alt.benefit}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Persistent CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-lg border-t border-gray-200 flex gap-4">
        <button 
          onClick={() => onAddToShoppingList(product)}
          className="flex-1 bg-primary-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary-200 active:scale-95 transition-transform"
        >
          <ShoppingCart size={20} />
          إضافة لقائمة التسوق
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
