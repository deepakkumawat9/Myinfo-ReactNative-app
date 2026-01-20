import React from 'react';
import { View, Text, Button, StyleSheet, Image } from 'react-native';
import { Note } from '../utils/storage';

interface Props {
    note: Note;
    onEdit: () => void;
    onDelete: (id: string) => void;
}

const NoteItem = ({ note, onEdit, onDelete }: Props) => {
    return (
        <View style={styles.item}>
            <Text style={styles.title}>{note.title}</Text>
            <Text>{note.description}</Text>
            {note.image ? (
                <Image
                    source={{ uri: note.image }}
                    style={styles.noteImage}
                />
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