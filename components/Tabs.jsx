import React from "react";
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import { SceneMap, TabBar, TabView } from "react-native-tab-view";

const FirstRoute = () => (
  <View style={{ flex: 1, backgroundColor: "#636366" }} />
);

const renderSceneC = SceneMap({
  first: FirstRoute,
});

const renderTabBarC = (props) => (
  <View>
    <TabBar
      {...props}
      indicatorStyle={{ backgroundColor: "white" }}
      // renderTabBarItem={({
      //   route,
      //   focused,
      //   navigationState: { routes },
      //   ...propss
      // }) => {
      //   console.log("routes", routes);
      //   console.log("props", props);
      //   return (
      //     <Pressable onPress={() => props.jumpTo(route.key)}>
      //       <Text
      //         style={{
      //           color: "black",
      //           fontSize: 15,
      //           minWidth: 100,
      //           textAlign: "center",
      //         }}
      //       >
      //         {propss.key}
      //       </Text>
      //     </Pressable>
      //   );
      // }}

      labelStyle={styles.tabLabel}
      style={styles.tab}
    />
  </View>
);

export const TabsCustom = ({
  routes = [{ key: "first", title: "First" }],
  renderScene = renderSceneC,
  renderTabBar = renderTabBarC,
  style,
}) => {
  const [index, setIndex] = React.useState(1);
  return (
    <View style={[{ width: "100%", height: "100%" }, style]}>
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        renderTabBar={renderTabBar}
        onIndexChange={setIndex}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  tab: {
    backgroundColor: "#636366",
    borderWidth: 0.5,
    borderColor: "rgba(0, 0, 0, 0.04)",
    borderRadius: 9,
    margin: 0,
    padding: 0,
  },

  tabLabel: {
    fontWeight: "600",
    fontSize: 15,
    lineHeight: 20,
    textTransform: "capitalize",
  },
});
