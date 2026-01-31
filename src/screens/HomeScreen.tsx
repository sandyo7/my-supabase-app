import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { supabase } from '../supabase';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>🚀 Welcome to the App!</Text>
            <Button title="Logout" onPress={() => supabase.auth.signOut()} color="red" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    text: { fontSize: 20, marginBottom: 20 }
});