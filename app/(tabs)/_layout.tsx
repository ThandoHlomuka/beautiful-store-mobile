import { Tabs } from 'expo-router';
import { Home, ShoppingCart } from 'lucide-react-native';

export default function TabsLayout() {
    return (
        <Tabs screenOptions={{
            tabBarStyle: { backgroundColor: '#0e0e16', borderTopColor: 'rgba(255,255,255,0.06)' },
            tabBarActiveTintColor: '#7c5cff',
            tabBarInactiveTintColor: '#a0a0b8',
            headerStyle: { backgroundColor: '#0a0a0f' },
            headerTintColor: '#f0f0f5',
        }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Shop',
                    tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
                }}
            />
            <Tabs.Screen
                name="cart"
                options={{
                    title: 'Cart',
                    tabBarIcon: ({ color, size }) => <ShoppingCart color={color} size={size} />,
                }}
            />
        </Tabs>
    );
}
