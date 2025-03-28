import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Category from './Category';


const CategStack = createNativeStackNavigator();

const CategoryStack = () => {
  return (
    <CategStack.Navigator screenOptions={{ headerShown: false }}>
      <CategStack.Screen name="Category" component={Category} />
      <CategStack.Screen name="Income" component={Income} />
    </CategStack.Navigator>
  );
};

export default CategoryStack;
