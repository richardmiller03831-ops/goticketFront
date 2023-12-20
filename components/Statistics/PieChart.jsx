import React from 'react';
import {View} from "react-native";
import AppText from '@Components/AppText';
import { VictoryPie } from 'victory-native';
import stylization from '@Helpers/stylization';
const colors = ['#9370DB', '#FFC575', '#E57D00', '#FBAD43'];

const PieChart = ({ chartData, style }) => {
  const maxValue = chartData.sort((item, itemNext) => item.x > itemNext.x )[chartData.length - 1];
 return (
   <View style={[styles.container, style]}>
     <View style={{ width: '100%' }}>
       {chartData.map((item, index) => (
         <View style={styles.staticItem}>
           <View style={[styles.dot, { backgroundColor: colors[index % 4]}]} />
           <AppText>{item.placement} - <AppText weight={700}>{item.title}</AppText></AppText>
         </View>
       ))}
     </View>
     <View>
       <VictoryPie
         colorScale={colors}
         data={chartData}
         labelRadius={({ innerRadius }) => innerRadius + 70 }
         labels={({ datum }) => `${datum.y} %`}
         radius={({ datum }) => datum.y === maxValue.y ? 120 : 130}
         style={{ labels: { fontSize: 20, fontWeight: "bold" }, height: '60%' }}
         height={300}
       />
     </View>
   </View>
 );
};

const styles = stylization((theme) => ({
  container: {
    alignItems: 'center'
  },
  staticItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 50,
    marginRight: 10
  },
}))

export default PieChart;