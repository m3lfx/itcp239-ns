import React from 'react';
import { FlatList, StyleSheet, View, Dimensions } from 'react-native';
import { Avatar, Surface, Text } from 'react-native-paper';

const { width } = Dimensions.get("window")

const SearchedProduct = ({ productsFiltered }) => {

    return (
        <Surface style={{ width: width, flex: 1 }}>
            {productsFiltered.length > 0 ? (
                <FlatList
                    data={productsFiltered}
                    contentContainerStyle={styles.listContainer}
                    keyExtractor={(item, index) =>
                        item._id?.$oid || item._id || index.toString()
                    }
                    renderItem={({ item }) =>
                        <View style={styles.productRow}>
                            <Avatar.Image
                                size={48}
                                source={{
                                    uri: item.image ?
                                        item.image : 'https://cdn.pixabay.com/photo/2012/04/01/17/29/box-23649_960_720.png'
                                }}
                            />
                            <View style={styles.productInfo}>
                                <Text variant="bodyLarge" style={styles.productName}>
                                    {item.name}
                                </Text>
                                <Text variant="bodyMedium" style={styles.description}>
                                    {item.description}
                                </Text>
                            </View>
                            <Text variant="bodySmall" style={styles.price}>
                                ${item.price}
                            </Text>
                        </View>
                    }
                />
            ) : (
                <View style={styles.center}>
                    <Text variant="bodyMedium" style={{ alignSelf: 'center' }}>
                        No products match the selected criteria
                    </Text>
                </View>
            )}
        </Surface>

    );
};


const styles = StyleSheet.create({
    center: {
        justifyContent: 'center',
        alignItems: 'center',
        height: 100
    },
    listContainer: {
        paddingVertical: 4,
        backgroundColor: 'gainsboro',
    },
    productRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#d4d4d4',
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    productInfo: {
        flex: 1,
        marginHorizontal: 12,
    },
    productName: {
        color: '#1f2937',
        fontWeight: 'bold',
    },
    description: {
        color: '#4b5563',
    },
    price: {
        color: '#1f2937',
        alignSelf: 'flex-start',
    },
})

export default SearchedProduct;