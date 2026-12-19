import React, { useMemo, useState } from 'react';
import {
  Alert, FlatList, Modal, Pressable, SafeAreaView, ScrollView,
  StatusBar, StyleSheet, Text, TextInput, View,
} from 'react-native';

// Mahaveer Agrifresh — B2B2C / D2C fresh grocery app (Blinkit/BigBasket style)
// Sample catalogue + local mock auth/data. Replace with real API before launch.

const C = {
  green: '#0B7A3E', dark: '#063D22', mint: '#E6F7EC', lime: '#B7E4C7',
  yellow: '#F7C948', orange: '#F2994A', bg: '#F7FAF7', card: '#FFFFFF',
  text: '#14231A', sub: '#5B6B60', line: '#DCE8DE', red: '#D64545',
};

const CATEGORIES = [
  { id: 'all', name: 'All', icon: '🛒' },
  { id: 'fruits', name: 'Fruits', icon: '🍎' },
  { id: 'vegetables', name: 'Vegetables', icon: '🥦' },
  { id: 'dairy', name: 'Dairy & Eggs', icon: '🥛' },
  { id: 'groceries', name: 'Groceries', icon: '🌾' },
  { id: 'bulk', name: 'Bulk / B2B', icon: '🚛' },
];

const SAMPLE_PRODUCTS = [
  { id: 'p1', name: 'Farm Fresh Potato', cat: 'vegetables', price: 32, mrp: 45, unit: '1 kg', icon: '🥔', seller: 'Mahaveer Cold Storage', stock: 500, rating: 4.6, desc: 'Cold-storage fresh potatoes from Farrukhabad belt. Sample listing.' },
  { id: 'p2', name: 'Desi Tomato', cat: 'vegetables', price: 38, mrp: 55, unit: '500 g', icon: '🍅', seller: 'Laxman Farm', stock: 120, rating: 4.5, desc: 'Firm, tangy desi tomatoes. Sample listing.' },
  { id: 'p3', name: 'Green Chilli', cat: 'vegetables', price: 24, mrp: 35, unit: '250 g', icon: '🌶️', seller: 'Laxman Farm', stock: 80, rating: 4.4, desc: 'Spicy green chillies. Sample listing.' },
  { id: 'p4', name: 'Cauliflower', cat: 'vegetables', price: 45, mrp: 65, unit: '1 pc', icon: '🥦', seller: 'Partner Farmer', stock: 60, rating: 4.3, desc: 'Fresh white cauliflower. Sample listing.' },
  { id: 'p5', name: 'Shimla Apple', cat: 'fruits', price: 149, mrp: 199, unit: '4 pc', icon: '🍎', seller: 'Mahaveer Agrifresh', stock: 90, rating: 4.7, desc: 'Crisp sweet apples. Sample listing.' },
  { id: 'p6', name: 'Robusta Banana', cat: 'fruits', price: 59, mrp: 79, unit: '6 pc', icon: '🍌', seller: 'Partner Farmer', stock: 140, rating: 4.5, desc: 'Naturally ripened bananas. Sample listing.' },
  { id: 'p7', name: 'Alphonso Mango', cat: 'fruits', price: 399, mrp: 549, unit: '1 kg', icon: '🥭', seller: 'Mahaveer Agrifresh', stock: 40, rating: 4.9, desc: 'Premium seasonal mangoes. Sample listing.' },
  { id: 'p8', name: 'Fresh Orange', cat: 'fruits', price: 89, mrp: 120, unit: '1 kg', icon: '🍊', seller: 'Partner Farmer', stock: 110, rating: 4.4, desc: 'Juicy oranges. Sample listing.' },
  { id: 'p9', name: 'Toned Milk', cat: 'dairy', price: 66, mrp: 72, unit: '1 L', icon: '🥛', seller: 'Local Dairy Partner', stock: 200, rating: 4.6, desc: 'Daily fresh toned milk. Sample listing.' },
  { id: 'p10', name: 'Farm Eggs', cat: 'dairy', price: 84, mrp: 99, unit: '12 pc', icon: '🥚', seller: 'Local Dairy Partner', stock: 75, rating: 4.5, desc: 'Protein-rich farm eggs. Sample listing.' },
  { id: 'p11', name: 'Fresh Paneer', cat: 'dairy', price: 95, mrp: 120, unit: '200 g', icon: '🧀', seller: 'Local Dairy Partner', stock: 50, rating: 4.7, desc: 'Soft malai paneer. Sample listing.' },
  { id: 'p12', name: 'Curd Cup', cat: 'dairy', price: 35, mrp: 45, unit: '400 g', icon: '🍶', seller: 'Local Dairy Partner', stock: 130, rating: 4.4, desc: 'Thick set curd. Sample listing.' },
  { id: 'p13', name: 'Basmati Rice', cat: 'groceries', price: 549, mrp: 699, unit: '5 kg', icon: '🍚', seller: 'Mahaveer Agrifresh', stock: 65, rating: 4.8, desc: 'Long-grain basmati. Sample listing.' },
  { id: 'p14', name: 'Whole Wheat Atta', cat: 'groceries', price: 235, mrp: 285, unit: '5 kg', icon: '🌾', seller: 'Mahaveer Agrifresh', stock: 85, rating: 4.6, desc: 'Stone-ground atta. Sample listing.' },
  { id: 'p15', name: 'Mustard Oil', cat: 'groceries', price: 185, mrp: 220, unit: '1 L', icon: '🫒', seller: 'Partner Seller', stock: 70, rating: 4.5, desc: 'Kachi ghani mustard oil. Sample listing.' },
  { id: 'p16', name: 'Bulk Potato — Wholesale', cat: 'bulk', price: 18000, mrp: 22000, unit: '1 tonne', icon: '🚛', seller: 'Mahaveer Cold Storage', stock: 50, rating: 4.8, desc: 'B2B bulk potatoes, cold-storage graded. Enquiry based. Sample listing.' },
  { id: 'p17', name: 'Bulk Onion — Wholesale', cat: 'bulk', price: 21000, mrp: 26000, unit: '1 tonne', icon: '🧅', seller: 'Mahaveer Cold Storage', stock: 30, rating: 4.6, desc: 'Wholesale onions for traders/HoReCa. Sample listing.' },
  { id: 'p18', name: 'Vermicompost', cat: 'bulk', price: 650, mrp: 850, unit: '50 kg bag', icon: '🌱', seller: 'Laxman Farm', stock: 200, rating: 4.7, desc: 'Organic vermicompost for farms. Sample listing.' },
];

const money = (n) => '₹' + Number(n).toLocaleString('en-IN');
const off = (p) => Math.max(0, Math.round((1 - p.price / p.mrp) * 100));

export default function App() {
  const [screen, setScreen] = useState('splash'); // splash | auth | app
  const [tab, setTab] = useState('home');
  const [role, setRole] = useState('customer'); // customer | seller | business
  const [name, setName] = useState('Abhishek');
  const [email, setEmail] = useState('demo@mahaveeragrifresh.in');
  const [password, setPassword] = useState('demo123');
  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [cart, setCart] = useState({}); // id -> qty
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const [selected, setSelected] = useState(null);
  const [orders, setOrders] = useState([
    { id: 'MA1001', items: 4, total: 486, status: 'Out for delivery', slot: 'Today, 6–8 PM', eta: '25 min' },
  ]);
  const [enquiries, setEnquiries] = useState([]);
  const [address, setAddress] = useState('Bhikampura, Farrukhabad, UP 209625');
  const [slot, setSlot] = useState('Today, 6–8 PM');
  const [pay, setPay] = useState('UPI');
  const [bulk, setBulk] = useState({ business: '', product: 'Potato', qty: '10', unit: 'quintal', city: '' });
  const [draft, setDraft] = useState({ name: '', price: '', mrp: '', unit: '1 kg', cat: 'vegetables', stock: '50' });

  const cartItems = useMemo(() => Object.entries(cart)
    .map(([id, qty]) => ({ product: products.find((p) => p.id === id), qty }))
    .filter((x) => x.product && x.qty > 0), [cart, products]);
  const cartCount = cartItems.reduce((s, x) => s + x.qty, 0);
  const subtotal = cartItems.reduce((s, x) => s + x.product.price * x.qty, 0);
  const savings = cartItems.reduce((s, x) => s + (x.product.mrp - x.product.price) * x.qty, 0);
  const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 29;

  const visible = products.filter((p) =>
    (cat === 'all' || p.cat === cat) &&
    (query.trim() === '' || (p.name + ' ' + p.seller).toLowerCase().includes(query.toLowerCase())));

  const setQty = (id, qty) => setCart((c) => ({ ...c, [id]: Math.max(0, qty) }));

  const placeOrder = () => {
    if (!cartItems.length) return Alert.alert('Cart is empty');
    const order = {
      id: 'MA' + (1002 + orders.length), items: cartCount,
      total: subtotal + delivery, status: 'Confirmed', slot, eta: '45 min',
    };
    setOrders([order, ...orders]); setCart({}); setTab('orders');
    Alert.alert('Order placed 🎉', `Order ${order.id} confirmed. Pay via ${pay} (placeholder).`);
  };

  const addProduct = () => {
    if (!draft.name.trim() || !draft.price) return Alert.alert('Add product name and price');
    const p = {
      id: 'p' + Date.now(), name: draft.name.trim(), cat: draft.cat,
      price: Number(draft.price), mrp: Number(draft.mrp || draft.price),
      unit: draft.unit, icon: '🧺', seller: name + ' (Seller)',
      stock: Number(draft.stock || 0), rating: 4.5, desc: 'Seller-listed product (sample/local).',
    };
    setProducts([p, ...products]);
    setDraft({ name: '', price: '', mrp: '', unit: '1 kg', cat: 'vegetables', stock: '50' });
    Alert.alert('Product listed ✅', 'Your product is now live in the storefront (local demo).');
  };

  const submitBulk = () => {
    if (!bulk.business.trim()) return Alert.alert('Enter business name');
    setEnquiries([{ ...bulk, id: 'BQ' + (101 + enquiries.length), status: 'Callback pending' }, ...enquiries]);
    Alert.alert('Bulk enquiry sent 🚛', 'Our B2B team will call back with wholesale rates (demo).');
  };

  if (screen === 'splash') {
    return (
      <SafeAreaView style={[s.root, s.splash]}>
        <StatusBar barStyle="light-content" />
        <Text style={s.logo}>🌿</Text>
        <Text style={s.brand}>Mahaveer{'\n'}Agrifresh</Text>
        <Text style={s.tag}>Pure Quality Products{'\n'}Fast farm-to-home ordering</Text>
        <Pressable style={s.primary} onPress={() => setScreen('auth')}>
          <Text style={s.primaryText}>Get Started →</Text>
        </Pressable>
        <Text style={s.sample}>Sample catalogue · Farrukhabad, UP</Text>
      </SafeAreaView>
    );
  }

  if (screen === 'auth') {
    return (
      <SafeAreaView style={s.root}>
        <ScrollView contentContainerStyle={s.pad}>
          <Text style={s.h1}>Welcome back 👋</Text>
          <Text style={s.sub}>Sign in to fresh picks and everyday essentials</Text>
          <Text style={s.label}>I am a</Text>
          <View style={s.rowWrap}>
            {[['customer', '🛒 Customer'], ['seller', '🧺 Seller'], ['business', '🏢 Business / B2B']].map(([id, label]) => (
              <Pressable key={id} onPress={() => setRole(id)} style={[s.chip, role === id && s.chipOn]}>
                <Text style={[s.chipText, role === id && s.chipTextOn]}>{label}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={s.label}>Name</Text>
          <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Your name" />
          <Text style={s.label}>Email / Phone</Text>
          <TextInput style={s.input} value={email} onChangeText={setEmail} autoCapitalize="none" placeholder="you@example.com" />
          <Text style={s.label}>Password</Text>
          <TextInput style={s.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="Password" />
          <Pressable style={s.primary} onPress={() => {
            if (!email.includes('@') || password.length < 6) return Alert.alert('Enter valid email and 6+ character password');
            setScreen('app'); setTab(role === 'seller' ? 'seller' : 'home');
          }}>
            <Text style={s.primaryText}>Login / Sign Up</Text>
          </Pressable>
          <Text style={s.sample}>Demo login prefilled · mock local auth, replace with real backend</Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const ProductCard = ({ item }) => {
    const qty = cart[item.id] || 0;
    return (
      <Pressable style={s.product} onPress={() => setSelected(item)}>
        <View style={s.thumb}><Text style={s.thumbIcon}>{item.icon}</Text>
          {off(item) > 0 && <Text style={s.offBadge}>{off(item)}% OFF</Text>}
        </View>
        <Text style={s.pName} numberOfLines={2}>{item.name}</Text>
        <Text style={s.pUnit}>{item.unit} · ⭐ {item.rating}</Text>
        <Text style={s.pSeller} numberOfLines={1}>{item.seller}</Text>
        <View style={s.priceRow}>
          <View>
            <Text style={s.price}>{money(item.price)}</Text>
            <Text style={s.mrp}>{money(item.mrp)}</Text>
          </View>
          {qty === 0 ? (
            <Pressable style={s.addBtn} onPress={() => setQty(item.id, 1)}><Text style={s.addText}>ADD</Text></Pressable>
          ) : (
            <View style={s.stepper}>
              <Pressable onPress={() => setQty(item.id, qty - 1)}><Text style={s.stepText}>−</Text></Pressable>
              <Text style={s.qty}>{qty}</Text>
              <Pressable onPress={() => setQty(item.id, qty + 1)}><Text style={s.stepText}>+</Text></Pressable>
            </View>
          )}
        </View>
      </Pressable>
    );
  };

  const Header = () => (
    <View style={s.header}>
      <View style={{ flex: 1 }}>
        <Text style={s.deliverIn}>Delivery in 30–45 mins ⚡</Text>
        <Text style={s.location} numberOfLines={1}>📍 {address}</Text>
      </View>
      <Pressable style={s.avatar} onPress={() => setTab('profile')}><Text style={s.avatarText}>{name.slice(0, 1).toUpperCase()}</Text></Pressable>
    </View>
  );

  const Home = () => (
    <ScrollView contentContainerStyle={s.padBottom}>
      <Header />
      <TextInput style={s.search} value={query} onChangeText={setQuery} placeholder='🔍 Search "potato", "milk", "mango"…' />
      <View style={s.banner}>
        <Text style={s.bannerTitle}>Farm Fresh Sale 🌿</Text>
        <Text style={s.bannerSub}>Up to 30% off · Free delivery above ₹499</Text>
      </View>
      <Text style={s.h2}>Shop by category</Text>
      <View style={s.catGrid}>
        {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
          <Pressable key={c.id} style={s.catCard} onPress={() => { setCat(c.id); setTab('categories'); }}>
            <Text style={s.catIcon}>{c.icon}</Text><Text style={s.catName}>{c.name}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={s.h2}>Bestsellers near you</Text>
      <FlatList data={visible.slice(0, 8)} keyExtractor={(p) => p.id} numColumns={2}
        columnWrapperStyle={{ gap: 12 }} contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => <ProductCard item={item} />} scrollEnabled={false} />
      <Pressable style={s.bulkBanner} onPress={() => setTab('bulk')}>
        <Text style={s.bannerTitle}>🚛 Bulk / Wholesale (B2B)</Text>
        <Text style={s.bannerSub}>Potato, onion & more by quintal / tonne →</Text>
      </Pressable>
    </ScrollView>
  );

  const Categories = () => (
    <View style={{ flex: 1 }}>
      <Header />
      <TextInput style={[s.search, { marginHorizontal: 16 }]} value={query} onChangeText={setQuery} placeholder="🔍 Search products or sellers" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chipRow}>
        {CATEGORIES.map((c) => (
          <Pressable key={c.id} onPress={() => setCat(c.id)} style={[s.chip, cat === c.id && s.chipOn]}>
            <Text style={[s.chipText, cat === c.id && s.chipTextOn]}>{c.icon} {c.name}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <FlatList data={visible} keyExtractor={(p) => p.id} numColumns={2}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: 16 }}
        contentContainerStyle={{ gap: 12, paddingBottom: 100 }}
        renderItem={({ item }) => <ProductCard item={item} />}
        ListEmptyComponent={<Text style={s.empty}>No products found. Try another search.</Text>} />
    </View>
  );

  const Cart = () => (
    <ScrollView contentContainerStyle={s.padBottom}>
      <Text style={s.h1}>Your Cart 🛒</Text>
      {cartItems.length === 0 && <Text style={s.empty}>Cart is empty. Add fresh picks from Home.</Text>}
      {cartItems.map(({ product, qty }) => (
        <View key={product.id} style={s.lineCard}>
          <Text style={s.lineIcon}>{product.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.pName}>{product.name}</Text>
            <Text style={s.pUnit}>{product.unit} · {money(product.price)}</Text>
          </View>
          <View style={s.stepper}>
            <Pressable onPress={() => setQty(product.id, qty - 1)}><Text style={s.stepText}>−</Text></Pressable>
            <Text style={s.qty}>{qty}</Text>
            <Pressable onPress={() => setQty(product.id, qty + 1)}><Text style={s.stepText}>+</Text></Pressable>
          </View>
          <Text style={s.lineTotal}>{money(product.price * qty)}</Text>
        </View>
      ))}
      {cartItems.length > 0 && (
        <View style={s.card}>
          <Text style={s.h2}>Checkout</Text>
          <Text style={s.label}>Delivery address</Text>
          <TextInput style={s.input} value={address} onChangeText={setAddress} multiline />
          <Text style={s.label}>Delivery slot</Text>
          <View style={s.rowWrap}>
            {['Today, 2–4 PM', 'Today, 6–8 PM', 'Tomorrow, 7–9 AM'].map((x) => (
              <Pressable key={x} onPress={() => setSlot(x)} style={[s.chip, slot === x && s.chipOn]}>
                <Text style={[s.chipText, slot === x && s.chipTextOn]}>{x}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={s.label}>Payment</Text>
          <View style={s.rowWrap}>
            {['UPI', 'COD', 'Card'].map((x) => (
              <Pressable key={x} onPress={() => setPay(x)} style={[s.chip, pay === x && s.chipOn]}>
                <Text style={[s.chipText, pay === x && s.chipTextOn]}>{x}{x !== 'COD' ? ' (placeholder)' : ''}</Text>
              </Pressable>
            ))}
          </View>
          <Row label="Subtotal" value={money(subtotal)} />
          <Row label="Delivery" value={delivery === 0 ? 'FREE' : money(delivery)} />
          <Row label="You save" value={'−' + money(savings)} green />
          <Row label="To pay" value={money(subtotal + delivery)} bold />
          <Pressable style={s.primary} onPress={placeOrder}><Text style={s.primaryText}>Place Order · {money(subtotal + delivery)}</Text></Pressable>
        </View>
      )}
    </ScrollView>
  );

  const Orders = () => (
    <ScrollView contentContainerStyle={s.padBottom}>
      <Text style={s.h1}>Orders 📦</Text>
      {orders.map((o) => (
        <View key={o.id} style={s.card}>
          <View style={s.priceRow}><Text style={s.pName}>Order {o.id}</Text><Text style={s.status}>{o.status}</Text></View>
          <Text style={s.sub}>{o.items} items · {money(o.total)} · {o.slot}</Text>
          <Text style={s.sub}>ETA: {o.eta}</Text>
          <View style={s.track}><View style={[s.trackFill, { width: o.status === 'Out for delivery' ? '75%' : '35%' }]} /></View>
          <Text style={s.pUnit}>Confirmed → Packed → Out for delivery → Delivered</Text>
        </View>
      ))}
      {enquiries.length > 0 && <Text style={s.h2}>Bulk enquiries</Text>}
      {enquiries.map((e) => (
        <View key={e.id} style={s.card}>
          <Text style={s.pName}>{e.id} · {e.product} {e.qty} {e.unit}</Text>
          <Text style={s.sub}>{e.business} · {e.city || '—'} · {e.status}</Text>
        </View>
      ))}
    </ScrollView>
  );

  const Seller = () => (
    <ScrollView contentContainerStyle={s.padBottom}>
      <Text style={s.h1}>Seller Dashboard 🧺</Text>
      <View style={s.statRow}>
        <Stat label="Products" value={products.length} />
        <Stat label="Orders" value={orders.length} />
        <Stat label="Revenue*" value={money(orders.reduce((a, o) => a + o.total, 0))} />
      </View>
      <Text style={s.sample}>*Sample/local demo data</Text>
      <View style={s.card}>
        <Text style={s.h2}>List a new product</Text>
        <TextInput style={s.input} value={draft.name} onChangeText={(v) => setDraft({ ...draft, name: v })} placeholder="Product name e.g. Fresh Ladyfinger" />
        <View style={s.rowWrap}>
          {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
            <Pressable key={c.id} onPress={() => setDraft({ ...draft, cat: c.id })} style={[s.chip, draft.cat === c.id && s.chipOn]}>
              <Text style={[s.chipText, draft.cat === c.id && s.chipTextOn]}>{c.name}</Text>
            </Pressable>
          ))}
        </View>
        <View style={s.twoCol}>
          <TextInput style={[s.input, { flex: 1 }]} value={draft.price} onChangeText={(v) => setDraft({ ...draft, price: v })} keyboardType="numeric" placeholder="Price ₹" />
          <TextInput style={[s.input, { flex: 1 }]} value={draft.mrp} onChangeText={(v) => setDraft({ ...draft, mrp: v })} keyboardType="numeric" placeholder="MRP ₹" />
        </View>
        <View style={s.twoCol}>
          <TextInput style={[s.input, { flex: 1 }]} value={draft.unit} onChangeText={(v) => setDraft({ ...draft, unit: v })} placeholder="Unit: 1 kg" />
          <TextInput style={[s.input, { flex: 1 }]} value={draft.stock} onChangeText={(v) => setDraft({ ...draft, stock: v })} keyboardType="numeric" placeholder="Stock" />
        </View>
        <Pressable style={s.primary} onPress={addProduct}><Text style={s.primaryText}>Publish Product</Text></Pressable>
      </View>
      <Text style={s.h2}>Inventory</Text>
      {products.map((p) => (
        <View key={p.id} style={s.lineCard}>
          <Text style={s.lineIcon}>{p.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.pName}>{p.name}</Text>
            <Text style={s.pUnit}>{money(p.price)} / {p.unit} · Stock {p.stock}</Text>
          </View>
          <Pressable onPress={() => setProducts(products.map((x) => x.id === p.id ? { ...x, stock: x.stock + 10 } : x))}>
            <Text style={s.link}>+10 stock</Text>
          </Pressable>
          <Pressable onPress={() => setProducts(products.filter((x) => x.id !== p.id))}>
            <Text style={[s.link, { color: C.red }]}>Delete</Text>
          </Pressable>
        </View>
      ))}
    </ScrollView>
  );

  const Bulk = () => (
    <ScrollView contentContainerStyle={s.padBottom}>
      <Text style={s.h1}>Bulk / B2B Enquiry 🚛</Text>
      <Text style={s.sub}>For traders, HoReCa, institutions & exporters. Wholesale by quintal / tonne.</Text>
      <View style={s.card}>
        <Text style={s.label}>Business name</Text>
        <TextInput style={s.input} value={bulk.business} onChangeText={(v) => setBulk({ ...bulk, business: v })} placeholder="e.g. ABC Traders" />
        <Text style={s.label}>Product</Text>
        <View style={s.rowWrap}>
          {['Potato', 'Onion', 'Vegetables', 'Vermicompost', 'Cold Storage'].map((x) => (
            <Pressable key={x} onPress={() => setBulk({ ...bulk, product: x })} style={[s.chip, bulk.product === x && s.chipOn]}>
              <Text style={[s.chipText, bulk.product === x && s.chipTextOn]}>{x}</Text>
            </Pressable>
          ))}
        </View>
        <View style={s.twoCol}>
          <TextInput style={[s.input, { flex: 1 }]} value={bulk.qty} onChangeText={(v) => setBulk({ ...bulk, qty: v })} keyboardType="numeric" placeholder="Quantity" />
          <View style={[s.rowWrap, { flex: 1 }]}>
            {['quintal', 'tonne'].map((x) => (
              <Pressable key={x} onPress={() => setBulk({ ...bulk, unit: x })} style={[s.chip, bulk.unit === x && s.chipOn]}>
                <Text style={[s.chipText, bulk.unit === x && s.chipTextOn]}>{x}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <Text style={s.label}>Delivery city</Text>
        <TextInput style={s.input} value={bulk.city} onChangeText={(v) => setBulk({ ...bulk, city: v })} placeholder="City / district" />
        <Pressable style={s.primary} onPress={submitBulk}><Text style={s.primaryText}>Request Callback & Rates</Text></Pressable>
      </View>
    </ScrollView>
  );

  const Profile = () => (
    <ScrollView contentContainerStyle={s.padBottom}>
      <Text style={s.h1}>Profile 👤</Text>
      <View style={s.card}>
        <Text style={s.pName}>{name}</Text>
        <Text style={s.sub}>{email}</Text>
        <Text style={s.sub}>Role: {role} · {address}</Text>
      </View>
      {[['🧺 Seller Dashboard', 'seller'], ['🚛 Bulk / B2B Enquiry', 'bulk'], ['📦 My Orders', 'orders'], ['🛒 My Cart', 'cart']].map(([label, t]) => (
        <Pressable key={t} style={s.menu} onPress={() => setTab(t)}><Text style={s.menuText}>{label}</Text><Text>›</Text></Pressable>
      ))}
      <Pressable style={[s.primary, { backgroundColor: C.red }]} onPress={() => setScreen('auth')}>
        <Text style={s.primaryText}>Logout</Text>
      </Pressable>
      <Text style={s.sample}>Mahaveer Agrifresh v1.0 · Sample data · mahaveeragrifresh.in</Text>
    </ScrollView>
  );

  const tabs = [
    ['home', '🏠', 'Home'], ['categories', '🧺', 'Shop'],
    ['cart', '🛒', `Cart${cartCount ? ' (' + cartCount + ')' : ''}`],
    ['orders', '📦', 'Orders'], ['profile', '👤', 'Profile'],
  ];

  return (
    <SafeAreaView style={s.root}>
      <StatusBar barStyle="dark-content" />
      <View style={{ flex: 1 }}>
        {tab === 'home' && <Home />}
        {tab === 'categories' && <Categories />}
        {tab === 'cart' && <Cart />}
        {tab === 'orders' && <Orders />}
        {tab === 'seller' && <Seller />}
        {tab === 'bulk' && <Bulk />}
        {tab === 'profile' && <Profile />}
      </View>

      {cartCount > 0 && tab !== 'cart' && (
        <Pressable style={s.cartBar} onPress={() => setTab('cart')}>
          <Text style={s.cartBarText}>{cartCount} items · {money(subtotal)}</Text>
          <Text style={s.cartBarText}>View Cart →</Text>
        </Pressable>
      )}

      <View style={s.tabBar}>
        {tabs.map(([id, icon, label]) => (
          <Pressable key={id} style={s.tabItem} onPress={() => setTab(id)}>
            <Text style={s.tabIcon}>{icon}</Text>
            <Text style={[s.tabLabel, tab === id && s.tabOn]}>{label}</Text>
          </Pressable>
        ))}
      </View>

      <Modal visible={!!selected} animationType="slide" onRequestClose={() => setSelected(null)}>
        {selected && (
          <SafeAreaView style={s.root}>
            <ScrollView contentContainerStyle={s.pad}>
              <Pressable onPress={() => setSelected(null)}><Text style={s.link}>← Back</Text></Pressable>
              <View style={s.detailThumb}><Text style={{ fontSize: 96 }}>{selected.icon}</Text></View>
              <Text style={s.h1}>{selected.name}</Text>
              <Text style={s.sub}>{selected.unit} · ⭐ {selected.rating} · Sold by {selected.seller}</Text>
              <Text style={s.detailPrice}>{money(selected.price)} <Text style={s.mrp}>{money(selected.mrp)}</Text>
                <Text style={{ color: C.green }}>  {off(selected)}% OFF</Text></Text>
              <Text style={s.body}>{selected.desc}</Text>
              <Text style={s.sub}>Stock: {selected.stock} · Delivery in 30–45 mins · Easy replacement for damaged items (demo policy)</Text>
              <Pressable style={s.primary} onPress={() => { setQty(selected.id, (cart[selected.id] || 0) + 1); setSelected(null); setTab('cart'); }}>
                <Text style={s.primaryText}>Add to Cart</Text>
              </Pressable>
            </ScrollView>
          </SafeAreaView>
        )}
      </Modal>
    </SafeAreaView>
  );
}

function Row({ label, value, bold, green }) {
  return (
    <View style={s.priceRow}>
      <Text style={[s.sub, bold && { fontWeight: '800', color: C.text }]}>{label}</Text>
      <Text style={[s.pName, green && { color: C.green }]}>{value}</Text>
    </View>
  );
}
function Stat({ label, value }) {
  return (<View style={s.stat}><Text style={s.statValue}>{value}</Text><Text style={s.pUnit}>{label}</Text></View>);
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  pad: { padding: 20, gap: 12 },
  padBottom: { padding: 16, paddingBottom: 110, gap: 12 },
  splash: { backgroundColor: C.dark, alignItems: 'center', justifyContent: 'center', padding: 28, gap: 14 },
  logo: { fontSize: 72 },
  brand: { color: '#fff', fontSize: 40, fontWeight: '900', textAlign: 'center', lineHeight: 44 },
  tag: { color: C.lime, fontSize: 16, textAlign: 'center', lineHeight: 23 },
  h1: { fontSize: 28, fontWeight: '900', color: C.text },
  h2: { fontSize: 19, fontWeight: '800', color: C.text, marginTop: 8 },
  sub: { color: C.sub, fontSize: 14, lineHeight: 20 },
  body: { color: C.text, fontSize: 15, lineHeight: 22 },
  label: { fontWeight: '700', color: C.text, marginTop: 6 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderRadius: 14, padding: 14, fontSize: 16 },
  search: { backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderRadius: 16, padding: 14, fontSize: 16 },
  primary: { backgroundColor: C.green, borderRadius: 16, padding: 16, alignItems: 'center', marginTop: 10 },
  primaryText: { color: '#fff', fontWeight: '900', fontSize: 16 },
  sample: { color: C.sub, textAlign: 'center', fontSize: 12, marginTop: 8 },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  twoCol: { flexDirection: 'row', gap: 10 },
  chip: { backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 },
  chipOn: { backgroundColor: C.green, borderColor: C.green },
  chipText: { fontWeight: '700', color: C.text },
  chipTextOn: { color: '#fff' },
  chipRow: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  deliverIn: { fontSize: 20, fontWeight: '900', color: C.dark },
  location: { color: C.sub, marginTop: 2 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '900', fontSize: 18 },
  banner: { backgroundColor: C.yellow, borderRadius: 20, padding: 18 },
  bulkBanner: { backgroundColor: C.dark, borderRadius: 20, padding: 18 },
  bannerTitle: { fontSize: 21, fontWeight: '900', color: C.dark },
  bannerSub: { color: '#4A3B00', marginTop: 4, fontWeight: '600' },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  catCard: { width: '30%', flexGrow: 1, backgroundColor: C.mint, borderRadius: 18, padding: 16, alignItems: 'center', gap: 6 },
  catIcon: { fontSize: 34 },
  catName: { fontWeight: '800', color: C.dark, textAlign: 'center' },
  product: { flex: 1, backgroundColor: C.card, borderRadius: 18, padding: 12, borderWidth: 1, borderColor: C.line, gap: 5 },
  thumb: { backgroundColor: C.mint, borderRadius: 14, height: 92, alignItems: 'center', justifyContent: 'center' },
  thumbIcon: { fontSize: 52 },
  offBadge: { position: 'absolute', top: 8, left: 8, backgroundColor: C.green, color: '#fff', fontSize: 10, fontWeight: '900', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 999, overflow: 'hidden' },
  pName: { fontWeight: '800', color: C.text, fontSize: 15 },
  pUnit: { color: C.sub, fontSize: 12 },
  pSeller: { color: C.green, fontSize: 12, fontWeight: '700' },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginTop: 4 },
  price: { fontWeight: '900', fontSize: 16, color: C.text },
  mrp: { color: C.sub, textDecorationLine: 'line-through', fontSize: 12 },
  addBtn: { borderWidth: 1.5, borderColor: C.green, borderRadius: 10, paddingHorizontal: 18, paddingVertical: 8, backgroundColor: C.mint },
  addText: { color: C.green, fontWeight: '900' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.green, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7 },
  stepText: { color: '#fff', fontWeight: '900', fontSize: 18 },
  qty: { color: '#fff', fontWeight: '900' },
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 16, borderWidth: 1, borderColor: C.line, gap: 10 },
  lineCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 16, padding: 12, borderWidth: 1, borderColor: C.line },
  lineIcon: { fontSize: 34 },
  lineTotal: { fontWeight: '900', minWidth: 64, textAlign: 'right' },
  empty: { color: C.sub, textAlign: 'center', padding: 28, fontSize: 15 },
  status: { color: C.green, fontWeight: '900' },
  track: { height: 8, backgroundColor: C.mint, borderRadius: 999, overflow: 'hidden' },
  trackFill: { height: 8, backgroundColor: C.green, borderRadius: 999 },
  statRow: { flexDirection: 'row', gap: 12 },
  stat: { flex: 1, backgroundColor: '#fff', borderRadius: 18, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: C.line },
  statValue: { fontSize: 22, fontWeight: '900', color: C.dark },
  link: { color: C.green, fontWeight: '800' },
  menu: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#fff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.line },
  menuText: { fontWeight: '800', fontSize: 16 },
  cartBar: { position: 'absolute', left: 16, right: 16, bottom: 86, backgroundColor: C.green, borderRadius: 16, padding: 16, flexDirection: 'row', justifyContent: 'space-between' },
  cartBarText: { color: '#fff', fontWeight: '900' },
  tabBar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: C.line, paddingTop: 8, paddingBottom: 14 },
  tabItem: { flex: 1, alignItems: 'center', gap: 2 },
  tabIcon: { fontSize: 22 },
  tabLabel: { fontSize: 11, color: C.sub, fontWeight: '700' },
  tabOn: { color: C.green },
  detailThumb: { backgroundColor: C.mint, borderRadius: 24, height: 240, alignItems: 'center', justifyContent: 'center' },
  detailPrice: { fontSize: 26, fontWeight: '900', color: C.text },
});
