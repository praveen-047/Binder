import {
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import FontAwsome from "@expo/vector-icons/FontAwesome";
import Feather from "@expo/vector-icons/Feather";

export default function HomeScreen() {
  const colors = [
    "#E3F0E9",
    "#EDE6FF",
    "#F9E6E9",
    "#E6EDFF",
    "#FFF5E6",
    "#E6F9F9",
  ];
  const folderNames = [
    "AIDP & CV",
    "DBMS",
    "AIML",
    "DSA",
    "DataScience",
    "Agile",
    "AIDP & CV",
    "DBMS",
    "AIML",
    "DSA",
    "DataScience",
    "Agile",
  ];
  const darkenColor = (hex, percent) => {
    const num = parseInt(hex.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, (num >> 16) - amt);
    const G = Math.max(0, ((num >> 8) & 0x00ff) - amt);
    const B = Math.max(0, (num & 0x0000ff) - amt);
    return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
  };
  return (
    <SafeAreaProvider style={styles.safeareaprovider}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        
          {/* Top bar */}
          <View>
            <View style={styles.topBar}>
              <View style={styles.iconContainer}>
                <FontAwsome name="folder" color="#ffffff" size={20} />
              </View>
              <Text style={styles.topBarName}>Binder</Text>
            </View>
            <View>
              <Text style={styles.topBarText1}>My Workspace</Text>
              <Text style={styles.topBarText2}>
                Find and organize everything in one place.
              </Text>
            </View>
          </View>

          {/* Storage used */}
          <View style={styles.storageUsed}>
            <Text style={styles.storageText}>Pdf's</Text>
            <Text style={styles.storageText}>Images</Text>
            <Text style={styles.storageText}>Docs</Text>
          </View>

          {/* Folders */}
          <Text style={styles.folderHeading}>Folders</Text>
          <ScrollView style={styles.contentContainer}>
          <View style={styles.foldersContainer}>
            {folderNames.map((folderName, index) => (
              <View
                key={index}
                style={[
                  styles.folderItem,
                  { backgroundColor: colors[index % colors.length] },
                ]}
              >
                <FontAwsome
                  name="folder"
                  size={44}
                  color={darkenColor(colors[index % colors.length], 60)}
                />
                <Text style={styles.folderName}>{folderName}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeareaprovider: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  contentContainer: {
    paddingHorizontal: 0,
    paddingTop: 0,
    paddingBottom: 0,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  iconContainer: {
    backgroundColor: "#5135A5",
    padding: 8,
    borderRadius: 8,
  },
  topBarName: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#000",
  },
  topBarText1: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    lineHeight: 34,
  },
  topBarText2: {
    fontSize: 16,
    color: "#625C6D",
  },
  storageUsed: {
    backgroundColor: "#322463",
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
  },
  storageText: {
    color: "#fff",
    fontSize: 20,
  },
  foldersContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  folderHeading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 10,
  },
  folderItem: {
    height: 100,
    width: "48%",
    justifyContent: "center",
    padding: 15,
    borderRadius: 10,
  },
  folderName: {
    color: "#000",
    fontSize: 16,
  },
});
