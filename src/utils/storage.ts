import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = '@notes';


export const getNotes = async (): Promise<Note[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(NOTES_KEY);
        console.log("Stored Notes Raw:", jsonValue);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Error reading notes', e);
        return [];
    }
};

export const saveNotes = async (notes: Note[]) => {
    try {
        const jsonValue = JSON.stringify(notes);
        await AsyncStorage.setItem(NOTES_KEY, jsonValue);
    } catch (e) {
        console.error('Error saving notes', e);
    }
};


export interface Note {
    id: string;
    title: string;
    description: string;
    createdAt: number;
    updatedAt?: number;
}