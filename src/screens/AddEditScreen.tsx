import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity, Image, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getNotes, saveNotes, Note } from '../utils/storage';
import { launchImageLibrary } from 'react-native-image-picker';
import { requestMediaPermission } from '../utils/permissions';

const AddEditScreen = () => {
    const route = useRoute();
    const navigation = useNavigation();
    const note = route.params?.note as Note | null;

    const [title, setTitle] = useState(note ? note.title : '');
    const [description, setDescription] = useState(note ? note.description : '');
    const [titleError, setTitleError] = useState('');
    const [descError, setDescError] = useState('');
    const [image, setImage] = useState(note ? note.image : '');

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
            const updatedNotes = notes.map(n => n.id === note.id ? { ...n, title, description, image } : n);
            await saveNotes(updatedNotes);
        } else {
            const newNote: Note = { id: Date.now().toString(), title, description, image };
            await saveNotes([...notes, newNote]);
        }
        navigation.goBack();
    };

    const isSaveDisabled = !title.trim() || !description.trim();

    const pickImage = async () => {
        const hasPermission = await requestMediaPermission();
        if (!hasPermission) {
            Alert.alert('Permission Needed', 'Gallery access allow karo settings se.');
            return;
        }
        const options = {
            mediaType: 'photo' as const,
            includeBase64: true,
            maxHeight: 2000,
            maxWidth: 2000,
            quality: 0.8,
        };

        launchImageLibrary(options, (response) => {
            if (response.didCancel) {
            } else if (response.errorCode) {

                Alert.alert('Error', response.errorMessage || 'Gallery open nahi ho rahi');
            } else if (response.assets && response.assets.length > 0) {
                const asset = response.assets[0];
                if (asset.base64) {
                    const base64Uri = `data:image/jpeg;base64,${asset.base64}`;
                    setImage(base64Uri);
                } else {
                    console.log('No base64 found in asset');
                }
            }
        });
    };

    return (
        <KeyboardAvoidingView
            style={styles.keyboardAvoidingView}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            enabled
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.innerContainer}>
                    <TextInput
                        style={[styles.input, titleError ? styles.inputError : null]}
                        placeholder="Title *"
                        placeholderTextColor="#888"
                        value={title}
                        onChangeText={(text) => {
                            setTitle(text);
                            if (titleError) setTitleError('');
                        }}
                    />
                    {titleError ? <Text style={styles.errorText}>{titleError}</Text> : null}

                    <TextInput
                        style={[
                            styles.input,
                            { height: 400, textAlignVertical: 'top' },
                            descError ? styles.inputError : null,
                        ]}
                        placeholder="Description *"
                        placeholderTextColor="#888"
                        value={description}
                        onChangeText={(text) => {
                            setDescription(text);
                            if (descError) setDescError('');
                        }}
                        multiline
                        numberOfLines={6}
                    />
                    {descError ? <Text style={styles.errorText}>{descError}</Text> : null}

                    <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
                        <Text style={styles.imageButtonText}>Attach Photo from Gallery</Text>
                    </TouchableOpacity>

                    {image ? (
                        <Image source={{ uri: image }} style={styles.imagePreview} />
                    ) : null}

                    <TouchableOpacity
                        style={[styles.saveButton, isSaveDisabled ? styles.saveButtonDisabled : null]}
                        onPress={handleSave}
                        disabled={isSaveDisabled}
                    >
                        <Text style={styles.saveButtonText}>Save Note</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    keyboardAvoidingView: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    innerContainer: {
        flex: 1,
        padding: 20,
        justifyContent: 'flex-start',
    },
    saveButton: {
        backgroundColor: '#2196F3',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 30,
    },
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

    saveButtonDisabled: {
        backgroundColor: '#a0c4ff',
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    imageButton: {
        backgroundColor: '#4CAF50',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    imageButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    imagePreview: {
        width: '100%',
        height: 400,
        borderRadius: 8,
        marginBottom: 16,
    },
});

export default AddEditScreen;


