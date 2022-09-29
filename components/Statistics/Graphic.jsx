import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import AppText from '@Components/AppText';
import PieChart from '@Components/Statistics/PieChart';
import { Button } from '@Components/UI';
import stylization from '@Helpers/stylization';
import GlobalLoader from '@Components/GlobalLoader';
import BarChart from '@Components/Statistics/BarChart';
import { isEmpty } from 'lodash';

const Graphic = ({ style, graphic, event }) => {
  const [loading, setLoading] = useState(false);
  const [isEmptyData, setIsEmptyData] = useState(false);
  const [chartData, setChartData] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    setIsEmptyData(false);
    const data = await graphic.function(event.id);
    if (!data || isEmpty(data)) {
      setIsEmptyData(true);
    }
    setChartData(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [graphic]);

  return (
    <View style={[ loading && styles.graphicLoading ,style]}>
      <AppText style={styles.graphicText} size={14} weight={700}>{graphic.label}</AppText>
      {isEmptyData ? <View style={{ height: 400, justifyContent: 'center' }}><AppText>Is empty</AppText></View> :  chartData.length ? graphic.type === 'pie' ? <PieChart style={styles.graphicBlock} chartData={chartData} /> :
        <BarChart style={[styles.graphicBlock, { paddingHorizontal: 5 }]} /> : <GlobalLoader />}
      {isEmptyData || loading && <Button variant={'text'}>DOWNLOAD DATA</Button>}
      {loading && chartData.length ? <GlobalLoader style={styles.loader} /> : null}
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
  },
  graphicLoading : {
    opacity: 0.5
  },
  loader: {
    position: 'absolute'
  }
});

export default Graphic;