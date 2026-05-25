import { Tabs } from "expo-router";
import BaseColor from "@config/theme";
import CustomIcon from "@components/customIcon";
import { getPercentageValue } from "@helpers/helper";
import { navigationStrings } from "@constants/navigationStrings";

const tabIcons: { [keys: string]: { active: string; inactive: string } } = {
  [navigationStrings.HOME]: { active: "HomeFill", inactive: "Home" },
  [navigationStrings.MEDICATIONS]: {
    active: "MedicationsFill",
    inactive: "Medications",
  },
  [navigationStrings.REPORT]: { active: "ReportFill", inactive: "Report" },
  [navigationStrings.MANAGE]: { active: "ManageFill", inactive: "Manage" },
};

const tabLabels: { [key: string]: string } = {
  [navigationStrings.HOME]: "Home",
  [navigationStrings.MEDICATIONS]: "Medication",
  [navigationStrings.REPORT]: "Report",
  [navigationStrings.MANAGE]: "Manage",
};

const getTabBarIcon = (routeName: string, focused: boolean, size: number) => {
  const color = focused ? BaseColor.primary : BaseColor.textGray;
  const iconName = focused
    ? tabIcons[routeName].active
    : tabIcons[routeName].inactive;

  return (
    <CustomIcon
      name={iconName}
      size={getPercentageValue({ actualVal: size, percentage: 80 })}
      color={color}
    />
  );
};

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName={navigationStrings.HOME}
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, size }) =>
          getTabBarIcon(route.name, focused, size),
        tabBarLabel: tabLabels[route.name] || "Tab",
        tabBarActiveTintColor: BaseColor.primary,
        tabBarInactiveTintColor: BaseColor.textGray,
        tabBarActiveBackgroundColor: BaseColor.background,
        tabBarInactiveBackgroundColor: BaseColor.background,
        headerShown: false,
      })}
    >
      <Tabs.Screen
        name={navigationStrings.HOME}
        options={{ title: tabLabels[navigationStrings.HOME] }}
      />
      <Tabs.Screen
        name={navigationStrings.MEDICATIONS}
        options={{ title: tabLabels[navigationStrings.MEDICATIONS] }}
      />
      <Tabs.Screen
        name={navigationStrings.REPORT}
        options={{ title: tabLabels[navigationStrings.REPORT] }}
      />
      <Tabs.Screen
        name={navigationStrings.MANAGE}
        options={{ title: tabLabels[navigationStrings.MANAGE] }}
      />
    </Tabs>
  );
}
