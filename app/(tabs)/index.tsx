import { FontAwesome, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import SlideToConfirmButton from '../../components/buttons/SlideToConfirmButton';

const { width: screenWidth } = Dimensions.get('window');

// --- Data ---
const SLIDER_DATA = [
  {
    id: '1',
    title: 'Discover Your Next Adventure',
    subtitle: 'Find unique journeys',
    image: require('../../assets/images/travelhero.jpg'),
  },
  {
    id: '2',
    title: 'Connect with Travel Buddies',
    subtitle: 'Share experiences',
    image: require('../../assets/images/travelhero1.jpg'),
  },
  {
    id: '3',
    title: 'Explore Hidden Gems',
    subtitle: 'Uncover new places',
    image: require('../../assets/images/travelhero2.jpg'),
  },
  {
    id: '4',
    title: 'Plan Your Perfect Getaway',
    subtitle: 'New destinations await',
    image: require('../../assets/images/travelhero3.jpg'),
  },
];

const CATEGORIES = [
  { id: '1', name: 'Beach', icon: 'umbrella-beach' },
  { id: '2', name: 'Mountains', icon: 'mountain' },
  { id: '3', name: 'Cities', icon: 'city' },
  { id: '4', name: 'Adventure', icon: 'hiking' },
  { id: '5', name: 'Culture', icon: 'landmark' },
  { id: '6', name: 'Relax', icon: 'spa' },
];

const FEATURED_TRIPS = [
  {
    id: '1',
    title: 'Grand Canyon Trek',
    image: require('../../assets/images/travelhero.jpg'),
    description: 'An unforgettable journey through iconic landscapes.',
  },
  {
    id: '2',
    title: 'Kyoto Cherry Blossom',
    image: require('../../assets/images/travelhero1.jpg'),
    description: 'Immerse yourself in ancient traditions and vibrant spring.',
  },
  {
    id: '3',
    title: 'Iceland Northern Lights',
    image: require('../../assets/images/travelhero2.jpg'),
    description: 'Chase the aurora borealis under vast skies.',
  },
];

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleFindPartnerSlide = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/pages/partners');
    }, 1500);
  };

  const renderCategoryItem = ({ item }: { item: typeof CATEGORIES[number] }) => (
    <TouchableOpacity
      style={styles.categoryItem}
      onPress={() => Alert.alert('Category Selected', `Navigating to ${item.name} category`)}
    >
      <FontAwesome5 name={item.icon} size={24} color="#007AFF" />
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderFeaturedItem = ({ item }: { item: typeof FEATURED_TRIPS[number] }) => (
    <TouchableOpacity style={styles.featuredCard}>
      <Image source={item.image} style={styles.featuredImage} />
      <View style={styles.featuredTextContainer}>
        <Text style={styles.featuredTitle}>{item.title}</Text>
        <Text style={styles.featuredDescription}>{item.description}</Text>
        <TouchableOpacity style={styles.featuredButton}>
          <FontAwesome5 name="user-friends" size={14} color="#FFF" style={{ marginRight: 8 }} />
          <Text style={styles.featuredButtonText}>Find Partners</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView style={styles.container}>
        <Text style={styles.welcomeText}>Welcome, Traveler! 👋</Text>
        <Text style={styles.subText}>Let's plan your next unforgettable trip.</Text>

        {/* Carousel */}
        <View style={styles.sliderContainer}>
          <Carousel
            loop
            autoPlay
            width={screenWidth}
            height={screenWidth * 0.65}
            data={SLIDER_DATA}
            scrollAnimationDuration={1000}
            renderItem={({ item }) => (
              <View style={styles.slide}>
                <ImageBackground
                  source={item.image}
                  style={styles.imageBackground}
                  imageStyle={{ borderRadius: 15 }}
                >
                  <LinearGradient
                    colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)']}
                    style={StyleSheet.absoluteFillObject}
                  />
                  <Text style={styles.slideTitle}>{item.title}</Text>
                  <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
                  <TouchableOpacity style={styles.slideButton}>
                    <Text style={styles.slideButtonText}>Start Exploring</Text>
                  </TouchableOpacity>
                </ImageBackground>
              </View>
            )}
          />
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Where do you want to go?"
            placeholderTextColor="#6B6B6B"
            style={styles.searchInput}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity style={{ marginRight: 10 }}>
              <FontAwesome name="microphone" size={20} color="#007AFF" />
            </TouchableOpacity>
            <TouchableOpacity>
              <FontAwesome name="location-arrow" size={20} color="#007AFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Explore by Category</Text>
        <FlatList
          data={CATEGORIES}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />

        {/* Featured */}
        <Text style={styles.sectionTitle}>Trending Experiences</Text>
        <FlatList
          data={FEATURED_TRIPS}
          renderItem={renderFeaturedItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredList}
        />

        {/* Slide Button */}
        <View style={styles.partnerLinkContainer}>
          <SlideToConfirmButton
            text="Slide to Find Partner"
            onSlideComplete={handleFindPartnerSlide}
            iconName="users"
            iconColor="#FFFFFF"
            backgroundColor="#007AFF"
            thumbColor="#20C997"
            textColor="#FFFFFF"
            width={screenWidth * 0.9}
          />
        </View>
      </ScrollView>

      {/* 🔵 Loading Overlay */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <Text style={styles.loadingText}>Finding Partner...</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { flex: 1, paddingVertical: 20 },
  welcomeText: {
    marginTop: 50,
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 20,
  },
  subText: {
    fontSize: 16,
    color: '#777',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  sliderContainer: {
    height: screenWidth * 0.65,
    marginBottom: 20,
  },
  slide: {
    width: screenWidth * 0.9,
    height: '100%',
    borderRadius: 15,
    overflow: 'hidden',
    marginHorizontal: screenWidth * 0.05,
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
  },
  slideTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  slideSubtitle: {
    fontSize: 16,
    color: '#FFF',
    marginBottom: 10,
  },
  slideButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  slideButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 25,
    marginHorizontal: 20,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 25,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  categoriesList: {
    paddingHorizontal: 15,
    marginBottom: 25,
  },
  categoryItem: {
    backgroundColor: '#F0F4FF',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    width: 95,
    height: 95,
    elevation: 4,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  categoryText: {
    fontSize: 13,
    marginTop: 8,
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
  },
  featuredList: {
    paddingHorizontal: 15,
    marginBottom: 30,
  },
  featuredCard: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    marginHorizontal: 10,
    width: screenWidth * 0.78,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: screenWidth * 0.45,
  },
  featuredTextContainer: {
    padding: 18,
  },
  featuredTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  featuredDescription: {
    fontSize: 14,
    color: '#6B6B6B',
    marginBottom: 15,
  },
  featuredButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  featuredButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  partnerLinkContainer: {
    marginHorizontal: 20,
    marginBottom: 30,
  },

  // 🔵 Loading Screen
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
});
