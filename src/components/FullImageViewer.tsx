import React, { forwardRef, useImperativeHandle, useState } from 'react';
import { Modal, StyleSheet, TouchableOpacity, View, Dimensions, Text, Image } from 'react-native';
import { Zoomable } from '@likashefqet/react-native-image-zoom';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface FullImageViewerRef {
    show: (uri: string) => void;
}

const FullImageViewer = forwardRef<FullImageViewerRef>((props, ref) => {
    const [visible, setVisible] = useState(false);
    const [imageUri, setImageUri] = useState<string | null>(null);

    useImperativeHandle(ref, () => ({
        show: (uri: string) => {
            console.log("show() called successfully with URI:", uri);
            setImageUri(uri);
            setVisible(true);
        },
    }), []);

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setVisible(false)}
            statusBarTranslucent={true} 
        >
            <View style={styles.modalContainer}>
                <TouchableOpacity
                    style={styles.closeArea}
                    activeOpacity={1}
                    onPress={() => setVisible(false)}
                >
                    {imageUri ? (
                        <Zoomable
                            style={styles.zoomable}
                            isPinchEnabled={true}
                            isPanEnabled={true}
                            isDoubleTapEnabled={true}
                            doubleTapZoomScale={3}
                            minScale={0.5}
                            maxScale={6}
                        >
                            <Image
                                source={{ uri: imageUri }}
                                style={styles.fullImage}
                                resizeMode="contain"
                            />
                        </Zoomable>
                    ) : (
                        <Text style={styles.loadingText}>Image loading...</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity style={styles.closeButton} onPress={() => setVisible(false)}>
                    <Text style={styles.closeText}>✕ Close</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    );
});

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.95)',
    },
    closeArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    zoomable: {
        width: screenWidth,
        height: screenHeight,
    },
    fullImage: {
        width: '100%',
        height: '100%',
    },
    loadingText: {
        color: 'white',
        fontSize: 24,
    },
    closeButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        backgroundColor: 'rgba(0,0,0,0.6)',
        padding: 12,
        borderRadius: 30,
    },
    closeText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
});

export default FullImageViewer;