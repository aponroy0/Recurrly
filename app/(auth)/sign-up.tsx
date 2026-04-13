import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

export default function SignUp() {
  return (
    <View>
      <Text>sign-up</Text>
      <Link href="/(auth)/sign-in">Go to sign-in</Link>
    </View>
  );
}
