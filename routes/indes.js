import {createNativeStackNavigator} from '@react-navigation/native-stack'
import Login from '../app/Login'

const Stack = createNativeStackNavigator();

export default function Routes() {
    return(
    <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Login" component={Login}/>
        <Stack.Screen name="SignUp" component={SignUp}/>
        <Stack.Screen name="Profile" component={Profile}/>
        <Stack.Screen name="TabRoutes" component={TabRoutes}/>
    </Stack.Navigator>
    );
}