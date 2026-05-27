import { createBottomTabNavigator, BottomTabScreenProps } from "@react-navigation/bottom-tabs";

import { Home } from "@/app/Home";
import { Produto } from "@/app/Produto";
import { MaterialIcons } from "@expo/vector-icons";

export type RotasDisponiveis = {
    home: undefined
    produto: undefined | { id: string }
}

export type BottomTabRoutesProps<RotaAtual extends keyof RotasDisponiveis> = BottomTabScreenProps<RotasDisponiveis, RotaAtual>

const Tab = createBottomTabNavigator<RotasDisponiveis>()

export function BottomTabRoutes() {
    return (
        <Tab.Navigator screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: "#6d2626",
            tabBarInactiveTintColor: "#888",
            tabBarActiveBackgroundColor: "#f0e1e1",
        }}>
            <Tab.Screen name="home" component={Home} options={{ tabBarIcon: ({color}) => <MaterialIcons name="home" size={24} color={color} /> }} />
            <Tab.Screen name="produto" component={Produto} options={{ tabBarIcon: ({color}) => <MaterialIcons name="shopping-cart" size={24} color={color} /> }} />
        </Tab.Navigator>
    )
}