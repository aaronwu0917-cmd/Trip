import React, { useState, useEffect } from 'react';
import { 
    Languages, Calculator, ArrowLeftRight, ChevronLeft, ChevronRight, Plus, Trash2, 
    ClipboardCheck, Check, ShoppingBag, Utensils, Train, Tag, Bed, 
    FileText, Smartphone, Backpack, Ticket, Plane, X, PlusCircle
} from 'lucide-react';
import { checklistCategoriesInit, shoppingListDataInit, currencyNames, flightData, emergencyData } from '../constants';
import { ChecklistCategories, Expense, CurrencyRates, ChecklistCategory, HotelBooking } from '../types';

const getTranslateUrl = (text: string, lang: string) => `https://translate.google.com/?sl=auto&tl=${lang}&text=${encodeURIComponent(text)}`;

interface ToolsViewProps {
    hotels: HotelBooking[];
    onUpdateHotels: (hotels: HotelBooking[]) => void;
}

const ToolsView: React.FC<ToolsViewProps> = ({ hotels, onUpdateHotels }) => {
    const [transInput, setTransInput] = useState('');
    
    // Checklist State
    const [checklist, setChecklist] = useState<Record<string, boolean>>(() => JSON.parse(localStorage.getItem('ck_v28') || '{}'));
    const [shopChecklist, setShopChecklist] = useState<Record<string, boolean>>(() => JSON.parse(localStorage.getItem('sck_v28') || '{}'));
    const [activeList, setActiveList] = useState('docs');
    const [categories, setCategories] = useState<ChecklistCategories>(() => JSON.parse(localStorage.getItem('categories_v28') || JSON.stringify(checklistCategoriesInit)));
    const [shopItems, setShopItems] = useState<string[]>(() => JSON.parse(localStorage.getItem('shopItems_v28') || JSON.stringify(shoppingListDataInit)));
    const [checkInput, setCheckInput] = useState(""); 
    const [shopInput, setShopInput] = useState("");   
    
    // Toggle Inputs
    const [isAddingShop, setIsAddingShop] = useState(false);
    const [isAddingCheck, setIsAddingCheck] = useState(false);

    // Ledger State
    const [expenses, setExpenses] = useState<Expense[]>(() => JSON.parse(localStorage.getItem('xp_v28') || '[]'));
    const dateList = ["3/09","3/10","3/11","3/12","3/13","3/14","3/15","3/16","3/17","3/18","3/19","3/20","3/21","3/22","3/23","3/24","3/25","3/26"];
    const [dateIndex, setDateIndex] = useState(0);
    const [selectedDate, setSelectedDate] = useState(dateList[0]);
    const [item, setItem] = useState(''); 
    const [cost, setCost] = useState(''); 
    const [cat, setCat] = useState<Expense['cat']>('food');
    
    // Currency State
    const [calcAmount, setCalcAmount] = useState('');
    const [customRates, setCustomRates] = useState<CurrencyRates>(() => JSON.parse(localStorage.getItem('customRates_v28') || JSON.stringify({ "EUR": 34.5, "HUF": 0.085, "PLN": 8.2, "CZK": 1.4, "CHF": 36.5, "GBP": 40.5, "USD": 32.0 })));
    const [calcCurr, setCalcCurr] = useState('EUR');
    const [tempRate, setTempRate] = useState(customRates['EUR']?.toString() || '34.5');
    const [isEditingRate, setIsEditingRate] = useState(false);
    const [reverseCalc, setReverseCalc] = useState(false);

    // Hotel Edit State
    const [isEditingHotel, setIsEditingHotel] = useState(false);
    const [newHotel, setNewHotel] = useState<Partial<HotelBooking>>({});

    // Effects
    useEffect(() => localStorage.setItem('xp_v28', JSON.stringify(expenses)), [expenses]);
    useEffect(() => localStorage.setItem('ck_v28', JSON.stringify(checklist)), [checklist]);
    useEffect(() => localStorage.setItem('sck_v28', JSON.stringify(shopChecklist)), [shopChecklist]);
    useEffect(() => localStorage.setItem('categories_v28', JSON.stringify(categories)), [categories]);
    useEffect(() => localStorage.setItem('shopItems_v28', JSON.stringify(shopItems)), [shopItems]);
    useEffect(() => localStorage.setItem('customRates_v28', JSON.stringify(customRates)), [customRates]);
    useEffect(() => {
        if (customRates[calcCurr]) {
            setTempRate(customRates[calcCurr].toString());
        }
    }, [calcCurr, customRates]);

    // Helpers
    const toggleCheck = (item: string, type: 'pre' | 'shop') => {
        if (type === 'shop') {
            setShopChecklist({ ...shopChecklist, [item]: !shopChecklist[item] });
        } else {
            setChecklist({ ...checklist, [item]: !checklist[item] });
        }
    };
    
    // Ledger Logic
    const prevDate = () => { 
        if (dateIndex > 0) {
            const newIndex = dateIndex - 1;
            setDateIndex(newIndex); 
            setSelectedDate(dateList[newIndex]);
        }
    };
    const nextDate = () => { 
        if (dateIndex < dateList.length - 1) {
            const newIndex = dateIndex + 1;
            setDateIndex(newIndex);
            setSelectedDate(dateList[newIndex]);
        }
    };

    const addExpense = () => { 
        if(!item || !cost) return; 
        setExpenses([{id:Date.now(), date: selectedDate, item, cost: parseFloat(cost), cat}, ...expenses]); 
        setItem(''); 
        setCost(''); 
    };
    
    const delExpense = (id: number) => setExpenses(expenses.filter(e => e.id !== id));
    
    const total = expenses.reduce((a,c)=>a+c.cost,0);
    const filteredExpenses = expenses.filter(e => e.date === selectedDate);
    const dayTotal = filteredExpenses.reduce((acc, cur) => acc + cur.cost, 0);
    
    // Checklist Logic
    const addCheckItem = () => {
        if (!checkInput.trim()) return;
        const newCategories = { ...categories };
        if(newCategories[activeList]) {
            newCategories[activeList].items.push(checkInput);
            setCategories(newCategories);
            setCheckInput("");
        }
    };
    
    const delCheckItem = (itemToDelete: string) => {
        const newCategories = { ...categories };
         if(newCategories[activeList]) {
            newCategories[activeList].items = newCategories[activeList].items.filter(i => i !== itemToDelete);
            setCategories(newCategories);
         }
    };

    const getChecklistIcon = (iconName: string) => {
        switch(iconName) {
            case 'file-text': return <FileText className="w-3 h-3" />;
            case 'smartphone': return <Smartphone className="w-3 h-3" />;
            case 'backpack': return <Backpack className="w-3 h-3" />;
            case 'ticket': return <Ticket className="w-3 h-3" />;
            default: return <ClipboardCheck className="w-3 h-3" />;
        }
    };

    // Shopping Logic
    const addShopItem = () => { if(!shopInput)return; setShopItems([...shopItems, shopInput]); setShopInput(""); };
    const delShopItem = (it: string) => { setShopItems(shopItems.filter(i=>i!==it)); };

    // Currency Logic
    const saveRate = () => { setCustomRates({...customRates, [calcCurr]: parseFloat(tempRate)}); setIsEditingRate(false); };
    
    const getCalculatedValue = () => {
        const val = parseFloat(calcAmount);
        if (isNaN(val)) return 0;
        if (reverseCalc) return val / customRates[calcCurr];
        else return val * customRates[calcCurr];
    };

    // Hotel Logic
    const handleDeleteHotel = (id: string) => {
        onUpdateHotels(hotels.filter(h => h.id !== id));
    };

    const handleSaveHotel = () => {
        if (!newHotel.name || !newHotel.checkIn || !newHotel.checkOut) return;
        const hotel: HotelBooking = {
            id: Date.now().toString(),
            name: newHotel.name!,
            city: newHotel.city || '',
            checkIn: newHotel.checkIn!,
            checkOut: newHotel.checkOut!
        };
        // Sort hotels by date
        const updated = [...hotels, hotel].sort((a, b) => a.checkIn.localeCompare(b.checkIn));
        onUpdateHotels(updated);
        setNewHotel({});
        setIsEditingHotel(false);
    };

    const formatDateShort = (dateStr: string) => {
        const [, m, d] = dateStr.split('-');
        return `${parseInt(m)}/${parseInt(d)}`;
    };

    const expenseIcons = { 
        food: {i: Utensils, c:"text-orange-500"}, 
        trans: {i: Train, c:"text-blue-500"}, 
        shop: {i: ShoppingBag, c:"text-red-500"}, 
        stay: {i: Bed, c:"text-purple-500"}, 
        other: {i: Tag, c:"text-gray-500"} 
    };
    
    const currentListData = categories[activeList]?.items || [];
    const progress = currentListData.length > 0 ? Math.round((currentListData.filter(i => checklist[i]).length / currentListData.length) * 100) : 0; 

    return (
        <div className="pb-24 max-w-xl mx-auto fade-in p-4 space-y-6 pt-safe">
            <header className="mb-6 px-2 flex justify-between items-center">
                <h1 className="text-3xl font-serif font-bold text-[#2B2B2B]">道具</h1>
            </header>
            
            {/* 1. AI Translator */}
            <div className="bg-white p-5 rounded-2xl border border-[#EBE9E2] shadow-sm">
                <h3 className="font-bold mb-3 flex items-center gap-2 text-[#3E3B38]"><Languages className="w-5 h-5 text-[#516E7F]" /> AI 翻譯官</h3>
                <div className="flex gap-2 mb-3">
                    <input className="flex-1 bg-[#F9F8F4] p-3 rounded-xl text-sm outline-none text-[#2B2B2B]" placeholder="輸入中文..." value={transInput} onChange={e=>setTransInput(e.target.value)} />
                </div>
                <div className="flex gap-2">
                    <a href={getTranslateUrl(transInput, 'pl')} target="_blank" rel="noreferrer" className="flex-1 bg-[#3E3B38] text-white py-2 rounded-lg text-center text-xs font-bold hover:bg-[#2B2B2B]">波蘭語</a>
                    <a href={getTranslateUrl(transInput, 'de')} target="_blank" rel="noreferrer" className="flex-1 bg-[#3E3B38] text-white py-2 rounded-lg text-center text-xs font-bold hover:bg-[#2B2B2B]">德語</a>
                    <a href={getTranslateUrl(transInput, 'hu')} target="_blank" rel="noreferrer" className="flex-1 bg-[#3E3B38] text-white py-2 rounded-lg text-center text-xs font-bold hover:bg-[#2B2B2B]">匈牙利</a>
                </div>
                <a href="https://gemini.google.com/app" target="_blank" rel="noreferrer" className="block mt-3 text-center text-[#516E7F] text-xs font-bold hover:underline">✨ 問 Gemini (複雜對話)</a>
            </div>

            {/* 2. Currency (Redesigned) */}
            <div className="bg-white p-5 rounded-2xl border border-[#EBE9E2] shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold flex items-center gap-2 text-[#3E3B38]"><Calculator className="w-5 h-5 text-[#516E7F]" /> 匯率試算</h3>
                    <button onClick={()=>setIsEditingRate(!isEditingRate)} className="text-xs bg-[#F9F8F4] text-[#516E7F] px-3 py-1.5 rounded-lg hover:bg-[#EBE9E2] transition-colors font-bold">
                        {isEditingRate ? '完成' : '設定匯率'}
                    </button>
                </div>
                
                {isEditingRate ? (
                    <div className="flex gap-2 items-center mb-4 bg-[#F9F8F4] p-3 rounded-xl">
                        <span className="text-sm font-bold text-[#3E3B38]">1</span>
                        <select className="bg-transparent font-bold text-[#516E7F] outline-none text-sm" value={calcCurr} onChange={e=>setCalcCurr(e.target.value)}>
                            {Object.keys(customRates).map(c=><option key={c} value={c} className="text-black">{c} {currencyNames[c]}</option>)}
                        </select>
                        <span className="text-sm text-[#3E3B38]">=</span>
                        <input type="number" className="w-20 bg-white text-[#3E3B38] border border-[#EBE9E2] rounded px-2 py-1 text-sm font-mono" value={tempRate} onChange={e=>setTempRate(e.target.value)} />
                        <span className="text-sm font-bold text-[#3E3B38]">TWD</span>
                        <button onClick={saveRate} className="ml-auto text-xs bg-[#516E7F] text-white px-2 py-1 rounded font-bold">儲存</button>
                    </div>
                ) : (
                    <div className="flex gap-3 items-center">
                        <div className="flex-1 bg-[#F9F8F4] rounded-xl p-3 flex flex-col border border-transparent focus-within:border-[#516E7F] transition-colors">
                            <div className="text-[10px] text-[#888078] mb-1 font-bold">{reverseCalc ? "台幣 TWD" : "外幣"}</div>
                            {reverseCalc ? (
                                 <div className="flex items-center"><span className="text-sm font-bold mr-1 text-[#516E7F]">$</span><input type="number" className="w-full bg-transparent text-lg text-[#3E3B38] outline-none font-bold font-mono" value={calcAmount} onChange={e=>setCalcAmount(e.target.value)} placeholder="0" /></div>
                            ) : (
                                <div className="flex items-center">
                                    <select className="bg-transparent text-[#516E7F] font-bold outline-none text-sm w-full" value={calcCurr} onChange={e=>setCalcCurr(e.target.value)}>{Object.keys(customRates).map(c=><option key={c} value={c} className="text-black">{c}</option>)}</select>
                                    <input type="number" className="w-full bg-transparent text-lg text-[#3E3B38] outline-none text-right font-bold font-mono" value={calcAmount} onChange={e=>setCalcAmount(e.target.value)} placeholder="0" />
                                </div>
                            )}
                        </div>
                        <button onClick={()=>setReverseCalc(!reverseCalc)} className="p-2.5 bg-[#516E7F] text-white rounded-full shadow-lg active:scale-95 transition-transform hover:bg-[#3E4C59]"><ArrowLeftRight className="w-4 h-4" /></button>
                        <div className="flex-1 bg-[#F9F8F4] rounded-xl p-3 flex flex-col text-right border border-transparent">
                            <div className="text-[10px] text-[#888078] mb-1 font-bold">{reverseCalc ? "外幣" : "台幣 TWD"}</div>
                            <div className="text-lg font-bold text-[#516E7F] truncate font-mono">{reverseCalc ? `${getCalculatedValue().toFixed(2)} ${calcCurr}` : `$${getCalculatedValue().toFixed(0)}`}</div>
                        </div>
                    </div>
                )}
                {!isEditingRate && <div className="text-[10px] text-[#888078] mt-3 text-center bg-[#F9F8F4] py-1 rounded-lg">匯率基準: 1 {calcCurr} ≈ {customRates[calcCurr]} TWD</div>}
            </div>

            {/* 3. Ledger */}
            <div className="bg-white p-5 rounded-2xl border border-[#EBE9E2] shadow-sm">
                <div className="flex justify-between mb-4 font-bold text-[#3E3B38]"><span>旅程總支出</span><span className="text-[#D66A54]">€ {total.toFixed(2)}</span></div>
                
                <div className="flex items-center justify-between mb-4 bg-[#F9F8F4] p-1.5 rounded-xl">
                    <button onClick={prevDate} disabled={dateIndex===0} className="p-2 text-[#888078] disabled:opacity-30 hover:bg-white rounded-lg transition-colors"><ChevronLeft className="w-5 h-5" /></button>
                    <span className="font-bold text-[#3E3B38] font-serif text-lg tracking-wide">{selectedDate}</span>
                    <button onClick={nextDate} disabled={dateIndex===dateList.length-1} className="p-2 text-[#888078] disabled:opacity-30 hover:bg-white rounded-lg transition-colors"><ChevronRight className="w-5 h-5" /></button>
                </div>

                <div className="flex gap-2 mb-4 items-center bg-[#F9F8F4] p-2 rounded-xl">
                    <select className="bg-transparent p-1 rounded text-sm outline-none w-10 text-[#3E3B38]" value={cat} onChange={e=>setCat(e.target.value as Expense['cat'])}>
                        <option value="food">🍔</option><option value="trans">🚄</option><option value="shop">🛍️</option><option value="stay">🛏️</option><option value="other">🏷️</option>
                    </select>
                    <input className="flex-1 bg-transparent p-1 text-sm outline-none min-w-0 text-[#3E3B38]" placeholder="項目" value={item} onChange={e=>setItem(e.target.value)} />
                    <input className="w-12 bg-transparent p-1 text-sm outline-none text-[#3E3B38]" type="number" placeholder="€" value={cost} onChange={e=>setCost(e.target.value)} />
                    <button onClick={addExpense} className="bg-[#516E7F] text-white p-1.5 rounded-lg"><Plus className="w-4 h-4" /></button>
                </div>

                <div className="mb-2 flex justify-between items-end border-b border-[#EBE9E2] pb-1">
                    <span className="text-xs font-bold text-[#516E7F]">{selectedDate} 明細</span>
                    <span className="text-xs font-bold text-[#D66A54]">本日小計: € {dayTotal.toFixed(2)}</span>
                </div>

                <div className="max-h-64 overflow-y-auto space-y-2">
                    {filteredExpenses.map(e => {
                        const Icon = expenseIcons[e.cat].i;
                        const color = expenseIcons[e.cat].c;
                        return (
                            <div key={e.id} className="flex justify-between items-center text-sm text-[#888078] border-b border-dashed border-[#EBE9E2] pb-2 last:border-0">
                                <div className="flex items-center gap-2">
                                    <Icon className={`w-3 h-3 ${color}`} />
                                    <span>{e.item}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-mono">€{e.cost}</span>
                                    <button onClick={()=>delExpense(e.id)} className="text-[#D66A54] bg-red-50 p-1 rounded hover:bg-red-100 transition-colors"><Trash2 className="w-3 h-3" /></button>
                                </div>
                            </div>
                        );
                    })}
                    {filteredExpenses.length === 0 && <div className="text-center text-xs text-gray-300 py-4">本日無支出</div>}
                </div>
            </div>

            {/* 4. Shopping List */}
            <div className="bg-white p-5 rounded-2xl border border-[#EBE9E2] shadow-sm border-t-4 border-t-[#D66A54]">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <h3 className="font-bold text-[#3E3B38] flex items-center gap-2"><ShoppingBag className="w-4 h-4 text-[#D66A54]" /> 必買清單</h3>
                        <button 
                            onClick={() => setIsAddingShop(!isAddingShop)}
                            className={`p-1 rounded-full transition-colors ${isAddingShop ? 'bg-[#D66A54] text-white' : 'bg-[#F9F8F4] text-[#888078] hover:bg-[#EBE9E2]'}`}
                        >
                            <PlusCircle className="w-4 h-4" />
                        </button>
                    </div>
                    <span className="text-xs font-bold text-[#D66A54] bg-[#FFF5F5] px-2 py-0.5 rounded-full">{Math.round((shopItems.filter(i => shopChecklist[i]).length / shopItems.length) * 100)}%</span>
                </div>
                
                {isAddingShop && (
                    <div className="flex gap-2 mb-3 fade-in">
                        <input className="flex-1 bg-[#F9F8F4] p-2 rounded-lg text-sm outline-none text-[#3E3B38]" placeholder="新增必買..." value={shopInput} onChange={e=>setShopInput(e.target.value)} />
                        <button onClick={addShopItem} className="bg-[#D66A54] text-white p-2 rounded-lg"><Plus className="w-4 h-4" /></button>
                    </div>
                )}

                <div className="space-y-2">
                    {shopItems.map((it, i) => (
                        <div key={i} className={`flex items-center justify-between gap-2 p-2 rounded-lg border cursor-pointer transition-all group ${shopChecklist[it] ? 'bg-[#FFF5F5] border-[#D66A54]' : 'bg-white border-[#EBE9E2]'}`}>
                            <label className="flex items-center gap-2 flex-1 cursor-pointer">
                                <input type="checkbox" className="hidden" checked={!!shopChecklist[it]} onChange={()=>toggleCheck(it, 'shop')} />
                                <span className={`text-xs font-bold ${shopChecklist[it] ? 'text-[#D66A54]' : 'text-[#3E3B38]'}`}>{it}</span>
                                {shopChecklist[it] && <Check className="w-3 h-3 text-[#D66A54] ml-auto" />}
                            </label>
                            <button onClick={()=>delShopItem(it)} className="text-red-400 opacity-0 group-hover:opacity-100 p-1"><Trash2 className="w-3 h-3" /></button>
                        </div>
                    ))}
                </div>
            </div>

            {/* 5. Prep Checklist */}
            <div className="bg-white p-5 rounded-2xl border border-[#EBE9E2] shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <h3 className="font-bold text-[#3E3B38] flex items-center gap-2"><ClipboardCheck className="w-4 h-4 text-[#7A8F68]" /> 行前準備</h3>
                        <button 
                            onClick={() => setIsAddingCheck(!isAddingCheck)}
                            className={`p-1 rounded-full transition-colors ${isAddingCheck ? 'bg-[#7A8F68] text-white' : 'bg-[#F9F8F4] text-[#888078] hover:bg-[#EBE9E2]'}`}
                        >
                            <PlusCircle className="w-4 h-4" />
                        </button>
                    </div>
                    <span className="text-xs font-bold text-[#7A8F68] bg-[#F0FDF4] px-2 py-0.5 rounded-full">{activeList !== 'shop' && `${progress}%`}</span>
                </div>
                <div className="flex gap-2 mb-4 overflow-x-auto hide-scrollbar pb-2">
                    {(Object.entries(categories) as [string, ChecklistCategory][]).map(([k, v]) => (
                        <button key={k} onClick={()=>{setActiveList(k);}} className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-1 ${activeList===k ? 'bg-[#7A8F68] text-white' : 'bg-[#F9F8F4] text-[#888078]'}`}>
                            {getChecklistIcon(v.icon)} {v.title}
                        </button>
                    ))}
                </div>
                
                {isAddingCheck && (
                    <div className="flex gap-2 mb-3 fade-in">
                        <input className="flex-1 bg-[#F9F8F4] p-2 rounded-lg text-sm outline-none text-[#3E3B38]" placeholder="新增準備項目..." value={checkInput} onChange={e=>setCheckInput(e.target.value)} />
                        <button onClick={addCheckItem} className="bg-[#7A8F68] text-white p-2 rounded-lg"><Plus className="w-4 h-4" /></button>
                    </div>
                )}

                <div className="space-y-2 max-h-48 overflow-y-auto">
                    {categories[activeList] && categories[activeList].items.map((it, i) => (
                        <div key={i} className="flex items-center justify-between gap-2 p-1 hover:bg-[#F9F8F4] rounded-lg cursor-pointer transition-colors group">
                            <label className="flex items-center gap-2 flex-1 cursor-pointer">
                                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${checklist[it]?'bg-[#7A8F68] border-[#7A8F68]':'border-[#888078]'}`}>
                                    {checklist[it] && <Check className="w-3 h-3 text-white" />}
                                </div>
                                <input type="checkbox" className="hidden" checked={!!checklist[it]} onChange={()=>toggleCheck(it, 'pre')} />
                                <span className={`text-sm ${checklist[it]?"text-[#888078] line-through":"text-[#3E3B38]"}`}>{it}</span>
                            </label>
                            <button onClick={()=>delCheckItem(it)} className="text-red-400 opacity-0 group-hover:opacity-100 p-1"><Trash2 className="w-3 h-3" /></button>
                        </div>
                    ))}
                </div>
            </div>

            {/* 6. Travel Info (Flights & Accommodation) */}
             <div className="bg-white p-4 rounded-xl border border-[#EBE9E2] shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-[#3E3B38] flex items-center gap-2"><Plane className="w-5 h-5 text-[#516E7F]" /> 行程資訊</h3>
                </div>
                
                {/* Flights */}
                <div className="mb-4">
                    <h4 className="text-xs font-bold text-[#888078] uppercase tracking-wider mb-2">航班 Flights</h4>
                    <div className="space-y-2 bg-[#F9F8F4] p-3 rounded-lg">
                         {flightData.map((f,i)=>(
                             <div key={i} className="text-xs text-[#3E3B38] flex justify-between">
                                 <span className="font-bold text-[#516E7F]">{f.type} {f.date}</span>
                                 <span>{f.text}</span>
                             </div>
                         ))}
                    </div>
                </div>

                {/* Hotels */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <h4 className="text-xs font-bold text-[#888078] uppercase tracking-wider">住宿 Accommodation</h4>
                        <button onClick={() => setIsEditingHotel(!isEditingHotel)} className="text-xs bg-[#F9F8F4] text-[#516E7F] px-2 py-1 rounded hover:bg-[#EBE9E2] flex items-center gap-1">
                            {isEditingHotel ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />} {isEditingHotel ? '取消' : '新增/編輯'}
                        </button>
                    </div>

                    {isEditingHotel && (
                        <div className="bg-[#F9F8F4] p-3 rounded-lg mb-3 border border-[#EBE9E2] space-y-2 fade-in">
                            <input className="w-full p-2 rounded border border-[#EBE9E2] text-xs" placeholder="飯店名稱" value={newHotel.name || ''} onChange={e=>setNewHotel({...newHotel, name: e.target.value})} />
                            <input className="w-full p-2 rounded border border-[#EBE9E2] text-xs" placeholder="城市" value={newHotel.city || ''} onChange={e=>setNewHotel({...newHotel, city: e.target.value})} />
                            <div className="flex gap-2">
                                <div className="flex-1">
                                    <label className="text-[10px] text-[#888078]">入住 Check-in</label>
                                    <input type="date" className="w-full p-2 rounded border border-[#EBE9E2] text-xs" value={newHotel.checkIn || ''} onChange={e=>setNewHotel({...newHotel, checkIn: e.target.value})} />
                                </div>
                                <div className="flex-1">
                                    <label className="text-[10px] text-[#888078]">退房 Check-out</label>
                                    <input type="date" className="w-full p-2 rounded border border-[#EBE9E2] text-xs" value={newHotel.checkOut || ''} onChange={e=>setNewHotel({...newHotel, checkOut: e.target.value})} />
                                </div>
                            </div>
                            <button onClick={handleSaveHotel} disabled={!newHotel.name || !newHotel.checkIn || !newHotel.checkOut} className="w-full bg-[#516E7F] text-white py-1.5 rounded text-xs font-bold disabled:opacity-50">儲存</button>
                        </div>
                    )}

                    <div className="space-y-2">
                        {hotels.map((h) => (
                            <div key={h.id} className="flex justify-between items-center text-xs bg-[#F9F8F4] p-2 rounded border border-transparent hover:border-[#EBE9E2] group">
                                <div className="flex flex-col">
                                    <span className="font-bold text-[#3E3B38]">{h.name}</span>
                                    <div className="flex gap-2 text-[#888078]">
                                        <span>{formatDateShort(h.checkIn)} - {formatDateShort(h.checkOut)}</span>
                                        <span>{h.city}</span>
                                    </div>
                                </div>
                                {isEditingHotel && (
                                    <button onClick={() => handleDeleteHotel(h.id)} className="text-red-400 p-1 hover:bg-red-50 rounded">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        ))}
                         {hotels.length === 0 && <div className="text-center text-xs text-[#888078] py-2">尚未安排住宿</div>}
                    </div>
                </div>
            </div>

            <div className="bg-[#D66A54] text-white p-4 rounded-xl shadow-sm">
                <h3 className="font-bold mb-2 text-sm">緊急聯絡</h3>
                {emergencyData.map((e,i)=><div key={i} className="text-xs flex justify-between mb-1"><span>{e.title}</span><a href={`tel:${e.num}`} className="font-mono underline">{e.num}</a></div>)}
            </div>
        </div>
    );
};

export default ToolsView;