import React, { useRef } from 'react';
import { View, Text, Button, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Note } from '../utils/storage';

interface Props {
    note: Note;
    onEdit: () => void;
    onDelete: (id: string) => void;
    onImagePress?: (uri: string) => void;
}


const NoteItem = ({ note, onEdit, onDelete, onImagePress }: Props) => {
    return (
        <View style={styles.item}>
            <Text style={styles.title}>{note.title}</Text>
            <Text>{note.description}</Text>
            {note.image ? (
                <TouchableOpacity
                    onPress={() => {
                        if (onImagePress) {
                            onImagePress(note.image);
                        }
                    }}
                >
                    <Image
                        source={{ uri: note.image }}
                        style={{ width: '100%', height: 300, resizeMode: 'contain', borderRadius: 8 }}
                    />
                </TouchableOpacity>
            ) : null}

            <View style={styles.buttons}>
                <Button title="Edit" onPress={onEdit} />
                <Button title="Delete" onPress={() => onDelete(note.id)} color="red" />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    item: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        marginBottom: 8
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18
    },
    buttons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8
    },
    noteImage: {
        width: '100%',
        height: 150,
        borderRadius: 8,
        marginTop: 8,
    },
});

export default NoteItem;