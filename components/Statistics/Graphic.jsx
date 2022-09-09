import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import AppText from '@Components/AppText';
import PieChart from '@Components/Statistics/PieChart';
import { Button } from '@Components/UI';
import stylization from '@Helpers/stylization';
import GlobalLoader from '@Components/GlobalLoader';
import BarChart from '@Components/Statistics/BarChart';

const Graphic = ({ style, graphic, event }) => {
  const [chartData, setChartData] = useState([]);

  const fetchData = async () => {
    const data = await graphic.function(event.id);
    console.log('data in ', data);
    setChartData(data);
  };

  useEffect(() => {
    fetchData();
  }, [graphic]);

  return (
    <View style={style}>
      <AppText style={styles.graphicText} size={14} weight={700}>{graphic.label}</AppText>
      {chartData.length ? graphic.type === 'pie' ? <PieChart style={styles.graphicBlock} chartData={chartData} /> :
        <BarChart style={[styles.graphicBlock, { paddingHorizontal: 5 }]} /> : <GlobalLoader />}
      <Button variant={'text'}>DOWNLOAD DATA</Button>
    </View>
  );
};

const styles = stylization({
  graphicText: {
    paddingVertical: 16
  },
  graphicBlock: {
    backgroundColor: '#F6F6F6',
    borderRadius: 24,
    width: '85%',
    marginBottom: 0,
    padding: 25
  }
});

export default Graphic;