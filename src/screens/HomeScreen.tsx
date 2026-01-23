import React, { useEffect, useState, useRef } from 'react';
import { View, Text, Button, FlatList, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useIsFocused } from '@react-navigation/native';
import { getNotes, saveNotes, Note } from '../utils/storage';
import NoteItem from '../components/NoteItem';
import FullImageViewer from '../components/FullImageViewer';
import { FullImageViewerRef } from '../components/FullImageViewer';

type RootStackParamList = {
    Home: undefined;
    AddEdit: { note: Note | null };
};

type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList>;
};



const HomeScreen: React.FC = () => {
    const imageViewerRef = useRef<FullImageViewerRef>(null);
    const [notes, setNotes] = useState<Note[]>([]);
    const navigation = useNavigation();
    const isFocused = useIsFocused();


    useEffect(() => {
        if (isFocused) {
            loadNotes();
        }
    }, [isFocused]);

    const loadNotes = async () => {
        const storedNotes = await getNotes();
        const reversedNotes = storedNotes.reverse();

        setNotes(reversedNotes);
        console.log("Reversed Notes:", reversedNotes);
    };

    const deleteNote = (id: string) => {
        Alert.alert(
            "Delete Note",
            "Are you sure you want to delete this note?",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        const newNotes = notes.filter(note => note.id !== id);
                        setNotes(newNotes);
                        await saveNotes(newNotes);
                    },
                },
            ],
            { cancelable: true }
        );
    };


    return (
        <View style={styles.container}>
            <FullImageViewer ref={imageViewerRef} />
            <Button
                title="Add New Note"
                onPress={() => {
                    navigation.navigate('AddEdit', { note: null });
                }}
            />
            <FlatList
                data={notes}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <NoteItem
                        note={item}
                        onEdit={() => navigation.navigate('AddEdit', { note: item })}
                        onDelete={deleteNote}
                        onImagePress={(uri: string) => {
                            imageViewerRef.current?.show(uri);
                        }}
                    />
                )}
                extraData={notes}
            />
        </View>

    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16
    },
});

export default HomeScreen;