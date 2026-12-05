import React, { useState, useEffect } from "react";
import { View, ScrollView, StyleSheet, Dimensions } from 'react-native'
import { Surface, Text, TextInput, Icon } from "react-native-paper";
import ProductList from './ProductList'
import Banner from "../Shared/Banner";
import SearchedProduct from "./SearchedProduct";
import CategoryFilter from "./CategoryFilter";

const data = require('../../assets/data/products.json')
const productCategories = require('../../assets/data/categories.json')


var { height } = Dimensions.get('window')

const ProductContainer = () => {
    const [products, setProducts] = useState([])
    const [productsFiltered, setProductsFiltered] = useState([]);
    const [focus, setFocus] = useState();
    const [categories, setCategories] = useState([]);
    const [active, setActive] = useState([]);
    const [initialState, setInitialState] = useState([])
    const [productsCtg, setProductsCtg] = useState([])

    const searchProduct = (text) => {
        setProductsFiltered(
            products.filter((i) => i.name.toLowerCase().includes(text.toLowerCase()))
        )
    }
    const openList = () => {
        setFocus(true);
    }

    const onBlur = () => {
        setFocus(false);
    }

    const changeCtg = (ctg) => {
        {
            ctg === "all"
                ? [setProductsCtg(initialState), setActive(true)]
                : [
                    setProductsCtg(
                        products.filter((i) => i.category.$oid === ctg),
                        setActive(true)
                    ),
                ];
        }
    };

    useEffect(() => {
        setProducts(data);
        setProductsFiltered(data);
        setFocus(false);
        setCategories(productCategories)
        setActive(-1)
        setInitialState(data);

        return () => {
            setProducts([])
            setProductsFiltered([]);
            setFocus();
            setCategories([])
            setActive()
            setInitialState();
        }
    }, [])

    return (
        <Surface style={styles.container}>
            <View style={styles.searchContainer}>
                <Text variant="titleMedium">Search</Text>
                <TextInput
                    mode="flat"
                    onFocus={openList}
                    onChangeText={(text) => searchProduct(text)}
                    placeholder="Search"
                    left={<TextInput.Icon icon="magnify" />}
                    right={focus === true ? <TextInput.Icon icon="close" onPress={onBlur} /> : null}
                    style={styles.searchInput}
                />
            </View>

            {focus === true ? (
                <SearchedProduct
                    productsFiltered={productsFiltered}
                />
            ) : (
                <ScrollView>
                    <View>
                        <Banner />
                    </View>
                    <View>
                        <CategoryFilter
                            categories={categories}
                            categoryFilter={changeCtg}
                            productsCtg={productsCtg}
                            active={active}
                            setActive={setActive}
                        />
                    </View>
                    {productsCtg.length > 0 ? (
                        <View style={styles.listContainer}>
                            {productsCtg.map((item) => (
                                <ProductList
                                    key={item._id.$oid}
                                    item={item}
                                />
                            ))}
                        </View>
                    ) : (
                        <View style={[styles.center, { height: height / 2 }]}>
                            <Text>No products found</Text>
                        </View>
                    )}
                </ScrollView>
            )}
        </Surface>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: 'white',
    },
    searchContainer: {
        width: '100%',
        paddingHorizontal: 12,
        paddingTop: 8,
        gap: 8,
    },
    searchInput: {
        backgroundColor: '#f2f2f2',
    },
    listContainer: {
        height: height,
        flex: 1,
        flexDirection: "row",
        alignItems: "flex-start",
        flexWrap: "wrap",
        backgroundColor: "gainsboro",
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default ProductContainer;