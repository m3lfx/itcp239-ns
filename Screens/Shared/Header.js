import React from "react"
import { StyleSheet, Image, SafeAreaView, View } from "react-native"
import { SafeAreaProvider } from 'react-native-safe-area-context';
const Header = () => {
    return (
        <View style={styles.header}>
            {/* // <SafeAreaProvider style={styles.header}> */}

            <Image
                source={require("../../assets/Logo.png")}
                resizeMode="contain"
                style={{ height: 50 }}
            />

            {/* </SafeAreaProvider> */}
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        width: "100%",
        flexDirection: 'row',
        alignContent: "center",
        justifyContent: "center",
        padding: 20,
        marginTop: 50,
    }
})

export default Header;