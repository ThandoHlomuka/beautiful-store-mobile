import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, ShoppingCart } from 'lucide-react-native';
import { api, Product } from '../../services/api';
import { useCart } from '../../context/CartContext';

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { addItem } = useCart();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProduct = async () => {
            try {
                if (id) {
                    const data = await api.getProduct(id);
                    setProduct(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        loadProduct();
    }, [id]);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#7c5cff" />
            </View>
        );
    }

    if (!product) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Product not found.</Text>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
                    <ChevronLeft color="#f0f0f5" size={24} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.imageContainer}>
                    {product.imageBase64 ? (
                        <Image source={{ uri: product.imageBase64 }} style={styles.image} />
                    ) : (
                        <View style={styles.placeholder} />
                    )}
                </View>

                <View style={styles.details}>
                    <Text style={styles.title}>{product.title}</Text>
                    <Text style={styles.price}>${product.price.toFixed(2)}</Text>
                    <Text style={styles.description}>{product.description}</Text>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.buyButton} onPress={() => addItem(product)}>
                    <ShoppingCart color="#fff" size={20} />
                    <Text style={styles.buyButtonText}>Add to Cart</Text>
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
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 12,
        flexDirection: 'row',
        zIndex: 10,
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.06)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingBottom: 100,
    },
    imageContainer: {
        width: '100%',
        aspectRatio: 1,
        backgroundColor: '#0e0e16',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholder: {
        flex: 1,
    },
    details: {
        padding: 24,
    },
    title: {
        color: '#f0f0f5',
        fontSize: 26,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    price: {
        color: '#7c5cff',
        fontSize: 22,
        fontWeight: '700',
        marginTop: 8,
    },
    description: {
        color: '#a0a0b8',
        fontSize: 16,
        lineHeight: 24,
        marginTop: 16,
    },
    errorText: {
        color: '#f0f0f5',
        fontSize: 18,
    },
    backText: {
        color: '#7c5cff',
        marginTop: 12,
        fontSize: 16,
        fontWeight: '600',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingTop: 16,
        backgroundColor: '#0a0a0f',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.06)',
    },
    buyButton: {
        backgroundColor: '#7c5cff',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
        borderRadius: 16,
        gap: 12,
    },
    buyButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    }
});
