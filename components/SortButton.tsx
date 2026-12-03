import React, { useRef, useState } from "react";
import { Dimensions, Image, Modal, Pressable, Text, View } from "react-native";
import { useThemeColors } from "../hooks/useThemeColors";
import { StyleSheet } from "react-native";
import ThemedText from "./ThemedText";
import Card from "./Card";
import Row from "./Row";
import Radio from "./Radio";
import { Shadows } from "../constants/Shadows";

type Props = {
    value: "id" | "name",
    onChange: (v: "id" | "name") => void
}
export default function SortButton ({value, onChange}:Props) {
    const colors = useThemeColors()
    const [isModalVisible, setModalVisibility] = useState(false)

    const onClose = () => {
        setModalVisibility(false)
    }
    const options = [
        {value: "name", label: "Name"},
        {value: "id", label: "Number"}
    ] as const
    const buttonRef = useRef<View>(null);
    const [position, setPosition] = useState<null |  {top: number, right: number} >(null)
    const onOpen = () => {
        buttonRef.current?.measureInWindow((x, y, width, height) => {
            setPosition({
                top: y + height,
                right: Dimensions.get("window").width - x - width
            })
            setModalVisibility(true)
        })    
    }
    return (
        <>
            <Pressable onPress={onOpen}>
                <View ref={buttonRef} style={[styles.button, {backgroundColor: colors.grayWhite}]}>
                    <Image
                        source={
                            value === "id" 
                            ? require("@/assets/images/number.svg")
                            : require("@/assets/images/alpha.svg")
                        }
                        style={{height: 16, width: 16}}
                        aria-label="Image clé de recherche"
                    />
                </View>
            </Pressable>
            <Modal
                transparent
                animationType='fade'
                visible={isModalVisible}
                onRequestClose={onClose}
            >
                <Pressable style={styles.backdrop} onPress={onClose}/>
                <View style={[styles.popup, {backgroundColor: colors.tint, ...position}]}>
                    <ThemedText color="grayWhite" variant="subtitle2"  style={styles.title}>
                        Sort by
                    </ThemedText>
                    <Card style={styles.card}>
                        {options.map((o) => 
                        <Pressable onPress={() => onChange(o.value)} key={o.label}>
                            <Row gap={8}>
                                <Radio checked={value === o.value}/>
                                <ThemedText>{o.label}</ThemedText>
                            </Row>
                        </Pressable>
                    )}
                    </Card>
                </View>
            </Modal>
        </>
    )
}
const  styles = StyleSheet.create({
    button: {
        height: 32,
        width: 32,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center"
    },
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.3)"
    },
    popup: {
        borderRadius: 12,
        paddingTop: 16,
        width: 113,
        position: "absolute",
        padding: 4,
        gap: 16,
        ...Shadows.dp2
    },
    title: {
        paddingLeft: 20
    },
    card: {
        borderRadius: 12,
        gap: 16,
        paddingVertical: 18,
        paddingHorizontal: 20
    }
})