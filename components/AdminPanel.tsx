import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line 
} from 'recharts';
import { 
  LayoutDashboard, Package, ShoppingBag, LogOut, Plus, Trash2, Wand2, Search 
} from 'lucide-react';
import { Product, Order, ViewMode } from '../types';
import { generateProductDescription } from '../services/geminiService';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  onLogout: () => void;
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  products, 
  orders, 
  onLogout,
  onAddProduct,
  onDeleteProduct
}) => {
  const [activeTab, setActiveTab] = useState<ViewMode>(ViewMode.ADMIN_DASHBOARD);
  
  // New Product State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '', price: 0, category: '', description: '', stock: 0, image: 'https://picsum.photos/400/400'
  });
  const [isGenerating, setIsGenerating] = useState(false);

  // Stats Data
  const salesData = [
    { name: 'Пн', sales: 4000 },
    { name: 'Вт', sales: 3000 },
    { name: 'Ср', sales: 2000 },
    { name: 'Чт', sales: 2780 },
    { name: 'Пт', sales: 1890 },
    { name: 'Сб', sales: 2390 },
    { name: 'Нд', sales: 3490 },
  ];

  const categoryData = products.reduce((acc, curr) => {
    const found = acc.find(i => i.name === curr.category);
    if (found) found.value += 1;
    else acc.push({ name: curr.category, value: 1 });
    return acc;
  }, [] as {name: string, value: number}[]);


  const handleAiGenerate = async () => {
    if (!newProduct.name || !newProduct.category) {
      alert("Будь ласка, введіть назву та категорію для генерації опису.");
      return;
    }
    setIsGenerating(true);
    const desc = await generateProductDescription(newProduct.name, newProduct.category);
    setNewProduct(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleSubmitProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price) {
      onAddProduct({
        id: Date.now().toString(),
        name: newProduct.name,
        price: Number(newProduct.price),
        category: newProduct.category || 'Різне',
        description: newProduct.description || '',
        stock: Number(newProduct.stock),
        image: newProduct.image || 'https://picsum.photos/400/400'
      });
      setIsModalOpen(false);
      setNewProduct({ name: '', price: 0, category: '', description: '', stock: 0, image: 'https://picsum.photos/400/400' });
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            NovaCRM
          </h1>
          <p className="text-xs text-slate-400 mt-1">v2.0 Enterprise</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab(ViewMode.ADMIN_DASHBOARD)}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === ViewMode.ADMIN_DASHBOARD ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Дашборд
          </button>
          <button 
            onClick={() => setActiveTab(ViewMode.ADMIN_PRODUCTS)}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === ViewMode.ADMIN_PRODUCTS ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <Package className="w-5 h-5 mr-3" />
            Товари
          </button>
          <button 
            onClick={() => setActiveTab(ViewMode.ADMIN_ORDERS)}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === ViewMode.ADMIN_ORDERS ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <ShoppingBag className="w-5 h-5 mr-3" />
            Замовлення
          </button>
        </nav>
        <div className="p-4 border-t border-slate-700">
          <button 
            onClick={onLogout}
            className="w-full flex items-center px-4 py-2 text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Вийти
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm py-4 px-8 flex justify-between items-center md:hidden">
            <h2 className="text-xl font-bold text-gray-800">NovaCRM</h2>
            <button onClick={onLogout}><LogOut className="w-5 h-5 text-gray-600" /></button>
        </header>

        <div className="p-8">
          {activeTab === ViewMode.ADMIN_DASHBOARD && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-gray-800">Огляд статистики</h2>
              
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-gray-500 text-sm font-medium">Загальний дохід</div>
                  <div className="text-3xl font-bold text-indigo-600 mt-2">124,500 ₴</div>
                  <div className="text-green-500 text-sm mt-1">+12% від минулого тижня</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-gray-500 text-sm font-medium">Активні замовлення</div>
                  <div className="text-3xl font-bold text-indigo-600 mt-2">{orders.length}</div>
                  <div className="text-blue-500 text-sm mt-1">3 нових сьогодні</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-gray-500 text-sm font-medium">Товарів у наявності</div>
                  <div className="text-3xl font-bold text-indigo-600 mt-2">{products.length}</div>
                  <div className="text-gray-400 text-sm mt-1">Оновлено 5 хв тому</div>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96">
                  <h3 className="text-lg font-bold mb-6 text-gray-700">Динаміка продажів</h3>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Line type="monotone" dataKey="sales" stroke="#4F46E5" strokeWidth={3} dot={{r: 4, fill: '#4F46E5'}} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96">
                  <h3 className="text-lg font-bold mb-6 text-gray-700">Категорії товарів</h3>
                   <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                      <Bar dataKey="value" fill="#818CF8" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab === ViewMode.ADMIN_PRODUCTS && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">Управління товарами</h2>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center shadow-lg shadow-indigo-200"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Додати товар
                </button>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 font-medium text-sm">
                    <tr>
                      <th className="px-6 py-4">Товар</th>
                      <th className="px-6 py-4">Категорія</th>
                      <th className="px-6 py-4">Ціна</th>
                      <th className="px-6 py-4">Залишок</th>
                      <th className="px-6 py-4">Дії</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {products.map(product => (
                      <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 flex items-center">
                          <img src={product.image} alt="" className="w-10 h-10 rounded-full object-cover mr-4" />
                          <span className="font-medium text-gray-900">{product.name}</span>
                        </td>
                        <td className="px-6 py-4 text-gray-500">{product.category}</td>
                        <td className="px-6 py-4 text-gray-900 font-medium">{product.price.toLocaleString()} ₴</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.stock > 20 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                            {product.stock} шт.
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button 
                            onClick={() => onDeleteProduct(product.id)}
                            className="text-red-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

           {activeTab === ViewMode.ADMIN_ORDERS && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-800">Замовлення</h2>
               <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 font-medium text-sm">
                    <tr>
                      <th className="px-6 py-4">ID</th>
                      <th className="px-6 py-4">Клієнт</th>
                      <th className="px-6 py-4">Дата</th>
                      <th className="px-6 py-4">Сума</th>
                      <th className="px-6 py-4">Статус</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.map(order => (
                      <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                         <td className="px-6 py-4 text-gray-500 text-sm">#{order.id}</td>
                        <td className="px-6 py-4 font-medium text-gray-900">{order.customerName}</td>
                        <td className="px-6 py-4 text-gray-500">{order.date}</td>
                        <td className="px-6 py-4 font-bold text-indigo-600">{order.total.toLocaleString()} ₴</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium
                            ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : ''}
                            ${order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' : ''}
                            ${order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' : ''}
                          `}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
           )}
        </div>
      </main>

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-fade-in">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Новий товар</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6" /></button>
            </div>
            
            <form onSubmit={handleSubmitProduct} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Назва</label>
                <input 
                  type="text" 
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Категорія</label>
                  <input 
                    type="text" 
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={newProduct.category}
                    onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ціна (₴)</label>
                  <input 
                    type="number" 
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={newProduct.price || ''}
                    onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex justify-between">
                  Опис
                  <button 
                    type="button" 
                    onClick={handleAiGenerate}
                    disabled={isGenerating}
                    className="text-xs text-indigo-600 flex items-center hover:underline disabled:opacity-50"
                  >
                    <Wand2 className="w-3 h-3 mr-1" />
                    {isGenerating ? 'Генерую...' : 'AI Генерація'}
                  </button>
                </label>
                <textarea 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  value={newProduct.description}
                  onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                  placeholder="Введіть опис або використайте AI..."
                ></textarea>
              </div>

               <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Кількість на складі</label>
                <input 
                  type="number" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={newProduct.stock || ''}
                  onChange={e => setNewProduct({...newProduct, stock: Number(e.target.value)})}
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                >
                  Скасувати
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition-colors shadow-lg shadow-indigo-200"
                >
                  Зберегти
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper Icon for Modal
const X = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
