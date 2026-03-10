import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { Trash2, Plus, Minus } from 'lucide-react-native';
import { useCart } from '../../context/CartContext';
import { api } from '../../services/api';

export default function CartScreen() {
    const { items, removeItem, updateQuantity, clearCart } = useCart();

    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleCheckout = async () => {
        if (items.length === 0) return;
        try {
            const orderItems = items.map(item => ({ productId: item.id, quantity: item.quantity }));
            await api.createOrder(orderItems);
            alert('Order placed successfully!');
            clearCart();
        } catch (error) {
            console.error(error);
            alert('Failed to place order.');
        }
    };

    if (items.length === 0) {
        return (
            <View style={styles.center}>
                <Text style={styles.emptyTitle}>Your cart is empty</Text>
                <Text style={styles.emptySubtitle}>Start adding some beautiful items!</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.cartItem}>
                        <View style={styles.imageContainer}>
                            {item.imageBase64 ? (
                                <Image source={{ uri: item.imageBase64 }} style={styles.image} />
                            ) : (
                                <View style={styles.placeholder} />
                            )}
                        </View>
                        <View style={styles.info}>
                            <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
                            <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>

                            <View style={styles.quantityContainer}>
                                <TouchableOpacity
                                    style={styles.qtyButton}
                                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                                >
                                    <Minus color="#f0f0f5" size={16} />
                                </TouchableOpacity>
                                <Text style={styles.qtyText}>{item.quantity}</Text>
                                <TouchableOpacity
                                    style={styles.qtyButton}
                                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                    <Plus color="#f0f0f5" size={16} />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.removeButton}>
                            <Trash2 color="#ef4444" size={20} />
                        </TouchableOpacity>
                    </View>
                )}
                contentContainerStyle={styles.list}
            />

            <View style={styles.footer}>
                <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalValue}>${totalPrice.toFixed(2)}</Text>
                </View>
                <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
                    <Text style={styles.checkoutText}>Checkout</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a0f',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0a0a0f',
        padding: 40,
    },
    emptyTitle: {
        color: '#f0f0f5',
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 8,
    },
    emptySubtitle: {
        color: '#a0a0b8',
        fontSize: 16,
        textAlign: 'center',
    },
    list: {
        padding: 20,
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: '#1a1a26',
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.06)',
    },
    imageContainer: {
        width: 70,
        height: 70,
        borderRadius: 8,
        backgroundColor: '#0e0e16',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholder: {
        flex: 1,
    },
    info: {
        flex: 1,
        marginLeft: 16,
    },
    itemTitle: {
        color: '#f0f0f5',
        fontSize: 16,
        fontWeight: '600',
    },
    itemPrice: {
        color: '#7c5cff',
        fontSize: 14,
        fontWeight: '700',
        marginTop: 2,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 12,
    },
    qtyButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#2a2a36',
        justifyContent: 'center',
        alignItems: 'center',
    },
    qtyText: {
        color: '#f0f0f5',
        fontSize: 14,
        fontWeight: '600',
    },
    removeButton: {
        padding: 8,
    },
    footer: {
        padding: 24,
        backgroundColor: '#0e0e16',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.06)',
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    totalLabel: {
        color: '#a0a0b8',
        fontSize: 16,
    },
    totalValue: {
        color: '#f0f0f5',
        fontSize: 24,
        fontWeight: '800',
    },
    checkoutButton: {
        backgroundColor: '#7c5cff',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    checkoutText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    }
});
