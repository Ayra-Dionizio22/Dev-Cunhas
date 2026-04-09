import { Fontisto } from '@expo/vector-icons';
import Feather from '@expo/vector-icons/Feather';
import { Tabs } from "expo-router";


export default function Layout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="index"
                options={{
                    tabBarIcon: ({ color, size }) => <Feather name="home" size={size} color={color} />,
                    title: "Home",
                }}
            />
            <Tabs.Screen
                name="videoaulas"
                options={{
                    tabBarIcon: ({ color, size }) => <Fontisto name="play-list" size={size} color={color} />,
                    title: "Videoaulas"
                }}
            />
            <Tabs.Screen
                name="explorer"
                options={{
                    tabBarIcon: ({ color, size }) => <Feather name="book" size={size} color={color} />,
                    title: "Conteúdos"
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    tabBarIcon: ({ color, size }) => <Fontisto name="player-settings" size={size} color={color} />,
                    title: "Settings"
                }}
            />
        </Tabs>
    )
}