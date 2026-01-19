import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getNotes, saveNotes, Note } from '../utils/storage';

const AddEditScreen = () => {
    const route = useRoute();
    const navigation = useNavigation();
    const note = route.params?.note as Note | null;

    const [title, setTitle] = useState(note ? note.title : '');
    const [description, setDescription] = useState(note ? note.description : '');
    const [titleError, setTitleError] = useState('');
    const [descError, setDescError] = useState('');

    const validateFields = () => {
        let isValid = true;

        if (!title.trim()) {
            setTitleError('Title is required');
            isValid = false;
        } else {
            setTitleError('');
        }

        if (!description.trim()) {
            setDescError('Description is required');
            isValid = false;
        } else {
            setDescError('');
        }

        return isValid;
    };

    const handleSave = async () => {
        if (!validateFields()) {
            return;
        }
        const notes = await getNotes();
        if (note) {
            const updatedNotes = notes.map(n => n.id === note.id ? { ...n, title, description } : n);
            await saveNotes(updatedNotes);
        } else {
            const newNote: Note = { id: Date.now().toString(), title, description };
            await saveNotes([...notes, newNote]);
        }
        navigation.goBack();
    };

    const isSaveDisabled = !title.trim() || !description.trim();

    return (
        <View style={styles.container}>

            <TextInput
                style={[styles.input, { backgroundColor: '#fff', color: '#000' }]}
                placeholder="Title"
                placeholderTextColor="#888"
                value={title}
                onChangeText={(text) => {
                    setTitle(text);
                    if (titleError) setTitleError('');
                }}
            />
            {titleError ? <Text style={styles.errorText}>{titleError}</Text> : null}

            <TextInput
                style={[styles.input, { backgroundColor: '#fff', color: '#000', height: 400, textAlignVertical: 'top' }]}
                placeholder="Description"
                placeholderTextColor="#888"
                value={description}
                onChangeText={(text) => {
                    setDescription(text);
                    if (descError) setDescError('');
                }}
                multiline
            />
            {descError ? <Text style={styles.errorText}>{descError}</Text> : null}

            <TouchableOpacity
                style={[styles.saveButton, isSaveDisabled ? styles.saveButtonDisabled : null]}
                onPress={handleSave}
                disabled={isSaveDisabled}
            >
                <Text style={styles.saveButtonText}>Save Note</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        marginBottom: 8,
        borderRadius: 8,
        fontSize: 16,
        backgroundColor: '#fff',
        color: '#000',
        textAlignVertical: 'top',
    },

    inputError: {
        borderColor: 'red',
        borderWidth: 2,
    },
    errorText: {
        color: 'red',
        fontSize: 14,
        marginBottom: 12,
        marginLeft: 4,
    },
    saveButton: {
        backgroundColor: '#2196F3',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
    },
    saveButtonDisabled: {
        backgroundColor: '#a0c4ff',
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default AddEditScreen;


