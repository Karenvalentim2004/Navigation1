import { View } from "react-native";

import ButtonIcon from "@/components/ButtonIcon";
import Header from "@/components/Header";
import Title from "@/components/Title";

import { useNavigation } from "@react-navigation/native";


export function Produto() {
    const navigation = useNavigation()
    return (
        <View style={{ flex: 1, padding: 32, paddingTop: 64 }
        }>
            <Header>
                <Title>Produto</Title>
                <ButtonIcon nomeIcon="arrow-circle-left" onPress={() => navigation.goBack()} />
            </Header>
        </View>
    )
}