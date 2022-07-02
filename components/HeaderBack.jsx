import {View} from "react-native";
import {BaseButton} from "react-native-gesture-handler";

export const HeaderBack = ({ navigation, route, options, back }) => {

    return (
        <View
            leftButton={
                back ? <BaseButton  /> : undefined
            }
        />
    );
};