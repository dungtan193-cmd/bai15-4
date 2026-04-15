import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function ScanScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      {/* Nút Back về Home */}
      <SafeAreaView style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Home')}>
          <View style={styles.backIconBox}>
            <Ionicons name="chevron-back" size={24} color="#5A67D8" />
          </View>
        </TouchableOpacity>
      </SafeAreaView>

      {/* Khu vực ảnh quét */}
      <View style={styles.scanArea}>
        <Image 
          source={require('../assets/nuoccam.png')} // Thay bằng ảnh nước cam của bạn
          style={styles.bgImage} 
        />
        <View style={styles.scanFrame}>
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />
        </View>
      </View>

      {/* Panel thông tin sản phẩm */}
      <View style={styles.bottomPanel}>
        <View style={styles.productCard}>
          <View style={styles.productLeft}>
            <Image source={require('../assets/nuoccam.png')} style={styles.thumb} />
            <View>
              <Text style={styles.brand}>Lauren's</Text>
              <Text style={styles.productName}>Orange Juice</Text>
            </View>
          </View>
          
          {/* NÚT DẤU CỘNG CHUYỂN SANG CART */}
          <TouchableOpacity 
            style={styles.addButton} 
            onPress={() => navigation.navigate('Cart')}
          >
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { position: 'absolute', top: 40, left: 20, zIndex: 10 },
  backButton: { backgroundColor: '#fff', padding: 8, borderRadius: 12 },
  backIconBox: { width: 30, height: 30, justifyContent: 'center', alignItems: 'center' },
  scanArea: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  bgImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  scanFrame: { width: width * 0.7, height: width * 0.7, position: 'relative' },
  corner: { position: 'absolute', width: 40, height: 40, borderColor: '#fff', borderWidth: 4, borderRadius: 10 },
  topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
  topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
  bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
  bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
  bottomPanel: { position: 'absolute', bottom: 150, left: 20, right: 20 },
  productCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 20, padding: 15, alignItems: 'center', justifyContent: 'space-between' },
  productLeft: { flexDirection: 'row', alignItems: 'center' },
  thumb: { width: 50, height: 50, marginRight: 10 },
  brand: { color: '#A0AEC0', fontSize: 12 },
  productName: { fontSize: 16, fontWeight: 'bold' },
  addButton: { backgroundColor: '#5A67D8', width: 45, height: 45, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  addButtonText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
});