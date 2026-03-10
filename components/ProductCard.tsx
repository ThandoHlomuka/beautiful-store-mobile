import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { Product } from '../services/api';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
    const router = useRouter();
    const { addItem } = useCart();

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/product/${product.id}`)}
        >
            <View style={styles.imageContainer}>
                {product.imageBase64 ? (
                    <Image source={{ uri: product.imageBase64 }} style={styles.image} />
                ) : (
                    <View style={styles.placeholder}><Text style={styles.placeholderText}>No Img</Text></View>
                )}
            </View>
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
                <Text style={styles.price}>${product.price.toFixed(2)}</Text>
                <TouchableOpacity style={styles.addButton} onPress={() => addItem(product)}>
                    <Plus color="#fff" size={16} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1a1a26',
        borderRadius: 16,
        padding: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.06)',
    },
    imageContainer: {
        width: '100%',
        aspectRatio: 1,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#0e0e16',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholder: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        color: '#6a6a80',
        fontSize: 12,
    },
    content: {
        marginTop: 12,
        position: 'relative',
    },
    title: {
        color: '#f0f0f5',
        fontSize: 16,
        fontWeight: '600',
        marginRight: 40,
    },
    price: {
        color: '#7c5cff',
        fontSize: 14,
        fontWeight: '700',
        marginTop: 4,
    },
    addButton: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        backgroundColor: '#7c5cff',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    }
});
