import { createDrawerNavigator, DrawerScreenProps } from "@react-navigation/drawer";

import { Home } from "@/app/Home";
import { Produto } from "@/app/Produto";
import { MaterialIcons } from "@expo/vector-icons";

export type RotasDisponiveis = {
    home: undefined
    produto: undefined | { id: string }
}

export type DrawerRoutesProps<RotaAtual extends keyof RotasDisponiveis> = DrawerScreenProps<RotasDisponiveis, RotaAtual>

const Drawer = createDrawerNavigator<RotasDisponiveis>()

export function DrawerRoutes() {
    return (
        <Drawer.Navigator screenOptions={{
            headerShown: false,
            drawerActiveTintColor: "#6d2626",
            drawerInactiveTintColor: "#888",
            drawerActiveBackgroundColor: "#f0e1e1",
        }}>
            <Drawer.Screen name="home" component={Home} options={{ drawerIcon: ({ color }) => <MaterialIcons name="home" size={24} color={color} /> }} />
            <Drawer.Screen name="produto" component={Produto} options={{ drawerIcon: ({ color }) => <MaterialIcons name="shopping-cart" size={24} color={color} /> }} />
        </Drawer.Navigator>
    )
}