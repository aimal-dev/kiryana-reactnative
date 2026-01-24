import React, { useState, useEffect, memo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import PagerView from 'react-native-pager-view';

// SVG Imports
import BagSvg from '../../assets/welcome/bag.svg';
import FruitSvg from '../../assets/welcome/apple.svg';
import EggSvg from '../../assets/welcome/egg.svg';
import DeliveryBoySvg from '../../assets/welcome/delievery-boy.svg';

// ✅ USE WINDOW INSTEAD OF SCREEN
const { width, height } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: 'Get Discounts\nOn All Products',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    image: BagSvg,
    type: 'bgImage',
    bgColor: '#ffffff',
  },
  {
    id: '2',
    title: 'Buy Premium\nQuality Fruits',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    image: FruitSvg,
    type: 'bgImage',
    bgColor: '#ffffff',
  },
  {
    id: '3',
    title: 'Buy Quality\nDairy Products',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    image: EggSvg,
    type: 'bgImage',
    bgColor: '#ffffff',
  },
  {
    id: '4',
    title: 'Welcome to\nBIG CART',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    image: DeliveryBoySvg,
    type: 'imageTop',
    bgColor: '#e2f9d3',
  },
];

const Slide = memo(({ item }) => {
  const SvgComponent = item.image;

if (item.type === 'bgImage') {
  return (
    <View style={{ flex: 1, backgroundColor: item.bgColor }}>
      
      {/* SVG BACKGROUND */}
      <View style={StyleSheet.absoluteFill}>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <SvgComponent
            width="100%"
            height="105%"
            preserveAspectRatio="xMidYMid meet"
          />
        </View>
      </View>

      {/* CONTENT */}
      <View className="absolute top-20 left-0 right-0 px-8 items-center">
        <Text
          style={{ fontWeight: '700' }}
          className="text-3xl text-gray-900 text-center leading-tight"
        >
          {item.title}
        </Text>
        <Text className="text-gray-500 text-center mt-3 px-6 leading-5 text-[13px]">
          {item.description}
        </Text>
      </View>
    </View>
  );
}


  // LAST SLIDE
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View
        style={{ height: height * 0.55, backgroundColor: item.bgColor }}
        className="items-center justify-center"
      >
        <SvgComponent
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
        />

        <View
          className="absolute bottom-0 left-0 right-0 bg-white"
          style={{
            height: 50,
            borderTopLeftRadius: 40,
            borderTopRightRadius: 40,
          }}
        />
      </View>

      <View className="flex-1 px-8 pt-4 items-center bg-white">
        <Text
          style={{ fontWeight: '700' }}
          className="text-3xl text-gray-900 text-center leading-tight"
        >
          {item.title}
        </Text>
        <Text className="text-gray-500 text-center mt-3 px-6 leading-5 text-[13px]">
          {item.description}
        </Text>
      </View>
    </View>
  );
});

const WelcomeScreen = ({ navigation }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleGetStarted = () => {
    navigation.replace('Main');
  };

  if (!isReady) {
    return (
      <View className="flex-1 bg-white items-center justify-center">
        <ActivityIndicator size="large" color="#79d13c" />
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#fff',
        paddingTop:
          Platform.OS === 'android' ? StatusBar.currentHeight : 0,
      }}
    >
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <PagerView
        style={{ flex: 1 }}
        initialPage={0}
        onPageSelected={(e) =>
          setCurrentSlideIndex(e.nativeEvent.position)
        }
        overScrollMode="never"
      >
        {slides.map((item) => (
          <View key={item.id} style={{ flex: 1 }}>
            <Slide item={item} />
          </View>
        ))}
      </PagerView>

      {/* BOTTOM CONTROLS */}
      <View className="absolute bottom-0 left-0 right-0 px-8 pb-12">
        <View className="flex-row justify-center mb-6">
          {slides.map((_, index) => (
            <View
              key={index}
              className={`h-1.5 rounded-full mx-1 ${
                currentSlideIndex === index
                  ? 'w-4 bg-[#79d13c]'
                  : 'w-1.5 bg-gray-200'
              }`}
            />
          ))}
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleGetStarted}
          className="bg-[#79d13c] w-full h-[50px] rounded-xl flex-row justify-center items-center"
          style={{ elevation: 4 }}
        >
          <Text className="text-white font-bold text-base">
            Get started
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default WelcomeScreen;
