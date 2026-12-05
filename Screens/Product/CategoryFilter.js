import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { Chip } from 'react-native-paper';


const CategoryFilter = (props) => {

    return (
        <ScrollView
            bounces={true}
            horizontal={true}
            contentContainerStyle={styles.container}
        >
            <Chip
                compact
                onPress={() => {
                    props.categoryFilter('all');
                    props.setActive(-1);
                }}
                style={[styles.chip, props.active === -1 ? styles.active : styles.inactive]}
                textStyle={styles.label}
            >
                all
            </Chip>
            {props.categories.map((item, index) => (
                <Chip
                    key={item._id.$oid}
                    compact
                    onPress={() => {
                        props.categoryFilter(item._id.$oid);
                        props.setActive(index);
                    }}
                    style={[styles.chip, props.active === index ? styles.active : styles.inactive]}
                    textStyle={styles.label}
                >
                    {item.name}
                </Chip>
            ))}
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        backgroundColor: '#f2f2f2',
        paddingHorizontal: 4,
    },
    chip: {
        marginHorizontal: 4,
    },
    label: {
        color: 'white',
    },
    active: {
        backgroundColor: '#03bafc'
    },
    inactive: {
        backgroundColor: '#a0e1eb'
    }
})

export default CategoryFilter;