import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CartScreen({ navigation }: any) {
  // Quản lý danh sách giỏ hàng bằng State
  const [items, setItems] = useState([
    { id: '1', name: 'Orange Juice', brand: "Lauren's", price: 149, qty: 1, img: require('../assets/nuoccam.png') },
    { id: '2', name: 'Skimmed Milk', brand: "Baskin's", price: 129, qty: 1, img: require('../assets/acsset2.png') },
    { id: '3', name: 'Aloe Vera Lotion', brand: "Marley's", price: 1249, qty: 1, img: require('../assets/acsset3.png') },
  ]);

  const changeQty = (id: string, delta: number) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const total = items.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="#5A67D8" />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Your Cart 👍</Text>

      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.img} style={styles.cardImg} resizeMode="contain" />
            <View style={styles.cardInfo}>
              <Text style={styles.cardBrand}>{item.brand}</Text>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardPrice}>₹ {item.price}</Text>
            </View>
            <View style={styles.qtyBox}>
              <TouchableOpacity onPress={() => changeQty(item.id, -1)}>
                <Text style={styles.qtySymbol}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNum}>{item.qty}</Text>
              <TouchableOpacity onPress={() => changeQty(item.id, 1)}>
                <Text style={[styles.qtySymbol, { color: '#F6AD55' }]}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₹ {total}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn}>
          <Text style={styles.checkoutText}>Proceed to checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 20 },
  header: { marginTop: 10 },
  backBtn: { width: 40, height: 40, backgroundColor: '#F7FAFC', borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', marginVertical: 20 },
  card: { flexDirection: 'row', backgroundColor: '#F7FAFC', borderRadius: 20, padding: 15, marginBottom: 15, alignItems: 'center' },
  cardImg: { width: 60, height: 60 },
  cardInfo: { flex: 1, marginLeft: 15 },
  cardBrand: { color: '#A0AEC0', fontSize: 12 },
  cardName: { fontSize: 16, fontWeight: 'bold' },
  cardPrice: { color: '#F6AD55', fontWeight: 'bold', marginTop: 5 },
  qtyBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 10, padding: 5 },
  qtySymbol: { paddingHorizontal: 10, fontSize: 18, color: '#CBD5E0' },
  qtyNum: { fontWeight: 'bold', fontSize: 16 },
  footer: { paddingBottom: 160 }, // Chừa chỗ cho Tab Bar cao của bạn
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  totalLabel: { fontSize: 18, fontWeight: 'bold' },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: '#F6AD55' },
  checkoutBtn: { backgroundColor: '#F6AD55', padding: 18, borderRadius: 15, alignItems: 'center' },
  checkoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});