import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { supabase } from '../supabase';

export default function AuthScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [isRegistering, setIsRegistering] = useState(false);

    async function handleAuth() {
        if (!email || !password) return Alert.alert('Please fill in all fields');

        setLoading(true);
        if (isRegistering && password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            setLoading(false);
            return;
        }
        if (isRegistering) {
            const { error } = await supabase.auth.signUp({ email, password });
            if (error) Alert.alert('Error', error.message);
            else Alert.alert('Success', 'Check your email for verification!');
        } else {
            const { error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) Alert.alert('Error', error.message);
        }
        setLoading(false);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{isRegistering ? 'Join Us' : 'Welcome Back'}</Text>
            <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={styles.input}
            />
            {isRegistering &&
                <TextInput
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                    style={styles.input}
                />
            }
            {loading ? (
                <ActivityIndicator size="small" color="#000" />
            ) : (
                <>
                    <Button title={isRegistering ? 'Sign Up' : 'Login'} onPress={handleAuth} />
                    <Text style={styles.toggle} onPress={() => setIsRegistering(!isRegistering)}>
                        {isRegistering ? 'Already have an account? Login' : 'New here? Create account'}
                    </Text>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
    input: { borderWidth: 1, borderColor: '#ddd', padding: 15, marginBottom: 15, borderRadius: 8 },
    toggle: { marginTop: 20, color: '#007AFF', textAlign: 'center' }
});