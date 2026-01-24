import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Dimensions, 
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, SlidersHorizontal, ChevronRight, Apple, Heart, ShoppingBag, Carrot, Soup, Package, Droplets, Home } from 'lucide-react-native';
import { Image } from 'expo-image';

const { width } = Dimensions.get('window');

const Categories = [
  { id: 1, name: 'Vegetables', icon: Carrot, color: 'bg-green-50' },
  { id: 2, name: 'Fruits', icon: Apple, color: 'bg-red-50' },
  { id: 3, name: 'Beverages', icon: Soup, color: 'bg-orange-50' },
  { id: 4, name: 'Grocery', icon: Package, color: 'bg-purple-50' },
  { id: 5, name: 'Edible oil', icon: Droplets, color: 'bg-blue-50' },
  { id: 6, name: 'Household', icon: Home, color: 'bg-pink-50' },
];

const Products = [
  { 
    id: 1, 
    name: 'Fresh Peach', 
    price: 8.00, 
    unit: 'dozen', 
    image: 'https://images.unsplash.com/photo-1629991203488-927181c0c666?q=80&w=200&auto=format&fit=crop',
    color: 'bg-orange-50' 
  },
  { 
    id: 2, 
    name: 'Avocado', 
    price: 7.00, 
    unit: '2.0 lbs', 
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=200&auto=format&fit=crop',
    color: 'bg-green-50',
    tag: 'NEW'
  },
  { 
    id: 3, 
    name: 'Pineapple', 
    price: 9.90, 
    unit: '1.50 lbs', 
    image: 'https://images.unsplash.com/photo-1550258114-b09a840b2978?q=80&w=200&auto=format&fit=crop',
    color: 'bg-yellow-50',
    isFav: true
  },
  { 
    id: 4, 
    name: 'Black Grapes', 
    price: 7.05, 
    unit: '5.0 lbs', 
    image: 'https://images.unsplash.com/photo-1537640538966-79f369b41f8f?q=80&w=200&auto=format&fit=crop',
    color: 'bg-purple-50',
    discount: '-10%'
  },
];

const ProductCard = ({ item }) => {
  const cardWidth = (width - 48 - 15) / 2;
  
  return (
    <View 
      className="bg-white rounded-[28px] p-3 shadow-sm mb-3" 
      style={{ 
        width: cardWidth, 
        elevation: 3, 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 2 }, 
        shadowOpacity: 0.08, 
        shadowRadius: 8 
      }}
    >
      <View className="flex-row justify-between items-start mb-1 h-6">
        {item.tag || item.discount ? (
          <View className="bg-orange-100 px-2 py-0.5 rounded-lg">
            <Text className="text-[10px] font-bold text-orange-600">{item.tag || item.discount}</Text>
          </View>
        ) : <View />}
        <TouchableOpacity>
          <Heart size={18} color={item.isFav ? "#ef4444" : "#9ca3af"} fill={item.isFav ? "#ef4444" : "transparent"} />
        </TouchableOpacity>
      </View>
      
      <View className={`w-20 h-20 self-center rounded-full mb-3 items-center justify-center ${item.color}`}>
        <Image 
          source={{ uri: item.image }} 
          style={{ width: 60, height: 60 }}
          contentFit="contain"
        />
      </View>

      <View className="items-center mb-3">
        <Text className="text-green-600 font-bold text-sm" style={{ includeFontPadding: false }}>${item.price.toFixed(2)}</Text>
        <Text 
          className="text-gray-900 font-bold text-center mt-0.5 text-xs" 
          numberOfLines={1}
          style={{ includeFontPadding: false }}
        >
          {item.name}
        </Text>
        <Text className="text-gray-400 text-[10px] text-center" style={{ includeFontPadding: false }}>{item.unit}</Text>
      </View>

      <TouchableOpacity 
        activeOpacity={0.7}
        className="flex-row items-center justify-center border border-green-50 py-2 rounded-xl w-full"
      >
        <ShoppingBag size={12} color="#16a34a" />
        <Text className="text-green-600 font-bold text-[10px] ml-1.5">Add to cart</Text>
      </TouchableOpacity>
    </View>
  );
};

const HomeScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Search Bar */}
        <View className="px-6 mt-4 mb-4">
          <View 
            className="flex-row items-center bg-gray-50 px-4 py-3 rounded-2xl border border-gray-100 shadow-sm"
            style={{ elevation: 1 }}
          >
            <Search size={22} color="#9ca3af" />
            <TextInput 
              placeholder="Search keywords.." 
              className="flex-1 ml-3 text-gray-700 font-medium text-base"
              placeholderTextColor="#9ca3af"
            />
            <TouchableOpacity className="border-l border-gray-200 pl-3">
              <SlidersHorizontal size={22} color="#9ca3af" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Banner */}
        <View className="px-6 mb-8">
          <View className="bg-white rounded-[32px] overflow-hidden relative" style={{ height: 180, elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10 }}>
            {/* Background Image */}
            <Image 
              source={require('../../assets/home/banner.jpg')}
              style={{ width: '100%', height: '100%', position: 'absolute' }}
              contentFit="cover"
            />
            
            {/* Overlay for text readability */}
            <View className="absolute inset-0 bg-black/5" />

            <View className="p-8 justify-center h-full z-10 w-[70%]">
              <Text 
                className="text-gray-900 text-3xl font-[800] leading-7"
                style={{ includeFontPadding: false }}
              >
                20% off on your{"\n"}first purchase
              </Text>
            </View>
          </View>
        </View>

        {/* Categories Header */}
        <View className="flex-row justify-between items-center px-6 mb-5">
          <Text className="text-xl font-bold text-gray-900">Categories</Text>
          <TouchableOpacity>
            <ChevronRight size={24} color="#111827" />
          </TouchableOpacity>
        </View>

        {/* Categories List */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pl-6 mb-10">
          {Categories.map((cat) => (
            <TouchableOpacity key={cat.id} className="items-center mr-6">
              <View className={`${cat.color} w-16 h-16 rounded-full items-center justify-center mb-2 shadow-sm`}>
                <cat.icon size={28} color="#16a34a" />
              </View>
              <Text 
                className="text-gray-500 text-[11px] font-medium text-center"
                style={{ includeFontPadding: false, minHeight: 16 }}
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Products Header */}
        <View className="flex-row justify-between items-center px-6 mb-5">
          <Text className="text-xl font-bold text-gray-900">Featured products</Text>
          <TouchableOpacity>
            <ChevronRight size={24} color="#111827" />
          </TouchableOpacity>
        </View>

        {/* Products Grid */}
        <View className="px-6 flex-row flex-wrap justify-between pb-0">
          {Products.map((product) => (
            <ProductCard key={product.id} item={product} />
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
