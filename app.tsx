import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Phone, 
  MessageCircle, 
  Bot, 
  Send, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  Lock, 
  Unlock, 
  Sliders, 
  Check, 
  AlertCircle, 
  Sparkles, 
  Menu as MenuIcon, 
  Pizza, 
  Flame, 
  UtensilsCrossed, 
  Clock, 
  MapPin, 
  Edit, 
  Save, 
  RefreshCw,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Image as ImageIcon,
  CheckCircle,
  PhoneCall
} from 'lucide-react';

// --- INITIAL DEFAULT DATA (SEED DATA) ---
const INITIAL_RESTAURANT_INFO = {
  name: 'YH Restaurant',
  slogan: 'طعم لا يُنسى بأعلى جودة',
  phone: '01200838295',
  whatsapp: '01200838295',
  address: 'القاهرة، مصر - شارع الرئيسي بجوار محطة المترو',
  hours: 'يومياً من 12:00 ظهراً - 2:00 صباحاً',
  currency: 'ج.م',
  logoUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&auto=format&fit=crop&q=80'
};

const INITIAL_CATEGORIES = [
  { id: 'all', name: 'الكل', icon: 'UtensilsCrossed' },
  { id: 'pasta', name: 'مكرونة', icon: 'Flame' },
  { id: 'crepe', name: 'كريب', icon: 'Sparkles' },
  { id: 'pizza', name: 'بيتزا', icon: 'Pizza' }
];

const INITIAL_ITEMS = [
  {
    id: 'p1',
    categoryId: 'pasta',
    name: 'مكرونة نجريسكو دجاج',
    description: 'مكرونة فيتوشيني غنية بقطع الدجاج المشوي والصوص الأبيض والكريمة والموزاريلا',
    price: 110,
    available: true,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281318?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'p2',
    categoryId: 'pasta',
    name: 'مكرونة بولونيز لحم',
    description: 'مكرونة بيني بصوص الطماطم الإيطالية واللحم المفروم مع جبن البارميزان',
    price: 95,
    available: true,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'c1',
    categoryId: 'crepe',
    name: 'كريب سي ميكس مكس',
    description: 'كريب محشو دجاج كرانشي، سوسيس، وجبن موزاريلا غنية مع صوص الشيدر',
    price: 85,
    available: true,
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'c2',
    categoryId: 'crepe',
    name: 'كريب نوتيلا بالموز والمكسرات',
    description: 'كريب حلو بالشوكولاتة النوتيلا الأصلية والشرائح الموز الطازج والمكسرات المحمصة',
    price: 65,
    available: true,
    image: 'https://images.unsplash.com/photo-1584278860047-22db9ff82bed?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'pz1',
    categoryId: 'pizza',
    name: 'بيتزا بيبروني مشكل أجبان',
    description: 'شرائح البيبروني البقري مع جبن الموزاريلا، الشيدر، الصوص الإيطالي الخاص',
    price: 135,
    available: true,
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 'pz2',
    categoryId: 'pizza',
    name: 'بيتزا سوبر سوبريم YH',
    description: 'بيتزا الأسطورة من YH: سوسيس، بيبروني، خضار طازج، زيتون، فطر وميكس أجبان غنية',
    price: 155,
    available: true,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=80'
  }
];

export default function App() {
  // --- LOCAL STORAGE HELPERS ---
  const [restaurantInfo, setRestaurantInfo] = useState(() => {
    const saved = localStorage.getItem('yh_restaurant_info');
    return saved ? JSON.parse(saved) : INITIAL_RESTAURANT_INFO;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('yh_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('yh_items');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('yh_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [adminPassword, setAdminPassword] = useState(() => {
    return localStorage.getItem('yh_admin_pass') || 'YH12';
  });

  const [isPasswordDefault, setIsPasswordDefault] = useState(() => {
    return (localStorage.getItem('yh_pass_changed') || 'false') !== 'true';
  });

  // State Save Side Effects
  useEffect(() => {
    localStorage.setItem('yh_restaurant_info', JSON.stringify(restaurantInfo));
  }, [restaurantInfo]);

  useEffect(() => {
    localStorage.setItem('yh_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('yh_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('yh_orders', JSON.stringify(orders));
  }, [orders]);

  // --- APP NAVIGATION & UI STATES ---
  const [activeTab, setActiveTab] = useState('menu'); // 'menu', 'admin'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [customerDetails, setCustomerDetails] = useState({ name: '', address: '', note: '' });

  // Admin Login State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [loginPassInput, setLoginPassInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [mustChangePass, setMustChangePass] = useState(false);
  const [newPassInput, setNewPassInput] = useState('');
  const [confirmPassInput, setConfirmPassInput] = useState('');
  const [adminActiveTab, setAdminActiveTab] = useState('items'); // 'items', 'categories', 'orders', 'info', 'settings'

  // Item Form Modal for Admin
  const [editingItem, setEditingItem] = useState(null); // null for new, object for edit
  const [itemFormData, setItemFormData] = useState({
    name: '',
    categoryId: 'pasta',
    description: '',
    price: '',
    available: true,
    image: ''
  });

  // Category Form Modal for Admin
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryFormData, setCategoryFormData] = useState({ id: '', name: '', icon: 'UtensilsCrossed' });

  // Notification Toast State
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // --- CART CALCULATIONS & HANDLERS ---
  const addToCart = (item) => {
    if (!item.available) return;
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.id === item.id);
      if (existing) {
        return prevCart.map((ci) => (ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci));
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
    showToast(`تم إضافة ${item.name} إلى السلة`);
  };

  const updateCartQuantity = (id, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((ci) => {
          if (ci.id === id) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.id !== id));
    showToast('تم حذف الصنف من السلة', 'info');
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // --- WHATSAPP ORDER GENERATION ---
  const handleSendWhatsAppOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerDetails.name.trim() || !customerDetails.address.trim()) {
      showToast('يرجى ملء الاسم والعنوان لإتمام الطلب', 'error');
      return;
    }

    let orderMessage = `*طلب جديد من مطعم YH* 🍕\n`;
    orderMessage += `-------------------------\n`;
    orderMessage += `👤 *الاسم:* ${customerDetails.name}\n`;
    orderMessage += `📍 *العنوان:* ${customerDetails.address}\n`;
    if (customerDetails.note) orderMessage += `📝 *ملاحظات:* ${customerDetails.note}\n`;
    orderMessage += `-------------------------\n`;
    orderMessage += `🛒 *الطلبات:*\n`;

    cart.forEach((ci, idx) => {
      orderMessage += `${idx + 1}. *${ci.name}* (عدد: ${ci.quantity}) - ${ci.price * ci.quantity} ${restaurantInfo.currency}\n`;
    });

    orderMessage += `-------------------------\n`;
    orderMessage += `💰 *المبلغ الإجمالي:* ${cartTotal} ${restaurantInfo.currency}\n`;
    orderMessage += `شكراً لكم! ننتظر تأكيد الطلب.`;

    const encodedMsg = encodeURIComponent(orderMessage);
    const waUrl = `https://wa.me/20${restaurantInfo.whatsapp.replace(/^0/, '')}?text=${encodedMsg}`;

    // Save order in admin list
    const newOrderObj = {
      id: 'ORD-' + Date.now().toString().slice(-5),
      customerName: customerDetails.name,
      address: customerDetails.address,
      items: [...cart],
      total: cartTotal,
      status: 'جديد',
      createdAt: new Date().toLocaleDateString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    };
    setOrders([newOrderObj, ...orders]);

    // Reset and open link
    setCart([]);
    setIsCheckoutModalOpen(false);
    setIsCartOpen(false);
    setCustomerDetails({ name: '', address: '', note: '' });
    window.open(waUrl, '_blank');
  };

  // --- AI CHATBOT LOGIC ---
  const [aiMessages, setAiMessages] = useState([
    { sender: 'bot', text: 'أهلاً بك في مطعم YH! 🍕 أنا مساعدك الذكي. كيف أستطيع مساعدتك في اختيار وجبتك اليوم؟' }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (isAiOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, isAiOpen]);

  const handleAiSend = async (e) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userText = aiInput;
    setAiMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setAiInput('');
    setIsAiLoading(true);

    try {
      // Direct local context matching for maximum accuracy on restaurant info
      const queryLower = userText.toLowerCase();
      let botResponse = '';

      // Prepare fallback menu knowledge
      const menuSummary = items.map(i => `${i.name} (${i.price} ${restaurantInfo.currency}) - ${i.description} [${i.available ? 'متوفر' : 'غير متوفر'}]`).join('\n');

      // System Prompt context for Gemini API if fetch is initiated
      const systemInstruction = `أنت مساعد ذكي يتحدث باللهجة المصرية لمطعم YH.
بيانات المطعم الحالية هي:
- اسم المطعم: YH
- مواعيد العمل: ${restaurantInfo.hours}
- العنوان: ${restaurantInfo.address}
- الهاتف والواتساب: ${restaurantInfo.phone}
- الأصناف المتاحة في المنيو حالياً:
${menuSummary}

تعليمات الهامة:
1. أجب فقط وبدقة بناءً على البيانات أعلاه باللغة العربية البسيطة أو المفهومة.
2. إذا سألك العميل عن صنف غير موجود في المنيو، أو تفاصيل غير متوفرة لديك، قل له بكل لطف: "عذراً، هذه المعلومة غير متوفرة حالياً لدي، يمكنك التواصل معنا مباشرة عبر الواتساب أو الاتصال على ${restaurantInfo.phone}".
3. كن ودوداً ومشجعاً للعميل على طلب الطعام!`;

      // Try calling Gemini API via Client fetch
      const apiKey = ""; // Canvas auto-injects if available, fallback gracefully
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userText }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          botResponse = text;
        }
      }
      
      // Local Smart Fallback if API key fails or unavailable
      if (!botResponse) {
        if (queryLower.includes('مواعيد') || queryLower.includes('وقت') || queryLower.includes('تفتح')) {
          botResponse = `نحن نعمل ${restaurantInfo.hours}. نتشرف بزيارتك أو طلبك في أي وقت! 🍕`;
        } else if (queryLower.includes('عنوان') || queryLower.includes('مكان') || queryLower.includes('فين')) {
          botResponse = `عنوان مطعم YH هو: ${restaurantInfo.address}.`;
        } else if (queryLower.includes('بيتزا')) {
          const pizzas = items.filter(i => i.categoryId === 'pizza');
          botResponse = `لدينا أصناف بيتزا شهية مثل: ${pizzas.map(p => p.name + ' بسعر ' + p.price + ' ج.م').join('، ')}.`;
        } else if (queryLower.includes('كريب')) {
          const crepes = items.filter(i => i.categoryId === 'crepe');
          botResponse = `أصناف الكريب المميزة لدينا: ${crepes.map(c => c.name + ' بسعر ' + c.price + ' ج.م').join('، ')}.`;
        } else if (queryLower.includes('مكرونة') || queryLower.includes('باستا')) {
          const pastas = items.filter(i => i.categoryId === 'pasta');
          botResponse = `عشاق المكرونة! لدينا: ${pastas.map(p => p.name + ' بسعر ' + p.price + ' ج.م').join('، ')}.`;
        } else if (queryLower.includes('رقم') || queryLower.includes('واتس') || queryLower.includes('اتصال') || queryLower.includes('تليفون')) {
          botResponse = `يمكنك التواصل معنا عبر الواتساب أو الاتصال المباشر على الرقم: ${restaurantInfo.phone}`;
        } else {
          // General matching item names
          const matchedItem = items.find(i => userText.includes(i.name) || i.name.includes(userText));
          if (matchedItem) {
            botResponse = `صنف ${matchedItem.name}: ${matchedItem.description}. السعر: ${matchedItem.price} ${restaurantInfo.currency}. الحالة: ${matchedItem.available ? 'متوفر الأن 😋' : 'غير متوفر حالياً 😔'}`;
          } else {
            botResponse = `أهلاً بك! يمكنك تصفح أصناف المكرونة والكريب والبيتزا في المنيو. لأي استفسار آخر يمكنك الاتصال بنا أو مراسلتنا على الواتساب: ${restaurantInfo.phone}`;
          }
        }
      }

      setAiMessages((prev) => [...prev, { sender: 'bot', text: botResponse }]);
    } catch (err) {
      setAiMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `عذراً حدث خطأ في الاتصال. يمكنك التواصل المباشر معنا عبر الواتساب أو الاتصال على ${restaurantInfo.phone}.`
        }
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- ADMIN HANDLERS ---
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (loginPassInput === adminPassword) {
      setIsAdminLoggedIn(true);
      setLoginError('');
      if (isPasswordDefault) {
        setMustChangePass(true);
      }
      showToast('تم تسجيل الدخول بنجاح');
    } else {
      setLoginError('كلمة المرور غير صحيحة!');
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassInput.length < 4) {
      showToast('كلمة المرور يجب أن تكون 4 عناصر على الأقل', 'error');
      return;
    }
    if (newPassInput !== confirmPassInput) {
      showToast('كلمتا المرور غير متطابقتين!', 'error');
      return;
    }

    setAdminPassword(newPassInput);
    localStorage.setItem('yh_admin_pass', newPassInput);
    localStorage.setItem('yh_pass_changed', 'true');
    setIsPasswordDefault(false);
    setMustChangePass(false);
    setNewPassInput('');
    setConfirmPassInput('');
    showToast('تم تحديث كلمة المرور بنجاح!');
  };

  // Items CRUD
  const handleSaveItem = (e) => {
    e.preventDefault();
    if (!itemFormData.name || !itemFormData.price) {
      showToast('يرجى إدخال اسم الصنف والسعر', 'error');
      return;
    }

    if (editingItem) {
      setItems((prev) =>
        prev.map((it) => (it.id === editingItem.id ? { ...itemFormData, price: Number(itemFormData.price) } : it))
      );
      showToast('تم تحديث الصنف بنجاح');
    } else {
      const newItem = {
        ...itemFormData,
        id: 'item_' + Date.now(),
        price: Number(itemFormData.price),
        image: itemFormData.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80'
      };
      setItems((prev) => [...prev, newItem]);
      showToast('تم إضافة الصنف الجديد بنجاح');
    }
    setEditingItem(null);
  };

  const handleDeleteItem = (id) => {
    if (window.confirm('هل أنت تأكد من رغبتك في حذف هذا الصنف؟')) {
      setItems((prev) => prev.filter((it) => it.id !== id));
      showToast('تم حذف الصنف', 'info');
    }
  };

  const handleToggleAvailability = (id) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, available: !it.available } : it))
    );
  };

  // Image File Upload Helper to Base64
  const handleImageFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setItemFormData((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Filter items for Menu view
  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.categoryId === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div dir="rtl" className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-24 md:pb-8 selection:bg-orange-500 selection:text-white">
      
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 border text-sm font-semibold animate-bounce ${
          toast.type === 'error' ? 'bg-red-900/90 border-red-500 text-red-200' :
          toast.type === 'info' ? 'bg-blue-900/90 border-blue-500 text-blue-200' :
          'bg-emerald-900/90 border-emerald-500 text-emerald-100'
        }`}>
          {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-xl">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          
          {/* Logo & Info */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('menu')}>
            <img 
              src={restaurantInfo.logoUrl} 
              alt={restaurantInfo.name} 
              className="w-12 h-12 rounded-full object-cover border-2 border-orange-500 shadow-md shadow-orange-500/20"
            />
            <div>
              <h1 className="text-2xl font-black tracking-wider bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
                {restaurantInfo.name}
              </h1>
              <p className="text-xs text-slate-400 hidden sm:block">{restaurantInfo.slogan}</p>
            </div>
          </div>

          {/* Quick Actions & Navigation */}
          <div className="flex items-center gap-2">
            
            {/* WhatsApp Quick Link */}
            <a
              href={`https://wa.me/20${restaurantInfo.whatsapp.replace(/^0/, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/40 p-2.5 rounded-xl transition-all flex items-center gap-1.5 text-xs font-semibold"
              title="واتساب مباشر"
            >
              <MessageCircle size={18} />
              <span className="hidden md:inline">واتساب</span>
            </a>

            {/* Direct Phone Call */}
            <a
              href={`tel:+20${restaurantInfo.phone.replace(/^0/, '')}`}
              className="bg-amber-600/20 hover:bg-amber-600/30 text-amber-400 border border-amber-500/40 p-2.5 rounded-xl transition-all flex items-center gap-1.5 text-xs font-semibold"
              title="اتصال مباشر"
            >
              <PhoneCall size={18} />
              <span className="hidden md:inline">اتصال</span>
            </a>

            {/* Admin Toggle */}
            <button
              onClick={() => setActiveTab(activeTab === 'menu' ? 'admin' : 'menu')}
              className={`p-2.5 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'admin'
                  ? 'bg-orange-500 text-white border-orange-400 shadow-lg shadow-orange-500/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
            >
              <Sliders size={18} />
              <span className="hidden sm:inline">{activeTab === 'admin' ? 'العودة للمنيو' : 'لوحة الأدمن'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* SUB-HEADER / BANNER (FOR CLIENT VIEW) */}
      {activeTab === 'menu' && (
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800/80 py-6 px-4">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-orange-400 text-xs font-medium">
                <Clock size={14} />
                <span>{restaurantInfo.hours}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-xs">
                <MapPin size={14} />
                <span>{restaurantInfo.address}</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="ابحث عن مكرونة، كريب، بيتزا..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 focus:border-orange-500 rounded-2xl py-2.5 pr-10 pl-4 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all shadow-inner"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')} 
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* MAIN CONTAINER */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        
        {/* ==================== MENU VIEW ==================== */}
        {activeTab === 'menu' && (
          <div className="space-y-8">
            
            {/* Category Tabs Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm whitespace-nowrap transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25 scale-105'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800'
                    }`}
                  >
                    {cat.id === 'pasta' && <Flame size={16} />}
                    {cat.id === 'crepe' && <Sparkles size={16} />}
                    {cat.id === 'pizza' && <Pizza size={16} />}
                    {cat.id === 'all' && <UtensilsCrossed size={16} />}
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Menu Items Grid */}
            {filteredItems.length === 0 ? (
              <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800">
                <UtensilsCrossed className="mx-auto text-slate-600 mb-3" size={48} />
                <h3 className="text-lg font-bold text-slate-300">لا توجد أصناف مطابقة للبحث</h3>
                <p className="text-xs text-slate-500 mt-1">جرب البحث بكلمات أخرى أو تغيير القسم</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className={`group bg-slate-900/80 border rounded-3xl overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between ${
                      item.available
                        ? 'border-slate-800 hover:border-orange-500/50 hover:shadow-orange-500/10'
                        : 'border-slate-900 opacity-60'
                    }`}
                  >
                    <div>
                      {/* Image Container */}
                      <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                        
                        {/* Status Badge */}
                        <span
                          className={`absolute top-3 right-3 text-xs font-extrabold px-3 py-1 rounded-full backdrop-blur-md border ${
                            item.available
                              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                              : 'bg-red-500/20 border-red-500/40 text-red-300'
                          }`}
                        >
                          {item.available ? 'متوفر' : 'غير متوفر'}
                        </span>

                        {/* Category Label */}
                        <span className="absolute bottom-3 right-3 text-[10px] font-semibold text-slate-400 bg-slate-950/80 px-2.5 py-1 rounded-md border border-slate-800">
                          {categories.find((c) => c.id === item.categoryId)?.name || 'عام'}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-5 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-lg text-slate-100 group-hover:text-orange-400 transition-colors">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Bar: Price & Add Button */}
                    <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-800/60 mt-4 pt-4">
                      <div>
                        <span className="text-xl font-black text-amber-400">{item.price}</span>
                        <span className="text-xs text-slate-400 mr-1">{restaurantInfo.currency}</span>
                      </div>

                      <button
                        onClick={() => addToCart(item)}
                        disabled={!item.available}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs transition-all ${
                          item.available
                            ? 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-md shadow-orange-500/25 active:scale-95'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <Plus size={16} />
                        <span>إضافة للسلة</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== ADMIN DASHBOARD VIEW ==================== */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            
            {/* LOGIN FORM IF NOT LOGGED IN */}
            {!isAdminLoggedIn ? (
              <div className="max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-14 h-14 bg-orange-500/10 border border-orange-500/30 rounded-2xl flex items-center justify-center mx-auto text-orange-400 mb-2">
                    <Lock size={28} />
                  </div>
                  <h2 className="text-xl font-black text-slate-100">تسجيل دخول لوحة الأدمن</h2>
                  <p className="text-xs text-slate-400">أدخل كلمة المرور لإدارة أصناف ومطعم YH</p>
                </div>

                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">كلمة المرور</label>
                    <input
                      type="password"
                      placeholder="كلمة المرور الافتراضية: YH12"
                      value={loginPassInput}
                      onChange={(e) => setLoginPassInput(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none"
                    />
                  </div>

                  {loginError && <p className="text-xs text-red-400 font-semibold">{loginError}</p>}

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-orange-500/25 transition-all"
                  >
                    دخول
                  </button>
                </form>
              </div>
            ) : (
              // LOGGED IN ADMIN PANEL
              <div className="space-y-6">
                
                {/* Admin Header / Logout Bar */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center text-emerald-400">
                      <Unlock size={20} />
                    </div>
                    <div>
                      <h2 className="font-bold text-sm text-slate-100">لوحة تحكم الأدمن</h2>
                      <p className="text-[11px] text-slate-400">إدارة الأصناف، الطلبات، والبيانات الحية</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsAdminLoggedIn(false)}
                      className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
                    >
                      <LogOut size={16} />
                      <span>خروج</span>
                    </button>
                  </div>
                </div>

                {/* Password Change Alert Banner */}
                {mustChangePass && (
                  <div className="bg-amber-500/10 border border-amber-500/40 rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
                      <AlertCircle size={18} />
                      <span>أنت تستخدم كلمة المرور الافتراضية (YH12). يرجى تغييرها لأمان التطبيق!</span>
                    </div>
                    <button
                      onClick={() => setAdminActiveTab('settings')}
                      className="bg-amber-500 text-slate-950 font-black px-4 py-1.5 rounded-lg text-xs whitespace-nowrap"
                    >
                      تغيير الآن
                    </button>
                  </div>
                )}

                {/* Admin Sub-Tabs */}
                <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
                  {[
                    { id: 'items', label: 'الأصناف والمنيو' },
                    { id: 'orders', label: `الطلبات (${orders.length})` },
                    { id: 'info', label: 'بيانات المطعم' },
                    { id: 'settings', label: 'الأمان والكلمة' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setAdminActiveTab(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                        adminActiveTab === tab.id
                          ? 'bg-orange-500 text-white shadow-md'
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* === TAB 1: ITEMS MANAGEMENT === */}
                {adminActiveTab === 'items' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-200 text-sm">قائمة الأصناف الحالية ({items.length})</h3>
                      <button
                        onClick={() => {
                          setEditingItem(null);
                          setItemFormData({
                            name: '',
                            categoryId: 'pasta',
                            description: '',
                            price: '',
                            available: true,
                            image: ''
                          });
                        }}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-orange-500/20"
                      >
                        <Plus size={16} />
                        <span>إضافة صنف جديد</span>
                      </button>
                    </div>

                    {/* Item Form Modal / In-Line Form */}
                    {(editingItem !== null || itemFormData.name !== '' || editingItem === null) && (
                      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
                        <h4 className="font-bold text-sm text-orange-400 border-b border-slate-800 pb-2">
                          {editingItem ? 'تعديل الصنف' : 'إضافة صنف جديد'}
                        </h4>

                        <form onSubmit={handleSaveItem} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-slate-400 mb-1">اسم الصنف</label>
                            <input
                              type="text"
                              required
                              value={itemFormData.name}
                              onChange={(e) => setItemFormData({ ...itemFormData, name: e.target.value })}
                              placeholder="مثال: بيتزا مارجريتا"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-orange-500"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-400 mb-1">القسم</label>
                            <select
                              value={itemFormData.categoryId}
                              onChange={(e) => setItemFormData({ ...itemFormData, categoryId: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-orange-500"
                            >
                              {categories
                                .filter((c) => c.id !== 'all')
                                .map((c) => (
                                  <option key={c.id} value={c.id}>
                                    {c.name}
                                  </option>
                                ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-400 mb-1">السعر (ج.م)</label>
                            <input
                              type="number"
                              required
                              value={itemFormData.price}
                              onChange={(e) => setItemFormData({ ...itemFormData, price: e.target.value })}
                              placeholder="120"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-orange-500"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-slate-400 mb-1">رابط الصورة (URL)</label>
                            <input
                              type="text"
                              value={itemFormData.image}
                              onChange={(e) => setItemFormData({ ...itemFormData, image: e.target.value })}
                              placeholder="https://images.unsplash.com/..."
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-orange-500"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-slate-400 mb-1">أو رفع صورة من الجهاز</label>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageFileUpload}
                              className="w-full text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-orange-500/20 file:text-orange-300 hover:file:bg-orange-500/30"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-slate-400 mb-1">الوصف</label>
                            <textarea
                              rows={2}
                              value={itemFormData.description}
                              onChange={(e) => setItemFormData({ ...itemFormData, description: e.target.value })}
                              placeholder="وصف المكونات والطعوم..."
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 outline-none focus:border-orange-500 resize-none"
                            />
                          </div>

                          <div className="flex items-center gap-2 sm:col-span-2">
                            <input
                              type="checkbox"
                              id="availCheck"
                              checked={itemFormData.available}
                              onChange={(e) => setItemFormData({ ...itemFormData, available: e.target.checked })}
                              className="accent-orange-500 w-4 h-4 rounded"
                            />
                            <label htmlFor="availCheck" className="text-xs text-slate-300 font-semibold cursor-pointer">
                              الصنف متوفر حالياً في المطبخ
                            </label>
                          </div>

                          <div className="sm:col-span-2 flex items-center gap-3 pt-2">
                            <button
                              type="submit"
                              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-xl text-xs font-bold transition-all"
                            >
                              حفظ الصنف
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingItem(null);
                                setItemFormData({
                                  name: '',
                                  categoryId: 'pasta',
                                  description: '',
                                  price: '',
                                  available: true,
                                  image: ''
                                });
                              }}
                              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-xs font-bold transition-all"
                            >
                              إلغاء
                            </button>
                          </div>
                        </form>
                      </div>
                    )}

                    {/* Table / Cards List of Items */}
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                      <div className="divide-y divide-slate-800">
                        {items.map((it) => (
                          <div key={it.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors">
                            <div className="flex items-center gap-3">
                              <img src={it.image} alt={it.name} className="w-14 h-14 rounded-2xl object-cover bg-slate-950" />
                              <div>
                                <h4 className="font-bold text-sm text-slate-200">{it.name}</h4>
                                <p className="text-xs text-slate-400">{it.price} {restaurantInfo.currency} • <span className="text-orange-400">{categories.find(c => c.id === it.categoryId)?.name}</span></p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 justify-end">
                              {/* Availability Toggle */}
                              <button
                                onClick={() => handleToggleAvailability(it.id)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                                  it.available
                                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                                    : 'bg-red-500/10 border-red-500/30 text-red-400'
                                }`}
                              >
                                {it.available ? 'متوفر' : 'غير متوفر'}
                              </button>

                              {/* Edit Button */}
                              <button
                                onClick={() => {
                                  setEditingItem(it);
                                  setItemFormData(it);
                                }}
                                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
                              >
                                <Edit size={16} />
                              </button>

                              {/* Delete Button */}
                              <button
                                onClick={() => handleDeleteItem(it.id)}
                                className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 transition-all"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* === TAB 2: ORDERS LIST === */}
                {adminActiveTab === 'orders' && (
                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-200 text-sm">سجل الطلبات الواردة ({orders.length})</h3>
                    
                    {orders.length === 0 ? (
                      <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-3xl text-slate-500 text-xs">
                        لا توجد طلبات مسجلة حالياً
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {orders.map((ord) => (
                          <div key={ord.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3">
                            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                              <div>
                                <span className="font-black text-amber-400 text-sm">{ord.id}</span>
                                <span className="text-slate-400 text-xs mr-3">{ord.createdAt}</span>
                              </div>
                              <span className="bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold px-3 py-1 rounded-full">
                                {ord.status}
                              </span>
                            </div>

                            <div className="text-xs text-slate-300 space-y-1">
                              <p>👤 <strong>العميل:</strong> {ord.customerName}</p>
                              <p>📍 <strong>العنوان:</strong> {ord.address}</p>
                            </div>

                            <div className="bg-slate-950 p-3 rounded-2xl text-xs space-y-1">
                              <p className="font-bold text-slate-400 mb-1">الأصناف المطلوب:</p>
                              {ord.items.map((i, idx) => (
                                <div key={idx} className="flex justify-between text-slate-300">
                                  <span>• {i.name} (×{i.quantity})</span>
                                  <span>{i.price * i.quantity} {restaurantInfo.currency}</span>
                                </div>
                              ))}
                              <div className="border-t border-slate-800 pt-1 mt-1 font-bold text-amber-400 flex justify-between">
                                <span>الإجمالي:</span>
                                <span>{ord.total} {restaurantInfo.currency}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* === TAB 3: RESTAURANT INFO === */}
                {adminActiveTab === 'info' && (
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 max-w-xl">
                    <h3 className="font-bold text-slate-200 text-sm border-b border-slate-800 pb-2">تعديل بيانات مطعم YH</h3>
                    
                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="block font-semibold text-slate-400 mb-1">اسم المطعم</label>
                        <input
                          type="text"
                          value={restaurantInfo.name}
                          onChange={(e) => setRestaurantInfo({ ...restaurantInfo, name: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-400 mb-1">الشعار الفرعي (Slogan)</label>
                        <input
                          type="text"
                          value={restaurantInfo.slogan}
                          onChange={(e) => setRestaurantInfo({ ...restaurantInfo, slogan: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-400 mb-1">رقم الواتساب والاتصال</label>
                        <input
                          type="text"
                          value={restaurantInfo.whatsapp}
                          onChange={(e) =>
                            setRestaurantInfo({ ...restaurantInfo, whatsapp: e.target.value, phone: e.target.value })
                          }
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-400 mb-1">العنوان بالتفصيل</label>
                        <input
                          type="text"
                          value={restaurantInfo.address}
                          onChange={(e) => setRestaurantInfo({ ...restaurantInfo, address: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-400 mb-1">مواعيد العمل</label>
                        <input
                          type="text"
                          value={restaurantInfo.hours}
                          onChange={(e) => setRestaurantInfo({ ...restaurantInfo, hours: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 outline-none"
                        />
                      </div>

                      <button
                        onClick={() => showToast('تم حفظ بيانات المطعم بنجاح')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-md mt-2"
                      >
                        حفظ البيانات
                      </button>
                    </div>
                  </div>
                )}

                {/* === TAB 4: CHANGE PASSWORD === */}
                {adminActiveTab === 'settings' && (
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 max-w-md">
                    <h3 className="font-bold text-slate-200 text-sm border-b border-slate-800 pb-2">تغيير كلمة مرور الأدمن</h3>
                    
                    <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
                      <div>
                        <label className="block font-semibold text-slate-400 mb-1">كلمة المرور الجديدة</label>
                        <input
                          type="password"
                          required
                          value={newPassInput}
                          onChange={(e) => setNewPassInput(e.target.value)}
                          placeholder="كلمة المرور الجديدة"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 outline-none focus:border-orange-500"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-400 mb-1">تأكيد كلمة المرور</label>
                        <input
                          type="password"
                          required
                          value={confirmPassInput}
                          onChange={(e) => setConfirmPassInput(e.target.value)}
                          placeholder="تأكيد كلمة المرور"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 outline-none focus:border-orange-500"
                        />
                      </div>

                      <button
                        type="submit"
                        className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-md shadow-orange-500/20"
                      >
                        تأحديث كلمة المرور
                      </button>
                    </form>
                  </div>
                )}

              </div>
            )}

          </div>
        )}

      </main>

      {/* ==================== FLOATING BOT & CART BAR (MOBILE/DESKTOP) ==================== */}
      {activeTab === 'menu' && (
        <>
          {/* Floating AI Chatbot Button */}
          <button
            onClick={() => setIsAiOpen(true)}
            className="fixed bottom-20 left-4 md:bottom-6 md:left-6 z-40 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white p-3.5 rounded-full shadow-2xl shadow-indigo-500/40 border border-purple-400/30 flex items-center gap-2 group transition-all transform hover:scale-110 active:scale-95"
            title="مساعد الذكاء الاصطناعي"
          >
            <Bot size={24} className="animate-pulse" />
            <span className="text-xs font-bold pl-1 hidden sm:inline">مساعد YH الذكي</span>
          </button>

          {/* Bottom Sticky Cart Bar */}
          {cartItemCount > 0 && (
            <div className="fixed bottom-0 inset-x-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 p-4 shadow-2xl">
              <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="relative bg-orange-500 text-white p-2.5 rounded-2xl shadow-lg shadow-orange-500/30">
                    <ShoppingBag size={20} />
                    <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-slate-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900">
                      {cartItemCount}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">إجمالي السلة</span>
                    <span className="text-lg font-black text-amber-400">{cartTotal} {restaurantInfo.currency}</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsCartOpen(true)}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-6 py-3 rounded-2xl font-black text-xs shadow-lg shadow-orange-500/25 flex items-center gap-2 transition-all active:scale-95"
                >
                  <span>عرض السلة وإتمام الطلب</span>
                  <ChevronLeft size={16} />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* ==================== CART MODAL / DRAWER ==================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-slate-900 h-full border-r border-slate-800 flex flex-col justify-between p-6 shadow-2xl animate-in slide-in-from-left duration-300">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-slate-100 font-bold text-base">
                <ShoppingBag className="text-orange-500" size={20} />
                <span>سلة طلبات YH</span>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-slate-500 space-y-2">
                  <ShoppingBag size={48} className="mx-auto text-slate-700" />
                  <p className="text-sm">السلة فارغة حالياً</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 flex items-center justify-between gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-slate-200 truncate">{item.name}</h4>
                      <p className="text-[11px] text-amber-400 font-bold mt-0.5">
                        {item.price * item.quantity} {restaurantInfo.currency}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl p-1">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="text-slate-400 hover:text-white p-1"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-xs font-bold text-slate-100 px-1">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="text-slate-400 hover:text-white p-1"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-300 p-1.5"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="border-t border-slate-800 pt-4 space-y-4">
                <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-slate-400">الإجمالي النهائي:</span>
                  <span className="text-xl text-amber-400">{cartTotal} {restaurantInfo.currency}</span>
                </div>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutModalOpen(true);
                  }}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle size={18} />
                  <span>تأكيد الإرسال عبر الواتساب</span>
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ==================== CHECKOUT DETAILS MODAL ==================== */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-slate-100 text-sm">بيانات التوصيل للطلب</h3>
              <button onClick={() => setIsCheckoutModalOpen(false)} className="text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSendWhatsAppOrder} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">الاسم الكامل *</label>
                <input
                  type="text"
                  required
                  value={customerDetails.name}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                  placeholder="أدخل اسمك الكريم"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">العنوان بالتفصيل ورقم الشقة *</label>
                <textarea
                  rows={2}
                  required
                  value={customerDetails.address}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, address: e.target.value })}
                  placeholder="اسم الشارع، رقم البناية، الدور..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 outline-none focus:border-orange-500 resize-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">ملاحظات إضافية على الطلب</label>
                <input
                  type="text"
                  value={customerDetails.note}
                  onChange={(e) => setCustomerDetails({ ...customerDetails, note: e.target.value })}
                  placeholder="مثال: بدون كاتشب، الصوص خارجي..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 outline-none focus:border-orange-500"
                />
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
                <p>• سيتم فتح محادثة الواتساب المباشرة مع المطعم برسالك المنسقة.</p>
                <p>• إجمالي المبلغ المطلوب: <strong className="text-amber-400">{cartTotal} {restaurantInfo.currency}</strong></p>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-2xl font-bold text-xs shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle size={18} />
                <span>إرسال الطلب للواتساب الآن</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== AI CHATBOT MODAL ==================== */}
      {isAiOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full h-[550px] flex flex-col justify-between shadow-2xl overflow-hidden">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-900/60 to-indigo-900/60 border-b border-purple-500/20 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-purple-500/20 border border-purple-400/40 rounded-xl flex items-center justify-center text-purple-300">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-slate-100">مساعد مطعم YH الذكي</h3>
                  <p className="text-[10px] text-purple-300">يجيب عن أسئلتك حول المنيو والأسعار ومواعيد العمل</p>
                </div>
              </div>
              <button onClick={() => setIsAiOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X size={18} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {aiMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-orange-500 text-white rounded-br-none'
                        : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isAiLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 text-xs text-purple-400 flex items-center gap-2">
                    <RefreshCw size={14} className="animate-spin" />
                    <span>جاري التفكير والإجابة...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <form onSubmit={handleAiSend} className="p-3 border-t border-slate-800 bg-slate-950 flex items-center gap-2">
              <input
                type="text"
                placeholder="اسأل عن مكونات وجبة، سعر، أو مواعيد العمل..."
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                disabled={isAiLoading || !aiInput.trim()}
                className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white p-2.5 rounded-xl transition-all"
              >
                <Send size={16} />
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
