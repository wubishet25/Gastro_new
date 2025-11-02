import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Alert,
  StatusBar,
  Platform,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const App = () => {
  const [view, setView] = useState('waiter');
  const [orders, setOrders] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('drinks');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentOrder, setCurrentOrder] = useState({
    tableNumber: '',
    items: [],
    timestamp: null,
    id: null,
  });
  
  const scrollViewRef = useRef(null);
  const isLoadingRef = useRef(false);

  const menuItems = {
    drinks: [
      { id: 'd1', name: 'Beer', price: 5.0, category: 'bar' },
      { id: 'd2', name: 'Wine (Red)', price: 7.0, category: 'bar' },
      { id: 'd3', name: 'Wine (White)', price: 7.0, category: 'bar' },
      { id: 'd4', name: 'Mojito', price: 8.0, category: 'bar' },
      { id: 'd5', name: 'Margarita', price: 9.0, category: 'bar' },
      { id: 'd6', name: 'Whiskey', price: 10.0, category: 'bar' },
      { id: 'd7', name: 'Vodka Tonic', price: 8.0, category: 'bar' },
      { id: 'd8', name: 'Gin & Tonic', price: 8.0, category: 'bar' },
      { id: 'd9', name: 'Soft Drink (Coke)', price: 3.0, category: 'bar' },
      { id: 'd10', name: 'Soft Drink (Sprite)', price: 3.0, category: 'bar' },
      { id: 'd11', name: 'Orange Juice', price: 4.0, category: 'bar' },
      { id: 'd12', name: 'Lemonade', price: 3.5, category: 'bar' },
      { id: 'd13', name: 'Coffee (Espresso)', price: 3.5, category: 'bar' },
      { id: 'd14', name: 'Coffee (Cappuccino)', price: 4.0, category: 'bar' },
      { id: 'd15', name: 'Coffee (Latte)', price: 4.5, category: 'bar' },
      { id: 'd16', name: 'Tea (Black)', price: 2.5, category: 'bar' },
      { id: 'd17', name: 'Tea (Green)', price: 2.5, category: 'bar' },
      { id: 'd18', name: 'Iced Tea', price: 3.5, category: 'bar' },
    ],
    appetizers: [
      { id: 'a1', name: 'Caesar Salad', price: 12.0, category: 'kitchen' },
      { id: 'a2', name: 'Greek Salad', price: 11.0, category: 'kitchen' },
      { id: 'a3', name: 'Bruschetta', price: 9.0, category: 'kitchen' },
      { id: 'a4', name: 'Garlic Bread', price: 6.0, category: 'kitchen' },
      { id: 'a5', name: 'Chicken Wings', price: 13.0, category: 'kitchen' },
      { id: 'a6', name: 'Mozzarella Sticks', price: 10.0, category: 'kitchen' },
      { id: 'a7', name: 'Spring Rolls', price: 8.0, category: 'kitchen' },
      { id: 'a8', name: 'Soup of the Day', price: 8.0, category: 'kitchen' },
      { id: 'a9', name: 'Onion Rings', price: 7.0, category: 'kitchen' },
      { id: 'a10', name: 'Nachos', price: 11.0, category: 'kitchen' },
    ],
    mainMeal: [
      { id: 'm1', name: 'Grilled Chicken', price: 18.0, category: 'kitchen' },
      { id: 'm2', name: 'Pasta Carbonara', price: 15.0, category: 'kitchen' },
      { id: 'm3', name: 'Pasta Bolognese', price: 15.0, category: 'kitchen' },
      { id: 'm4', name: 'Fettuccine Alfredo', price: 16.0, category: 'kitchen' },
      { id: 'm5', name: 'Steak (Ribeye)', price: 28.0, category: 'kitchen' },
      { id: 'm6', name: 'Steak (Sirloin)', price: 25.0, category: 'kitchen' },
      { id: 'm7', name: 'Fish & Chips', price: 16.0, category: 'kitchen' },
      { id: 'm8', name: 'Grilled Salmon', price: 22.0, category: 'kitchen' },
      { id: 'm9', name: 'Burger (Classic)', price: 14.0, category: 'kitchen' },
      { id: 'm10', name: 'Burger (Cheese)', price: 15.0, category: 'kitchen' },
      { id: 'm11', name: 'Pizza Margherita', price: 13.0, category: 'kitchen' },
      { id: 'm12', name: 'Pizza Pepperoni', price: 15.0, category: 'kitchen' },
      { id: 'm13', name: 'Pizza Hawaiian', price: 14.0, category: 'kitchen' },
      { id: 'm14', name: 'Lasagna', price: 17.0, category: 'kitchen' },
      { id: 'm15', name: 'BBQ Ribs', price: 24.0, category: 'kitchen' },
      { id: 'm16', name: 'Chicken Parmesan', price: 19.0, category: 'kitchen' },
    ],
    desserts: [
      { id: 'ds1', name: 'Tiramisu', price: 8.0, category: 'kitchen' },
      { id: 'ds2', name: 'Cheesecake', price: 7.0, category: 'kitchen' },
      { id: 'ds3', name: 'Chocolate Cake', price: 7.5, category: 'kitchen' },
      { id: 'ds4', name: 'Ice Cream (Vanilla)', price: 5.0, category: 'kitchen' },
      { id: 'ds5', name: 'Ice Cream (Chocolate)', price: 5.0, category: 'kitchen' },
      { id: 'ds6', name: 'Ice Cream (Strawberry)', price: 5.0, category: 'kitchen' },
      { id: 'ds7', name: 'Apple Pie', price: 6.5, category: 'kitchen' },
      { id: 'ds8', name: 'Brownie', price: 6.0, category: 'kitchen' },
      { id: 'ds9', name: 'Creme Brulee', price: 8.5, category: 'kitchen' },
      { id: 'ds10', name: 'Panna Cotta', price: 7.5, category: 'kitchen' },
    ],
  };

  useEffect(() => {
    loadOrders();
    const interval = setInterval(() => {
      if (!isLoadingRef.current) {
        loadOrders();
      }
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const loadOrders = async () => {
    if (isLoadingRef.current) return;
    
    try {
      isLoadingRef.current = true;
      const ordersJson = await AsyncStorage.getItem('restaurant-orders');
      if (ordersJson) {
        setOrders(JSON.parse(ordersJson));
      }
    } catch (error) {
      console.log('Error loading orders:', error);
    } finally {
      isLoadingRef.current = false;
    }
  };

  const saveOrders = async (updatedOrders) => {
    try {
      await AsyncStorage.setItem('restaurant-orders', JSON.stringify(updatedOrders));
      setOrders(updatedOrders);
    } catch (error) {
      console.error('Error saving orders:', error);
    }
  };

  const addItemToOrder = (item) => {
    if (!currentOrder.tableNumber) {
      Alert.alert('Table Not Selected', 'Please select a table number before adding items!');
      return;
    }

    const existingItemIndex = currentOrder.items.findIndex((i) => i.id === item.id);

    if (existingItemIndex >= 0) {
      const updatedItems = [...currentOrder.items];
      updatedItems[existingItemIndex].quantity += 1;
      setCurrentOrder({ ...currentOrder, items: updatedItems });
    } else {
      setCurrentOrder({
        ...currentOrder,
        items: [...currentOrder.items, { ...item, quantity: 1 }],
      });
    }
  };

  const updateQuantity = (itemId, change) => {
    const updatedItems = currentOrder.items
      .map((item) => {
        if (item.id === itemId) {
          const newQuantity = item.quantity + change;
          return { ...item, quantity: Math.max(0, newQuantity) };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    setCurrentOrder({ ...currentOrder, items: updatedItems });
  };

  const removeItem = (itemId) => {
    setCurrentOrder({
      ...currentOrder,
      items: currentOrder.items.filter((item) => item.id !== itemId),
    });
  };

  const submitOrder = async () => {
    if (!currentOrder.tableNumber) {
      Alert.alert('Error', 'Please select a table number!');
      return;
    }
    
    if (currentOrder.items.length === 0) {
      Alert.alert('Error', 'Please add at least one item to the order!');
      return;
    }

    const newOrder = {
      ...currentOrder,
      id: Date.now(),
      timestamp: new Date().toISOString(),
      status: {
        kitchen: 'pending',
        bar: 'pending',
      },
    };

    const updatedOrders = [...orders, newOrder];
    await saveOrders(updatedOrders);

    setCurrentOrder({ tableNumber: '', items: [], timestamp: null, id: null });
    Alert.alert('Success', 'Order submitted successfully!');
  };

  // FIX: Update the selectedOrder state to instantly update the modal
  const updateOrderStatus = async (orderId, station, status) => {
    let updatedOrder = null;

    const updatedOrders = orders.map((order) => {
      if (order.id === orderId) {
        updatedOrder = {
          ...order,
          status: { ...order.status, [station]: status },
        };
        return updatedOrder;
      }
      return order;
    });

    await saveOrders(updatedOrders);

    // FIX: Update selectedOrder state to re-render the modal instantly
    if (updatedOrder) {
        setSelectedOrder(updatedOrder);
    }
  };

  const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  };

  const getStationOrders = (station) => {
    return orders
      .filter((order) => order.items.some((item) => item.category === station))
      .map((order) => ({
        ...order,
        // Only include items relevant to the current station (kitchen or bar)
        items: order.items.filter((item) => item.category === station),
      }));
  };

  const openOrderDetails = (order) => {
    setSelectedOrder(order);
    setModalVisible(true);
  };

  const NavigationBar = () => (
    <View style={styles.navBar}>
      <TouchableOpacity
        style={[styles.navButton, view === 'waiter' && styles.navButtonActive]}
        onPress={() => setView('waiter')}
      >
        <Text style={[styles.navText, view === 'waiter' && styles.navTextActive]}>
          👤 Waiter
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.navButton, view === 'kitchen' && styles.navButtonActive]}
        onPress={() => setView('kitchen')}
      >
        <Text style={[styles.navText, view === 'kitchen' && styles.navTextActive]}>
          👨‍🍳 Kitchen
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.navButton, view === 'bar' && styles.navButtonActive]}
        onPress={() => setView('bar')}
      >
        <Text style={[styles.navText, view === 'bar' && styles.navTextActive]}>
          🍹 Bar
        </Text>
      </TouchableOpacity>
    </View>
  );

  const CategoryTabs = () => (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      style={styles.categoryContainer}
    >
      <TouchableOpacity
        style={[styles.categoryTab, selectedCategory === 'drinks' && styles.categoryTabActive]}
        onPress={() => setSelectedCategory('drinks')}
      >
        <Text style={[styles.categoryText, selectedCategory === 'drinks' && styles.categoryTextActive]}>
          🍹 Drinks
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.categoryTab, selectedCategory === 'appetizers' && styles.categoryTabActive]}
        onPress={() => setSelectedCategory('appetizers')}
      >
        <Text style={[styles.categoryText, selectedCategory === 'appetizers' && styles.categoryTextActive]}>
          🥗 Appetizers
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.categoryTab, selectedCategory === 'mainMeal' && styles.categoryTabActive]}
        onPress={() => setSelectedCategory('mainMeal')}
      >
        <Text style={[styles.categoryText, selectedCategory === 'mainMeal' && styles.categoryTextActive]}>
          🍽️ Main Meal
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.categoryTab, selectedCategory === 'desserts' && styles.categoryTabActive]}
        onPress={() => setSelectedCategory('desserts')}
      >
        <Text style={[styles.categoryText, selectedCategory === 'desserts' && styles.categoryTextActive]}>
          🍰 Desserts
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );

  const OrderDetailsModal = () => {
    if (!selectedOrder) return null;

    // Use the current view to determine which status (kitchen or bar) to display/update
    const station = view === 'kitchen' ? 'kitchen' : view === 'bar' ? 'bar' : 'kitchen'; 
    // ^ Assuming Waiter view doesn't use the modal for status change

    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Order Details</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Table:</Text>
                <Text style={styles.modalValue}>{selectedOrder.tableNumber}</Text>
              </View>

              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Time:</Text>
                <Text style={styles.modalValue}>
                  {new Date(selectedOrder.timestamp).toLocaleTimeString()}
                </Text>
              </View>

              <View style={styles.modalInfoRow}>
                <Text style={styles.modalLabel}>Status:</Text>
                <Text style={[styles.modalValue, styles.statusBadge, 
                  selectedOrder.status[station] === 'pending' && styles.statusPending,
                  selectedOrder.status[station] === 'preparing' && styles.statusPreparing,
                  selectedOrder.status[station] === 'completed' && styles.statusCompleted
                ]}>
                  {selectedOrder.status[station].toUpperCase()}
                </Text>
              </View>

              <Text style={styles.modalSectionTitle}>Items:</Text>
              <ScrollView style={styles.modalItemsList}>
                {selectedOrder.items.map((item) => (
                  <View key={item.id} style={styles.modalItemRow}>
                    <Text style={styles.modalItemName}>{item.name}</Text>
                    <Text style={styles.modalItemQuantity}>x{item.quantity}</Text>
                    {/* Display the price for items relevant to the station, if items are filtered in getStationOrders for StationView, this is correct. */}
                    <Text style={styles.modalItemPrice}>€{(item.price * item.quantity).toFixed(2)}</Text>
                  </View>
                ))}
              </ScrollView>

              <View style={styles.modalTotal}>
                <Text style={styles.modalTotalLabel}>Total:</Text>
                <Text style={styles.modalTotalValue}>€{calculateTotal(selectedOrder.items)}</Text>
              </View>
            </View>

            <View style={styles.modalActions}>
              {selectedOrder.status[station] === 'pending' && (
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalStartButton]}
                  onPress={() => {
                    updateOrderStatus(selectedOrder.id, station, 'preparing');
                    // DO NOT close modal here, let the status update and user close
                    // setModalVisible(false);
                  }}
                >
                  <Text style={styles.modalButtonText}>⏱️ Start Preparing</Text>
                </TouchableOpacity>
              )}
              {selectedOrder.status[station] === 'preparing' && (
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalCompleteButton]}
                  onPress={() => {
                    updateOrderStatus(selectedOrder.id, station, 'completed');
                    // Close the modal upon completion
                    setModalVisible(false);
                  }}
                >
                  <Text style={styles.modalButtonText}>✓ Mark Complete</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  const WaiterView = () => (
    <ScrollView 
      ref={scrollViewRef}
      style={styles.container}
      nestedScrollEnabled={true}
    >
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 Table Number</Text>
        <TextInput
          style={[styles.input, !currentOrder.tableNumber && styles.inputWarning]}
          value={currentOrder.tableNumber}
          onChangeText={(text) => setCurrentOrder({ ...currentOrder, tableNumber: text.replace(/[^0-9]/g, '') })} // Clean up input
          placeholder="Enter table number (Required)"
          keyboardType="numeric"
          maxLength={3} // Limit table number length
        />
        {!currentOrder.tableNumber && (
          <Text style={styles.warningText}>⚠️ Please select a table number first!</Text>
        )}
      </View>

      <CategoryTabs />

      <View style={styles.section}>
        {menuItems[selectedCategory].map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => addItemToOrder(item)}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemContent}>
              <Text style={styles.menuItemName}>{item.name}</Text>
              <Text style={styles.menuItemPrice}>€{item.price.toFixed(2)}</Text>
            </View>
            <View style={styles.addButton}>
              <Text style={styles.addButtonText}>+</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {currentOrder.items.length > 0 && (
        <View style={styles.currentOrder}>
          <Text style={styles.currentOrderTitle}>🛒 Current Order - Table {currentOrder.tableNumber}</Text>
          {currentOrder.items.map((item) => (
            <View key={item.id} style={styles.orderItem}>
              <View style={styles.orderItemHeader}>
                <Text style={styles.orderItemName}>{item.name}</Text>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => removeItem(item.id)}
                >
                  <Text style={styles.deleteButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.quantityControls}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(item.id, -1)}
                >
                  <Text style={styles.quantityButtonText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(item.id, 1)}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
                <Text style={styles.orderItemPrice}>
                  €{(item.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalText}>Total: €{calculateTotal(currentOrder.items)}</Text>
            <TouchableOpacity style={styles.submitButton} onPress={submitOrder}>
              <Text style={styles.submitButtonText}>📤 Submit Order</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );

  const StationView = ({ station }) => {
    // Separate orders by status for better visualization
    const stationOrders = getStationOrders(station);
    const pendingOrders = stationOrders.filter(o => o.status[station] === 'pending');
    const preparingOrders = stationOrders.filter(o => o.status[station] === 'preparing');
    const completedOrders = stationOrders.filter(o => o.status[station] === 'completed');
    
    const stationName = station.charAt(0).toUpperCase() + station.slice(1);

    const renderOrderCards = (ordersToRender) => (
      ordersToRender.map((order) => (
        <TouchableOpacity
          key={order.id}
          style={styles.orderCard}
          onPress={() => openOrderDetails(order)}
          activeOpacity={0.7}
        >
          <View style={styles.orderCardHeader}>
            <View>
              <Text style={styles.tableNumber}>🪑 Table {order.tableNumber}</Text>
              <Text style={styles.orderTime}>
                🕒 {new Date(order.timestamp).toLocaleTimeString()}
              </Text>
            </View>
            <View style={[
              styles.statusBadge,
              order.status[station] === 'pending' && styles.statusPending,
              order.status[station] === 'preparing' && styles.statusPreparing,
              order.status[station] === 'completed' && styles.statusCompleted
            ]}>
              <Text style={styles.statusBadgeText}>
                {order.status[station] === 'pending' && '⏳ Pending'}
                {order.status[station] === 'preparing' && '👨‍🍳 Preparing'}
                {order.status[station] === 'completed' && '✓ Done'}
              </Text>
            </View>
          </View>

          <View style={styles.orderPreview}>
            <Text style={styles.orderPreviewText}>
              {order.items.slice(0, 2).map(item => `${item.name} x${item.quantity}`).join(', ')}
              {order.items.length > 2 && ` +${order.items.length - 2} more`}
            </Text>
            <Text style={styles.tapToView}>Tap to view details →</Text>
          </View>
        </TouchableOpacity>
      ))
    );

    return (
      <ScrollView style={styles.container}>
        <Text style={styles.pageTitle}>{stationName} Station</Text>

        <Text style={[styles.sectionTitle, {color: '#ffa726'}]}>⏳ Pending Orders ({pendingOrders.length})</Text>
        {pendingOrders.length === 0 ? (
           <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No new orders to prepare.</Text>
          </View>
        ) : (
          renderOrderCards(pendingOrders)
        )}
        
        <Text style={[styles.sectionTitle, {color: '#42a5f5', marginTop: 20}]}>👨‍🍳 Preparing Orders ({preparingOrders.length})</Text>
        {preparingOrders.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>Nothing is currently being prepared.</Text>
          </View>
        ) : (
          renderOrderCards(preparingOrders)
        )}
        
        <Text style={[styles.sectionTitle, {color: '#66bb6a', marginTop: 20}]}>✅ Completed Orders ({completedOrders.length})</Text>
        {completedOrders.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No completed orders yet.</Text>
          </View>
        ) : (
          renderOrderCards(completedOrders)
        )}

        <OrderDetailsModal />
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <NavigationBar />
      {view === 'waiter' && <WaiterView />}
      {view === 'kitchen' && <StationView station="kitchen" />}
      {view === 'bar' && <StationView station="bar" />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f0f1e',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: '#1a1a2e',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#16213e',
    marginTop: 5,
  },
  navButton: {
    flex: 1,
    paddingVertical: 14,
    marginHorizontal: 5,
    backgroundColor: '#16213e',
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  navButtonActive: {
    backgroundColor: '#0f3460',
    borderWidth: 2,
    borderColor: '#e94560',
  },
  navText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#a0a0a0',
  },
  navTextActive: {
    color: '#fff',
  },
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#0f0f1e',
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#fff',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#fff',
  },
  input: {
    backgroundColor: '#1a1a2e',
    borderWidth: 2,
    borderColor: '#16213e',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#fff',
  },
  inputWarning: {
    borderColor: '#e94560',
    borderWidth: 2,
  },
  warningText: {
    color: '#e94560',
    fontSize: 13,
    marginTop: 6,
    fontWeight: '600',
  },
  categoryContainer: {
    marginBottom: 20,
    maxHeight: 55,
  },
  categoryTab: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginRight: 10,
    backgroundColor: '#1a1a2e',
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#16213e',
  },
  categoryTabActive: {
    backgroundColor: '#0f3460',
    borderColor: '#e94560',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#a0a0a0',
  },
  categoryTextActive: {
    color: '#fff',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    padding: 16,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#16213e',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  menuItemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e94560',
  },
  addButton: {
    backgroundColor: '#e94560',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  currentOrder: {
    backgroundColor: '#1a1a2e',
    padding: 18,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#e94560',
  },
  currentOrderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#fff',
  },
  orderItem: {
    backgroundColor: '#0f0f1e',
    padding: 14,
    marginBottom: 10,
    borderRadius: 10,
  },
  orderItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  orderItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    backgroundColor: '#16213e',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  quantityText: {
    marginHorizontal: 20,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    minWidth: 30,
    textAlign: 'center',
  },
  orderItemPrice: {
    flex: 1,
    textAlign: 'right',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e94560',
  },
  deleteButton: {
    backgroundColor: '#e94560',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 2,
    borderTopColor: '#16213e',
  },
  totalText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  submitButton: {
    backgroundColor: '#e94560',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    elevation: 3,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  orderCard: {
    backgroundColor: '#1a1a2e',
    padding: 18,
    marginBottom: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#16213e',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  tableNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  orderTime: {
    fontSize: 13,
    color: '#a0a0a0',
  },
  orderPreview: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#16213e',
  },
  orderPreviewText: {
    fontSize: 14,
    color: '#a0a0a0',
    marginBottom: 6,
  },
  tapToView: {
    fontSize: 13,
    color: '#e94560',
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    minWidth: 90,
    alignItems: 'center',
  },
  statusPending: {
    backgroundColor: '#ffa726',
  },
  statusPreparing: {
    backgroundColor: '#42a5f5',
  },
  statusCompleted: {
    backgroundColor: '#66bb6a',
  },
  statusBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    marginBottom: 20,
    backgroundColor: '#1a1a2e',
    borderRadius: 10,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#a0a0a0',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
    borderWidth: 2,
    borderColor: '#e94560',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#16213e',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  closeButton: {
    fontSize: 28,
    color: '#e94560',
    fontWeight: 'bold',
  },
  modalBody: {
    marginBottom: 20,
  },
  modalInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingVertical: 8,
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#a0a0a0',
  },
  modalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  modalSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 15,
    marginBottom: 10,
  },
  modalItemsList: {
    maxHeight: 200,
  },
  modalItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#0f0f1e',
    padding: 12,
    marginBottom: 8,
    borderRadius: 10,
  },
  modalItemName: {
    fontSize: 15,
    color: '#fff',
    flex: 1,
  },
  modalItemQuantity: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#a0a0a0',
    marginHorizontal: 15,
  },
  modalItemPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#e94560',
  },
  modalTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 15,
    marginTop: 15,
    borderTopWidth: 2,
    borderTopColor: '#16213e',
  },
  modalTotalLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  modalTotalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e94560',
  },
  modalActions: {
    gap: 10,
  },
  modalButton: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  modalStartButton: {
    backgroundColor: '#42a5f5',
  },
  modalCompleteButton: {
    backgroundColor: '#66bb6a',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default App;