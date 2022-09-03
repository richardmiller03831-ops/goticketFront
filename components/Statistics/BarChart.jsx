import React from 'react';
import { View } from 'react-native';
import { VictoryBar, VictoryChart, VictoryAxis } from 'victory-native';

const BarChart = ({ style }) => {
  const sampleData = [
    { x: '1', y: 35 },
    { x: '2', y: 40 },
    { x: '3', y: 55 },
    { x: '4', y: 85 },
    { x: '5', y: 40 },
    { x: '6', y: 55 },
    { x: '7', y: 35 },
    { x: '8', y: 40 },
    { x: '9', y: 55 },
    { x: '10', y: 35 }
  ];

  return (
    <View style={[style]}>
      <VictoryChart
        domainPadding={15}
        width={350}
      >
        <VictoryBar
          style={{ data: { fill: '#FF9100' } }}
          data={sampleData}
          labels={({ datum }) => `${datum.y}`}
        />
        <VictoryAxis
          dependentAxis
          label="Incomes, $"
          style={{
            axis: {stroke: "#DCDCDC", strokeWidth: 2},
            axisLabel: {fontSize: 12, padding: 30},
            ticks: {stroke: "#DCDCDC", size: 5, strokeWidth: 2},
            tickLabels: {fontSize: 11, padding: 5, stroke: "#999999"}
          }}
        />
        <VictoryAxis
          label="Date"
          style={{
            axis: {stroke: "#DCDCDC", strokeWidth: 2},
            axisLabel: {fontSize: 12, padding: 30},
            ticks: {stroke: "#DCDCDC", size: 5, strokeWidth: 2},
            tickLabels: {fontSize: 11, padding: 5, stroke: "#999999"}
          }}
        />
      </VictoryChart>
    </View>
  );
};

export default BarChart;