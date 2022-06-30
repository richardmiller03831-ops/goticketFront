const ErrorBoundaryContent = ({ error, resetError }) => {
  return (
    <View>
      <Text>Something happened!</Text>
      <Text>{error.toString()}</Text>
      <Button onPress={resetError} title={"Try again"} />
    </View>
  );
};

export default ErrorBoundaryContent;
