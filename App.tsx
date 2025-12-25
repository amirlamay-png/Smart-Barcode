
import React, { useState, useEffect, useCallback } from 'react';
import { Product, ViewState } from './types';
import { getProductDetails } from './services/geminiService';
import BarcodeScanner from './components/BarcodeScanner';
import ProductDetails from './components/ProductDetails';
import { 
  Scan, 
  History, 
  ShoppingBag, 
  Home as HomeIcon, 
  Plus, 
  Search,
  ChevronRight,
  Package,
  TrendingDown
} from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [product, setProduct] = useState<Product | null>(null);
  const [history, setHistory] = useState<Product[]>([]);
  const [shoppingList, setShoppingList] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleScan = useCallback(async (barcode: string) => {
    setIsLoading(true);
    setView('details');
    const details = await getProductDetails(barcode);
    if (details) {
      setProduct(details);
      setHistory(prev => [details, ...prev.filter(p => p.barcode !== details.barcode)].slice(0, 10));
    } else {
      // Show error or manual entry form
      alert('لم نتمكن من العثور على المنتج. جرب إدخال البيانات يدوياً.');
      setView('home');
    }
    setIsLoading(false);
  }, []);

  const addToShoppingList = (p: Product) => {
    setShoppingList(prev => [...prev, p]);
    alert('تمت الإضافة لقائمة التسوق');
  };

  const renderHome = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="pt-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">مرحباً بك! 👋</h1>
        <p className="text-gray-500">امسح أي باركود للحصول على المعلومات فوراً</p>
      </header>

      {/* Main Action Card */}
      <div 
        onClick={() => setView('scanning')}
        className="relative group overflow-hidden bg-primary-600 rounded-[2rem] p-8 text-white shadow-2xl shadow-primary-200 cursor-pointer active:scale-95 transition-all"
      >
        <div className="relative z-10">
          <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md border border-white/30">
            <Scan size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-2">ابدأ المسح الضوئي</h2>
          <p className="text-primary-100">سريع، دقيق، وشامل</p>
        </div>
        <div className="absolute -right-10 -bottom-10 opacity-20 transform rotate-12 transition-transform group-hover:scale-110">
          <Scan size={240} />
        </div>
      </div>

      {/* Search Bar (Fake placeholder for now) */}
      <div className="relative">
        <input 
          type="text" 
          placeholder="ابحث عن منتج بالاسم..."
          className="w-full bg-white border border-gray-200 rounded-2xl py-4 pr-12 pl-4 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
      </div>

      {/* Quick History Section */}
      {history.length > 0 && (
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800">عمليات المسح الأخيرة</h3>
            <button onClick={() => setView('history')} className="text-primary-600 text-sm font-semibold">عرض الكل</button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {history.map((p, i) => (
              <div 
                key={i} 
                onClick={() => { setProduct(p); setView('details'); }}
                className="flex-shrink-0 w-32 bg-white p-3 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="h-24 bg-gray-50 rounded-xl mb-2 flex items-center justify-center overflow-hidden">
                  <img src={p.imageUrl} alt={p.name} className="w-full h-full object-contain" />
                </div>
                <p className="text-xs font-bold text-gray-800 line-clamp-1">{p.name}</p>
                <p className="text-[10px] text-gray-500">{p.brand}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Insight Card */}
      <div className="bg-green-50 border border-green-100 rounded-[2rem] p-6 flex items-center gap-4">
        <div className="bg-green-500 text-white p-3 rounded-2xl shadow-lg shadow-green-200">
          <TrendingDown size={24} />
        </div>
        <div>
          <h4 className="font-bold text-green-900">تنبيه بالأسعار!</h4>
          <p className="text-xs text-green-700">هناك انخفاض بنسبة 15% على منتجات الألبان المحلية اليوم.</p>
        </div>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="py-8 space-y-4 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => setView('home')} className="p-2 bg-gray-100 rounded-full"><ChevronRight /></button>
        <h2 className="text-2xl font-bold">تاريخ المسح</h2>
      </div>
      {history.length === 0 ? (
        <div className="text-center py-20 opacity-50">
          <History size={64} className="mx-auto mb-4" />
          <p>لا توجد عمليات مسح حتى الآن</p>
        </div>
      ) : (
        history.map((p, i) => (
          <div 
            key={i} 
            onClick={() => { setProduct(p); setView('details'); }}
            className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm"
          >
            <img src={p.imageUrl} className="w-16 h-16 object-contain bg-gray-50 rounded-lg" />
            <div className="flex-1">
              <h4 className="font-bold text-gray-800">{p.name}</h4>
              <p className="text-xs text-gray-500">{p.brand}</p>
            </div>
            <div className="text-left font-bold text-primary-600">{p.averagePrice}</div>
          </div>
        ))
      )}
    </div>
  );

  const renderShoppingList = () => (
    <div className="py-8 space-y-4 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => setView('home')} className="p-2 bg-gray-100 rounded-full"><ChevronRight /></button>
        <h2 className="text-2xl font-bold">قائمة التسوق الذكية</h2>
      </div>
      {shoppingList.length === 0 ? (
        <div className="text-center py-20 opacity-50">
          <ShoppingBag size={64} className="mx-auto mb-4" />
          <p>قائمة التسوق فارغة</p>
          <button 
            onClick={() => setView('home')}
            className="mt-4 text-primary-600 font-bold underline"
          >
            ابدأ بإضافة منتجات
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {shoppingList.map((p, i) => (
            <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <img src={p.imageUrl} className="w-12 h-12 object-contain bg-gray-50 rounded-lg" />
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 text-sm">{p.name}</h4>
                <p className="text-[10px] text-gray-500">{p.averagePrice}</p>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShoppingList(prev => prev.filter((_, idx) => idx !== i));
                }}
                className="text-red-500 text-xs font-bold"
              >
                حذف
              </button>
            </div>
          ))}
          <div className="bg-primary-50 p-6 rounded-[2rem] border border-primary-100 mt-8">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">الإجمالي التقريبي</span>
              <span className="font-bold text-primary-900">حسب الأسعار المسجلة</span>
            </div>
            <p className="text-xs text-primary-700">تتم مراجعة الأسعار تلقائياً عند تغييرها في المتاجر.</p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#f8fafc] text-right font-['Cairo'] pb-20">
      <main className="px-6">
        {view === 'home' && renderHome()}
        {view === 'scanning' && (
          <BarcodeScanner 
            onScan={handleScan} 
            onClose={() => setView('home')} 
          />
        )}
        {view === 'details' && (
          isLoading ? (
            <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-4">
              <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-lg font-bold text-gray-800">جاري تحليل البيانات...</p>
              <p className="text-sm text-gray-500">نقوم بالبحث في قواعد بياناتنا العالمية والمحلية</p>
            </div>
          ) : product ? (
            <ProductDetails 
              product={product} 
              onBack={() => setView('home')} 
              onAddToShoppingList={addToShoppingList}
            />
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[80vh]">
              <Package size={64} className="text-gray-300 mb-4" />
              <p className="text-gray-500 mb-6">لم يتم العثور على المنتج</p>
              <button onClick={() => setView('home')} className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold">العودة للرئيسية</button>
            </div>
          )
        )}
        {view === 'history' && renderHistory()}
        {view === 'shopping-list' && renderShoppingList()}
      </main>

      {/* Main Navigation Tab Bar */}
      {view !== 'scanning' && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-gray-100 flex justify-around items-center py-4 px-2 z-40 rounded-t-[2rem] shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
          <button 
            onClick={() => setView('home')}
            className={`flex flex-col items-center gap-1 transition-colors ${view === 'home' ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <HomeIcon size={24} className={view === 'home' ? 'scale-110' : ''} />
            <span className="text-[10px] font-bold">الرئيسية</span>
          </button>
          
          <button 
            onClick={() => setView('history')}
            className={`flex flex-col items-center gap-1 transition-colors ${view === 'history' ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <History size={24} className={view === 'history' ? 'scale-110' : ''} />
            <span className="text-[10px] font-bold">السجلات</span>
          </button>

          <div className="relative -mt-12">
            <button 
              onClick={() => setView('scanning')}
              className="bg-primary-600 text-white p-5 rounded-full shadow-xl shadow-primary-200 active:scale-90 transition-transform border-4 border-[#f8fafc]"
            >
              <Scan size={28} />
            </button>
          </div>

          <button 
            onClick={() => setView('shopping-list')}
            className={`flex flex-col items-center gap-1 transition-colors ${view === 'shopping-list' ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <div className="relative">
              <ShoppingBag size={24} className={view === 'shopping-list' ? 'scale-110' : ''} />
              {shoppingList.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[8px] flex items-center justify-center rounded-full font-bold animate-pulse">
                  {shoppingList.length}
                </span>
              )}
            </div>
            <span className="text-[10px] font-bold">القائمة</span>
          </button>

          <button 
            onClick={() => alert('ميزة إضافة منتج يدوياً ستكون متاحة قريباً!')}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600"
          >
            <Plus size={24} />
            <span className="text-[10px] font-bold">إضافة</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
