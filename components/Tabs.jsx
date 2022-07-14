import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SceneMap, TabBar, TabView } from "react-native-tab-view";

const FirstRoute = () => (
  <View style={{ flex: 1, backgroundColor: "#636366" }} />
);

const renderTabBarC = (props) => (
  <View>
    <TabBar
      {...props}
      indicatorStyle={{
        backgroundColor: "#636366",
        height: "100%",
        borderRadius: 7,
        borderWidth: 1,
        borderColor: "rgba(0, 0, 0, 0.04)",
      }}
      initialLayout={{ backgroundColor: "white" }}
      tabStyle={{
        minHeight: 32,
        padding: 0,
        borderRadius: 7,
      }}
      renderLabel={({ route, focused, color }) => (
        <Text style={{ color: focused ? color : "#A9A9A9" }}>
          {route.title}
        </Text>
      )}
      labelStyle={styles.tabLabel}
      style={styles.tab}
    />
  </View>
);

export const TabsCustom = ({
  routes = [{ key: "first", title: "First" }],
  renderScene,
  renderTabBar = renderTabBarC,
  defaultIndex = 0,
  onSelect,
  style,
}) => {
  const [index, setIndex] = React.useState(defaultIndex);

  useEffect(() => {
    if (onSelect) onSelect(index);
  }, [index]);

  return (
    <View
      style={[
        {
          width: "100%",
          height: "100%",
        },
        style,
      ]}
    >
      <TabView
        navigationState={{ index, routes }}
        renderScene={(props) => renderScene(props)}
        renderTabBar={renderTabBar}
        onIndexChange={setIndex}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  tab: {
    backgroundColor: "#dedee0",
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
